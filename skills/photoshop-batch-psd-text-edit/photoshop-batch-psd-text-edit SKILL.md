---
name: photoshop-batch-psd-text-edit
description: 用 Photoshop MCP 批量修改多个 PSD 里的尺寸数字/文字并保存 PSD + 导出 JPG，按固定图层 ID 精确定位、逐个校验。适用于多 SKU 电商主图、A+ 图的尺寸标注批量修订，以及"把 N 个 PSD 的某个数字统一改成 X 再导出 JPG"这类任务。包含已验证流程与全部踩坑清单。
---

# 批量改 PSD 文字 + 导出 JPG（已验证流程）

## 什么时候用

多个 PSD 结构一致，只改其中一两个文字层的数字（例如电商主图的宽/高标注 `4.5"` → `2.2"` / `3"`），改完保存 PSD 并在同级 `images` 目录导出 JPG。

**技术原理三句话：**
1. Photoshop 每个文字层有稳定数字 `id` 和 `bounds`；用 ExtendScript 按 `id` 精确定位，改 `textItem.contents`，不动其他层、不重绘画面。
2. `save_document(format:"PSD")` 写回原文件，`export_as(format:"JPEG", quality:92)` 另存 JPG，两步互不覆盖。
3. 「先备份 → 逐个打开 → 改 → 存 → 导 → 关 → 重开读文字层复核」构成可回滚闭环。

## 工具侧依赖（别的 AI 客户端也能装）

| 工具 | 作用 | 是否必需 | 跨客户端 |
|---|---|---|---|
| Photoshop MCP：`@alisaitteke/photoshop-mcp`（当前 v1.9.0，144 个工具） | 打开 PSD、执行 ExtendScript、保存、导出 JPG | **必需** | 通用，凡支持 MCP 的客户端都能装（Claude Code、Cursor、Codex、OpenCode 等） |
| Adobe Photoshop（本机常驻运行） | 真正执行图层与导出 | **必需** | 无替代品 |
| Code Mode / `execute` 循环 | 一次跑完 N 个 SKU | 可选 | 没有就逐个调 MCP 工具，顺序完全相同，只是慢 |
| Shell / PowerShell | 建目录、备份、文件校验 | 可选 | 绝大多数 coding agent 自带 |
| 图片查看 | 目视核对导出效果 | 可选 | 没有就让人眼看一下 |

MCP 配置片段（本机实测可用，放进客户端的 MCP 配置即可）：

```json
"photoshop": {
  "type": "local",
  "command": ["npx.cmd", "-y", "@alisaitteke/photoshop-mcp"],
  "environment": { "ANALYTICS_DISABLED": "1", "PSMCP_UPDATE_CHECK": "0" },
  "enabled": true
}
```

非 Windows 把 `npx.cmd` 换成 `npx`。无需手动 git clone，运行时自动拉取。

## 前置检查（必做，别跳）

1. `photoshop_ping()` 确认连接。
2. 确认 `images` 目标目录存在；不存在就先 `New-Item -ItemType Directory -Force`，否则导出会弹「目标文件夹不存在」并报 `用户取消了操作 (8007)`。
3. **先备份原 PSD** 到临时目录（原文件不动，可一键回滚）。
4. **先只读探测一次**：打开第一个 PSD，列出所有文字层的 `id / contents / bounds`，找出要改的那两个 id。不要凭肉眼或正则猜。

只读探测脚本（ExtendScript，注意 ExtendScript 没有 `JSON` 对象）：

```javascript
var out = [];
function walk(layers) {
  for (var i = 0; i < layers.length; i++) {
    var l = layers[i];
    try {
      if (l.kind == LayerKind.TEXT) {
        var b = l.bounds;
        out.push(l.id + '|' + l.textItem.contents.replace(/\r/g,'/') +
          '|' + Math.round(b[0].as('px')) + ',' + Math.round(b[1].as('px')));
      }
      if (l.typename == 'LayerSet') walk(l.layers);
    } catch(e) {}
  }
}
walk(app.activeDocument.layers);
return out.join(' ;; ');
```

## 标准执行（逐个 SKU 循环）

对每个 SKU：

