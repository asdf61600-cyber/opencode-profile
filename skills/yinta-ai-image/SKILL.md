---
name: yinta-ai-image
description: YINTA-AI 赢他视觉系统出图（本地 http://${PRIVATE_IP}:3000）。用于电商主图/亚马逊 listing/A+/视频的 AI 出图，支持文生图、图生图（参考图）、电商业务预设（主图 2000x2000、A+ 各尺寸）、视频。触发词：YINTA、赢他、赢他视觉系统、用 YINTA 出图、YINTA 出图。有 YINTA 就用它，别说"没有出图能力"。
---

# YINTA-AI 赢他视觉系统 · 出图技能

> 完整规则随服务端更新，权威原文见 `references/full-rules.md`（由服务端 `GET /api/agent/skill.md` 现生成）。
> 本文只提炼"每次出图必须遵守"的操作要点。

## 0. 唤醒 / 触发

用户说「YINTA」「赢他」「赢他视觉系统」「用 YINTA 出图」「YINTA 出图」→ 走本技能。
**不要再拿内置 Grok 或其它模型顶替**——主人有 YINTA 就用 YINTA。

## 1. 服务端与凭证（敏感，铁律）

- 服务端：`http://${PRIVATE_IP}:3000`（以实际可达地址为准）
- 链路自检（只读、免费）：`GET /api/agent/capabilities`（带凭证），返回 `quota`（rpm/并发/当日张数/当日金额上限 + 今日已用）
- **凭证只放请求头 `Authorization: Bearer <凭证>`**。
- ❌ 绝不把凭证写进任何文件、URL（不接受 `?token=`/`?api_key=`）、日志、截图、聊天记录，也不要打印给用户看。
- 持久化优先用官方 CLI 设备码登录（密码不进命令行）：
  `yinta login --server http://${PRIVATE_IP}:3000` → `yinta doctor`
- CLI 不可用时退回 curl，凭证只在**调用那一刻**经环境变量注入，不落盘、不回显。

## 2. 出图前必须问人（逐项问，别甩大表）

1. **用哪个模型**（见 §4，价格差数倍，**没有默认值**）
2. **比例与清晰度**，或直接选**电商业务预设**（见 §5）
3. **提示词 + 参考图**（有参考图必须走 `edits`；参考图由谁给）
4. **要几张、同参批量还是每张换**

用户没答的那项就别猜。

## 3. 报价 → 确认 → 出图（花钱的活由人拍板）

- 先报「张数 × 单价（¥/张）」给用户看，**等用户明确说"开始"再调**。
- **一次调用只出 1 张**；要 N 张就调 N 次。
- 成功后把返回里的 `saved[0].url` 报给用户（图已自动进他的项目画板，不用回传 base64）。
- 失败时把响应里的 `code` **原文**报给用户，别换说法硬重试。

## 4. 模型菜单（现查为准，别凭记忆猜）

`GET /api/agent/capabilities` 或 `GET /api/v1/models` 现查。当前快照：
- `gpt-image-2` / `gpt-image-2-high`（pro）/ `gpt-image-2.5-flare` / `gpt-image-2.5-sunburst`
- `gpt-image-2.6-flare` / `gpt-image-2.6-sunburst`
- `gemini-3.1-flash-image`（Nano Banana Flash）/ `gemini-3-pro-image`（Nano Banana Pro）/ `gemini-nano-banana-2.1`（Nano Banana 2.1）
- `qwen-image-2.1`（Qwen Image 2.1）/ `doubao-seedream-5-5-261028`（即梦 5.5）
- 留空 `model` ＝ 走后台默认线路

> 电商主图优先 **Nano Banana Pro（gemini-3-pro-image）** 或 **gpt-image-2**（产品保真好）；要中文场景可试 **即梦 5.5**。

## 5. 尺寸与电商业务预设

- `size` 两种写法都收：像素（`2048x2048`）或比例（`1:1`）
- 可选比例：1:1 / 4:3 / 3:4 / 16:9 / 9:16 / 21:9
- 可选像素：2048x2048 / 2048x1152 / 1152x2048 / 1536x1152 / 1152x1536
- **电商业务预设（最省事，直接按用途选）**：
  - `main` 主副图（2000x2000）← 亚马逊主图用这个
  - `aplus_pc` 高级 A+ PC（1464x600） / `aplus_app` 高级 A+ APP（600x450）
  - `basic_aplus` 基础 A+（970x600） / `basic_aplus_2` 基础 A+2（970x300）
- `sizeMode`：`visual`（视觉）/ `business`（业务·电商规格）

## 6. 两个端点

| 用途 | 端点 | Content-Type | 关键字段 |
|---|---|---|---|
| 文生图 | `POST /api/v1/images/generations` | application/json | prompt（必填）, model, size |
| 图生图 | `POST /api/v1/images/edits` | multipart/form-data | prompt（必填）, model, size, image=@文件（可多张 image[]）|

**有参考图必须走 edits**（`curl -F "image=@/path/ref.jpg"`），不能用 JSON 假装带图。
**反例**：不要调网页口 `POST /api/generate`（那是浏览器会话用的）；不要只上传拿 URL 就当挂了参考图；Agent 口没有 `inputImages`/`imageUrls` 字段。

返回值：`data[0].b64_json` 或 `data[0].url`（图本身）+ `saved[0].url`（项目画板链接，报给用户）。

## 7. 错误码速查（原文报给用户，别硬重试）

- **400** `prompt_required` / `bad_board_id` / `REF_IMAGES_MISSING`（自称图生图没带上图）→ 按 message 改
- **401** 凭证无效/失效
- **402** `daily_cost`（本 key 当日金额到线）/ `platform_cost`（全平台熔断，不是你的错）
- **403** `agent_disabled` / `permission_denied` / `insufficient_scope`
- **408** 上游超时（**钱可能已扣**，先查流水再决定重发，别无缝连点）
- **429** `rate_limited`/`daily_images`/`concurrency`/`too_many_requests`/`platform_images` → 看 `Retry-After` 秒数等满再试，最多 3 次
- **500** 平台内部错（可能已扣费，别立刻原样重试）
- **503** `route_not_configured`（后台未配线路）

## 8. 视频（要用户本人登录 token，不是 Agent 凭证）

- 凭证出图口**不收视频模型**；视频走网页会话通道 `POST /api/generate` + `GET /api/tasks?taskId=`，需要用户本人的登录会话。
- 现查视频型号：`GET /api/v1/models?kind=video`
- 无会话就只答参数问题或引导用户去画布操作。

## 9. 与电商主图 MVP 的对接

原来的 MVP 用内置 Grok；**现在统一改用 YINTA**：
- 模型：Nano Banana Pro / gpt-image-2
- 主图用预设 `size=main`（2000x2000，1:1）
- 有产品图/模板图 → 走 `edits`（参考图锁产品/风格）
- 8 张套图 = 调 8 次，每次带同一套 Style Lock 后缀（见 `电商主图MVP\README.md`）
- **出图前必须先报价 + 等主人说"开始"**（这是 YINTA 的硬规矩，也是主人偏好）

## 10. 永远不要

- 把凭证写进文件/URL/日志/截图/聊天，或打印给用户
- 绕过 §2/§3 的确认与报价
- 用网页口 `/api/generate` 或 JSON 冒充图生图
- 对外宣称"投进去就自动出图"（画布通路要等版面主人打开画布）
- 把台账明细（同事提示词/作品/成本）转发到系统外