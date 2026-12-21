# Magic UI — 组件索引

归档于 2026-12-08，共 **164 个文本文件 / 706 KB**：

```
magic-ui/
├── components/     81 个 .tsx（80 个组件 + 1 个类型测试 dither.type-test.tsx）
├── docs/           79 个 .mdx（官方用法文档，含 index.mdx）
├── lib/utils.ts    cn() 工具函数（组件普遍依赖 @/lib/utils）
├── registry.json   组件注册表（依赖、文件路径、描述）
├── README.md / LICENSE.md / SOURCE.md
```

> `registry.json` 里有 79 个 `registry:ui` 条目；`animated-subscribe-button` 和 `client-tweet-card` 没有对应 MDX 文档。文档里引用的演示视频在外链 CDN，未归档。

## Remotion 改造难度分级

判断依据是组件源码的实际实现方式（逐文件扫描 import 与 API）：

| 等级 | 含义 | 数量 |
|---|---|---|
| **A** | 纯 SVG/HTML/CSS 静态呈现，无 JS 动画循环，最容易用 | 22 |
| **B** | 只靠 CSS keyframes 动画，改成帧驱动即可 | 14 |
| **C** | 依赖 `motion/react`（framer-motion），需改写成 `useCurrentFrame`/`spring` 驱动 | 27 |
| **D** | 依赖 rAF / canvas / setInterval（含与 motion 混用），确定性最差、改造最费劲 | 17 |

> 注意：**CSS 动画在 Remotion 里也不等于免费**。逐帧渲染时 CSS 动画按真实时间走，不会跟 `useCurrentFrame()` 同步，通常要 `animation-play-state: paused` 并用帧值驱动。A 类才是真正零动效依赖。

## 全组件表

| 组件 | 等级 | 动效实现 |
|---|---|---|
| `android` | A |  |
| `animated-theme-toggler` | A |  |
| `avatar-circles` | A |  |
| `backlight` | A |  |
| `bento-grid` | A |  |
| `client-tweet-card` | A |  |
| `code-comparison` | A |  |
| `dither.type-test` | A | （类型测试文件，非组件） |
| `dotted-map` | A |  |
| `glare-hover` | A |  |
| `grid-pattern` | A |  |
| `hexagon-pattern` | A |  |
| `interactive-grid-pattern` | A |  |
| `interactive-hover-button` | A |  |
| `iphone` | A |  |
| `kinetic-text` | A |  |
| `noise-texture` | A |  |
| `pixel-image` | A |  |
| `progressive-blur` | A |  |
| `safari` | A |  |
| `striped-pattern` | A |  |
| `tweet-card` | A |  |
| `video-text` | A |  |
| `animated-circular-progress-bar` | B | CSS anim |
| `animated-gradient-text` | B | CSS anim |
| `animated-shiny-text` | B | CSS anim |
| `aurora-text` | B | CSS anim |
| `file-tree` | B | CSS anim |
| `marquee` | B | CSS anim |
| `meteors` | B | CSS anim |
| `neon-gradient-card` | B | CSS anim |
| `orbiting-circles` | B | CSS anim |
| `rainbow-button` | B | CSS anim |
| `ripple` | B | CSS anim |
| `ripple-button` | B | CSS anim |
| `shimmer-button` | B | CSS anim |
| `shine-border` | B | CSS anim |
| `animated-beam` | C | motion |
| `animated-grid-pattern` | C | motion |
| `animated-list` | C | motion |
| `animated-subscribe-button` | C | motion |
| `blur-fade` | C | motion |
| `border-beam` | C | motion |
| `comic-text` | C | motion |
| `dia-text-reveal` | C | motion |
| `dock` | C | motion |
| `dot-pattern` | C | motion |
| `hero-video-dialog` | C | motion |
| `highlighter` | C | motion |
| `lens` | C | motion |
| `light-rays` | C | motion |
| `line-shadow-text` | C | motion + CSS anim |
| `magic-card` | C | motion |
| `number-ticker` | C | motion |
| `pointer` | C | motion |
| `scroll-based-velocity` | C | motion |
| `scroll-progress` | C | motion |
| `shiny-button` | C | motion |
| `spinning-text` | C | motion |
| `text-3d-flip` | C | motion |
| `text-animate` | C | motion |
| `text-reveal` | C | motion |
| `typing-animation` | C | motion + CSS anim |
| `warp-background` | C | motion |
| `confetti` | D | canvas（canvas-confetti） |
| `cool-mode` | D | rAF + setInterval |
| `dither` | D | rAF |
| `flickering-grid` | D | rAF + canvas |
| `floating-3d-particles` | D | rAF + canvas |
| `globe` | D | motion + canvas（cobe） |
| `glyph-matrix` | D | rAF + canvas |
| `hyper-text` | D | motion + rAF |
| `icon-cloud` | D | rAF + canvas |
| `morphing-text` | D | rAF |
| `particles` | D | rAF + canvas |
| `pulsating-button` | D | rAF + CSS anim |
| `retro-grid` | D | rAF + canvas + CSS anim |
| `smooth-cursor` | D | motion + rAF |
| `sparkles-text` | D | motion + setInterval |
| `terminal` | D | motion + setInterval + CSS anim |
| `word-rotate` | D | motion + setInterval |

## 最推荐的 5 个（按「Remotion 里容易做成确定性动画 + 视觉价值」排序）

1. **`dotted-map`**（A）— 纯 SVG 点阵世界地图，适合新闻/数据视频里的地图镜头，零动效依赖。
2. **`marquee`**（B）— 无限滚动条，CSS 动画改成 `frame * speed` 平移即可，做 logo 墙/字幕条最容易。
3. **`meteors`**（B）— 流星背景，CSS 动画参数简单，转帧驱动成本低。
4. **`animated-gradient-text`**（B）— 渐变文字，视频标题/大字常用，纯 CSS 可复刻。
5. **`shine-border`**（B）— 流光描边卡片，关键帧化后适合做产品展示框。

备选：`grid-pattern` / `hexagon-pattern` / `striped-pattern`（A 类纯 SVG 背景，适合当底纹）。

## 依赖与风险

- **动效库**：绝大多数动画组件依赖 `motion`（framer-motion 继任者），进 Remotion 必须用 `useCurrentFrame()` + `spring()`/`interpolate()` 重写，不能直接跑。
- **非确定性**：rAF / `setInterval` / canvas 类（D 类 17 个）在逐帧渲染下状态不连续，必须改成 `frame` 的纯函数。
- **内部依赖**：部分组件引用 `@/lib/utils`（已归档 `lib/utils.ts`）以及 shadcn 的 `@/components/ui/button`、`@/components/ui/scroll-area`（**未归档**，需要时从 shadcn/ui 另取）。
- **外部依赖**：`cobe`、`canvas-confetti`、`react-tweet`、`svg-dotted-map`、`rough-notation`、`shiki` 等，按组件单独安装。
- **素材**：部分组件（iphone/safari/android/backlight/video-text/tweet-card 等）需要图片或视频素材，仓库演示资源未归档。
- **License**：MIT，归档与二次修改允许，保留版权声明即可。
