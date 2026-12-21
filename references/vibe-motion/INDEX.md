---
title: Vibe Motion 参考架
updated: 2026-12-08
sources:
  - github.com/vibe-motion
---

# Vibe Motion 参考架

> 这不是已激活的技能，只是本地参考资料。需要时我再把某个仓库装成技能。

## 位置

`~/.config/opencode/references/vibe-motion/`

## 收录内容（16 个仓库）

| 目录 | 星 | 里面有什么 |
|---|---:|---|
| skills | 2.6k | 17 个 Agent 技能的 SKILL.md、脚本、参考文档 |
| create-vibe-motion | 170 | Remotion 2D 脚手架（插件运行时、Studio 拖音频、透明 MOV 渲染脚本） |
| auto-motion | 599 | SRT→分镜→MG→成片的工作流与 PROMPT.md |
| remotion-code-motion-explainer | 50 | 讲解视频技能 + 63 镜头库源码 |
| fisheye-motion | 5 | 鱼眼 WebGL shader + Remotion 推镜 |
| colorize | 12 | 黑白上色 GPU 管线源码 |
| create-vibe-motion-3d | 17 | Three.js + Puppeteer 3D 脚手架 |
| remotion-starter | 8 | Remotion 工作台脚手架（三层架构） |
| hoverslam | 31 | 软体破坏仿真短片代码 |
| threejs-boids | 14 | 鱼群模拟 |
| jumping-clawd | 16 | 浏览器扩展 |
| 3D-Chladni | 3 | 克拉尼图形 |
| threejs-earth | 0 | 地球航线 |
| procedural-fish | 0 | 程序鱼 |
| claude-typer | 0 | 打字机动画（⚠️ 会把内容发往外部站点，仅作参考） |
| vibe-motion.github.io | 17 | 官网源码 |

未收录：`.github`（组织元数据）、`cursorswarm`（别人的 fork）。

## 裁剪规则

- 去掉 `.git`、演示 GIF/MP4/WebM/MP3/WAV。
- 去掉 1MB 以上的二进制素材（HDRI、GLB 模型、8K 贴图、大 JSON）。
- 因此**不能直接运行**，只能阅读和学习；要跑某个仓库请重新 clone 原仓库。

## 怎么用

- 想学某个技术：直接让我读对应目录。
- 想实际使用：告诉我具体场景，我先审代码，再把它装成技能或建项目。
- 想刷新：重新 `git clone` 原仓库覆盖对应目录即可。

## 为什么不全装成技能

技能描述会进入每次会话的上下文，数量多会挤占思考空间、互相抢触发。参考架不占技能列表，按需取用。

## 相关网页动效组件库（登记，未下载）

> 这些是网页 UI 的动效组件库，不是视频技能。Remotion 也是 React，所以其中 SVG/文字/WebGL 组件可以改造成视频画面；但依赖 CSS transition 或 rAF 的组件必须先改成逐帧纯函数，否则渲染会闪烁或不定帧。需要时按单个组件取用，不整包安装。

| 名称 | 地址 | 特点 | 核实 |
|---|---|---|---|
| React Bits | reactbits.dev | 文字动画 + 背景特效，在线预览后复制源码 | 未核实 |
| Reactverse | reactverse.dev | 鼠标交互类：拖尾、粒子、变形（140 个组件） | ✅ 2026-12-08 |
| OriginKit | originkit.dev | 50+ 高冲击组件，WebGL/Three.js 封装，提供 MCP | ✅ 2026-12-08 |
| Aceternity UI | ui.aceternity.com | 200+ 组件，页面级组件为主 | 未核实 |
| Magic UI | magicui.design | 渐进增强的微交互，适合给模块加细节 | 未核实 |

复刻技巧：把组件源码整理成文档 + 录一段效果演示一起发给 AI，复刻正确率更高。
