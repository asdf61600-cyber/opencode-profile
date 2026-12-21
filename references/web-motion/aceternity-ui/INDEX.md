# INDEX.md — Aceternity UI 归档索引

归档日期：2026-12-08。官方地址与仓库事实见 [SOURCE.md](SOURCE.md)，完整目录见 [catalog.md](catalog.md)。

## 目录结构

```
aceternity-ui/
├─ SOURCE.md                  # 来源、仓库、License、抓取方法
├─ INDEX.md                   # 本文件：组件速查 + Remotion 适配分析
├─ catalog.md                 # 官方分类与组件清单
├─ api-components.json        # 官方 /api/components 快照（114 组件分类）
├─ registry-index.json        # 官方 registry 索引（322 条目）
├─ llms.txt / llms-full.txt   # 官方给 AI 的文本索引
├─ registry/                  # 15 个组件的原始 registry JSON + demo JSON
├─ components/<name>/
│  ├─ files/components/ui/*.tsx   # 官方组件源码（从 registry 还原）
│  ├─ demo/components/*.tsx       # 官方示例代码（demo）
│  ├─ docs.md                    # 标题/描述/Props 表/Tailwind CSS 片段
│  └─ meta.json                  # 依赖、文件清单、来源 URL
├─ pages-raw/                 # 15 个组件页的原始 HTML（证据留存）
└─ repo-snapshot/ui.aceternity # 作者个人账号 2024 年历史仓库（已删 .git）
```

## 15 个代表组件速查

引擎一栏：**Motion** = `motion/react`（原 Framer Motion）；**CSS** = CSS transition/keyframes；**rAF** = `requestAnimationFrame` / `useAnimationFrame`；**Canvas** = Canvas 2D；**WebGL** = three.js。

| # | 组件 | 官方分类 | 依赖 | 动画引擎 | 形态 | Remotion 适配（推测） | 路径 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `meteors` | effects/background | 无（代码 import motion） | Motion + CSS keyframes | DOM span + 伪元素 | 轻：CSS 动画改帧插值；`Math.random` 改 seed | `components/meteors` |
| 2 | `background-beams` | effects/background | motion | Motion（SVG 渐变属性动画） | 纯 SVG | 中：`linearGradient` 属性由帧映射；随机时长固定 | `components/background-beams` |
| 3 | `sparkles` | effects | @tsparticles/react, engine, slim, motion | tsparticles 引擎 + Motion | Canvas 粒子 | 重：粒子引擎非确定性，建议重写为确定性粒子 | `components/sparkles` |
| 4 | `aurora-background` | backgrounds | 无 | 纯 CSS keyframes | DOM + 渐变 | 轻：`background-position` 由帧驱动即可 | `components/aurora-background` |
| 5 | `wavy-background` | backgrounds | simplex-noise | rAF + Canvas 2D | Canvas | 中：rAF→`useCurrentFrame`；固定画布尺寸 | `components/wavy-background` |
| 6 | `text-generate-effect` | text | motion | Motion `useAnimate` + stagger | DOM span | 轻-中：逐词 opacity/blur 按帧算 | `components/text-generate-effect` |
| 7 | `typewriter-effect` | text | motion | Motion `useAnimate` + `useInView` | DOM span | 中：逐字符 reveal；光标闪烁按帧 | `components/typewriter-effect` |
| 8 | `flip-words` | text | motion | Motion `AnimatePresence` + `setTimeout` | DOM | 中：状态机改 `Sequence`；spring 用 Remotion `spring` | `components/flip-words` |
| 9 | `encrypted-text` | text | motion | rAF + `performance.now` + 随机 | DOM span | 中：时间→帧；乱码用 seeded RNG | `components/encrypted-text` |
| 10 | `squiggly-text` | text | 无（代码 import motion） | Motion `useTime`/`useTransform` | 纯 SVG filter | 轻：帧→filter 索引；`feTurbulence` 完全确定 | `components/squiggly-text` |
| 11 | `3d-card` | cards | 无 | CSS transition + 鼠标 | DOM | 中：鼠标→脚本化旋转；transition→帧插值 | `components/3d-card` |
| 12 | `moving-border` | animations | motion | Motion `useAnimationFrame` + SVG path | SVG + DOM | 中：帧→`getPointAtLength` 进度 | `components/moving-border` |
| 13 | `magnetic-button` | animations | motion | Motion spring + 鼠标 | DOM | 中-重：交互是核心，视频里要预设轨迹 | `components/magnetic-button` |
| 14 | `tracing-beam` | animations | motion | Motion `useScroll` + `useSpring` | 纯 SVG | 轻：滚动进度→帧进度 | `components/tracing-beam` |
| 15 | `canvas-reveal-effect` | effects | three, @react-three/fiber | WebGL shader + `useFrame` | WebGL | 重：shader `u_time` 换帧；或 `@remotion/three` | `components/canvas-reveal-effect` |

