# React Bits 组件索引

> 上游：https://github.com/DavidHDev/react-bits · 归档 commit `c58b18c` · **223 个组件**
> 路径均相对 `upstream/ts-default/`（TypeScript + 纯 CSS 版）。Tailwind 版在 `upstream/ts-tailwind/`，目录结构完全相同（只有 `.tsx`）。

## 分类总览

| 分类 | 数量 | 源码目录 |
|---|---|---|
| Text Animations | 33 | `TextAnimations/` |
| Animations | 39 | `Animations/` |
| Components | 48 | `Components/` |
| Micro | 35 | `Micro/` |
| Backgrounds | 68 | `Backgrounds/` |

## Text Animations（文字动画）

| 组件 | 一句话 | 源码 |
|---|---|---|
| SplitText | 按字符/单词拆分文字做交错入场，支持 GSAP 时间线与滚动触发 | `TextAnimations/SplitText/SplitText.tsx` |
| BlurText | 从模糊到清晰的分段文字揭示 | `TextAnimations/BlurText/BlurText.tsx` |
| GradientText | 文字内的流动渐变：扫光、漂移网格或旋转锥形 | `TextAnimations/GradientText/GradientText.tsx` |
| CountUp | 带动画与格式化选项的数字计数器 | `TextAnimations/CountUp/CountUp.tsx` |
| ScrambledText | 根据光标位置对文字做扭曲/解码 | `TextAnimations/ScrambledText/ScrambledText.tsx` |
| TextPressure | 字符随指针压力区缩放/变形（可变字体） | `TextAnimations/TextPressure/TextPressure.tsx` |
| VariableProximity | 字母样式随指针距离连续变化 | `TextAnimations/VariableProximity/VariableProximity.tsx` |
| ASCIIText | 把文字渲染成 ASCII 字符画（canvas） | `TextAnimations/ASCIIText/ASCIIText.tsx` |

## Animations（动效 / 光标 / 边框）

| 组件 | 一句话 | 源码 |
|---|---|---|
| ClickSpark | 点击处迸发火花（虚线、彗星、圆点或星形） | `Animations/ClickSpark/ClickSpark.tsx` |
| Magnet | 元素被光标磁吸后以弹簧物理回位 | `Animations/Magnet/Magnet.tsx` |
| SplashCursor | 流体模拟光标拖尾，点击泼溅 | `Animations/SplashCursor/SplashCursor.tsx` |
| ImageTrail | 光标拖出图片轨迹（多种内置变体） | `Animations/ImageTrail/ImageTrail.tsx` |
| Ribbons | 跟随光标的弹性丝带（透镜/彗星等形状） | `Animations/Ribbons/Ribbons.tsx` |
| Strands | 磨砂玻璃球里扭转的光谱线团 | `Animations/Strands/Strands.tsx` |
| PixelTrail | 有光泽的像素融化成流体拖尾 | `Animations/PixelTrail/PixelTrail.tsx` |
| StarBorder | 沿按钮/卡片轮廓绕行的星光，拖出星尘 | `Animations/StarBorder/StarBorder.tsx` |

## Components（卡片 / 导航 / 画廊）

| 组件 | 一句话 | 源码 |
|---|---|---|
| Carousel | 可滑动卡片轮播，5 种过渡 + 自动播放 | `Components/Carousel/Carousel.tsx` |
| Dock | macOS 风格 Dock：放大、启动弹跳、徽标、右键菜单 | `Components/Dock/Dock.tsx` |
| GlassIcons | 液态玻璃图标，折射背后颜色 | `Components/GlassIcons/GlassIcons.tsx` |
| SpotlightCard | 跟随指针的聚光灯卡片 | `Components/SpotlightCard/SpotlightCard.tsx` |
| ProfileCard | 向指针倾斜、带全息箔片图案的名片 | `Components/ProfileCard/ProfileCard.tsx` |
| BounceCards | 扇形照片卡：弹入、散开、悬停摆正 | `Components/BounceCards/BounceCards.tsx` |
| CircularGallery | 弧形图片画廊，可拖拽/滚动/键盘切换 | `Components/CircularGallery/CircularGallery.tsx` |
| TiltedCard | 3D 倾斜卡片：眩光、软阴影、浮层、翻面 | `Components/TiltedCard/TiltedCard.tsx` |

