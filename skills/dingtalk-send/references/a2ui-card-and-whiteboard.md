# AI 卡片（A2UI）与白板插图 —— 实测流程（2026-12-02 全链路跑通）

> 实测记录：三张卡片分别发给自己、汽配-需求沟通群、${COLLEAGUE}，全部 `success: true` 且会话可见；
> 白板插图（文档嵌白板 + 插设计稿图）`verified: true`。以下流程按实跑为准。

---

## 一、AI 卡片（A2UI 互动卡片）

卡片 = 1 个 JSON 数组，通常 3 条消息：
1. `createSurface`（建画布，带 `surfaceId` + 公共 `catalogId`）
2. `updateDataModel`（灌数据：表格/图表/循环列表的绑定值，`path: "/"`）
3. `updateComponents`（声明组件树：Column/Text/Tabs/Table/Chart/Markdown…）

官方直接可用的完整示例（表单/客户端动作/Agent进度/数据报表四套）：拉
`https://open.dingtalk.com/document/development/json-card-usage-examples.md`，搜「数据报表」模板改数据即可。

### 完整可用模板（本周视觉出图量，Tabs 表格+图表）

`C:\Users\${USER}\AppData\Local\Temp\opencode\card-visual.json`（含 3 条消息：createSurface / updateDataModel / updateComponents）。组件树用 Tabs 包 Table 与 Chart，页脚 Markdown。换数据只需改 updateDataModel 里的 `rows`/`table.data`/`chart.data`。

### 完整发送流程

```powershell
# 1) 本地离线校验（不联网、不发送）
& $dws aicard lint --file "$env:TEMP\opencode\card-visual.json" --preflight new-card --format json
#   期望：data.valid = true，diagnostics 空数组

# 2) 用 Python 构造 JSON 字符串数组（见下），dry-run 后正式发送
```

**⚠️ 最大的坑 —— `--content` 必须是「JSON 字符串数组」**：
- 每个元素 = **被引号包住的 JSON 文本**（`["\"{...}\"","\"{...}\""]`），不是对象数组
- PowerShell `ConvertTo-Json` 输出对象 → 直接报 `--content must be a JSON string array`
- `--content -` 从 stdin 读 **实测无效**（同样报错）
- `--content "@文件路径"` 无效（不会自动读文件）
- **正确做法**：Python 里 `json.dumps` 二次转义，整串作为命令行参数传（subprocess 传参不经过 shell 的引号转义）

```python
import json, os, subprocess

f = os.path.expandvars(r"%TEMP%\opencode\card-visual.json")
exe = os.path.expandvars(r"%APPDATA%\npm\node_modules\dingtalk-workspace-cli\vendor\dws.exe")
with open(f, encoding="utf-8") as fh:
    objs = json.load(fh)
arr = [json.dumps(o, ensure_ascii=False, separators=(",", ":")) for o in objs]
content = "[" + ",".join(json.dumps(s, ensure_ascii=False) for s in arr) + "]"  # 二次转义

proc = subprocess.run([exe, "chat", "message", "send-a2ui-card",
    "--open-dingtalk-id", "<对方openDingtalkId>",        # 单聊
    # "--conversation-id", "<群openConversationId>",     # 群聊（二选一）
    "--content", content,
    "--summary", "降级文案",                             # 见下方坑
    "--format", "json"], capture_output=True)
print(proc.stdout.decode("utf-8", "replace"))
```

> 注意：`dws.ps1` 是 Windows 下 node 包装器，PowerShell 传大段含引号参数会坏；**直接用 vendor 下的 `dws.exe`** 绕过。exe 路径：`%APPDATA%\npm\node_modules\dingtalk-workspace-cli\vendor\dws.exe`

### 验证（必做）

```powershell
# 发送返回 success: true 只代表请求被接受
& $dws chat message query-send-status --open-task-id "<openTaskId>" --format json
# 会话核对
& $dws chat message list-direct --open-dingtalk-id "<id>" --time "<发送前5分钟>" --forward true --limit 10
& $dws chat message list --group "<群openConversationId>" --time "<发送前5分钟>" --forward true --limit 10
# 群/单聊里应出现 [互动卡片] 条目
```

### 已实测参数与坑（铁律记录）

