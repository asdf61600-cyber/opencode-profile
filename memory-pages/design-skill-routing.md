---
title: 设计类技能路由（2026-12-08）
updated: 2026-12-08
sources:
  - 8 个热门设计仓库逐个 clone 实测
  - 本机 skills 目录实测
---

# 设计类技能路由

> 结论：8 个热门设计仓库全部实测过。装了 4 个技能 + 1 套素材库，其余按「职责重复」不装。
> 设计技能装多会互相打架，按「一件事一个技能」走。

## 一、页面设计 / 建站（4 个，按阶段分工）

| 技能 | 管什么 | 何时用 | 不适用 |
|---|---|---|---|
| `hallmark` | 从零新建页面；50 个主题 + 57 道 slop 检查 + 浏览器实测 + 755 张授权照片 | 要新做一个像人做的页面 | **不要用在已有设计上**（除非点名 `/hallmark`） |
| `impeccable` | 设计总监视角：shape/craft/audit/polish/bolder/quieter/typeset/animate 等命令，27 条硬性反模式 | 要精修、审计、改得更大胆/更安静 | 纯后端任务 |
| `unslop` | 去 AI 味：间距、颜色、图标、文案、排版、动效逐项修 | 页面已存在，只是丑 | 从零建站 |
| `ui-ux-pro-max` | 设计知识库：配色、字体、组件、141 条 UX 规则 | 需要规范/参考 | 直接产出成品 |

**顺序建议**：新建 → `hallmark`；已有页面精修 → `impeccable`；只想快速去味 → `unslop`；要规范参考 → `ui-ux-pro-max`。

## 二、画图

| 技能 | 管什么 | 何时用 |
|---|---|---|
| `diagram-design` | 54 种编辑级图表，自包含 HTML+SVG；可导入 drawio/Mermaid/Excalidraw/PlantUML | 架构图、流程图、时序图、ER 图、泳道、时间线、Sankey、鱼骨 |

## 三、原型 / PPT / 动画

| 技能 | 管什么 | 何时用 | 不适用 |
|---|---|---|---|
| `huashu-design` | 高保真原型、可编辑 PPTX、发布动画/MP4、信息图、5 维评审；先出 3 个方向 | 原型/PPT/动画/信息图/App Store 截图；中文项目 | 生产级 Web App、需后端系统 |
| `generative-ui` | 交互式 HTML widget、SVG 图表、mockup | 要可交互的可视化 | 静态排版设计 |

## 四、素材库（不是技能）

- 路径：`~/.config/opencode/design-references/awesome-design-md`
- 内容：134 个品牌的 `DESIGN.md`（Vercel、Stripe、Notion、Apple、Airbnb 等），含 preview.html
- 用法：做某品牌风格时，把对应 `DESIGN.md` 复制进项目根目录，再让 agent 照做
- **故意不放进 `skills/`**：放进去会被当成技能扫描，浪费上下文

## 五、明确不装

| 仓库 | 实测 | 原因 |
|---|---|---|
| `taste-skill` | 34.9MB / 1631 文件，SKILL 名仍是 `design-taste-frontend` | 与本机技能生态重名风险高；且 hallmark+impeccable 已覆盖同一目标 |
| `claude-artisan` | 实际仅 **79★**（网图写 84） | 只有 224 个风格清单，无检查器/无浏览器验证，价值低于 hallmark |

## 六、路由速查

```
从零新建页面            → hallmark
已有页面精修/审计        → impeccable
快速去 AI 味            → unslop
要某品牌同款风格         → 复制 design-references 里对应 DESIGN.md
要画架构/流程/时序图     → diagram-design
做原型/PPT/动画/信息图   → huashu-design
要交互式图表 widget      → generative-ui
改现有客户端 UI          → client-ui-change（先出 2–3 方案）
```

## 七、依赖与代价（实测）

| 技能 | 体积 | 依赖 | 备注 |
|---|---|---|---|
| hallmark | 6.8 MB | Node 22（已装）+ Chrome/Edge（已装） | 自带 sloplint 浏览器检查 |
| impeccable | 2.2 MB | `scripts/impeccable` 启动器，自动找/下载平台二进制 | 首次运行会拉二进制 |
| diagram-design | 5.8 MB | Python 3（导入 drawio/Mermaid 时需要） | 输出单文件 HTML |
| huashu-design | 38.2 MB | Node + 可选 ffmpeg（视频） | 体积主要来自图片素材 |
| awesome-design-md | 3.9 MB | 无 | 纯文本素材 |

## 八、维护

- 装新设计技能前先查本表；同类只留一个主用。
- 装完必须验：`SKILL.md` 存在 + 子目录全 + 体积合理。
- 星数不等于适配度：`claude-artisan` 标 84 实际 79；`diagram-design` 标 69.8k 实际约 43k。
- 触发器会打架的两个技能不要同时用在同一页面（hallmark 与 unslop 不同时对同一页执行）。