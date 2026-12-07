---
title: 技术决策记录
updated: 2026-11-28
sources:
  - engram#2(config/opencode-memory-stack)
  - engram#1(config/engram-mcp-verified)
  - engram#3
  - AGENTS.md
  - references/agent-memory-orchestration.md
---

# 技术决策记录

## 记忆栈选型（2026-11-27 落地）

采用 **engram + EverOS + 外部遗忘脚本** 三层：

- **engram v3.7.2**（MCP，`--tools=agent`）：会话级观察/记忆，SQLite+FTS5 存 `~/.engram/engram.db`。无 TTL，`review_after` 只是复习提醒。
- **EverOS 1.7.1**（本地服务 `127.0.0.1:8000`）：keyword-only BM25 检索，Markdown 落盘 `~/.everos`，无记忆级 TTL。
- **memory-forget.py**：L0–L4 分层 + 衰减打分，负责「遗忘」。当前计划任务为 report-only，观察 4 周后切 `--mode soft`（删 L3/L4）。
- **memory-pages**（本目录）：dream 脚本把高价值记忆蒸馏成活文档，减少全库搜索。

选型原因：用户要求跨会话记忆，同时防止记忆爆炸；engram 管会话观察，EverOS 管语义/情景记忆，遗忘与归档靠外部脚本兜底。

## Hindsight 评估结论

`vectorize-io/hindsight`（约 64k★，"Agent Memory That Learns"）评估后**暂不引入**：现有 engram+EverOS+遗忘栈已覆盖分层记忆与生命周期管理；Hindsight 的差异化在「越用越准」的学习式记忆，若后续召回质量不足或需要经验自动沉淀，再重新评估。候选清单见 `references/agent-memory-orchestration.md`。

## compaction-memory 替代 context-mode（2026-11-27）

在 OpenCode 2.4.2 上自建插件 `compaction.memory`，**不采用第三方 context-mode**：context-mode（34K★）要求 Node >= 24.15，本机 Node 22.23.5 且为 ELv2 授权；OpenCode 2.4.2 原生提供 `session.hook("compaction")` 与 `session.instructions.entry`，无需第三方。默认压缩摘要会丢文件路径、命令、用户约束，故插件在压缩前提取并按 session 累积合并快照（engram#3, 2026-11-27）。

## 写入与召回纪律（2026-11-27）

- mem_save 模板：What / Why / Where / Learned，可选 Confidence / Evidence / Valid until。
- 冲突处理：`mem_judge`/`mem_compare` 判定 related/compatible/scoped/conflicts_with/supersedes，不静默覆盖。
- L0 判定：`type=preference` 或 `scope=global`；topic_key 约定见 preferences.md。
