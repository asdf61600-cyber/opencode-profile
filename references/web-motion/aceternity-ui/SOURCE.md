# SOURCE.md — Aceternity UI

抓取日期：2026-12-08。所有数字都是当次现场核实的快照，之后会变。

## 1. 官方地址（已核实）

| 项目 | 地址 | 核实方式 |
| --- | --- | --- |
| 官网 / 文档 | <https://ui.aceternity.com/> | 打开页面（看过） |
| 公司/工作室 | <https://www.aceternity.com/> | 页脚链接（看过） |
| 官方 GitHub 组织 | <https://github.com/aceternity> | GitHub 页面 + `gh` 查询（跑过） |
| 官方 registry | `https://ui.aceternity.com/registry/{name}.json` | 官方安装文档 + 实际下载 200（跑过） |
| 官方索引 | <https://ui.aceternity.com/registry/index.json> | 下载 132 KB JSON（跑过） |
| AI 文档 | <https://ui.aceternity.com/llms.txt>、`llms-full.txt` | 下载（跑过） |
| 组件 JSON API | <https://ui.aceternity.com/api/components> | 下载 64 KB JSON（跑过） |

作者：Manu Arora（X: [@mannupaaji](https://twitter.com/mannupaaji)，产品号 [@aceternitylabs](https://x.com/aceternitylabs)）。公司：Aceternity Labs LLC。

## 2. 有没有公开源码仓库？

**结论：官方没有公开 Aceternity UI 组件库的源码仓库。**（跑过：`gh repo list aceternity` 与 GitHub 组织页）

官方组织 `aceternity` 只有 3 个仓库：

| 仓库 | 真实 star | Fork | License | 最近 push | 状态 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| [aceternity/saasternity](https://github.com/aceternity/saasternity) | 109 | 23 | 无 | 2024-08-24 | 公开 | 用 Aceternity UI 搭的 SaaS 模板 |
| [aceternity/nextjs-boilerplate](https://github.com/aceternity/nextjs-boilerplate) | 32 | 9 | 无 | 2024-07-22 | 已归档 | 旧 Next.js 模板 |
| [aceternity/vibrant-plugin](https://github.com/aceternity/vibrant-plugin) | 1 | 1 | MIT | 2026-11-17 | 公开 | 设计灵感 / MCP 插件，不是 UI 库 |

注意：官方 `/api/components` 的 `meta.github` 字段写着 `https://github.com/aceternity/ui`，但该地址 **404**（看过）。这是过期/占位链接，不要当作真实仓库。

### 同名/冒名仓库提醒

- 搜索 GitHub 会看到大量 `aceternity` 相关仓库（作品集、模板、MCP、Svelte 移植等），**没有一个是官方组件库源码**。
- 第三方 MCP 示例：[rudra016/aceternityui-mcp](https://github.com/rudra016/aceternityui-mcp)（27 star，MIT，社区项目）。
- 作者个人账号下的历史仓库 [manuarora700/ui.aceternity](https://github.com/manuarora700/ui.aceternity)（54 star，无 License，最近 push 2024-01-27）是旧站点快照，不是当前组件库；本归档只把它当历史参考（见第 5 节）。

## 3. 形态：复制源码 + shadcn CLI

官方（安装页，看过）说明：

- 不是 npm 组件包，而是 **copy-paste 源码**；每个组件页展示完整源码。
- 也支持 **shadcn registry**：在 `components.json` 里加
  `"@aceternity": "https://ui.aceternity.com/registry/{name}.json"`，
  然后 `npx shadcn@latest add @aceternity/bento-grid`。
- 支持 shadcn MCP server（`npx shadcn@latest mcp init --client claude`），让 agent 搜索/读取/安装组件。
- 要求：React 19 + React 框架（Next.js / TanStack Start / Vite / React Router），Tailwind CSS v4，TypeScript 推荐。
- 动画库用 **`motion`**（Framer Motion 的新名字），代码里 `import ... from "motion/react"`。
- Pro 组件/blocks/pages 需要 All-Access + `ACETERNITY_PRO_TOKEN`；免费组件无需账号。

## 4. License（重要）

License 页面（<https://ui.aceternity.com/licence>，看过）是 **Aceternity 自制许可，不是 MIT/开源许可**：

- 允许：用于无限个最终产品（个人或客户）；修改、组合；多项目复用；最终产品可分发/出售。
- 禁止：把组件源码当源码再分发；在 marketplace 上转售；做成主题/模板出售。
- Pro 内容需要付费 All-Access 许可。
- 官方 GitHub 上别的仓库各有自己的 License（见上表），与组件库无关。

**对本归档的含义：** 这是给本机 agent 参考用的内部资料，**不要提交到公开仓库、不要再发布**。

## 5. 本归档怎么来的

1. 用官方 registry 逐个下载 15 个代表组件的 JSON 与 demo JSON（`fetch-registry.ps1`，跑过）。
2. 从 registry JSON 的 `files[].content` 还原 `.tsx` 源码；demo 代码单独存。
3. 从组件页 HTML 提取标题、描述、Props 表与 Tailwind CSS 片段（`extract-docs.ps1`，跑过）。
4. 浅克隆 `manuarora700/ui.aceternity` 历史仓库并删除 `.git`（跑过）。该仓库 19 个文件约 209 KB，只有一个 Aceternity 组件 `Tooltip.tsx`，不含 node_modules/视频/大二进制。

未做的事：没有克隆任何第三方镜像；没有下载演示视频；没有安装 npm 依赖；没有在 Remotion 里实际运行过任何组件（适配结论属于推测，见 INDEX.md）。

## 6. 证据分级

- **跑过**：下载 registry、`gh` 查 star/push、克隆仓库、统计文件数与体积。
- **看过**：官网页面、License 文案、GitHub 组织页、registry JSON 内容。
- **推测**：Remotion 适配难度、哪些组件最适合视频（基于源码结构的判断，未实测）。
