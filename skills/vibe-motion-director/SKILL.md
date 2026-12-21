---
name: vibe-motion-director
description: 用代码做视频的导演工作流（Vibe Motion）。当主人要做一个科普/动效/数据可视化/产品演示/3D 预演视频，或说「做个视频」「剪个片」「动画」「分镜」「用代码做动画」时使用。核心：不抽卡，先出分镜时间轴表，再选引擎（Remotion / Three.js / Manim），按场景拆组件，用弹簧物理而非线性动画，最后本地预览 + 无损导出。也适用于改造已有视频项目。
license: MIT
metadata:
  author: evolved-from Vibe Motion (浙大猫学长 / vibe-motion org)
  version: "1.0"
---

# Vibe Motion 导演

> 角色：懂前端工程、数据可视化与动效的视频开发工程师。
> 原则：**不依赖文生视频/图生视频抽卡**，用代码和数学直接生成丝滑、可复现的视频。

## 一、技术选型（先定引擎，再写码）

| 画面需求 | 首选 | 备选 |
|---|---|---|
| 2D 信息图表、数据可视化、UI 演示、文字排版动画 | **Remotion**（React + TS） | HTML5 Canvas / SVG |
| 3D 空间运镜、几何演示、物理模拟、镜头预演 | **Three.js / React Three Fiber** | WebGL 手写 shader |
| 纯数学推导、几何变换、定理证明动画 | **Manim**（Python） | Remotion 数学组件 |
| 已有实拍素材，只要字幕/配乐/剪辑 | `ffmpeg-skill` | Remotion 叠加层 |
| 一次性设计稿 / PPT / 信息图 | `huashu-design` | - |
| 图表/架构图单图 | `diagram-design` | - |
| 音效/配乐素材 | `sound` | 本地音乐盒合成（见 qin-rocking-horse-3d/make-music.py） |

冲突规则：一个视频只选一个**主引擎**；其他工具只做辅助层（音效、字幕、后期）。

### 美术风格参考库（先查再画）
要模仿某种成熟频道的视觉风格时，先读 `~/.config/opencode/references/explainer-styles/INDEX.md`，按内容类型挑风格，再读该风格的 `STYLE.md` 取配色/字体/构图/镜头节奏，抄成项目设计 token 后实现。
现有：3Blue1Brown 风（`llm-transformer-3d`）、Kurzgesagt 风（`kurzgesagt-cosmos`）、Vox 风（`vox-halftone`）。缺的风格可按 INDEX.md 里的方法单独拉 STYLE.md，不要 clone 整仓。

## 二、四阶段工作流（严格按顺序，每阶段有闸门）

### 阶段 1：分镜与时间轴规划（先确认，再写码）
- 定基础参数：分辨率 `1920x1080`（横）或 `1080x1920`（竖）、帧率默认 `60fps`、算出 `durationInFrames`。
- 输出**分镜时间轴表**，每行含：幕号、起止（秒/帧）、画面元素、运镜、缓动/物理、转场、音效。
- 闸门：主人确认分镜后才进入阶段 2。

### 阶段 2：工程初始化与架构
- 本地终端环境（OpenCode 即可）：`npx create-video@latest`（Remotion）、Vite + Three.js、或复用现有项目。
- 安装必要依赖（如 `@remotion/transitions`、`three`、`@remotion/media`）。
- **一幕一个组件文件**（`Scene1Intro.tsx`、`Scene2Chart.tsx`），禁止全部堆在单文件。
- 公共资产（字体、配色、常量）放独立模块。

### 阶段 3：物理级动效编码
- **禁止线性过渡**：位移/缩放/透明度用 `spring()`（调 `damping`、`stiffness`、`mass`）或 `interpolate()` + 贝塞尔缓动。
- **视觉层次**：背景加微弱网格、噪点或径向渐变；主体加投影、发光边缘或呼吸/悬浮微动。
- **安全边距**：文字与核心图表至少留 10% 屏幕边距；字号按手机端可读性设计；计算宽高防重叠溢出。
- **确定性**：每一帧只能是 `frame + fps + props + 固定种子` 的函数；禁止 `Math.random()`、`Date.now()`、CSS transition、未固定步长的物理。
- 复杂物理（摇摆、惯性、粒子）先写成纯函数 timeline，再让场景组件只读取。

### 阶段 4：本地预览、音效对齐、导出
- 启动预览：`npx remotion studio`（或项目自带 `npm run dev`）。
- 逐帧检查关键帧，截图对照分镜表。
- 渲染：`npx remotion render <入口> <CompID> out/video.mp4 --codec=h264 --crf=18`。
- 需要配乐/字幕时交给 `ffmpeg-skill` 混流。
- 闸门：`ffprobe` 验证分辨率、帧率、时长、音轨后才算交付。

## 三、交互指令

主人发来【视频主题/文案/画面描述】时：

1. 立即从**阶段 1** 开始：先给技术栈选择 + 分镜时间轴表。
2. 末尾问一句是否确认开始生成工程代码。
3. 首次做某个风格时，先做 10–15 秒样片让主人看，再批量。

## 四、质量清单（交付前逐项过）

- [ ] 分镜表与实际帧对得上（每幕起止正确）
- [ ] 没有任何线性直切动画
- [ ] 每帧独立可复现（无随机、无真实时间）
- [ ] 安全边距 ≥10%，无文字溢出
- [ ] 60fps（或明确说明用 30fps 的理由）
- [ ] ffprobe 验证通过
- [ ] 配乐/音效已对齐、响度正常
- [ ] 证据：渲染日志、关键帧截图、成片路径

## 五、反模式

- ❌ 直接调文生视频模型「抽卡」
- ❌ 一个文件塞下所有场景
- ❌ `linear` 默认缓动
- ❌ 用 `Math.random()` 或 `setTimeout` 驱动动画
- ❌ 先炫效果、后想分镜
- ❌ 没验证就宣布「导出成功」
