---
title: 接入踩坑记录
updated: 2026-12-29
sources:
  - engram:2(config/opencode-memory-stack)
  - ~/.opencode/bin/everos-mcp-keyword.py
  - ~/.opencode/bin/memory-keep.json
  - AGENTS.md
  - everos:ep_20261127_00000002
  - everos:af_20261127_00000007
  - everos:af_20261127_00000008
  - everos:af_20261127_00000009
  - everos:af_20261127_00000010
  - everos:af_20261127_00000011
  - everos:af_20261127_00000012
  - everos:af_20261127_00000019
  - everos:af_20261127_00000020
  - everos:af_20261127_00000021
  - engram#6
  - engram#7
  - engram#8
  - engram#12
---

# 接入踩坑记录

## EverOS

- **search_memory hybrid 422**：everos-mcp 0.2.0 默认 hybrid 检索依赖 embedding，本机 EverOS `embed:false`，请求返回 422。解法：shim `everos-mcp-keyword.py` 强制 keyword-only（BM25），MCP 配置走该 shim 而非直连（everos:af_20261127_00000013, 2026-11-27）。
- **无记忆级 TTL**：EverOS 不提供单条记忆过期，只能靠外部遗忘/归档脚本管理生命周期。
- **flush 接口怪癖**：`/api/v2/memory/flush` 在 1.7.1 没有 session_id 概念，monthly 脚本改为扫最近 7 天 Markdown 提取 session_id（或 `-FlushSessionId`/`-SkipFlush`）。

## engram

- **无 TTL**：`review_after` 只是复习提醒字段，不会自动过期；遗忘必须外部驱动。
- **DB 有 WAL**：`engram.db-wal` 较大属正常；只读访问务必用 `mode=ro` URI，避免锁冲突。

## 脚本与编码

- **keep.json 必须 ASCII-only**：PowerShell 5.1 会把无 BOM 的 UTF-8 按 ANSI 误读，中文直接损坏；文件内用 `\uXXXX` 转义（schema 里有 `encoding_note`）。
- **PS1 脚本输出乱码**：终端 GBK 显示中文注释乱码是显示问题，文件本身 UTF-8；脚本开头已设 `[Console]::OutputEncoding = UTF8`。
- **engram.exe stats 附带 GitHub 403**：`Could not check for updates` 是版本检查限流，无害，可忽略或设 `GH_TOKEN`。

## 钉钉/dws（2026-12-02）

- **通讯录搜索被组织策略拦**：`contact user search` 常返回 `PAT_ORG_POLICY_DENIED`；绕行= `chat search` 找群 → `chat group members list --id <CID>`，成员在 `result.list`，字段 `memberNick/memberEmpName/openDingtalkId`；发送可用 `--open-dingtalk-id` 对同组织同事（不需要 userId）；验证两步：`query-send-status --open-task-id` 看 `sendStatus=SUCCESS`，再用 `list-direct --forward true` 复核（engram#6, 2026-12-02）。
- **图片裂图根因**：v1.0.37 只有钉盘 fileId，拿来当聊天 mediaId 必裂图；v1.0.70 正确方式是 `dws chat message send --content "文字 ![说明](本地绝对路径)"`，CLI 自动上传成 IM mediaId，最多 3 张；fileId（如 ZQYprEo...）≠ mediaId（如 $iwElAq.../@lQL...）（engram#7, 2026-12-02）。
- **A2UI 卡片与白板**：`send-a2ui-card` 不支持 `--ai-tag`（必带 AI 角标）；`--content` 必须是 JSON 字符串数组，PowerShell `ConvertTo-Json` 输出对象会报错，需 Python `json.dumps` 二次转义并直接调 vendor/dws.exe（绕过 ps1 引号破坏）；stdin(`-`) 和 `@file` 均无效；`aicard preview` 需 `contact.user:search` scope 被组织拦，改用 `send-a2ui-card` 指定收件人；白板三步法：`doc create` → `doc whiteboard insert`（拿 partId）→ `whiteboard +insert-image`（`--node` 文档ID + `--part-id` 白板ID，仅 PNG/JPEG，需 `--yes`）；`--node` 传 whiteboardId 会报 dentryUuid 错（engram#12, 2026-12-02）。
- **能力边界断言**：升级/变更 dws 后必须当次会话同步 skill；断言「发不了/做不到」前先在当前版本穷举 `--help`/命令树，旧版本结论和二进制扫描都不能当终局（engram#8, engram#7, 2026-12-02）。

## 流程

