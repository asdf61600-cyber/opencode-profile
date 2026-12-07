---
title: 技术决策记录
updated: 2026-12-03
sources:
  - engram#2(config/opencode-memory-stack)
  - engram#1(config/engram-mcp-verified)
  - engram#3
  - AGENTS.md
  - references/agent-memory-orchestration.md
  - engram#5
  - engram#7
  - engram#11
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

## 钉钉自动回复方案 B/C（2026-12-02 记录，未启用）

主人 2026-12-02 要求先记住两个「监控钉钉消息并代理回复」方案，后面有需要再实现；当前不实施（engram#11, 2026-12-02）。

- **方案 B（人在环，推荐）**：`dws event consume`（Stream 长连接，NDJSON）→ 过滤白名单 → `list-direct` 拉上下文 → LLM 生成 2-3 个候选 → 推给主人确认 → 主人说「发1」→ `chat message send --ai-tag=false`。出错在主人看到之前，影响低，几乎零失控风险。
- **方案 C（全自动）**：同技术栈但去掉确认门直接发；必须额外加严格触发判断、并发队列、冷却期（同会话 60 秒最多 1 条）、幂等（按 openMessageId 去重）、硬编码黑名单（老板/客户/敏感词）、失败自动重试+日志面板、发送后 60 秒内可 recall 回滚、主人随时喊停。
- 技术栈约 80% 复用；做完 B 升级 C 只差「去确认门 + 加防护」。启用时建议建 skill `dingtalk-auto-reply`（engram#11, 2026-12-02）。

## dws v1.0.70 与 dingtalk-send 重写（2026-12-02）

从 v1.0.37 升级到 v1.0.70（`npm install -g dingtalk-workspace-cli`）并重写 `dingtalk-send` skill：旧版无法发图片（只有钉盘 fileId，当 mediaId 用会裂图），v1.0.65 才新增「图文消息一条发」；新版图片用 `dws chat message send --content "文字 ![说明](本地绝对路径)"` 自动上传成 IM mediaId，最多 3 张；钉盘 fileId 与聊天 mediaId 混用必裂图（engram#7, engram#6, 2026-12-02）。

## ai-prototype-pipeline skill 落地（2026-12-02）

把博主 12 步 AI 原型提示词流水线落地为 OpenCode skill + `/prototype` 命令：关键演进是 Figma 原型改为可点 HTML（`lo-fi/` 灰阶、`hi-fi/` 高保真）、阶段 E/I 用 reviewer 子代理独立评审、产物落盘抗压缩、评审通过后才接 spec-driven-development 进编码（engram#5, 2026-12-02）。
