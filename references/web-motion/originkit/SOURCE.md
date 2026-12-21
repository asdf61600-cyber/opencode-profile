# Originkit

- **名称**: Originkit
- **官网**: https://www.originkit.dev/
- **MCP 服务器**: https://mcp.originkit.dev/mcp （需要 API key，OAuth 元数据见 `.well-known/oauth-protected-resource`）
- **公开 REST 端点**: `https://mcp.originkit.dev/v1/registry`（无需鉴权，全量组件元数据）；`https://mcp.originkit.dev/v1/components/:slug`（需要 `Authorization: Bearer <key>`，返回源码/文档）
- **公开仓库**: https://github.com/vellum-ai/originkit （MIT License）—— 注意：这只是 Originkit 的 **MCP 集成插件**（hooks + tools + skill + component-index.json），**不是组件库本身的源码仓库**；组件库没有公开 repo，官网即唯一分发渠道。
- **归档日期**: 2026-12-08
- **归档人**: OpenCode 子 Agent（web-motion 参考库）

## 形态

- **复制源码**（copy-paste）为主：网页上点复制按钮，代码进项目；也可通过 Framer 或 MCP 获取。
- 技术栈：**React + Next.js App Router 约定（`"use client"`）+ TypeScript**。
- 样式：**inline style**。对已归档的 15 个组件统计，`className=` 出现 **0 次**，没有使用 Tailwind（任务描述里的 Tailwind 假设不成立，如是记录）。
- 组件为单文件，常见零依赖；声明依赖的组件会用到 `three`、`framer-motion`、`motion`、`matter-js` 等（每个组件的依赖在 registry.json 与组件内部注释里）。
- 预览资源托管在 `cdn.originkit.dev`（mp4/poster），未归档。

## 许可（License）

自定义许可，见 `docs/licensing.txt`（官网 /docs/licensing，最后更新 2026-08-19）。要点：

- 免费获得一份**全球、非独占、免版税、永久**许可，用于在自己构建和运营的项目里**使用**组件。
- **不可以**把组件本身再分发或售卖：如果客户最终拿到的是组件的可复用副本（模板、设计文件、starter kit、资产），算分发而不是使用，需要与 Originkit 合作授权。
- 已经合法获得的组件，许可永久有效；后续条款或价格变化不收回。
- 第三方依赖（three、framer-motion 等）遵循各自 license；预览里的字体/图片/图标仅供演示。
- OriginKit 保留库、目录、组件设计、文档、MCP 基础设施和品牌的所有权；你对组件的修改归你。

**不是 MIT / 不是开源库**。本目录仅作本地参考归档，不用于再分发。

## 是否收费

- 组件本身可免费使用；站点提供**三档计划**（含免费档），付费档为 Pro / Ultimate，复制组件、区块、模板各有每日额度（`docs/account-billing.txt`，官网 /docs/account-billing，最后更新 2026-10-23）。
- 免费档也有每日复制上限；Ultimate 无每日上限（有合理使用规则）。
- 通过 MCP 获取的组件与网页复制的许可完全相同。

## robots.txt 内容信号

官网 robots.txt 声明：`Content-Signal: search=yes, ai-train=no, use=reference`。本归档属于 reference 用途（本地参考），未用于训练。

## 归档了什么

| 路径 | 内容 |
| --- | --- |
| `registry.json` | 官方公开 registry 全量元数据（1023 条：名称、分类、描述、标签、依赖、预览地址） |
| `sitemap.xml` | 官方 sitemap（1061 个 URL：组件页、分类页、文档页） |
| `components/*.tsx` | 15 个代表组件源码（从组件页公开内嵌的 RSC payload 提取，原样保存） |
| `docs/licensing.txt` | 许可页正文 |
| `docs/account-billing.txt` | 计费/计划页正文 |
| `repo/` | `vellum-ai/originkit` 浅克隆归档（MIT，已剔除 `.git`；无 node_modules/视频/大二进制） |
| `extract.js` / `extract-text.js` / `analyze.js` / `merge.js` / `fetch-pages.ps1` | 提取与分析工具，便于日后更新 |

**排除**：`.git`、`node_modules`、预览视频（mp4 全部在 CDN）、poster 图片、大于 1MB 的二进制。

## 提取方法

1. 组件页是 Next.js 客户端渲染，但源码以 RSC flight 的 `T`（text）行内嵌在 HTML 的 `self.__next_f.push` 载荷中。
2. `extract.js` 解码所有 flight 载荷，找到包含 `use client` 标记的 `T` 行，按声明的 UTF-8 字节长度精确截取。
3. 已验证每份文件以 `"use client"` 开头且以完整组件结尾。

## 已知限制

- registry 与 sitemap 有**过期条目**：`hexagon-hyperspace` 在 registry 中仍存在，但组件页返回 404 且无源码。
- 组件源码 API（`/v1/components/:slug`）需要 API key，本归档没有 key，源码全部来自网页公开载荷。
- 未在浏览器/Remotion 中实际渲染验证（见 INDEX.md 的 Remotion 一节，难度判断基于代码阅读）。
- 站点改版可能改变 payload 结构，提取脚本需要相应调整。
