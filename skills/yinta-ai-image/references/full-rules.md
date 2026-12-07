---
name: yinta-image-generation
description: 通过 YINTA AI 视觉系统的凭证接口出图，凭证由使用者自己填，本文不含任何密钥
---

# YINTA AI 出图 · Agent Skill

> **这份文件里没有任何秘密**，可以放心转发、提交进仓库、丢进任意 Agent 的 skills 目录。
> 别人拿到它也出不了图——他得自己填凭证，烧的是他自己的额度，审计也记在他自己头上。

## 1. 你需要自己填凭证

把下面这一行的尖括号换成你自己的凭证，再开始调用：

```http
Authorization: Bearer <把你的凭证粘在这里>
```

- 凭证从哪来：平台「扩展中心 → Agent 调用 → 新建凭证」，明文只在创建或轮换的那一刻显示一次。
- ⚠️ **真正会花钱的是这把凭证，不是这份文件**：别提交进仓库、别贴进聊天记录、别写进日志或截图、别发给最终用户。
- 凭证形状（只是形状，`<…>` 段永远保持尖括号，它不是任何一枚真凭证）：yinta_<keyId>_<secret>
- 凭证只放请求头。本服务不接受 `?token=` / `?api_key=`——明文进 URL 就等于进访问日志。

## 2. 服务端地址与链路自检

- 本文生成时服务端报的地址：`http://${PRIVATE_IP}:3000`（**以你实际访问的地址为准**，转发给别人前先确认这一行）。
- 先跑一条只读自检，能返回 JSON 就说明链路通了：

```bash
curl -s "http://${PRIVATE_IP}:3000/api/agent/capabilities" -H "Authorization: Bearer <把你的凭证粘在这里>"
```

## 3. 有 yinta 就先用它，curl 是兜底

平台自带一个命令行工具（本仓 `bin/yinta`，Node 直接跑，不装任何依赖）。
第 1 节那把凭证怎么落到本机、第 2 节那条链路自检，它都一并代办了。
下面这几条命令来自清单的 `policy.loginCommands`，不是这里手抄的第二份菜单：

```bash
yinta login --server http://${PRIVATE_IP}:3000   # 设备码登录：终端给授权码 → 浏览器里点授权 → 本机拿到凭证，CLI 全程不碰密码
yinta doctor   # 链路自检：地址 / 协议版本 / 总开关 / 额度 / 单价表 / 凭据文件位置与权限
yinta gen -p "..." --dry-run   # 真出图；先加 --dry-run 只报价不发请求
yinta skills install --target <agent>   # 把本文这份零凭据说明书装进某个 Agent 的 skills 目录
```

为什么优先用它，而不是回到第 2 节手搓 curl：
- 被限流时它把服务端的 `Retry-After` **原文照抄**给人，不自己估一个等待秒数（重试次数另有硬上限，由服务端定）。
- 它**不认 `--password` 这一类旗标**——未知旗标当场报错并列出可选项。登录走设备码：授权码在终端，密码只在你自己的浏览器里输，
  永远不进命令行、不进 shell 历史、不进进程列表。
- `--dry-run` 只报价不花钱：先把「张数 × 单价（计价口径 ¥/张）」打给用户看，一个出图请求都不发给出图口；用户点头之后再去掉它跑同一条命令。
- 凭证只落在**你自己机器**上的凭据文件里，由 `yinta login` 写进去；本文自始至终不含凭证——
  它给的是一份说明书，不是一把钥匙，装不装 CLI 都不改变这一点。
- 让本机 Agent 直接拿到本文：`yinta skills install --target <agent>`。这台机器上已知的目标名：`claude-code / codex / agents / cursor`；清单里没有这张表，**填错时 CLI 自己会列出可选项，以它现场给的那份为准，别凭记忆猜**。
- 之后 `yinta doctor` 会顺手校验本机那份文件的指纹还在不在（被人改过会报出来）。
- ⚠️ 什么时候退回 curl：这台机器上没有 `yinta`，或者 `yinta doctor` 把「CLI 未被管理员关闭」那一行标成 ✗——
  CLI 登录由管理员在服务端明确打开才认（没打开时 `yinta login` 会直接被拒，返回里会写清是哪一项没开）。
  这时**回到第 2 节的 curl 口径**就行，那条路一直是通的，能力一模一样；别把「CLI 用不了」误当成自己参数写错了。

## 4. 标准出图流程（按顺序，不许跳步）