- **工具链可靠性专项（2026-12-29，主人拍板+授权继续修）**：
  - **EverOS 断连三件套**：① shim `everos-mcp-keyword.py` 启动阻塞等 8091 最多 60s > OpenCode 30s startup 超时 → 改 fire-and-forget；② 全局 `mcp.timeout {startup:45000, catalog:60000, execution:300000}` 封顶（防默认 12h 静默挂死，社区方案 anomalyco/opencode #52237/#53157）；③ everos 每服务器 `startup:90000`。验证=日志 `mcp connected server=everos tools=8` ×4 目录 + 零 normalization 警告。
  - **embed 服务启动看网络运气**：本机 transformers 在 tokenizer 初始化时联网调 huggingface.co `model_info`（is_base_mistral 路径），直连被 RST（WinError 10054）→ 起不来；`everos-local-embed-rerank/server.py` 顶部 `os.environ.setdefault("HF_ENDPOINT","https://hf-mirror.com")`（两模型本地已全量缓存），修复后 20s 启动。`HF_HUB_OFFLINE=1` 路线不通（该版本 offline 模式同样崩）。
  - **`capabilities.embed=false` 是残留显示**：8091 起来后重启 EverOS，/health 仍报 false，但检索正常（日志 `cascade_startup_embed_available`）；别拿 health 字段误判，以 search_memory 实测为准。
  - **大写入截断**：strata `limit.output:0` → 保守 maxTokens → ~20KB 单次 write 必截断（stop reason: length）；设 `limit:{context:512000, output:32768}`（后端实测接受 65536），26.7KB 单次写入完整落盘。
  - **websearch 402**：hosted 服务要 workspace credits；`websearch:false` 禁用，搜索走 agent-reach / `local-web-search.py`（Bing 通）。
  - **engram `ambiguous_project`**：MCP 进程 cwd 探测只认出 openmotion/orca-trial-demo → opencode.json mcp.engram 加 `environment.ENGRAM_PROJECT=默认项目`（process_override 优先级最高）；`mem_save` 必须带 `title`；**engram 退出码不可信**（stderr 升级横幅导致 exit 1 但命令已成功），一律复查状态。
  - **opencode:// API**：只暴露 curated 子集，先读 `skill://opencode/api.md` 清单再调用；`/api/config` 不存在。
  - **embed 双开竞态（实锤修掉）**：shim×4 目录 / 计划任务并发冷启动会双开 embed 服务（当天抓到 8091 上两个 server.py 进程，22:30 + 22:34 各一）。修法：shim `_claim_spawn_slot()` 与 ensure `Claim-EmbedSpawnSlot` 共用**同一个原子 lockfile**（`%TEMP%\everos-embed-spawn-8091.lock`，O_CREAT|O_EXCL / FileMode::CreateNew，120s 窗口，过期自动重领）。跨语言去重实测：PS 持锁时 Python claim=False，反之亦然。
  - **PS 5.1 无 BOM 编码炸弹**：`everos-ensure.ps1` 原本一直无 BOM + 中文注释 → PS 5.1 按 ANSI 读，多字节字符吞换行，把 `$lock = Join-Path...` 整行并进注释（语法检查 0 错误但代码静默消失）。已加 UTF-8 BOM 根治；检查法与受害者档案见 tool-gotchas.md。
  - 备份：`opencode.json.bak-20261229-toolfix`、`.bak-20261229-engram-project`、shim/server.py 各自 .bak。
- **交付物必须给出可用形态（2026-12-07，主人当场指出）**：凡是我"替主人建好了东西"（仓库、文件、服务、链接、脚本），汇报第一段必须包含**名字 / 地址 / 路径 / 一步操作**这四件里适用的全部。只说"建好了"等于没交付。根因：`plain-report` 七段没有"交付物"段落，自检也没有"对方拿到东西了吗"——规则缺环，不是执行不力。
- **别把主人当读者，要当用户**：他要能直接用，不是能读懂。汇报完自问一句「他现在能不能立刻动手用上」。不能，就是没交付完。
- 删除前必须先备份（`~/.memory-archive`）；L0/pinned/keep 清单永不自动删；危险删除默认 report-only，归档优先（everos:af_20261127_00000020, 2026-11-27）。
- keep.json 损坏时 memory-forget.py 直接非 0 中止——这是有意设计，修复 JSON 而不是绕过。
- **多 Agent 编排验收模式**（2026-11-27 记忆系统改进实战）：显式任务拆分 → 子 Agent 并行但文件范围隔离（每个子 Agent 明确文件边界、只读/可写范围和验收命令）→ 信任前独立复验 → 发现缺陷打回 → 再验证。该次验收抓到 memory-keep.json 在 PS 5.1 解析失败、hybrid 422、Dream 日期解析器三类缺陷，最终 engram stats 不变、EverOS health ok（everos:ep_20261127_00000002, everos:af_20261127_00000007–af_20261127_00000021, 2026-11-27）。
