---
title: Memory Pages 体系说明
updated: 2026-11-28
sources:
  - AGENTS.md
  - ~/.opencode/bin/memory-forget.py
  - ~/.opencode/bin/memory-pages-dream.py
  - ~/.opencode/bin/memory-dream.py
---

# Memory Pages

本目录是「活文档」层：把高价值、跨会话稳定的记忆蒸馏成少量 Markdown 页，供 agent 优先阅读，减少每次全库搜索。

## 分层定位

- **L0 手写页**（本目录顶层固定页）：由人/agent 按需维护，事实稳定、篇幅短。
- **L1 自动 digest**：`memory-pages-dream.py` 定期生成的 `digest-<yyyyMM>.md`，从 engram + EverOS 抽取 top 记忆，每条带来源 ID 和日期。
- **夜间 Dream**：`memory-dream.py` 每天 03:30（计划任务 `MemoryDream-Nightly`）用 LLM 做四阶段整合（Orient → Gather → Consolidate → Prune & Index），把新记忆合并进白名单 5 页；产物在 `~/.config/opencode/dreams/`（inbox / 梦境日志 / 提案 / 备份 / state）。删除或取代记忆只写成提案，不执行。
- **索引**：`index.md` 列出所有页 + 最近更新时间 + 来源数，由脚本机械维护。

## 固定页面

| 页面 | 内容 |
| --- | --- |
| `preferences.md` | 称呼、语言、沟通与决策偏好 |
| `environment.md` | 硬件/系统/网关/模型/配置位置 |
| `decisions.md` | 已做出的技术选型与评估结论 |
| `ops-runbook.md` | 记忆运维脚本、计划任务、回滚方法 |
| `lessons.md` | 接入踩坑与注意事项 |

## 更新规则

- **手写页**：事实变化时直接改；每次改动更新 frontmatter 的 `updated`。
- **digest/index**：只由 `memory-pages-dream.py` 写，不要手改；它只写本目录，绝不动记忆库。
- **冲突**：手写页与 digest 矛盾时，以手写页为准，并把矛盾记入 `lessons.md` 或修正来源记忆。
- dream 默认 `--mode apply`（写 pages 是安全派生产物）；`--mode report` 只打印将写哪些文件。