1. 向用户确认四件事：用哪个模型 / 比例与清晰度（或业务预设）/ 提示词与参考图 / 要几张、批量同参数还是每张换。
2. 用户没答的那项就别猜，问完再调。
3. 花钱的事先报价（张数 × 单价），等用户明确说"开始"再调。
4. 一次调用只出一张；要 N 张就调 N 次。
5. 成功后把返回里的 `saved[0].url` 报给用户——图已自动存进他的项目画板，不需要再回传。
6. 用户另外要求归档到本地文件夹时照做——自动回写项目画板和他自己的归档是两件事，不冲突。
7. 失败时把响应里的 `code` 原文报给用户，不要换个说法硬重试。

## 5. 参数只认清单，别凭记忆

下面所有取值都是服务端**在这一刻**给的快照，后台随时可能改线路、上下架模型。
能联网就先 `GET http://${PRIVATE_IP}:3000/api/agent/capabilities` 现查；查不到就问用户，**不许凭印象编一个模型名去试**。

## 6. 能调的端点

- **POST http://${PRIVATE_IP}:3000/api/v1/images/generations**（generations）
    - Content-Type：application/json
    - 参数：prompt＝必填，画面描述 ｜ model＝选填，见 models；留空用后台默认线路 ｜ size＝选填，如 "2048x2048" 或 "16:9"
    - 返回：{ created, data: [ { b64_json } 或 { url } ] }
    - 单次出图：1 张
- **POST http://${PRIVATE_IP}:3000/api/v1/images/edits**（edits）
    - Content-Type：multipart/form-data
    - 参数：prompt＝必填 ｜ model＝选填 ｜ size＝选填 ｜ image＝参考图，可多张：image=…&image[]=…
    - 返回：同上
    - 单次出图：1 张

**返回值结构**（成功时）：
- `data[0].b64_json` 或 `data[0].url`：图片本身。
- `saved[0].url`：已存到凭证人的项目画板的链接——**把这个报给用户**，让他能立刻点进去看。

## 7. 图生图（有参考图时必须走 edits）

- **端点**：`POST http://${PRIVATE_IP}:3000/api/v1/images/edits`
- **Content-Type**：`multipart/form-data`（不要用 JSON 假装带了参考图）。
- **字段**：`prompt` / `model` / `size` 同文生图；参考图用 `image`（单张）或多次 `image[]`（多张）。
- **CLI**：`yinta gen --prompt "…" --ref /path/to.jpg`（出现 `--ref` 即自动改走 edits）。
- **可直接跑的 multipart curl**：

```bash
curl -X POST http://${PRIVATE_IP}:3000/api/v1/images/edits \
  -H "Authorization: Bearer <把你的凭证粘在这里>" \
  -F "prompt=把这里换成画面描述" \
  -F "model=" \
  -F "size=2048x2048" \
  -F "image=@/path/to/ref.jpg"
```

- **反例（会失败或假图生图，别踩）**：
  1. 不要调网页口 `POST /api/generate` ——那是浏览器会话用的，不是 Agent 通道。
  2. 先上传拿到 URL ≠ 自动挂上参考图；生图请求里仍要带真实文件。
  3. Agent 正式口没有 `inputImages` / `imageUrls` 字段；那是网页 `/api/generate` 的字段。
  4. 若看到 `REF_IMAGES_MISSING` 或「参考图…解析为 0 张 / urls:0」：请求自称图生图但没带上图——用 edits + 真实文件重发（见第 7 节反例）。

## 8. 参数取值范围

- `model`（留空＝走后台默认线路）：gpt-image-2 / gpt-image-2-high（gpt-image-2-pro） / gpt-image-2.5-flare / gpt-image-2.5-sunburst / gemini-3.1-flash-image（Nano banana flash） / gemini-3-pro-image（Nano banana Pro） / gemini-nano-banana-2.1（Nano Banana 2.1） / qwen-image-2.1（Qwen Image 2.1） / doubao-seedream-5-5-261028（即梦5.5） / gpt-image-2.6-sunburst（GPT Image 2.6 Sunburst） / gpt-image-2.6-flare（GPT Image 2.6 Flare）
- `size` 两种写法都收：像素（如 `2048x2048`） 或 比例（如 `1:1`）。
    - 尺寸模式 `sizeMode`：visual（视觉） / business（业务（电商规格））
    - 可选比例：1:1 / 4:3 / 3:4 / 16:9 / 9:16 / 21:9
    - 可选像素尺寸：2048x2048 / 2048x1152 / 1152x2048 / 1536x1152 / 1152x1536
    - 电商业务预设（按用途直接选，最省事）：main（主副图（2000x2000）） / aplus_pc（高级A+ PC（1464x600）） / aplus_app（高级A+ APP（600x450）） / basic_aplus（基础A+（970x600）） / basic_aplus_2（基础A+2（970x300））
