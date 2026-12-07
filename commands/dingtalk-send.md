---
description: 用本人钉钉号发消息（文字/图片/收藏表情包/文件）。用法：/dingtalk-send 发给刘洋 说"晚上开会"
---

任务：用 `dingtalk-send` skill 发钉钉消息。目标：$ARGUMENTS（若为空，问我要发给谁、发什么）。

**⚠️ 铁律：任何钉钉用法变更都必须当次更新 skill，包括 dws 升级、发现新命令、修正错误做法。**

1. **定位 dws**：`$env:APPDATA\npm\dws.ps1`（v1.0.70+）。旧版 `~/.winsight/runtime/dws/dws.exe` 是 v1.0.37，发不了图片，勿用。
2. **认证**：`dws auth status`；未登录就 `dws auth login` 并提示我扫码。
3. **找人**：
   - 先 `dws contact user search --query "<名字>"`。
   - 若报 `PAT_ORG_POLICY_DENIED`（通讯录被策略拦），改用 `dws chat search --keyword` 找群 → `dws chat group members --id <群ID>` 拉成员（**v1.0.70 没有 `list` 子命令**），按 `memberNick`/`memberEmpName` 匹配，取 `openDingtalkId`。
   - **同名多人必须列出来让我选**（例：公司有两个「${COLLEAGUE}」，一个带（Syl）后缀）。用 `question` 工具给选项，每项含：昵称、所在群、最近是否聊过。判断权重：**最近有对话 > 同业务群 > 昵称带后缀 > 只在大群**。
   - 只找到 1 个但昵称带后缀（如「（Syl）」）→ 提示我确认是不是本人。
4. **发送**：
   - 文字：`dws chat message send --open-dingtalk-id <id> --content "<内容>" --ai-tag=false -y`
   - 图片/图文：`--content "文字 ![说明](本地绝对路径)" --ai-tag=false`（自动上传，最多3张）
   - **收藏表情包**：`dws chat emotion list` 拿 mediaId+emotionId → `dws chat emotion send --media-id <m> --emotion-id <e> --open-dingtalk-id <id> --uuid <键>`（**此接口不支持 --ai-tag，会带角标**）
   - 文件：`dws chat +messages-send --as user --user <userId> --msg-type file --file <相对路径> --ai-tag=false`
   - **AI 角标默认关闭**，所有能带的命令都加 `--ai-tag=false`。
5. **验证（不可省）**：
   - `dws chat message query-send-status --open-task-id <taskId> --format json` → 期望 SUCCESS
   - `dws chat message list-direct --open-dingtalk-id <id> --time "<今天00:00:00>" --forward true --limit 30` → 搜到这条才算真送达
   - **发图片/表情必须检查消息 `resources[].url` 是否存在**（有 url 才是真图，否则裂图）
   - ⚠️ `--forward` 必须 `true`；`--limit` 别太大以免截断
6. **回报**：昵称+部门、内容前30字+字数、时间、sendStatus、openMessageId、会话核对结果、**AI角标：带/不带**。

细节见 `~/.config/opencode/skills/dingtalk-send/SKILL.md`。

