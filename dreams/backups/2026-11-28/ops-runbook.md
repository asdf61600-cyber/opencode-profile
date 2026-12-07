---
title: 记忆运维 Runbook
updated: 2026-11-27
sources:
  - ~/.opencode/bin/memory-forget.py
  - ~/.opencode/bin/memory-forget-weekly.ps1
  - ~/.opencode/bin/memory-forget-monthly.ps1
  - ~/.opencode/bin/memory-backup.ps1
  - ~/.opencode/bin/memory-pages-dream.py
---

# 记忆运维 Runbook

## 脚本一览（`~/.opencode/bin/`）

| 脚本 | 作用 |
| --- | --- |
| `memory-backup.ps1` | 归档 engram JSON 导出 + DB 快照到 `~/.memory-archive` |
| `memory-forget.py` | 遗忘引擎：`--mode report`（默认，只报告）/ `--mode soft`（删 L3/L4）/ `--mode hard`（删 deleted_at>90d 的 L3/L4） |
| `memory-forget-weekly.ps1` | 周任务：backup → forget report → **dream（memory-pages）** |
| `memory-forget-monthly.ps1` | 月任务：EverOS flush → everos 归档 → backup → forget report |
| `memory-pages-dream.py` | 记忆蒸馏：engram(RO)+EverOS Markdown → `memory-pages/digest-*.md` + `index.md`；`--mode apply`（默认）/ `--mode report` |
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

## 注意

- `engram.db` 只读访问用 `file:...?mode=ro` URI；不要直接写。
- EverOS 服务 `127.0.0.1:8000` 不要停；`/health` 应返回 `status: ok`。