- `prompt` 必填（画面描述）；用户没给就**拒绝执行**，不许拿默认词凑一张。

## 9. 硬规矩（服务端执法，不是建议）

1. **一次调用只出 1 张**。要 N 张就调 N 次，本接口一次只出一张（批量在服务端没有入口）
- 客户端重试上限（clientRetryMax）：3
- 上游单次超时（upstreamTimeoutMs）：180000（约 180 秒，客户端超时别设得比它短）
- 花钱的事由人拍板：把要调几次、预计花多少先报给用户，**等用户明确说"开始"再调**。

## 10. 图落在哪里

- 出好的图由服务端自动写回这把凭证所属的项目画板，你不需要另存，也不需要把 base64 回传。每次调用后把返回里的 `saved[0].url` 报给用户，让他能立刻点进去看。
- 用户若另外要求你把图存进他本地某个文件夹、按他的归档规则命名摆放，照做：自动回写项目和他自己的归档是两件事，不冲突。
- **自动回写 vs 手动归档**：出好的图自动回到凭证人的项目画板，这是平台自动做的，不需要你额外操作。如果用户另外要求把图存到本地某个文件夹、按他的归档规则命名摆放，照做——两件事不冲突。

## 11. 动手前必须先问人（逐项问，别一次甩一张大表）

1. 用哪个模型（清单见第 8 节，不同模型价格差数倍，**没有默认值**）。
2. 比例与清晰度，或直接用哪个电商业务预设。
3. 提示词与参考图由谁给；参考图走 `edits` 端点。
4. 要几张、批量是同一套参数反复调用还是每张换参数。
用户没答的那一项就别猜。

## 12. 被限流 / 报错怎么办

- **400**：请求本身有问题——提示词为空、multipart 损坏等。按 message 改完再发，原样重发没用
- **401**：凭证无效或已失效（不区分不存在/禁用/吊销/过期，这是刻意的）
- **402**：金额上限到了——分两种：daily_cost 是这把 key 自己的，platform_cost 是**全平台当日合计**到熔断线（不是你的错，加你这把的额度也没用）；画布 compose 口的 402 是积分不足（insufficient_points/charge_failed），这条指令不会执行，也不占队列
- **403**：总开关未开 / 权限不足（agent_disabled）；若 code 是 permission_denied，那是调用身份（如游客）没有生图资格；若 code 是 insufficient_scope，这把凭证缺那个画布权限，重新签一把带它的花式；credential_required / session_required 见第 14 节
- **408**：上游超时。请求已经打到上游，**钱可能已经扣了**——先看调用流水再决定要不要重发，别无缝连点
- **429**：速率、当日张数、单 key 并发超限，或全平台当日张数到熔断（platform_images），看 code 与 Retry-After 头；code 是 too_many_requests 时是这把凭证校验失败太多被临时锁定，等 Retry-After
- **500**：平台内部错误（工作流执行失败等）。把 error.message 原文报给用户；尝试已打到上游、**可能已扣费**，不要立刻原样重试
- **503**：生图线路未配置（route_not_configured，后台问题，不是调用方的错）；code 是 server_error 时是平台闸门暂时不可用，稍后再试
- **走对端点时**，错误体里的 `code` 只会是这些：rate_limited / daily_images / daily_cost / concurrency / agent_disabled / invalid_api_key / platform_images / platform_cost / server_error / invalid_request / route_not_configured / permission_denied / too_many_requests / insufficient_scope / credential_required / session_required / prompt_required / bad_board_id / NO_SUCH_BOARD / NO_SNAPSHOT / REF_IMAGES_MISSING / queue_full / no_such_job / insufficient_points / charge_failed / already_final / canvas_queue_unavailable / canvas_boards_error / canvas_board_error / canvas_compose_error / canvas_job_error / canvas_pending_error / canvas_finish_error / job_write_failed / charge_mark_failed / gate_error
- 若看到 `REF_IMAGES_MISSING`：你调成了网页口 `POST /api/generate`——按第 7 节反例改回 `edits` + 真实文件重发。若响应里**根本没有 `code`**（如 multipart 解析失败），照 `error.message` 原文改请求。
- 429 读响应头 `Retry-After`（秒），等满那么久再试，最多重试 3 次；还不行就把 code **原文**报给用户，**不许换个说法硬试、不许拆成多次小请求绕额度**。
- 请求中途断线 / 你这侧超时：上游可能已经出图并计费（尝试即计量）。先让用户查调用流水或余额再决定要不要重发，**不许立刻原样连点**。
- 你填的那把凭证自己的速率、并发、当日张数与金额，以及今天已经用了多少，调一次 `GET http://${PRIVATE_IP}:3000/api/agent/capabilities`（带你的凭证），返回里的 `quota` 段就是——本文不含这些，因为它们属于你。

