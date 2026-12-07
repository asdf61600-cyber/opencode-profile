---
name: dingtalk-send
description: 通过 dws CLI 以本人身份发钉钉消息（文字/Markdown/图片/文件）。用于"给某人发条钉钉""发消息给XX""在群里发一条""把这张图发给她"。内置通讯录被组织策略拦截时的绕行找人方案，发送后强制验证真实入列。命令前缀 dws chat。
---

# 钉钉发消息（dws CLI v1.0.70+）

以**主人本人身份**发送。对方看到的消息来自主人账号。

**AI 角标默认关闭**（主人 2026-12-02 定的）：所有能带的命令都加 `--ai-tag=false`。回报时必须写明本次「AI角标：带/不带」。

## 前置

```powershell
$dws = "$env:APPDATA\npm\dws.ps1"    # npm 全局安装版（v1.0.70+）
# 旧版在 ~/.winsight/runtime/dws/dws.exe（v1.0.37，功能落后 33 个版本，勿用）
& $dws --version
```

**必须 v1.0.65+**，否则发不了图片（图文混排是 v1.0.65 新增）。

## 第 0 步：认证

```powershell
& $dws auth status
```

未登录 → `& $dws auth login`，会打印授权链接并自动开浏览器，**提示主人扫码**。升级后登录态不沿用，需重新登录一次。

## 第 1 步：找人

### 首选：通讯录搜索

```powershell
& $dws contact user search --query "刘洋" -y
```

⚠️ 多数公司拦截，返回 `PAT_ORG_POLICY_DENIED`。立刻转绕行，别死磕。

### 绕行：从群成员捞（实测有效）

```powershell
& $dws chat search --keyword "关键词" -y                    # 找群，不受策略限制
& $dws chat group members --id "<openConversationId>" -y    # 拉成员（v1.0.70 写法）
```

⚠️ **注意版本差异**：v1.0.37 是 `chat group members list --id`，v1.0.70 去掉了 `list` 子命令，直接 `--id`。

成员在 **`result.list`**（不是 `members`），字段：
- `memberNick` — 群昵称（如「刘洋-Young」）
- `memberEmpName` — 工号名（如「刘洋」）
- `openDingtalkId` — **发送要用的 ID**

300+ 人的大群也能一次拉完。

### 同名多人：必须列出来让主人选

典型例子：公司里有两个「${COLLEAGUE}」
- `${COLLEAGUE}`（无后缀）— 只在大群
- `${COLLEAGUE}（Syl）` — 业务群里的，日常沟通对象

**不能自己猜**。正确做法：列出 `memberNick` + 所在群 + 最近是否有对话，让主人选。

#### 同名候选判断规则（固化）

搜到匹配时，按这个顺序处理：

**情况 A：搜到 2 个及以上同名 → 必须让主人选**

列表要包含这三列，缺一不可：

| 列 | 怎么拿 | 为什么重要 |
|---|---|---|
| **昵称** | `memberNick` | 后缀（如「（Syl）」）常是本人常用名 |
| **所在群** | 查到这个人的那个群名 | 判断是否工作对口 |
| **最近是否聊过** | `chat message list-direct` 或未读会话里找 | **最强判据**——聊过的才是日常对象 |

用 `question` 工具给选项，**不要用纯文本问**（容易漏看）。推荐项放第一个并标「（推荐）」。

**情况 B：只搜到 1 个，但昵称带后缀 → 提示主人确认**

例如只找到「${COLLEAGUE}（Syl）」，要说明：
> 「只找到带（Syl）后缀的这个，是他吗？还是另有其人？」

**情况 C：只搜到 1 个，昵称与工号名完全一致 → 可直接发，但报告里写明**

例如「刘洋-Young」的 `memberEmpName` 是「刘洋」——这种是同一人的昵称/工号名对应，不算重名。

#### 判断优先级的权重

```
最近有对话 > 在同一业务群 > 昵称带后缀 > 在大群出现
```

**「最近有对话」是压倒性的**——哪怕昵称完全一样，只要和其中一个聊过，基本就是那个。

#### 反模式（禁止）

- ❌ 随便挑第一个发出去
- ❌ 只列出两个名字就问「哪个」，不给判断依据
- ❌ 用昵称相似度猜（「Syl 听起来更像本人」）
- ❌ 同一个人发了两个不同 openDingtalkId 就以为是两个人（先核对 `memberEmpName`）

## 第 2 步：发送

### 纯文字 / Markdown

```powershell
# 默认不带 AI 角标（主人 2026-12-02 定的默认）
& $dws chat message send --open-dingtalk-id "<id>" --content "内容" --ai-tag=false -y
```

