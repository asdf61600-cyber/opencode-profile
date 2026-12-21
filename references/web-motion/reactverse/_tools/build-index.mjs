// Build INDEX.md from catalog.json (run after fetch-reactverse.mjs).
import fs from "node:fs/promises";
import path from "node:path";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const root = path.resolve(here, "..");
const catalog = JSON.parse(await fs.readFile(path.join(root, "catalog.json"), "utf8"));
const comps = catalog.components;

const flags = (x) => {
  const k = x.classification;
  const f = [];
  if (x.dependencies.includes("three")) f.push("WebGL");
  else if (k.hasCanvas) f.push("Canvas");
  if (k.hasRaf) f.push("rAF");
  if (k.hasKeyframes) f.push("CSS动画");
  if (k.hasTransition) f.push("过渡");
  if (!f.length) f.push("静态");
  if (k.infinite) f.push("循环");
  return f.join(" · ");
};

const list = (arr) => arr.map((x) => `\`${x.slug}\``).join("、");

const reps = [
  ["gradient-text", "最小改造样板：一个 span + CSS 渐变位移动画，进 Remotion 最容易逐帧化。"],
  ["chroma-mesh", "纯 CSS 多层模糊色块 + 颗粒噪声，循环动画，做背景视频的性价比最高。"],
  ["lava-lamp", "SVG 液体 blob + CSS 关键帧，慢速循环，适合长时间背景。"],
  ["particle-vortex", "SVG 粒子螺旋 + CSS 旋转，无 JS 动画循环，视频化只需替换时间轴。"],
  ["dot-field", "Canvas 2D + rAF + 指针交互，是 7 个 Canvas 2D 背景的代表。"],
  ["spectral-drift-background", "three.js + R3F 的 WebGL 流体背景，代表 8 个 WebGL 组件。"],
  ["tilt-card", "指针驱动的 3D 倾斜 + 反光，CSS transition 交互型卡片的代表。"],
  ["flip-card", "CSS 3D 翻转 + 键盘可访问控制，纯过渡、无 rAF。"],
  ["magnetic-button", "磁吸指针 + 弹簧感，交互型按钮的代表。"],
  ["expanding-panels", "一排面板围绕选中项展开，导航类交互的代表。"],
  ["slide-drawer", "带 focus trap 的全高抽屉，Overlay 类里最完整的可访问性实现。"],
  ["spectrum-loader", "纯 CSS 频谱条循环，天然的 loading 视频素材。"],
  ["text-curtain", "遮罩行升起式文字揭示，过渡驱动、适合片头字效。"],
  ["image-cube", "四面图片立方体 3D 翻转，图片类里最适合视频展示的结构。"],
  ["holo-code-card", "唯一带 4 个三方依赖（three/R3F/lucide/prism）的全息代码卡，复杂度上限样本。"],
];

const repSlugs = new Set(reps.map((r) => r[0]));
const bySlug = Object.fromEntries(comps.map((x) => [x.slug, x]));

const cssLoop = comps.filter((x) => x.classification.infinite && !x.classification.pointer && !x.dependencies.includes("three"));
const threeList = comps.filter((x) => x.dependencies.includes("three"));
const canvas2d = comps.filter((x) => x.classification.hasCanvas && !x.dependencies.includes("three"));
const rafList = comps.filter((x) => x.classification.hasRaf);
const transList = comps.filter((x) => x.classification.hasTransition);
const kfList = comps.filter((x) => x.classification.hasKeyframes);
const staticList = comps.filter((x) => !x.classification.hasRaf && !x.classification.hasCanvas && !x.classification.hasKeyframes && !x.classification.hasTransition);