### 你这把凭证的具体上限

本文不含凭证，所以不列具体数字。带凭证调一次 `GET http://${PRIVATE_IP}:3000/api/agent/capabilities`，返回里的 `quota` 段会给你：
- `rpm`：每分钟请求数
- `maxConcurrent`：同时出图数
- `dailyImages`：当日张数上限
- `dailyCost`：当日金额上限（元）
- “今天已用”的图片张数与金额（元）两项（字段名以返回为准）
- 当日额度到 UTC+8 次日 0 点归零。

## 13. 读后台台账（只有带这个权限的凭证才管，没有就直接跳过这一节）

台账权限是管理员单独签发的一种凭证，**和出图权限是两回事**。你这把有没有，调一次 `GET http://${PRIVATE_IP}:3000/api/agent/ledger`（带你的凭证）就知道：403 且 `code` 是 `insufficient_scope` 说明没有，那就别再试，回去找管理员。

- `GET http://${PRIVATE_IP}:3000/api/agent/ledger` —— 全员台账汇总，和管理后台同一份数据、同一套算法。默认统计最近 30 天，换窗口用 `?days=90`，全部历史用 `?days=all`。返回 `totals`（人数/张数/占用字节/成本/价值/ROI 倍数/毛利率）、`byDay`、`byModel`、`points`（积分池与各组）、`users` 数组（每人：显示名、组、是否组长、积分余额、张数、占用、成本、价值）。
- `GET http://${PRIVATE_IP}:3000/api/agent/ledger?view=records` —— 逐条出图记录，含提示词与图片地址。只看某人 `?username=某人`，不限时间 `?days=all`，翻页用 `?offset=`（返回里有 `total` / `nextOffset` / `hasMore`，`limit` 最大 200）。
- **两个都只有 GET**。这两个口不花钱、不占你的当日出图张数，但也别拿它们当出图口用。
- **逐条记录里刻意没有"这一张花了多少钱"**：成本只在汇总那一份的按人/按天/按模型三张账里，两边口径不同。用总成本除以条数摊到每条上是假数，不许这么算，也不许把两份数据拼成一张表报给人。
- 台账里是同事的提示词、作品和成本。给人看之前先想清楚给谁看：**统计结论可以报，原始明细不要外发，更不要贴进任何公开页面或系统外的地方**。

## 14. 无限画布：参考图 + 提示词 = 结果图（要 canvas.* 权限的凭证才管）

这一节和前面出图那几节是**两条不同的通路**，别混：第 6/7 节那两个口是"把图打给你"，
这一节是"把一条指令投进同事那块画布里，由画布那头执行、图落回画布版面"。
两把权限（`canvas.read` 只读、不花钱；`canvas.compose` 投指令、花钱）都得由凭证自己带上，**没带就是 403 insufficient_scope，重试没有用**，去重签一把。

- **语义就一条**：参考图 + 提示词 = 结果图。参考图给 `referenceImageUrls`（站内 `/uploads/…` 或 http(s) 地址）或 `referenceNodeIds`（画布里已有节点的 id），提示词给 `prompt`。
- ⚠️ **声明了参考图却一张都没解析出来，服务端当场 400 拒掉**（`REF_IMAGES_MISSING`），不会静默出一张纯文字图还回你一句成功。
  这条硬规矩是刻意的：以前外部的 AI 就是把线接对了、参考图却被吞掉，然后所有人一起以为是"接错线"。
- 只给 `prompt` 不给参考图＝往画布投一条纯文字生图指令，也是允许的，只是别管它叫图生图。

### 14.1 先搞清版面在哪一块（读操作，一个像素都不生成）