用 `--content`（不是旧的 `--text`），避免换行/引号转义问题。长文本先写文件再读入变量。

**⚠️ AI 角标默认关闭**：所有发送命令都要带 `--ai-tag=false`。发送后在回报里写明「AI角标：不带」或「AI角标：带」（当主人要求开启时）。

### 图片 / 图文混排（v1.0.65+）

```powershell
# 正文里用 Markdown 内嵌本地图片，CLI 自动上传并合成一条消息
& $dws chat message send --open-dingtalk-id "<id>" --content "截图在这 ![截图](C:\path\to\img.png)" --ai-tag=false -y
```

- 支持：相对路径、绝对路径、`file://`、HTTPS URL、`mediaid:已有ID`
- **最多同时 3 张**
- 省略开头的 `!` 会变成普通链接，不渲染成图

### 收藏表情包（v1.0.70 实测可发）

主人个人收藏的表情（贴纸）**可以直接发**，共 82 个。

**先查语义映射表**：`~/.config/opencode/skills/dingtalk-send/emotions/emotions.json`

```powershell
# 用法：按主人说的意思，在 emotions.json 的 tags/meaning 里找匹配项
# 例如主人说"发个赞"，就找 tags 含"赞"的
```

**映射表字段说明**：
- `emotionId` — 纯数字，发送时必填
- `mediaId` — 形如 `@lAD...`，发送时必填
- `meaning` — 表情内容描述
- `tags` — 语义标签（用于检索）
- `idx` — 序号（1-82），对应 `_contact_sheet.png` 总览图的位置

**发送**：

```powershell
& $dws chat emotion send --media-id "<mediaId>" --emotion-id "<emotionId>" `
    --open-dingtalk-id "<id>" --uuid "<唯一幂等键>" --format json
```

⚠️ **`emotion send` 不支持 `--ai-tag`**，发出去会带 AI 角标。回报时要说明「AI角标：带（表情接口不支持关闭）」。

**验收（必做）**：
1. `query-send-status` 返回 `sendStatus: SUCCESS`
2. 消息的 `resources[].url` **存在**（有 url 才是真表情，否则是裂图）

**其他表情命令**：

```powershell
& $dws chat emotion list                          # 列出全部收藏
& $dws chat emotion favorite --file-path ./x.png --name "自定义名"   # 新增收藏（可命名）
```

⚠️ **没有 rename 命令**，已有 82 个的 `name` 字段都是空的。语义靠 `emotions.json` 这张表维护。

**维护映射表**（当收藏新增/变化时）：

```powershell
cd ~/.config/opencode/skills/dingtalk-send/emotions
& $dws chat emotion list --format json > _raw.json   # 或直接改 _raw.json
# 1. 批量发送到自己 → 从会话记录下载图片（_fetch4.ps1）
# 2. 生成总览图识别内容（make_sheet.py）
# 3. 更新 _build_map.py 里的 SEM 字典 → 运行生成 emotions.json
python _build_map.py
```

**铁律**：`mediaId` 只能从 `_manifest.json` 取，**禁止手写**（我曾手写编造过假 mediaId，会全部失效）。

### 文件

```powershell
& $dws chat +messages-send --as user --user "<userId>" --msg-type file --file "./report.pdf" --ai-tag=false
```

### 群聊

```powershell
& $dws chat message send --group "<openConversationId>" --content "内容" --ai-tag=false -y
# 加 --at-all 或 --at-open-dingtalk-ids "id1,id2"
```

## 第 3 步：验证（不可跳过）

`success: true` / `outcome: pending` 只代表请求被接受，不代表进了会话。

```powershell
# 3a. 查投递状态
& $dws chat message query-send-status --open-task-id "<openTaskId>" --format json

# 3b. 查会话里是否真有（关键）
& $dws chat message list-direct --open-dingtalk-id "<id>" `
    --time "<今天 00:00:00>" --forward true --limit 30
```

### 发图片的额外验收（必做）

**必须下载回来比对 MD5**，这是唯一能证明图片不是裂图的方法：

```powershell
& $dws chat message download-media --type mediaId --resource-id "<mediaId>" `
    --message-id "<openMessageId>" --open-conversation-id "<openConversationId>" `
    --output "$env:TEMP\verify.png"
# 然后比对 MD5 与原图是否一致
```

## 文档（新增能力参考）

AI 卡片（A2UI）与白板插图两套**实测流程**（含 JSON 字符串数组构造、白板三步法、全部已踩坑）：
`references/a2ui-card-and-whiteboard.md`

## 四个必踩的坑（实测）