## 逐个说明（技术要点）

### 1. meteors
- 结构：外层 `motion.div` 只做 0→1 淡入；每颗流星是 `<span>`，靠 Tailwind `animate-meteor-effect`（CSS keyframes）移动。
- 随机：`animationDelay`、`animationDuration` 用 `Math.random()`，每次渲染都不同。
- Remotion：把 keyframes 的 `translateX/opacity` 写成 `interpolate(frame, ...)`；随机量用固定 seed 或按 index 决定。

### 2. background-beams
- 结构：一大段静态 SVG path + `motion.linearGradient` 动画 `x1/x2/y1/y2`，`repeat: Infinity`。
- Remotion：渐变坐标改为 `frame` 的函数；`Math.random()` 的 duration/delay 固定化即可逐帧复现。

### 3. sparkles
- 结构：`@tsparticles/react` 的 `<Particles>` + `loadSlim` 引擎，外层 Motion 只负责淡入。
- Remotion：tsParticles 有自己的时钟和随机源，不能直接逐帧渲染；建议用 Canvas 2D 自己画确定性粒子（位置=帧的函数）。

### 4. aurora-background
- 结构：纯 Tailwind 任意值 + `after:animate-aurora`，两层 repeating-linear-gradient 叠加，`mix-blend-difference`、`blur`、`mask`。
- Remotion：最省事的一个——把 `background-position` 按帧插值即可；无 JS 时钟、无随机。

### 5. wavy-background
- 结构：Canvas 2D + `simplex-noise` 的 `createNoise3D()`，`requestAnimationFrame` 循环，5 条波形，`ctx.filter = blur()`。
- Remotion：`render(frame)` 里用 `frame / fps` 当噪声时间；画布尺寸用 props 而不是 `window.innerWidth`；无需 rAF。

### 6. text-generate-effect
- 结构：`useAnimate()` + `stagger(0.2)`，逐词从 `opacity:0; blur(10px)` 到清晰。
- Remotion：每个词的 delay = index × 0.2s，按帧算 opacity/blur。

### 7. typewriter-effect
- 结构：`TypewriterEffect`（逐字符 stagger 0.1s，`useInView` 触发）和 `TypewriterEffectSmooth`（宽度 0→fit-content，2s linear）。
- 光标：`repeat: Infinity, repeatType: "reverse"` 的 opacity 动画。
- Remotion：逐字符显示数量 = `floor(frame / charDelay)`；光标用 `frame % period` 做方波。

### 8. flip-words
- 结构：`AnimatePresence` + `setTimeout(duration)` 轮换单词；每个字母再按 `letterIndex * 0.05` 延迟淡入。
- Remotion：用 `<Sequence>` 把每个单词排成时间段；进入/退出用 Remotion `spring`/`interpolate`，去掉 `setTimeout` 和 `AnimatePresence`。

### 9. encrypted-text
- 结构：`requestAnimationFrame` + `performance.now()` 计算已揭示字符数；未揭示字符每 50ms 用 `Math.random()` 换乱码。
- Remotion：`revealCount = floor(frame / flipDelayFrames)`；乱码字符用 `(index + frame) % charset.length` 或 seeded RNG，保证每帧一致。

### 10. squiggly-text
- 结构：预生成 N 个 `<filter>`（`feTurbulence` + `feDisplacementMap`），`useTime()` + `useTransform` 每 80ms 切换 `url(#filter-i)`。
- Remotion：`filterIndex = floor(frame / stepFrames) % steps`；纯 SVG，无 canvas，最干净。

### 11. 3d-card
- 结构：`onMouseMove` 算 `rotateX/rotateY` 直接写 `style.transform`；子元素 `CardItem` 用 CSS `transition duration-200` 做位移/旋转。
- Remotion：鼠标坐标改成固定或脚本化路径；transition 改成按帧插值。