## Micro（按钮 / 开关 / 小控件）

| 组件 | 一句话 | 源码 |
|---|---|---|
| SpringCheck | 弹簧勾选：填充、画勾、划掉标签 | `Micro/SpringCheck/SpringCheck.tsx` |
| SquishSwitch | 滑块随速度拉伸、到头挤压的开关 | `Micro/SquishSwitch/SquishSwitch.tsx` |
| JellyRadio | 选中芯片膨胀并挤开邻居的单选组 | `Micro/JellyRadio/JellyRadio.tsx` |
| SlingButton | 像弹弓一样拉回再发射的发送按钮 | `Micro/SlingButton/SlingButton.tsx` |
| FlipCard | 双面 3D 翻转卡片，弹簧回稳 | `Micro/FlipCard/FlipCard.tsx` |
| PulseHeart | 点赞心形：收缩成点、变色、脉冲回来 | `Micro/PulseHeart/PulseHeart.tsx` |
| WarmTooltip | "热"提示组：第一个慢，之后秒开 | `Micro/WarmTooltip/WarmTooltip.tsx` |
| CodeSlots | 验证码槽位：数字弹入，支持粘贴/短信填充 | `Micro/CodeSlots/CodeSlots.tsx` |

## Backgrounds（全屏背景 / 着色器）

| 组件 | 一句话 | 源码 |
|---|---|---|
| Aurora | 柔和流动的极光，随光标漂移 | `Backgrounds/Aurora/Aurora.tsx` |
| Particles | 漂浮的 3D 粒子场：辉光、闪烁、星座连线 | `Backgrounds/Particles/Particles.tsx` |
| Silk | 缎面丝绸褶皱，高光随光标转向，点击起涟漪 | `Backgrounds/Silk/Silk.tsx` |
| Hyperspeed | 夜间高速光轨，按住时跃迁到超空间 | `Backgrounds/Hyperspeed/Hyperspeed.tsx` |
| Plasma | 缎面光折叠缓慢旋转的等离子体 | `Backgrounds/Plasma/Plasma.tsx` |
| Waves | 密集流动线条，像丝绸摆动并绕开光标 | `Backgrounds/Waves/Waves.tsx` |
| DotGrid | 果冻感点阵：光标拨动、点击冲击波 | `Backgrounds/DotGrid/DotGrid.tsx` |
| LightRays | 体积光束 + 光源辉光 + 雾，光标引导光束 | `Backgrounds/LightRays/LightRays.tsx` |

---

# 帧驱动适配标注（进 Remotion 前必读）

> 以下全部为**对源码做正则扫描**的静态结果（证据等级：看过），不是运行实测。数字按 223 个组件统计。

## 1. 主驱动方式（互斥分类）

| 主驱动 | 数量 | 含义 | 进 Remotion 的改法 |
|---|---|---|---|
| **requestAnimationFrame 循环** | **163** | canvas/WebGL/JS 每帧重绘 | 把 rAF 回调换成 `useCurrentFrame()`，时间参数 = `frame / fps` |
| **motion / gsap 时间线** | **46** | 补间/时间线驱动 | 用帧号算 progress 喂给 `interpolate()`，不要靠时钟自动播放 |
| **CSS 过渡/关键帧为核心** | **9** | 动效写死在 CSS | 必须把 CSS 动画改写成逐帧内联样式 |
| **纯 DOM（无上述）** | **5** | 手写状态/布局动画 | 需手写帧逻辑 |

## 2. 渲染技术（可重叠）

| 技术 | 组件数 |
|---|---|
| WebGL（three / OGL / 原生 `getContext('webgl')`） | 107 |
| Canvas 2D（`getContext('2d')`） | 95 |
| SVG（`<svg>`） | 32 |
| 纯 DOM/CSS（三者都不是） | 74 |

## 3. 最容易帧驱动：Canvas/WebGL + rAF（A 类）

