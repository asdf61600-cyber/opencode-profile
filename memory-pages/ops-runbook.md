---
title: 记忆运维 Runbook
updated: 2026-11-28
sources:
  - ~/.opencode/bin/memory-forget.py
  - ~/.opencode/bin/memory-forget-weekly.ps1
  - ~/.opencode/bin/memory-forget-monthly.ps1
  - ~/.opencode/bin/memory-backup.ps1
  - ~/.opencode/bin/memory-pages-dream.py
  - ~/.opencode/bin/memory-dream.py
  - ~/.opencode/bin/memory-dream-nightly.ps1
  - everos:af_20261127_00000015
  - everos:af_20261127_00000016
  - everos:af_20261127_00000017
---

# 记忆运维 Runbook

## 工具调用避坑（2026-12-02 体检）
- 详细清单：`~/.opencode/bin/tool-inventory.md`（全部工具实测状态）
- 速查卡：`~/.opencode/bin/tool-gotchas.md`（调用前看一眼）
- 四条铁律：
  1. opencode-cli api 传中文 JSON → 必须走 .cmd 文件，不能直接 PowerShell 传参
  2. api 的 JSON 输出 → 先重定向到文件再用 UTF8 读回解析，不要管道直连 ConvertFrom-Json
  3. Code Mode 无 child_process/fs/AbortSignal/setTimeout → 进程和文件操作走 shell 工具
  4. automation 定时任务 → 用 action.type="shell"+.cmd，不用 code；session 必须同项目

## 脚本一览（`~/.opencode/bin/`）

| 脚本 | 作用 |
| --- | --- |
| `memory-backup.ps1` | 归档 engram JSON 导出 + DB 快照到 `~/.memory-archive` |
| `memory-forget.py` | 遗忘引擎：`--mode report`（默认，只报告）/ `--mode soft`（删 L3/L4）/ `--mode hard`（删 deleted_at>90d 的 L3/L4） |
| `memory-forget-weekly.ps1` | 周任务：backup → forget report → **dream（memory-pages）** |
| `memory-forget-monthly.ps1` | 月任务：EverOS flush → everos 归档 → backup → forget report |
| `memory-pages-dream.py` | 记忆蒸馏：engram(RO)+EverOS Markdown → `memory-pages/digest-*.md` + `index.md`；`--mode apply`（默认）/ `--mode report` |
| `memory-dream.py` | **夜间 LLM 整合**（Auto Dream 四阶段）：合并/提炼/更新白名单 5 页，生成梦境日志与待确认提案；只读记忆库；`--mode apply`（默认）/ `--mode report` / `--force`；退出码 0 正常/跳过、2 网关失败、3 JSON 解析失败、4 页面校验失败 |
| `memory-dream-nightly.ps1` | 计划任务入口：跑 `memory-dream.py --mode apply`，日志写 `dreams/runs/<stamp>.log` |
| `memory-keep.json` | L0 永不删除清单（ids/topic_keys/keywords/entries） |

## 分层与打分（memory-forget.py）

- L0：`type=preference` 或 `scope=global` → 永不自动删；keep 清单额外保护。
- L1：architecture/decision/policy；L2：bugfix/pattern/discovery/config/learning；L3：session_summary/manual；L4：tool_use/file_read/command/search。
- 衰减：`s = 0.45·2^(-age/TAU) + 0.35·PRIOR + 0.20·usage`，TAU/PRIOR 见脚本常量。
- soft 阈值：L4>30 天、L3>180 天；hard：deleted_at>90 天。

## report → soft 切换方法

1. 观察 weekly report 的 candidates 至少 4 周，确认无误删风险。
2. 编辑 `memory-forget-weekly.ps1`（及 monthly），把 `--mode report` 改为 `--mode soft`。
3. 首次 soft 前确认 `~/.memory-archive` 有最近备份；失败只记日志不中断。

## 回滚

- **forget 误删**：从 `~/.memory-archive/engram/` 找最近备份恢复 DB/JSON；删除前必须先备份（weekly/monthly 已内置）。
- **keep 清单误伤**：keep.json 坏文件会让脚本中止（宁可停也不裸奔）；修复 JSON 后重跑。
- **dream 产物异常**：pages 是派生物，删掉 `digest-*.md`/`index.md` 重跑 dream 即可；手写页不受影响。
- **EverOS flush 失败**：monthly 中 flush 失败只是 WARN，不阻塞其余步骤。
- **dream 改错页**：`dreams/backups/<date>/<page>.md` 是改前内容（字节级），直接复制回 `memory-pages/` 即可；同日多次运行会把上一版备份留成 `<page>.HHMMSS.md`。
- **dream 要删/改记忆**：脚本只写 `dreams/proposals-<date>.json`，不执行；确认后手工调用 engram / EverOS 工具处理。

## 夜间 Dream（MemoryDream-Nightly）

- 计划任务：每天 03:30，`/RL LIMITED`，调用 `memory-dream-nightly.ps1`。
- 门槛：距上次 dream >= 20h 且新增记忆（engram 新 observations + EverOS 新条目）>= 5；不满足直接退出 0，不写任何文件。
- 产物：`dreams/inbox-<date>.md`（<40KB）、`dreams/<date>.md`（梦境日志）、`dreams/proposals-<date>.json`、`dreams/backups/<date>/`、`dreams/state.json`。
- 边界：engram `mode=ro` + `PRAGMA query_only=1`；只改白名单 5 页；`index.md` 由脚本机械重建；单页 >16KB 拒绝写入并保留旧页。

## 注意

- `engram.db` 只读访问用 `file:...?mode=ro` URI；不要直接写。
- EverOS 服务 `127.0.0.1:8000` 不要停；`/health` 应返回 `status: ok`。
- **Dream 日期解析器已打补丁**（2026-11-27）：Dream 输出的 EverOS 日期曾显示为问号且夹带 HTML 注释，已对解析器做最小修复并复验（6 条日期、0 条注释、py_compile 通过）；后续若日期再变问号，先查该解析器而非改其他部分（everos:af_20261127_00000015, everos:af_20261127_00000016, everos:af_20261127_00000017, 2026-11-27）。