const lines = [];
lines.push("# Reactverse 组件索引");
lines.push("");
lines.push("> 官方站点：https://reactverse.dev/ · 抓取日期：2026-12-08 · 共 140 个组件");
lines.push("> 本地源码：`components/<slug>/`（React 源码 + CSS Module + README 用法文档）");
lines.push("> 机器可读元数据：`catalog.json` · 来源与许可：`SOURCE.md`");
lines.push("");
lines.push("**图例**：`WebGL` = three.js / R3F · `Canvas` = Canvas 2D · `rAF` = requestAnimationFrame · `CSS动画` = @keyframes · `过渡` = CSS transition · `循环` = infinite 循环动画");
lines.push("");
lines.push("## 分类总览");
lines.push("");
lines.push("| 分类 | 数量 | 代表组件 |");
lines.push("| --- | --- | --- |");
const catRep = {
  Backgrounds: "chroma-mesh",
  Buttons: "magnetic-button",
  Cards: "tilt-card",
  Feedback: "spectrum-loader",
  Images: "image-cube",
  Inputs: "range-window",
  Navigation: "expanding-panels",
  Overlays: "slide-drawer",
  "Text Effects": "gradient-text",
};
for (const [cat, n] of Object.entries(catalog.categories).sort()) {
  const rep = catRep[cat];
  lines.push(`| ${cat} | ${n} | ${rep ? "`" + rep + "`" : "-"} |`);
}
lines.push(`| **合计** | **${catalog.count}** | |`);
lines.push("");
lines.push("## 代表组件（15 个，建议从这里读起）");
lines.push("");
for (const [slug, why] of reps) {
  const x = bySlug[slug];
  lines.push(`### ${x.name}（\`${slug}\`）`);
  lines.push("");
  lines.push(`- 一句话：${x.shortDescription}`);
  lines.push(`- 技术：${flags(x)}`);
  lines.push(`- 为什么选它：${why}`);
  lines.push(`- 源码与用法：\`components/${slug}/\``);
  lines.push("");
}
lines.push("## 全部组件（按分类）");
lines.push("");
for (const cat of Object.keys(catalog.categories).sort()) {
  const items = comps.filter((x) => x.category === cat);
  lines.push(`### ${cat}（${items.length}）`);
  lines.push("");
  lines.push("| 组件 | 一句话 | 技术标记 |");
  lines.push("| --- | --- | --- |");
  for (const x of items) {
    const star = repSlugs.has(x.slug) ? "★ " : "";
    lines.push(`| ${star}[${x.name}](components/${x.slug}/README.md) | ${x.shortDescription.replace(/\|/g, "\\|")} | ${flags(x)} |`);
  }
  lines.push("");
}
lines.push("## 视频适用性与 Remotion 改造");
lines.push("");
lines.push("### 最适合直接做视频素材（循环动画、无指针依赖、非 WebGL）");
lines.push("");
lines.push(`共 ${cssLoop.length} 个：${list(cssLoop)}`);
lines.push("");
lines.push("这些是纯 CSS/SVG 循环动画，视觉上天然可循环；进 Remotion 只需把 CSS 时间轴换成 frame 驱动（见下）。");
lines.push("");
lines.push("### WebGL / three.js（视觉强但渲染重）");
lines.push("");
lines.push(`共 ${threeList.length} 个：${list(threeList)}`);
lines.push("");
lines.push("在 Remotion 里需要 WebGL 上下文 + `delayRender`/`continueRender` 等首帧，渲染成本和不确定性最高。");
lines.push("");
lines.push("### 需要逐帧改造的类型");
lines.push("");
lines.push(`- **CSS @keyframes 动画（${kfList.length} 个）**：Remotion 按帧截图时 CSS animation 走的是真实时间，不会跟 frame。改法：给元素加 \`animation-play-state: paused\`，用负 \`animation-delay\`（或 Web Animations API 的 \`currentTime\`）绑定 \`useCurrentFrame()\`。`);
lines.push(`- **CSS transition（${transList.length} 个）**：多为 hover / 指针 / 选中状态驱动。视频里要么把状态固定成 props，要么用 frame 计算插值重写。`);
lines.push(`- **requestAnimationFrame（${rafList.length} 个）**：${list(rafList)}。rAF 循环需改为 \`useCurrentFrame()\` 里每帧计算并重绘。`);
lines.push(`- **Canvas 2D（${canvas2d.length} 个）**：${list(canvas2d)}。每帧重绘，配 \`delayRender\`；若内部有 rAF 循环要去掉。`);
lines.push(`- **WebGL / three.js（${threeList.length} 个）**：除上面的 canvas 问题外，还要处理纹理加载、pixelRatio 与 GPU 上下文。`);
lines.push("");
lines.push("### 纯静态（无动画，可直接复用）");
lines.push("");
lines.push(staticList.length ? list(staticList) : "无");
lines.push("");
lines.push("### 主要风险");
lines.push("");
lines.push("1. **许可不是 SPDX 标准许可证**：Reactverse Terms of Use 允许个人/商业使用、复制、修改、分发（署名非必需），但不得把原 demo 声称为自己独家作品。分发源码归档时保留来源说明。");
lines.push("2. **无官方公开仓库**：源码只能从站点抓取；站点改版后 slug 或源码结构可能变化（本次抓取日期 2026-12-08）。");
lines.push("3. **WebGL 组件依赖链重**：three + R3F + drei 共 8 个组件，在无 GPU 的 CI/渲染环境下可能失败。");
lines.push("4. **交互组件不是现成视频**：指针、拖拽、键盘状态需要自己模拟，否则只是一张静止画面。");
lines.push("5. **CSS 动画不可直接逐帧**：不做上面的改造，Remotion 输出会出现动画不同步或闪烁。");
lines.push("");

await fs.writeFile(path.join(root, "INDEX.md"), lines.join("\n"), "utf8");
console.log(`INDEX.md written (${lines.length} lines)`);