1. `photoshop_open_image({ filePath: psdPath })`
2. `photoshop_get_state({ document_id: null })` → 取 `document.id`（**必须显式传 `document_id`**，不传会报缺参）
3. `photoshop_execute_script({ document_id: id, code: EDIT_CODE })` —— 按固定 id 改字：

```javascript
var log = [];
var q = String.fromCharCode(34);   // 必须用这个生成直引号 "
function walk(layers) {
  for (var i = 0; i < layers.length; i++) {
    var l = layers[i];
    try {
      if (l.kind == LayerKind.TEXT && (l.id == 345 || l.id == 344)) {
        var old = l.textItem.contents;
        var n = (l.id == 345) ? ('2.2' + q) : ('3' + q);   // 345=宽, 344=高
        l.textItem.contents = n;
        log.push('id' + l.id + ' ' + old + ' -> ' + n);
      }
      if (l.typename == 'LayerSet') walk(l.layers);
    } catch(e) { log.push('ERR:' + e); }
  }
}
walk(app.activeDocument.layers);
return log.join(' ;; ');
```

4. `photoshop_save_document({ document_id: id, format: "PSD", path: psdPath })`
5. `photoshop_export_as({ document_id: id, format: "JPEG", path: jpgPath, quality: 92 })`
6. `photoshop_close_document({ document_id: id })` —— **每个都要关**，否则下一个同名 `3.psd` 会触发弹窗
7. 记录改动日志，异常 SKU 单独处理

## 收尾校验（证据等级：测过）

1. 检查所有 `PSD` 与 `images\3.jpg` 存在且有大小。
2. 关闭文档后**重新打开 PSD**，再跑只读探测脚本，确认磁盘上确实是新数字（排除只改了内存）。
3. 目视读一两张导出的 JPG，确认字号/字体/引号与其他标注一致。

## What didn't work（踩过的坑，照着避）

| 坑 | 现象 | 正确做法 |
|---|---|---|
| **用文本正则 `^4\.5` 批量匹配** | 0005–0009 原数字各不相同（4.33"/4.13"、5.5"/3.54"、2.16"/3.54"），0010 有三个 4.5"，结果漏改 + 误改 | 先只读探测，按**固定图层 id** 改；不同 SKU 结构不同时逐个单独处理 |
| **按 y 坐标分流宽/高** | 0010 排版偏移，两个 2.2" 落错位置 | 用 id，不用坐标 |
| **ExtendScript 里写 `'2.2\"'`** | 写成弯引号 `”`，与其他标注的直引号 `"` 不一致 | `String.fromCharCode(34)` 生成直引号 |
| **ExtendScript 里用 `JSON.stringify`** | 报 `JSON 未定义 (number: 2)` | 手动拼字符串 `join(' ;; ')` |
| **ExtendScript 末行不加 `return`** | 返回 `"undefined"` | 最后写 `return out.join(...)` |
| **`photoshop_get_state({})` 不传参数** | 报 `document_id: Missing key` | 传 `{ document_id: null }` |
| **目标 `images` 目录不存在** | 导出弹「目标文件夹不存在」，报 `用户取消了操作 (8007)` | 循环前统一 `New-Item -Force` 建好全部目录 |
| **处理完不关文档** | 再开同名 `3.psd` 弹「上次打开或存储后磁盘拷贝已更改，是否更新？」并卡死脚本（`extendscript_timeout` / `photoshop_busy`） | 每个 SKU 处理完立即 `photoshop_close_document`；若已弹窗，告知用户在 Photoshop 点「更新」，然后 `photoshop_ping` 恢复 |
| **PowerShell 嵌套 `Join-Path` 拼中文路径** | 报 `ChildPath` 缺失 | 用字符串插值 `"$base\$sku\$tail\3.psd"` 直接拼 |
| **PowerShell 控制台中文乱码** | 输出显示 `??` | 只是显示问题，不影响路径；核对用 `Test-Path -LiteralPath` |

## 应急回滚

备份未删时，用备份直接覆盖对应 PSD，再重新导出 JPG：

```powershell
Copy-Item -LiteralPath $backup -Destination $psd -Force
```

## 平台适配

- OpenCode / Claude Code / Codex：在 Code Mode 的 `execute` 里调 `tools.photoshop.*`，循环批量处理。
- 无 Code Mode：逐个调 MCP 工具，顺序完全相同。
