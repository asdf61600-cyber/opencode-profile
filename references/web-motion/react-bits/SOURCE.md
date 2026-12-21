# React Bits — 来源与归档说明

> 归档日期：2026-12-08 · 归档者：OpenCode 子 Agent · 用途：web-motion 参考库（Remotion 帧驱动适配）

## 基本信息

| 项 | 值 |
|---|---|
| 官网 | https://reactbits.dev |
| 仓库 | https://github.com/DavidHDev/react-bits |
| Star | **53,727**（2026-12-08 查证：GitHub 仓库页显示 53.7k，`gh api` 返回 53727） |
| License | **MIT + Commons Clause**（见 `upstream/LICENSE.md`；GitHub API 的 SPDX 显示 NOASSERTION，因为是自定义组合） |
| 最近 push | 2026-12-06T21:38:46Z |
| 归档 commit | `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`（main 分支，2026-12-06T23:38:40+02:00，"clean up dead code, fix layout issues"） |
| 形态 | **源码型 React 组件库 + 注册表（registry）**：组件以源码分发，可用 shadcn / jsrepo CLI 按需安装；另有文档站和 shadcn MCP 接入 |
| 免费组件数 | **223**（按仓库目录实测；README 写 "215+" 且分类计数略旧） |
| 分类 | Text Animations 33 · Animations 39 · Components 48 · Micro 35 · Backgrounds 68 |
| 口味（variants） | 4 种：JS/TS × CSS/Tailwind |

## 安装 / 使用方式

CLI（按需取单个组件，后缀决定口味：`JS`/`TS` + `CSS`/`TW`）：

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW
```

shadcn 方式需在 `components.json` 里注册：

```json
{ "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" } }
```

手动方式：把本归档 `upstream/ts-default/<Category>/<Name>/` 整个目录拷进项目，安装该 `.tsx` 顶部 import 的依赖；若同目录有 `.css`，一并在入口引入。Tailwind 口味用 `upstream/ts-tailwind/` 的同名目录。

## 组件依赖（对归档源码实际 import 汇总，非站点依赖）

- `gsap` + `@gsap/react`，插件：`gsap/ScrollTrigger`、`gsap/SplitText`、`gsap/ScrambleTextPlugin`
- `motion/react`（Motion v12，即原 framer-motion 的继任包）
- `three` + `@react-three/fiber` + `@react-three/drei`（含 `three/examples/jsm/...`）
- `ogl`、`vgpu`
- `matter-js`、`@use-gesture/react`
- `@hugeicons/react` + `@hugeicons/core-free-icons`（部分 Micro/Components 组件用其图标）

注意：上游 `package.json` 里还有 Chakra、shiki、mediabunny 等一堆依赖，那是文档站/工具站的，组件本身不需要。

## 本归档包含什么

```
react-bits/
├── SOURCE.md
├── INDEX.md
└── upstream/
    ├── ts-default/                 # TypeScript + 纯 CSS：223 个 .tsx + 209 个 .css
    ├── ts-tailwind/                # TypeScript + Tailwind：223 个 .tsx
    ├── docs/                       # 官方文档页源码（Introduction / Installation / MCP 等 9 个 .jsx）
    ├── constants/Information.js    # 每个组件的元数据：描述、分类、docsUrl、tags、新增/更新日期
    ├── README.md
    ├── LICENSE.md
    ├── package.json
    └── jsrepo.config.ts
```

**未归档**（上游仍可获取）：`.git`、`node_modules`、演示页（`src/demo`）、图片/视频素材（`src/assets`）、音效（`src/sounds`）、站点全局样式（`src/css`）、JS 口味源码（上游 `src/content` = JS+CSS，`src/tailwind` = JS+Tailwind）。

**体积**：10.75 MB，669 个文件。无任何大于 1 MB 的二进制文件（源码目录中最大文件为 `Information.js`，132 KB；归档内容全部为文本）。