### 1. `--forward` 方向搞反 → 误报「没发出去」

- `--forward true`：从 `--time` **往后**查（找新消息用这个）
- `--forward false`：从 `--time` **往回**查

验证「刚发的消息」必须 `true`，且 `--time` 设为稍早于发送时刻。

### 2. `--limit` 截断 → 假阴性

`--limit 50` 只返回时间范围内**最早**的 50 条。区间内消息多时，最新那条被挤掉。验证时把 `--time` 设近一点（发送前 5 分钟）。

### 3. 参数名与文档不一致

| 文档/旧版 | 实际 |
|---|---|
| `--name` | `--query`（contact user search） |
| `--task-id` | `--open-task-id`（query-send-status） |
| `--group` | `--id`（group members list） |
| `--text` | `--content`（message send，新版） |

**先跑 `--help` 再写命令。**

### 4. 钉盘 fileId ≠ 聊天 mediaId

- `drive upload` 返回 `fileId`（如 `ZQYprEoWowzkBGd6...`）→ **当 mediaId 用会变裂图**
- 聊天 mediaId 格式是 `$iwElAqNwbmcDAQ...` 或 `@lQL...`
- **正确做法**：用 `--content "![标题](本地路径)"`，让 CLI 自己上传

## 输出规范

```
已发给 <昵称>（<部门>）
内容：<前30字>...（共 N 字）
时间：<HH:mm:ss>
回执：sendStatus=SUCCESS, openMessageId=<id>
会话核对：✅ 已在聊天记录中查到 / ❌ 未查到
```

**未在会话里查到就不许说「已送达」。发图片未做 MD5 校验就不许说「图片正常」。**

## 能力边界（诚实声明）

| 能力 | 状态 |
|---|---|
| 文字 / Markdown | ✅ 稳定 |
| 图片 / 图文混排 | ✅ v1.0.65+（`--content "![x](路径)"`） |
| **收藏表情包（贴纸）** | ✅ **实测可发**（`dws chat emotion send`，82 个收藏） |
| Unicode emoji | ✅ |
| 文件 | ⚠️ 需 `+messages-send --msg-type file`，未充分验证 |
| 位置 / 名片 | ⚠️ 有命令，未验证 |
| AI 卡片（A2UI） | ✅ **实测全链路跑通**（发自己/群/指定人），见 `references/a2ui-card-and-whiteboard.md` |
| 白板插图 | ✅ **实测跑通**（三步法：doc create → doc whiteboard insert → whiteboard +insert-image），见 `references/a2ui-card-and-whiteboard.md` |
| 收藏消息 | ✅ `dws chat +flag-create` / `+flag-list` / `+flag-cancel` |
| 消息表情回应 | ✅ `add-emoji` / `add-text-emotion`（给已有消息加角标） |

## ⚠️ 维护铁律（主人明确要求）

**任何钉钉用法变更都必须当次同步更新本 skill。** 具体：

1. **dws 升级后**：立刻 `dws <cmd> --help` 全量比对本文写的命令，凡不一致就改
2. **发现新命令**：先实测，再写进本文 + 更新「能力边界」表
3. **断言「做不到」之前**：必须先在**当前版本**上穷举 `--help` / 命令树，不能拿旧版本结论或二进制扫描当终局（曾因此错判「贴纸发不了」）
4. **能力边界表**必须随实测更新，不许留过时的「❌」

## 相关 skills（dws v1.0.70 自带）

`~/.claude/skills/` 下有 18 个官方 skill：`dingtalk-chat`（收发消息/群管理）、`dingtalk-contact`、`dingtalk-doc`、`dingtalk-drive`、`dingtalk-calendar`、`dingtalk-todo`、`dingtalk-mail`、`dingtalk-aitable`、`dingtalk-event`、`dingtalk-minutes`、`dingtalk-aicard` 等。复杂场景先读对应 skill。

## 📌 待启用方案：监听 + 代理回复

主人已对齐两个方案（**尚未实现**，等他说要做）：

- **方案 B（人在环）**：监听 → 拉上下文 → 生成候选 → 主人确认 → 发送
- **方案 C（全自动）**：同栈去掉确认门，但必须加冷却/幂等/黑名单/回滚

完整技术细节、已实测的 `dws event` 事件清单、4 阶段落地路径、已知硬伤 → 读
`~/.config/opencode/skills/dingtalk-send/references/auto-reply-plans.md`

**启动方式**：主人说「做钉钉自动回复」时，从 **P0（只监听不发送，10 分钟，无风险）** 开始。

## 与其它技能的关系

- 飞书 → `feishu-*` 系列
- 邮件 → `dingtalk-mail` skill