| 参数/现象 | 实测结论 |
|---|---|
| `--content` | 必须是 JSON 字符串数组；stdin(`-`)、`@file` 均无效 |
| `--summary` | **卡片无法渲染时的降级文案**，不是会话摘要；正常渲染时列表仍显示「互动卡片」 |
| `--ai-tag` | **send-a2ui-card 不支持** → 发出去带「通过AI发送」角标。回报时写「AI角标：带（A2UI接口不支持关闭）」 |
| `--open-dingtalk-id` | 单聊收件人（openDingtalkId） |
| `--conversation-id` | 群聊（与单聊参数互斥） |
| `aicard preview` | 要解析当前用户身份，需要 `contact.user:search` scope；本组织被 `PAT_ORG_POLICY_DENIED` 拦 → **改用 send-a2ui-card 指定收件人绕过** |
| `--dry-run` | 只本地校验参数不发送，发前必跑 |

### 更新已发出的卡片（如果后续要改内容）

发出去的卡片返回 `bizId` + `cardInstanceId`。更新用 `chat message update-a2ui-card`：
- 以返回的 bizId + 非空 state-preserving delta（同 Surface）+ `--a2ui-annotations` 标识公共产物组件 + `--flow-status FINISH`
- `bizCardId` 是请求侧 ID 不是更新 ID；bizId 缺失时看 updateWarning，**不要自动再建一张**

---

## 二、白板插图（三步法，2026-12-02 实测）

用途：把设计稿放进白板，让同事打开链接在图上标意见（改稿讨论）。

**流程固定三步**：

```powershell
$dws = "$env:APPDATA\npm\dws.ps1"

# 1) 建承载文档
$out = & $dws doc create --name "白板测试-视觉稿讨论" --content "..." --format json
#   → nodeId = MNDoBb60...（32字符 dentryUuid，也是 docUrl 里的 i/nodes/<nodeId>）

# 2) 文档里插入白板卡片，拿白板ID
& $dws doc whiteboard insert --node "<文档nodeId>" --yes --format json
#   → blockId（白板卡片块）+ whiteboardId

# 3) 插图
& $dws whiteboard +insert-image --node "<文档nodeId>" --part-id "<whiteboardId>" `
    --file "C:\path\to\img.png" --width 800 --x 100 --y 80 --yes --format json
```

### 参数硬伤（全踩过）

| 坑 | 说明 |
|---|---|
| `--node` 要**文档 ID** | 不是 whiteboardId！直接传 whiteboardId 报 `nodeId must be a DingTalk document URL or a 32-character dentryUuid` |
| `--part-id` 才是白板 ID | 文档内嵌白板用 `--node 文档ID + --part-id 白板ID`（`--page-id` 是独立 .adraw 白板的写法，二选一） |
| `--yes` 必需 | agent/CI 非交互环境强制要求，否则 `confirmation_required` |
| 图片格式 | **仅 PNG/JPEG**，不支持 SVG；≤20MiB、1 亿像素、单边 ≤32768px |
| 显示尺寸 | 不传 `--width` 默认最大 800px；保持原图比例 |
| `--dry-run` | 提交前先 dry-run 看预览（position/size/digest），再 `--yes` 正式提交 |

### 验证

```powershell
# +insert-image 返回里看 update.receipt：
#   verified: true, createdNodeIds 数量 = 1, deletedNodeCount = 0
# ⚠️ 传错 part-id/page-id 会报 business_error，先 dry-run 再提交
```

### 把白板发给别人

白板在文档里，直接把 docUrl 当普通链接发：

```powershell
& $dws chat message send --open-dingtalk-id "<id>" `
    --content "白板讨论：https://alidocs.dingtalk.com/i/nodes/<nodeId>" --ai-tag=false -y
```

### 已实测数据点（当回归基准）

- 文档 `MNDoBb60VLrKoZ3Kcn6jxMmj8lemrZQ3`「白板测试-视觉稿讨论(1)」
- 白板 partId `3f3133ee-2d76-4fb5-9355-5ebf0eef4286`
- `20261117-144619.png`（1536×1536，3.8MB）→ width 800，显示 800×800，位置 (100,80)，`verified: true`

---

## 三、能力速查（主人常用场景）

| 用途 | 用哪个 | 说明 |
|---|---|---|
| 发设计稿给人看 | `chat message send --content "![x](本地路径)"` | 最高频，AI角标可关 |
| 让人在图上标意见 | 白板插图（三步法） | 改稿阶段，发 docUrl |
| 发数据报表/排期 | AI 卡片（send-a2ui-card） | 周报/汇报，带 AI 角标 |

## 维护铁律补充

- `send-a2ui-card` **不支持 `--ai-tag`**（`--help` 无此参数）→ 发卡片必带 AI 角标，回报必须注明
- `aicard preview` 受组织 scope 限制被拦时，**不要死磕**，改走 `send-a2ui-card --open-dingtalk-id` 直接指定收件人
