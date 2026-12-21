# Magic UI — 来源档案

## 基本信息

| 项 | 值 |
|---|---|
| 名称 | Magic UI |
| 官方站点 | https://magicui.design/ |
| 公开仓库 | https://github.com/magicuidesign/magicui |
| 组织主页 | https://github.com/magicuidesign |
| License | MIT（Copyright (c) Magic UI） |
| 形态 | shadcn 风格 registry（`registry.json` + 复制源码），不是 npm 包 |
| 安装方式 | `npx shadcn@latest add @magicui/<component>`，或手动复制 `registry/magicui/*.tsx` |
| 定位 | UI Library for Design Engineers，面向落地页/营销页的动画组件与特效 |

## 仓库快照（采集于 2026-12-08）

| 指标 | 值 | 来源 |
|---|---|---|
| Stars | 24,079 | `gh api repos/magicuidesign/magicui` |
| Forks | 1,351 | 同上 |
| Open issues | 13 | 同上 |
| 最近 push | 2026-12-07T15:18:21Z | 同上 |
| 默认分支 | `main` | 同上 |
| 仓库体积 | ~84.5 MB（含演示资源） | 同上 |
| Topics | components, framer-motion, nextjs, react, shadcn-ui, tailwindcss, typescript | 同上 |

> star 数会变，上表是采集时刻的值，不是永久事实。

## 技术栈（克隆仓库 `apps/www/package.json`）

- React 19.3.1、Next.js 16.x、Tailwind CSS 4.x
- 动效库：`motion` ^12.23.12（framer-motion 的继任包，import 路径为 `motion/react`）
- 图标：`lucide-react`、`@radix-ui/react-icons`、`@tabler/icons-react`
- 组件元数据：仓库根 `registry.json`（258 个条目，其中 79 个是 `registry:ui` 组件，其余为 demo/示例/样式）

## 归档方式

- 2026-12-08 用 `git clone --depth 1`（shallow）克隆 `main` 到临时目录，再**选择性复制**文本文件到本目录。
- 只归档：组件源码、组件文档、`registry.json`、README、LICENSE、`cn` 工具函数。
- **未归档（有意剔除）**：`.git`、`node_modules`、`pnpm-lock.yaml`（约数 MB）、站点应用其余代码、`apps/www/public` 下的演示视频/图片等二进制素材、任何 >1MB 的二进制。
- 文档里引用的演示视频是 `cdn.magicui.design` 外链，未下载。

## 证据等级

- **跑过**：`gh api` 元数据查询、`git clone`、文件复制与体积统计。
- **看过**：`registry.json`、组件源码 import 行、文档 MDX、README、LICENSE。
- **推测**：无关键结论依赖推测；整体体积 706 KB 为实测。
