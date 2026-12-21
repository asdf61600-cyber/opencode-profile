---
title: 技能选型记录（周星榜 6 个，2026-12-08）
updated: 2026-12-08
sources:
  - 两个子 Agent 的 GitHub 核实结果
  - 本机 skills 目录实测
---

# 技能选型记录 · 周星榜 6 个

> 结论：6 个里装 2 个、替换 1 个、不装 3 个。全部按「真实 star + 形态 + 是否与本机重复」决定，不按宣传图。

## 一、总表

| 项目 | 权威仓库 | Star（2026-12-08） | 形态 | 决定 |
|---|---|---:|---|---|
| last30days | `mvanhorn/last30days-skill` | 81,930 | Agent Skill + Python 引擎 | ✅ 装 |
| ffmpeg-skill | `kajisho5/ffmpeg-skill` | 14,999 | Agent Skill + MCP | ✅ 装（替换旧版） |
| stitch-skills | `google-labs-code/stitch-skills` | 17,186 | 16 个 Skill，依赖 Stitch 云 MCP | ❌ 不装 |
| Nod | `n8n-io/nod` | 7,104 | 独立桌面 App（Electron + Docker） | ❌ 不装 |
| open-code-review | `alibaba/open-code-review` | 58,693 | Go CLI + Skill | ❌ 不装 |
| obsidian-skills | `obsidianmd/obsidian-skills` | 57,113 | 7 个 Skill，纯 Markdown | ❌ 不装 |

## 二、为什么

### ✅ last30days（装）
- 新能力：Reddit / HN / GitHub / Polymarket 等近 30 天跨平台舆情，按真实互动排序。
- 与 `websearch` 不是替代关系：websearch 查网页，它查“这 30 天人在吵什么”。
- 零配置即可用 4 个来源；X/YouTube/TikTok 需额外凭证。
- 风险：会读浏览器 cookie、可能继承环境里的 API key 做 rerank；抓社媒有平台灰区。**未配置任何 key**。

### ✅ ffmpeg-skill（装，替换旧）
- 15k★，41 个 FFmpeg 工具 + MCP + 自检（probe → edit → check → verify）。
- 本机旧 `ffmpeg-video-editor` 只会“生成命令”，没有自检闭环。
- 已把旧技能移到 `~/.agents/skills-retired/ffmpeg-video-editor-1.0.0`，避免两个抢同一任务。

### ❌ stitch-skills（不装）
- 必须走 `https://stitch.googleapis.com/mcp` + Stitch API key，会把代码/截图上传 Google 云端。
- 16 个 Skill 互相依赖，OpenCode 下还有 8 个 `stitch::` 命名要手改。
- 本机已有 `stitch-design-taste`，只做 DESIGN.md 规范够用。

### ❌ Nod（不装）
- 不是技能，是桌面 App：157MB，需 Docker + PostgreSQL + 模型 key。
- 默认开启使用数据分享；与 OpenCode 现有能力重叠，收益不值这个复杂度。

### ❌ open-code-review（不装）
- 58.7k★ 确实高，但与本机 `code-review` 撞职责：本机已有「Standards vs Spec + 确定性覆盖脚本」。
- OCR 需 LLM key、按 token 计费，官方自承 recall 偏低。两个一起会对同一改动重复挑刺。

### ❌ obsidian-skills（不装）
- 官方 MIT、体积小，但 `obsidian-markdown` 与本机同名技能重复；其余 Bases/Canvas 与当前工作流（memory-pages）不相关。
- 以后若真用 Obsidian Bases/Canvas，只补那两个即可。

## 三、Remotion 系列（2026-12-09 全装，14 个）

官方 `remotion-dev/skills`，共 0.9MB，支持 OpenCode。入口是 `remotion-best-practices`（路由），其余按需：create / markup / studio / render / captions / maps / elements / multimedia / interactivity / saas / docs / license / upgrade。

