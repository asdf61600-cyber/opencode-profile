# 重复错误检查器（2026-12-30 会话实测清单）

## 错误 1：单次工具调用参数过长被截断
- 现象：write/edit/execute 的 content/command 超 ~2KB 被截断（stop reason: length）
- 规则：**写文件一律分块**——先写骨架（空 components/connections），再逐块 edit 补内容；每块 < 1.5KB
- 检查：写完跑 `Get-Item <file> | Select Length` 对比预期；JSON 用 `ConvertFrom-Json` 验证完整性

## 错误 2：engram mem_save 缺 title
- 现象：`Invalid arguments: title: Missing key`
- 规则：mem_save 必传 title + topic_key + type + content；中文查询用中文关键词版内容

## 错误 3：execute 里用 setTimeout
- 现象：`ReferenceError: Unknown identifier 'setTimeout'`
- 规则：Code Mode 无 timers，等待用 `tools.browser.wait({ delayMs })` 或分两次调用

## 错误 4：浏览器读工作区外/隐藏目录文件
- 现象：`browser.preview_unavailable`（.archify 隐藏目录读不了）
- 规则：给主人看的文件放工作区根目录或普通子目录，不放隐藏目录

## 错误 5：Windows 路径链接打不开
- 现象：Markdown 链接用 `C:\...` 浏览器报 ERR_UNKNOWN_URL_SCHEME
- 规则：给主人的链接用浏览器工具打开，或 file:/// 格式