**全部 68 个 Backgrounds 都属于这一类**（Aurora、Silk、Waves、Particles、Plasma、Hyperspeed、LightRays、Grainient、DotGrid、Galaxy、Prism、LiquidChrome…），另有 MetaBalls、Ribbons、Strands、SplashCursor、PixelTrail、ClickSpark、ASCIIText、WarpText 等。

改造要点：
- `requestAnimationFrame(loop)` → 删掉循环，用 `useCurrentFrame()` 每帧同步渲染一次。
- 着色器里的 `time` / `u_time` uniform 改成帧时间（如 `frame / 30`），不要 `performance.now()`。
- 很多组件把**鼠标坐标**当输入（极光/丝绸/粒子会"看向光标"）：需要传固定坐标或改成 prop 驱动的轨迹。

## 4. 必须改写：CSS 过渡/关键帧（B 类）

**核心动画是 CSS 的 9 个**：SplitFlapText、CircularCarousel、FlexCarousel、MagicBento、FolderFloat、GlideSelect、HoldButton、LatticeLoader、RefineFrame。

另有 **69 个组件含 CSS `transition:`**（14 个含 `@keyframes`、15 个含 `animation:`）。多数 transition 只是 hover 润色，但进视频前要逐个确认 `transition` 没有承载主要动效。

## 5. 必须改写：motion/gsap 时间线（C 类，46 个）

- **Text Animations（17）**：BlurText、CircularText、CountUp、DecryptedText、FoldText、MaskedHeading、RotatingText、ScrambledText、ScrollFloat、ScrollReveal、ScrollVelocity、Shuffle、SplitText、StrokeText、TextLoop、TextType、TrueFocus
- **Animations（3）**：AnimatedContent、FadeContent、ImageTrail
- **Components（6）**：AccordionGallery、BubbleMenu、DepthCarousel、MorphSlider、Stack、StaggeredMenu
- **Micro（20）**：BellToggle、CodeSlots、CometDial、DodgeField、FlipCard、JellyRadio、PromptBar、RubberSegment、ScrubField、SlideCommit、SlingButton、SpringCheck、SquishSwitch、StatusMark、SwipeRow、SwipeToast、TearTicket、ThoughtLine、WakeSlider、WarmTooltip

## 6. 交互耦合（D 类风险）

| 依赖 | 组件数 | 说明 |
|---|---|---|
| 指针/触摸事件 | 194 | 光标跟随、悬停、拖拽 |
| 滚动 / IntersectionObserver | 150 | 滚动触发、视差 |
| 读取布局尺寸（`getBoundingClientRect`/`ResizeObserver`/`offsetWidth`） | 209 | 初次挂载需要真实容器尺寸 |

最典型的"纯交互型"：SplashCursor、SwarmCursor、GhostCursor、BlobCursor、GlowCursor、Crosshair、TargetCursor、Magnet、ImageTrail、PixelTrail、Ribbons、Strands、Dock、ProfileCard、TiltedCard、SpotlightCard。
在 Remotion 里：给组件固定宽高容器、用 props 模拟指针位置/滚动进度；不支持 props 的就得小改源码。

## 7. 非确定性风险（Remotion 最大的坑）

| 风险 | 组件数 | 说明 |
|---|---|---|
| `Math.random()` | **48** | 每帧重随机会导致闪烁、多次渲染不一致；必须换成种子随机 |
| `Date.now()` / `performance.now()` | **106** | 多数只是 ID/计时，但要逐个确认没参与动画 |

含 `Math.random` 的 48 个：Ballpit、BlobCursor、ClickSpark、Crosshair、CursorGrid、DecryptedText、DotField、ElectricBorder、ElectricLogo、FadeContent、FallingText、FaultyTerminal、FluidGlass、FlyingButton、FuzzyText、GlitchText、GlowCursor、GooeyNav、HoloCard、Hyperspeed、LetterGlitch、Lightning、LineWaves、LiquidChrome、LiquidEther、MagicBento、Masonry、Noise、PixelBlast、PixelCard、PixelTrail、PixelTransition、PromptBar、RippleGrid、RotatingText、ScrambledText、Shredder、Shuffle、SideRays、SlingButton、SplashCursor、SplitFlapText、SpotlightCard、StarBorder、TextCursor、TextType、TiltedCard、TrueFocus
