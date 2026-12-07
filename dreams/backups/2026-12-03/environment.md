---
title: 环境与配置位置
updated: 2026-11-28
sources:
  - AGENTS.md
  - opencode.json
  - engram:2(config/opencode-memory-stack)
  - engram#3
---

# 环境与配置位置

## 系统

- Windows，终端 PowerShell；路径用 Windows 风格，命令优先给 PowerShell 版本。
- Python 3.12.5；Node 22.23.5（context-mode 要求 Node >= 24.15，故未采用，见 decisions.md）。
- 本机常驻 Adobe Photoshop（做图片/设计稿处理；遇到过 Montserrat 缺失字体问题）。

## 本地 AI 网关 magpie

- OpenAI 兼容网关：`http://127.0.0.1:3425/v1`，回环请求密钥任意（配置里用 `magpie`）。
- 默认模型：`magpie/group/never-stuck`（provider `magpie`，网关内模型 ID `group/never-stuck`）。
- provider 配置在 `~/.config/opencode/opencode.json`；模型目录插件 `~/.config/opencode/plugins/magpie-models.js`。

## OpenCode 配置位置

- 主配置：`C:\Users\Administrator\.config\opencode\opencode.json`（providers/mcp/servers）。
- 长期记忆文件：`C:\Users\Administrator\.config\opencode\AGENTS.md`（每会话自动加载）。
- 自定义命令：`~/.config/opencode/commands/`（如 `memory-reflect.md`）。
- 外部知识库：`~/.config/opencode/references/agent-memory-orchestration.md`（269 个记忆/编排仓库 + 精选）。
- 备份：`opencode.json.bak-*` / `service.json` 同目录。

## 记忆栈组件位置

- engram：`~/.opencode/bin/engram.exe`，DB `~/.engram/engram.db`（SQLite+FTS5）。
- EverOS：服务 `http://127.0.0.1:8000`，Markdown 在 `~/.everos`。
- 运维脚本：`~/.opencode/bin/memory-*.py/.ps1`，keep 清单 `memory-keep.json`。
- 归档：`~/.memory-archive`；遗忘计划任务 `MemoryForget-Weekly/Monthly`。
- 本页体系：`~/.config/opencode/memory-pages/`。

## compaction-memory 插件（2026-11-27 起）

- 插件：`C:\Users\Administrator\.config\opencode\plugins\compaction-memory.js`（OpenCode 自动发现，无需写 opencode.json）。
- 快照：`C:\Users\Administrator\.config\opencode\compaction-snapshots\<session>.md` 与 `.json`；同目录 `status.json`（`ok:true` = hook 已注册）。
- 作用：压缩前提取文件路径、目录、工具调用、用户指令并按 session 累积合并，避免默认压缩摘要丢失关键信息（engram#3, 2026-11-27）。