```bash
# 我名下有哪几块画布版面（拿 boardId 用）
curl -s "http://${PRIVATE_IP}:3000/api/agent/canvas/boards" \
  -H "Authorization: Bearer <把你的凭证粘在这里>"

# 某一块版面的最新快照：节点、连线、每个节点上的提示词都在里面
curl -s "http://${PRIVATE_IP}:3000/api/agent/canvas/board?boardId=?boardId=<第 1 条给的 boardId>" \
  -H "Authorization: Bearer <把你的凭证粘在这里>"
```

- 返回里那句 `warning` / `staleWarning` 是真的：**这是云端备份，不是实时版面**。画布开着但同步周期没到，你读到的就是上一版。要核对实时状态，让画布里的人自己看一眼。
- 节点的 `contentKind` 是 `data-url` 时说明那张图只在浏览器本地（几百 KB 的 base64），这种地址给你没用，`url` 会是空串——别拿它当参考图。

### 14.2 投一条「参考图 + 提示词 = 结果图」（这一条花钱）

```bash
curl -s -X POST "http://${PRIVATE_IP}:3000/api/agent/canvas/compose" \
  -H "Authorization: Bearer <把你的凭证粘在这里>" \
  -H "Content-Type: application/json" \
  -d '{"boardId":"<boardId>","referenceNodeIds":["<nodeId>"],"referenceImageUrls":["/uploads/…/a.png"],"prompt":"把材质换成磨砂玻璃","model":"","size":"1:1"}'
```

- 成功返回 `{ ok, jobId, status:"queued", charged, cost }`。`charged` 照实写：这台机器开着积分体系时它是 true（这一笔已经扣了），平台没开积分时它是 false——一分钱都没动，别提"已经花掉了"。
- `model` / `size` 留空就走画布里那个人自己配好的渠道与档位（第 8 节那张菜单管的是出图口，不是这个口）。
- ⚠️ **必须说清楚的一句：投完不等于出图。** 这条指令躺在队列里，只有当**这块版面的主人把画布打开、画布自己轮询取件**的那一刻才真的执行。画布不在线就一直是 `queued`，超时转 `failed`。别对用户说"已经出好了"，也别以为它能无人值守跑。
- ⚠️ 积分是在**受理这一刻**扣的，画布之后一直没上线也不退。所以投之前先确认对面画布开着。

### 14.3 查这条跑到哪一步了（只读，不花钱）

```bash
curl -s "http://${PRIVATE_IP}:3000/api/agent/canvas/job?jobId=?jobId=<第 14.2 条给的 jobId>" \
  -H "Authorization: Bearer <把你的凭证粘在这里>"
```

- `status` 四个值：`queued`（已受理已计费，还没人取件）→ `delivered`（画布取走了，正在执行）→ `succeeded`（看 `resultUrls`）/ `failed`（看 `error`，中文原因）。
- 这个口 `canvas.read` 与 `canvas.compose` 任一即可（查的是你自己名下的活，只读不花钱）。
- 轮它的节奏别太密：取件要等人上线，秒级轮询只会把你自己的 rpm 吃光（429）。

### 14.4 队列与上限（服务端说了算，这里只是当场快照）

- 同一块版面排队上限 `20` 条，满了就 429 `queue_full`——别再投，先让人打开画布。
- 排队超过 `24` 小时没人取件自动转 `failed`。
- 终态指令留 `7` 天后清掉，之后查就是 `no_such_job`。
- 版面读取单次最多 `800` 个节点，超了返回里 `truncated:true`。
- 投进去的指令要等这块版面的主人打开画布、画布轮询 pending 取件之后才真的执行；画布不在线就一直 queued，超时转 failed。积分是受理那一刻扣的，不退。

### 14.5 另外两个口不要碰（它们是画布浏览器自己的）

- `GET /api/agent/canvas/pending?boardId=?boardId=` 与 `POST /api/agent/canvas/job/finish`：取件与回写结果，**只认网页登录态**。
  凭证打它们一律 403 `session_required`——这不是漏配，是刻意：外部 AI 若能自己取件，就能把自己投的指令标成"已交付"却永远不执行，
  一条花了钱的指令就这么被无声吞掉。你要做的只有 14.2 投出去 + 14.3 查状态。

### 14.6 画布这组口的错误码（含义写死在这里，别再猜）

