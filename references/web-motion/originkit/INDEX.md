# Originkit 组件索引

> 元数据来自官方公开 registry（2026-12-08 快照，1023 条）。已归档源码 15 个，位于 `components/`。

## 分类总览（registry 1023 条）

| 分类 | 数量 | 说明 |
| --- | --- | --- |
| background-animation | 316 | 全屏 WebGL/shader 背景，最大类 |
| interactive-elements | 146 | 交互式 3D/玻璃/粒子元素 |
| animation | 115 | 通用动画（粒子、线框、物理） |
| text | 95 | 文字动效（含 WebGL 排版） |
| hero | 71 | 首屏区块 |
| image-gallery | 62 | 图片画廊/轮播 |
| core | 58 | 基础 UI 小件（徽章、滑块、时钟等） |
| image | 44 | 图片特效/卡片 |
| loader | 30 | 加载动画 |
| button | 29 | 按钮 |
| cursor | 24 | 自定义光标/拖尾 |
| games | 8 | 小游戏（如 flappy 风） |
| features | 6 | 功能区区块 |
| cta / border / pricing | 各 4 | 区块/边框/定价 |
| footer | 3 | 页脚 |
| testimonials / stats / faq / contact | 各 1 | 区块 |

sitemap 共 1061 个 URL（组件页 + 分类页 + 文档页）。registry 是元数据源，个别条目已失效（见风险）。

## 已归档组件（15 个）

| 组件 | 分类 | 依赖 | 行数 | 动画核心 | Remotion 改造难度（代码推断） |
| --- | --- | --- | --- | --- | --- |
| satin-crescent-bloom | background-animation | — | 970 | WebGL 全屏 shader；累积 drift/breathe/warp 时钟；自适应帧率 | 低 |
| rain-puddle | background-animation | — | 694 | WebGL shader；累积时钟；点击脉冲 | 低 |
| lattice-flight | background-animation | — | 430 | WebGL raymarch 飞行；flow 累积；拖拽视角 | 低–中 |
| chess-horizon | background-animation | — | 500 | WebGL 棋盘透视；指针当灯 | 低 |
| lumaweave | background-animation | — | 994 | WebGL 星光 shader；动画中 `Math.random`（18 处） | 中 |
| glimmer-vale | background-animation | — | 1822 | 多 pass HDR bloom；高度场 + 粒子；累积时钟 | 中（渲染成本高） |
| transparent-glass-cube | interactive-elements | — | 565 | WebGL2 光线追踪玻璃；时间累积；拖拽旋转 | 低–中 |
| typo-torus | text | — | 928 | WebGL2 raymarch 圆环 + 排版；时间累积；指针 | 低–中 |
| morph-solid | interactive-elements | three | 584 | three.js 类式 `step()`（`performance.now()` 取 dt） | 低–中 |
| petal-vortex | animation | three | 559 | three.js GPU 粒子；时间 uniform | 低 |
| glowing-particles | interactive-elements | three | 781 | three.js 粒子爆发；phase/life；初始化随机 | 中 |
| particle-saturn | interactive-elements | three | 809 | three.js 开普勒轨道（时间）+ 拖拽惯性 | 中 |
| grain-mass | animation | — | 1407 | GPGPU ping-pong 粒子模拟；弹簧 + curl noise + 光标 | 中–高 |
| tornado | interactive-elements | three | 1483 | three.js 粒子龙卷；动画中 `Math.random`（16 处）+ 物理 | 高 |
| coverflowgallery | image-gallery | — | 528 | 纯 DOM/CSS transition + `setInterval` 自动播放 | 中（机制不同） |

## Remotion 改造

**通用原则**：这些组件全部是浏览器 rAF 驱动的「实时」组件，Remotion 渲染是逐帧确定性出图，所以 **rAF 循环必须拆掉**，改成按 `useCurrentFrame()` 计算时间、每帧同步渲染一次。

通用改法：

1. **rAF → 帧驱动**：删除 `requestAnimationFrame(frame)` 自循环；用 `const frame = useCurrentFrame(); const t = frame / fps;`（或 `t += (1/fps) * speed` 保持原速率语义），在 `useLayoutEffect` 里用 t 渲染一帧。
2. **dt → 固定步长**：`dt = Math.min((now-last)/1000, ...)` 改为 `dt = 1/fps`。所有基于 dt 的物理/平滑在固定步长下可复现。
3. **指针 → 静态或合成轨迹**：`pointermove` 等事件在渲染时不存在。把指针状态设为中性值（中心、无 hover），或用帧号合成一条可复现的路径。
4. **`Math.random()` → 种子 PRNG**：初始化随机只执行一次没问题（但不同次渲染要同种子）；**动画过程中的随机**（tornado 彗星生成、lumaweave 星光色调）必须换成 mulberry32 之类的种子 PRNG，否则每帧重渲结果不同、Remotion 会出现闪烁。
5. **three.js 类式组件**：`start()` 里的 rAF 循环去掉，改为每帧调用 `this.step(1/fps)`；`lastT` 不再读 `performance.now()`。
6. **WebGL 渲染环境**：Remotion 用 Chromium 渲染，支持 WebGL；但无 GPU 时可能落到 SwiftShader，shader 重的组件（glimmer-vale 的 bloom、grain-mass 的 26 万粒子）会显著变慢。需要实测。

**哪些可以（按代码结构判断）**：

- **可以，改动很小**（时间纯函数 shader，无有状态模拟）：satin-crescent-bloom、rain-puddle、chess-horizon、lattice-flight、transparent-glass-cube、typo-torus、petal-vortex、morph-solid。
- **可以，但要处理随机/多 pass**：lumaweave（动画随机需种子）、glimmer-vale（多 pass bloom 成本）、glowing-particles（爆发相位）。
- **可以，但要保持固定步长的状态模拟**：particle-saturn（拖拽惯性）、grain-mass（GPGPU ping-pong，需固定 dt + 种子初态）。
- **较难**：tornado（动画中随机 + 物理 + 1500 行），建议换更简单的组件或只截取静态帧。
- **机制不同**：coverflowgallery 没有 rAF，靠 CSS transition + setInterval；需要把当前索引由帧号驱动、用帧插值替代 CSS transition。

> 以上难度为**读代码推断**（推测级），没有在 Remotion 中实际跑过。真正接入时应先跑一个最小帧渲染测试。

## 最推荐 5 个（用于视频背景）

1. **satin-crescent-bloom** – 纯 shader、零依赖、时间纯函数，改造最小，视觉高级。
2. **rain-puddle** – 纯 shader、雨夜地面反射，氛围感强，时间纯函数。
3. **lattice-flight** – raymarch 无限线框隧道，适合科技感镜头；拖拽可换成固定视角。
4. **chess-horizon** – 透视棋盘 + 指针灯，几何感强，改造成本低。
5. **petal-vortex** – three.js GPU 粒子花，时间 uniform 驱动，改造干净。

## 风险

- **License**：不是开源许可。只能用于自己构建并运营的项目，不能把组件再分发/售卖；本目录仅供本地参考，不要随成品分发源码。
- **registry 过期**：`hexagon-hyperspace` 在 registry 里存在但页面已 404；不要假设 1023 条都可用。
- **提取方式脆弱**：源码依赖官网 RSC payload 结构，站点改版后 `extract.js` 可能需要调整。
- **WebGL 在无头渲染中的性能**：软件栅格化（SwiftShader）下重 shader 会很慢，先测再批量用。
- **交互语义丢失**：指针、hover、拖拽类交互在视频里没有输入，需接受静态化或合成。
- **未实测**：没有任何组件在 Remotion 里跑过，难度均为代码推断。
