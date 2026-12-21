# Reactverse

## 来源

| 项目 | 内容 |
| --- | --- |
| 官方站点 | https://reactverse.dev/ |
| 组件目录 | https://reactverse.dev/components （140 个） |
| 公开仓库 | **无官方公开仓库**（2026-12-08 核实） |
| 形态 | 复制源码：每个组件是 React 源码 + CSS Module，不是 npm 包 |
| 抓取日期 | 2026-12-08 |

### 仓库核实记录

2026-12-08 用 GitHub API 搜索过：

- `reactverse.dev`：0 个仓库
- `reactverse`：28 个同名仓库，但全部是无关项目（API dashboard、个人练习等），没有 reactverse.dev 的官方仓库
- 用户/组织 `reactverse`、`reactverse-dev`：不存在

所以本归档没有 `git clone`，源码全部来自官方站点组件详情页。

## License

**Reactverse Terms of Use**（最后更新 2025-12-29，https://reactverse.dev/terms）中的自定义许可，不是 SPDX 标准许可证：

- 可以个人或商业使用、复制、修改、分发组件代码。
- 署名（attribution）受欢迎但**不是必需**。
- 不能把 Reactverse 的原始 demo 声称为自己的独家作品。
- Reactverse 名称、logo、站点设计和其他站点资产不在授权范围内。
- 代码按 “as is” 提供，无任何担保。

分发本归档时请保留本文件和来源说明。

## 依赖

整体扫描 140 个组件的 `dependencies` 字段：

| 依赖 | 组件数 | 说明 |
| --- | --- | --- |
| 无三方依赖 | 131 | 只用 React + CSS Modules（部分用 SVG/Canvas 原生 API） |
| `three` | 8 | WebGL 背景/卡片 |
| `@react-three/fiber` | 8 | three 的 React 封装 |
| `@react-three/drei` | 3 | aurora-flares、photon-grid、nebula-text-halo |
| `lucide-react` | 1 | holo-code-card（图标） |
| `prism-react-renderer` | 1 | holo-code-card（代码高亮） |

需要 `three` 的 8 个组件：aurora-flares、liquify-lens、magnetic-grid、photon-grid、spectral-drift-background、holo-code-card、kinetic-type-field、nebula-text-halo。

## 归档内容

- `components/<slug>/`：140 个目录，每个含
  - React 源码（原始文件名，如 `GradientText.js`）
  - CSS Module（如 `GradientText.module.css`）
  - `README.md`：分类、标签、依赖、说明、demo props、用法示例、Props 表
- `catalog.json`：全部元数据 + 源码 + 技术分类（机器可读）
- `INDEX.md`：分类索引、代表组件、Remotion 改造标注
- `_tools/`：抓取与索引生成脚本（可复现）

未包含：站点构建代码、字体、图片、演示视频。组件视觉基本由 CSS、内联 SVG 和 Canvas 生成，没有需要额外下载的图片资源。

## 抓取方法

1. 从 https://reactverse.dev/components 解析出 140 个 slug。
2. 逐个抓取 https://reactverse.dev/components/<slug>。
3. 解析页面 Next.js RSC payload 里的 `codeReact`、`codeCss`、`propsDefinition`、`dependencies` 等字段（部分源码以 `$14` 形式引用同一 payload 里的文本分块，已按 React Flight 格式解析还原）。
4. 按分类生成 INDEX.md。

证据等级：官方 URL、许可、依赖字段是**看过**；140 个页面全部抓取成功是**跑过**；“无公开仓库”是基于 GitHub API 搜索结果的结论（搜过，不能排除私有仓库）。