- **授权**：个人、非营利、不超过 3 人的公司免费（含商业自动化）；超过 3 人需 Company License（Automators $0.01/次渲染、$100/月起；Creators $25/席/月）。
- **定位**：模板化、参数化、批量出片（商品视频、周报、榜单）。不适合真人 vlog、复杂影视后期、一次性宣传片（后者用 huashu-design）。
- **已知限制**：长视频渲染可能因 headless Chrome 内存崩溃（需分段渲染 + ffmpeg concat）；长素材变慢；并发并非越高越快。
- **首个项目**：还没有 Remotion 项目；先做 30 秒最小验证（1 模板 × 3 组数据）再决定是否固化成模板。

## 四、Vibe Motion 系列（2026-12-08 研究后选装 6 个）

来源：`vibe-motion/skills`（2.6k★，作者已停止维护，官方转向 motionface.cc）。全套 17 个技能中，只装了自包含、Windows 可用、不冲突的 6 个（去 GIF 后 <1MB）：

| 技能 | 用途 | 依赖 |
|---|---|---|
| `colorize` | 黑白→彩色上色转场（单彩渐变+动感模糊+丁达尔旋焦），图片/视频/实况照片 | Python + moderngl + OpenGL 3.3 + ffmpeg |
| `disney-animation-rule-skill` | 迪士尼 12 原则转成程序化动画规则（零依赖方法论） | 无 |
| `pixel2motion` | 位图 Logo → 平滑 SVG → 编排 Logo 动效 + 运动 QA | Python/Pillow + headless Chrome + Playwright |
| `remotion-3d-ticker` | Remotion 无限 3D 竖向滚动墙组件 | React + Remotion |
| `remotion-vinyl-player` | Remotion 黑胶唱片机组件 | React + Remotion |
| `brand-launch-video-star` | 15–30 秒品牌/产品发布片流程（品牌事实表→叙事→节拍→验证） | Node + Remotion 项目 |

**明确不装**：
- `claude-typer`：会把 prompt 发到 `https://www.laosunwendao.com`（已核实源码）。
- `remotion-candlestick`：是某个项目的复盘，不是通用技能。
- `fisheye-motion` / `threejs-earth-render` / `procedural-fish-render` / `wechat-2d-render` / `ruler-progress-render` / `3d-chladni-render`：本质是“克隆外部仓库再跑”，运行时代码不可审计，且多为 macOS 路径。
- `perspective-illusion`：渲染脚本写死 `--use-angle=metal`，还引用了不存在的 `~/simcraft` 路径。
- `printed-curtain-render` / `light-spotlight-render`：纯装饰效果，价值低；后者还依赖 CDN 的 GSAP。

**方法论值得学（不装整包）**：SRT 节拍表 → `<Sequence>` 分镜、纯函数时间轴、插件描述符（config/timeline/Scene/plugin）、ffprobe 客观验收。

**已进化成本机技能（2026-12-09）**：`vibe-motion-director`——四阶段导演工作流（分镜表 → 选引擎 → 逐场景组件 → 物理动效 → 预览导出）、技术选型表、质量清单、反模式。接到视频需求时优先加载它。

### 组织 19 个仓库的总取舍（2026-12-08 核实）

| 仓库 | 星 | 用途 | 决定 |
|---|---:|---|---|
| skills | 2.6k | 17 个 Agent 技能 | 装 6 个（见上表） |
| sound | 77 | Freesound 音效搜索/下载（stdlib，无需 key） | ✅ 装（路径已适配） |
| create-vibe-motion | 170 | Remotion 2D 脚手架 | 参考；要用时 `npm create vibe-motion@latest` |
| auto-motion | 599 | SRT→分镜→MG→成片 | 参考方法论；不跑（全权限 + bash-only） |
| remotion-code-motion-explainer | 50 | 63 镜头可编辑讲解视频库 | 参考；做 explainer 时再装 |
| colorize | 12 | 上色转场 | 已由 skills 版装入 |
| fisheye-motion | 5 | 鱼眼 WebGL + Remotion 推镜 | 参考；技能只是克隆启动器 |
| create-vibe-motion-3d | 17 | Three.js 3D 脚手架 | 不装（依赖重，未核实） |
| remotion-starter | 8 | Remotion 工作台脚手架 | 不装（与官方模板重叠） |
| hoverslam | 31 | 软体破坏仿真短片 | 不装（作品代码，非技能） |
| threejs-boids | 14 | 鱼群模拟 | 不装（demo） |
| jumping-clawd | 16 | 浏览器扩展 | 不装（与视频无关） |
| 3D-Chladni | 3 | 克拉尼图形 | 不装（demo） |
| threejs-earth | 0 | 地球航线 | 不装（demo） |
| procedural-fish | 0 | 程序鱼 | 不装（demo） |
| claude-typer | 0 | 打字机动画 | 不装（prompt 发往外部站点） |
| vibe-motion.github.io | 17 | 官网 | 不装（只是网站） |
| cursorswarm | 3 | fork 的鼠标群 | 不装（fork，无关） |
| .github | 2 | 组织资料 | 不装（不是软件） |