- **401**：无凭证 / 凭证无效或已失效（不存在、被禁用、被吊销、已过期对外是同一句话，这是刻意的）。
- **403**：无权限。`insufficient_scope`＝这把没带对应的 `canvas.read` / `canvas.compose`，重签一把才有用；`credential_required`＝你用网页登录态来调画布凭证口；`session_required`＝你拿凭证去调了浏览器的取件口（见 14.5）。
- **402**：积分不足（`insufficient_points` / `charge_failed`），或这把 key 当日金额上限到线（`daily_cost`）、全平台当日熔断（`platform_cost`）。**这条指令不会执行也不会占队列**，去充值或换一把。
- **429**：限流。`rate_limited` / `concurrency` / `daily_images` 看 `Retry-After` 等满再试；`queue_full` 不是让你重试的，是让你先确认画布开没开。
- **404**：`NO_SUCH_BOARD`（boardId 不属于这个账号，或压根没这块）、`NO_SNAPSHOT`（这个人还没同步过画布云快照）、`no_such_job`（jobId 不存在或不是你的）。后两种都别重试。
- **400**：`prompt_required` / `bad_board_id` / `REF_IMAGES_MISSING`（见 14.2 那条硬规矩）。

## 15. 视频生成：参数菜单与执行路径（要出视频先读这节）

- **先说口径**：凭证通道的出图口（第 6/7 节）**不收视频模型**。视频执行走网页会话通道（卡片画布 / 无限画布 / PS 插件）；
  只有当 AI 拿到用户本人的登录会话（与 PS 批量同场景）时，才用 `POST http://${PRIVATE_IP}:3000/api/generate` 提交、
  `GET http://${PRIVATE_IP}:3000/api/tasks?taskId=` 轮进度。会话 token 是用户本人的登录态，**别发给别人**；没有会话就只回答参数问题，或引导用户去画布操作。
- 现取启用视频型号：`GET http://${PRIVATE_IP}:3000/api/v1/models?kind=video`（凭证可调）。
- 权限位（管理员开通，没开对应服务商全不可用）：即梦 Seedance＝`videoJimeng` ／ 闭源 LconAI＝`videoClosed` ／ 本机 MinimaxH3＝`videoLocal`。

### 15.1 视频型号菜单（服务端这一刻的快照，现查为准）

- **`wan2.7-r2v-720P`**（Wan 2.7 R2V 720P）：5–15 秒、步长 5；分辨率 720p；比例 16:9 / 9:16 / 1:1 / 4:3 / 3:4 / 21:9；**必须给参考图**
- **`omni_flash-10s`**（Omni Flash 10s）：10–10 秒、步长 10；分辨率 见现查；比例 16:9 / 9:16；参考图可选

### 15.2 提交字段（/api/generate 的 JSON，会话通道）

- `model`：必填，视频型号 id（见 models）
- `prompt`：必填，视频描述
- `videoSeconds`：整数秒，按型号 durMin/durMax/durStep 取值（个别分辨率上限更紧，见 durMaxByRes）
- `size`：比例（如 16:9）或像素，见型号 ratios/sizeMode
- `vquality`：分辨率，见型号 res
- `videoMode`：frames=首尾帧模式 / reference=多参考模式
- `inputImages`：参考图 URL 数组；requireRef=true 的型号必须给
- 提交成功返回 taskId 后轮 `/api/tasks`，把结果 URL 报给用户；视频失败把 error 原文报给用户，别硬重试。
- 视频纳入台账/统计/当日金额上限（与出图同口径）；权限位由管理员开通，没开则对应服务商型号不可用

## 16. 永远不要

- 把凭证写进任何文件、URL、日志、截图或聊天记录；也不要把它打印给用户看。
- 替用户做登录、代填密码，或改动他的项目内容。
- 绕过第 8 节或第 11 节的任何一条上限。
- 用网页口 `/api/generate` 或只上传不带文件的 JSON 冒充图生图（见第 7 节反例）。
- 把视频模型填进凭证出图口（第 6/7 节不收视频模型）；视频按第 15 节的会话通道与参数菜单走。
- 把第 13 节的台账明细转发到系统外——那是别人干过的活和写的提示词。
- 拿第 14 节的凭证去调浏览器的取件口 `pending` / 回写口 `job/finish`（那是画布自己的，凭证进去一律 403）。
- 对外宣称"指令投进去画布就会自动出图"：第 14.2 节写得很明白，那要等版面的主人把画布打开。

---

（本文由服务端从能力清单现生成：`GET http://${PRIVATE_IP}:3000/api/agent/skill.md`。后台改线路后重新下载一份即可，改手里这份文件不会改服务端。）
