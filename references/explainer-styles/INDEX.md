# 分镜风格参考库（Explainr Studio 精选）

> 来源：github.com/doorlessai/explainer-video（MIT），只取 STYLE.md 美术规范与 style.json 元数据，不取 demo 代码与渲染引擎。
> 用途：给 `vibe-motion-director` / `hyperframes` 提供「拍成什么样」的美术标尺。读 STYLE.md 取配色、字体、构图、镜头节奏，再用自己的引擎实现。
> 注意：原仓库标注部分素材为 CC BY，若直接复用其图像需保留署名。

## 已收录

| id | 对标频道 | 适合什么内容 | 关键特征 |
|---|---|---|---|
| `llm-transformer-3d` | 3Blue1Brown | AI/数学/技术原理讲解 | 近黑底 `#080808`，衬线体，青 `#58C4DD` / 绿 `#83C167` / 黄 `#FFE36A` 编码 token 身份，矩阵与注意力弧线 |
| `kurzgesagt-cosmos` | Kurzgesagt | 科普/宇宙/生物/宏观叙事 | 高饱和渐变、圆润几何、平涂阴影、强节奏切换 |
| `vox-halftone` | Vox | 时事解释/数据新闻/地图叙事 | 半调网点质感、编辑排版、地图与图表混排 |

## 怎么用

1. 先读对应目录的 `STYLE.md`（构图与色彩规范）与 `style.json`（元数据）。
2. 把其中的色值、字体、间距、镜头节奏抄成项目里的常量/设计 token。
3. 用 `vibe-motion-director` 的四阶段流程实现（分镜表 → 选引擎 → 弹簧物理动画 → ffprobe 验收）。
4. 不要整包复制原仓库的 demo，只借规范。

## 未收录（按需再拉）

原仓库共 132 个风格。需要新风格时，从
`https://raw.githubusercontent.com/doorlessai/explainer-video/main/styles/<id>/STYLE.md`
单独拉取，不要 clone 整仓（约 200MB，含大体积 demo）。