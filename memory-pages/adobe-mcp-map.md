# Adobe 系列 MCP 映射表（2026-12-31 实测）

> 用途：遇到 Adobe 软件相关任务时，先按本表判断要不要提醒主人安装对应 MCP。
> **规则（主人明确要求）**：除已装的 Photoshop 与 Illustrator 外，其余 MCP **不要擅自安装**；任务命中时先用一句话提醒并征求是否安装，主人点头才装。

## 已安装（本机 opencode.json）

| 软件 | MCP | 状态 |
|---|---|---|
| Photoshop | `@alisaitteke/photoshop-mcp`（v1.9.0，144 工具，1293★） | ✅ 已装且实测可用，配套技能 `photoshop-batch-psd-text-edit` |
| Illustrator | `ie3jp/illustrator-mcp-server`（npm `illustrator-mcp-server@latest`，304★，66 工具） | ✅ 配置已写入（2026-12-31）；本机尚未安装 Illustrator，Windows COM 桥未经真机实测 |

## 未安装（按需提醒，不要自动装）

| 触发任务 | 推荐项目 | Stars | 最近推送 | 备注 |
|---|---|---:|---|---|
| After Effects 动效/合成 | `DaxPerera/after-effects-mcp` | 1484 | 2026-04-01 | ExtendScript；更新偏旧，先试连通 |
| After Effects 原子撤销/单帧渲染 | `kumoproductions/mcp-aftereffects` | 281 | 2026-12-16 | TypeScript + 文件 IPC |
| Premiere Pro 剪辑 | `leancoderkavy/premiere-pro-mcp` | 716 | 2026-12-27 | 本地 CEP 桥 |
| Lightroom Classic 调图 | `Automaat/lightroom-mcp` | 334 | 2026-12-29 | Lua 插件桥 |
| 一次覆盖五款 Adobe | `zachshallbetter/adobe-mcp`（Creative MCP） | 74 | 2026-12-28 | 约 1198 工具，star 少需小范围试 |
| 跨应用工作流 + 自学习 | `AJSMonty/adobe-mcp` | 28 | 2026-12-17 | AE/PS/AI/PR/Character Animator |

## 提醒话术模板

「这个任务适合用 X（对应软件 MCP），目前没装。要不要我现在加进配置？」
主人点头 → 按 `opencode.json` 的 `mcp.servers` 追加对应 `npx` 命令并测连通；主人不点头 → 用现有工具或手工方式继续。

## 通用坑

- 都是「本地 MCP + 桥接 ExtendScript / COM / CEP / UXP / Lua」，前提是本机装并开着对应 Adobe 软件。
- 别一次挂多个同软件 MCP，工具名会冲突。
- 完整清单文件：`C:\Users\Administrator\Desktop\Adobe全家桶MCP主流清单.md`（本机文件，不入库）。