原则：只有「能独立运行 + Windows 可用 + 不冲突 + 不外发数据」的技能才装；其余记在这里，按需再取。

**参考架（2026-12-08 建）**：未激活的仓库副本放在 `~/.config/opencode/references/vibe-motion/`（16 个仓库，26.6MB，已去 `.git`、演示视频和 1MB 以上二进制素材，含 `INDEX.md`）。需要时从架子上取用或重新 clone，不要重复装成技能。

### 视频内容 → 工具 / 参考架 路由（接到视频任务先查此表）

| 你的需求 | 主工具 | 参考架 / 技能 |
|---|---|---|
| 已有视频：加字幕、配乐、裁剪、拼接 | `ffmpeg-skill` | - |
| 片头 / 产品卡 / 文字动效 / 转场 | Remotion（`remotion-markup`） | `remotion-code-motion-explainer` 镜头库 |
| 15–30 秒品牌/产品发布片 | `brand-launch-video-star` | - |
| 字幕驱动全自动生成画面 | `auto-motion` 方法论 | `auto-motion` |
| 黑白照片上色转场 | `colorize` | - |
| Logo 揭示动画 | `pixel2motion` | - |
| 找音效/配乐素材 | `sound` | - |
| 3D 片头 | 按需评估 | `create-vibe-motion-3d` |
| 视频里的图表/架构图 | `diagram-design` | - |

规则：不自动加载整架；先按表选 1–2 个，必要时再读参考架对应目录。

**没主意时**：从 `memory-pages/video-idea-bank.md`（17 个成片方向）选 2–3 个，直接做出第一版再改。

## 六、网页动效组件库（2026-12-08 归档，5 个）

位置：`~/.config/opencode/references/web-motion/`；统一索引技能：`web-motion-components`。

| 库 | 组件数 | 许可 | 用途 |
|---|---:|---|---|
| React Bits | 223 | MIT + Commons Clause | 文字/背景/动画/微交互，WebGL 最多 |
| Reactverse | 140 | 自定义条款 | 指针交互、粒子、变形 |
| OriginKit | 15 | 自定义（非开源） | 高冲击 WebGL shader |
| Aceternity UI | 15 | 自定义（非开源） | 页面级组件 |
| Magic UI | 80 | MIT | shadcn registry，微交互 |

规则：做网页动效或把网页动效搬进 Remotion 时先查 `web-motion-components` 技能；只取单个组件，不整包引入；进视频前必须改成帧驱动（去 rAF / 真实时间 / 随机）。

## 七、路由

```
剪视频/音频/字幕/响度/平台导出 → ffmpeg-skill
查最近 30 天社媒/论坛热点       → last30days
代码审查（规范+覆盖）           → code-review
Obsidian 笔记                   → obsidian-vault / obsidian-markdown
Google Stitch 设计规范          → stitch-design-taste
设计/建站/画图                  → 见 design-skill-routing.md
```

## 四、依赖状态（实测）

| 依赖 | 状态 |
|---|---|
| ffmpeg / ffprobe | ✅ 9.0.2 |
| Python | ✅ 3.12.5 |
| Node | ✅ v22.23.5 |
| yt-dlp | ❌ 未装（last30days 的 YouTube 源需要，非必需） |

## 五、风险与回滚

- last30days 首次使用前先 `--preflight`，不要给它塞 key；只跑零配置来源。
- ffmpeg-skill 的字幕转写会下载 whisper 模型（数 GB），不用就不触发。
- 回滚：删 `~/.config/opencode/skills/ffmpeg-skill` 或 `last30days`；把 retired 里的 ffmpeg-video-editor 移回原位即可恢复旧技能。