### 12. moving-border
- 结构：SVG `<rect>` 取 `getTotalLength()`，`useAnimationFrame` 更新 `progress`，`getPointAtLength()` 得到 x/y，再用 `useMotionTemplate` 拼 transform。
- Remotion：`progress = (frame / fps / durationSec * length) % length`；SVG 几何 API 在浏览器里照常可用。

### 13. magnetic-button
- 结构：`onMouseMove` 算偏移（带 `maxDistance` 限制），Motion `animate={{x,y}}` + spring。
- Remotion：交互本身无法进视频；改成预设的目标点或正弦轨迹，spring 用 Remotion 的 `spring()`。

### 14. tracing-beam
- 结构：`useScroll` 的 `scrollYProgress` → `useTransform` → `useSpring` → SVG `linearGradient` 的 `y1/y2`；高度靠 `offsetHeight`。
- Remotion：滚动进度直接换成 `frame / durationInFrames`；height 用固定布局或 `measure`。

### 15. canvas-reveal-effect
- 结构：`@react-three/fiber` + three.js `ShaderMaterial`（GLSL3），`useFrame` 里更新 `u_time`；点阵按 `random(st2)` 逐个亮起。
- Remotion：WebGL；`u_time` 换成帧时间即可确定性渲染，但需要 `@remotion/three` 或自己管理 canvas 生命周期。

## 分类汇总（按 Remotion 改造难度）

| 难度 | 组件 | 原因 |
| --- | --- | --- |
| 轻（改时间源即可） | aurora-background, squiggly-text, tracing-beam | 纯 CSS/SVG，无第三方引擎，时间→帧直接映射 |
| 轻-中 | meteors, text-generate-effect | 结构简单，但含 `Math.random` / stagger |
| 中（要去 rAF/状态机/鼠标） | background-beams, wavy-background, typewriter-effect, flip-words, encrypted-text, 3d-card, moving-border, magnetic-button | 需要把 `rAF`/`setTimeout`/`useScroll`/鼠标改成帧驱动 |
| 重（第三方渲染引擎） | sparkles, canvas-reveal-effect | tsParticles / three.js WebGL，需要重写或专用集成 |

纯 SVG/Canvas 一览：
- 纯 SVG：`background-beams`, `squiggly-text`, `tracing-beam`, `moving-border`（SVG + DOM）
- Canvas 2D：`wavy-background`
- WebGL：`canvas-reveal-effect`
- Canvas 粒子引擎：`sparkles`
- 纯 CSS：`aurora-background`

## 最推荐 5 个（给视频/Remotion 用）

1. **squiggly-text** — 纯 SVG filter，确定性最强，改 3 行就能逐帧跑，视觉效果独特。
2. **aurora-background** — 纯 CSS 渐变，改成帧插值几乎零成本，适合做背景。
3. **background-beams** — 纯 SVG + 渐变，帧映射后非常稳定，画面高级。
4. **meteors** — 结构最简单，改掉 CSS 动画和随机即可，适合做氛围层。
5. **wavy-background** — Canvas 2D + 确定性噪声，改成逐帧绘制后非常适合做动态背景。

备选：`moving-border`（SVG path 跟随，适合 CTA/按钮）和 `tracing-beam`（滚动→帧，适合讲解型视频）。

## 风险与限制

- **License（高）**：不是开源许可。免费组件可用于最终产品，但不能再分发源码；本归档只能内部参考，不要进公开仓库。
- **没有官方源码仓库（中）**：registry 是唯一官方来源，没有 git 历史、没有版本号，随时可能变；本归档是 2026-12-08 的快照。
- **同名仓库（中）**：GitHub 上的 `aceternity` 相关仓库几乎都是社区/个人项目；官方 API 里那个 `github.com/aceternity/ui` 已 404。
- **Remotion 适配（中，推测）**：多数组件依赖鼠标、滚动、`setTimeout`、rAF 或第三方引擎；进视频都要改成帧驱动。本归档没有在 Remotion 里实测过任何一个。
- **随机性（中）**：meteors、background-beams、encrypted-text 等用 `Math.random()`，不 seed 会导致每帧/每次渲染不一致。
- **依赖（中）**：sparkles 依赖 tsParticles，canvas-reveal-effect 依赖 three + @react-three/fiber；项目要求 React 19 + Tailwind v4。
- **CSS 片段不在 registry JSON 里（低-中）**：例如 meteors/aurora 的 keyframes 只写在组件页面上；本归档已把这两页的 CSS 抓进 `docs.md`，其它未归档组件需自行看页面。
