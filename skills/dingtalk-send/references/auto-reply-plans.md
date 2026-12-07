# 钉钉监听 + 代理回复方案（待启用）

> 2026-12-02 与主人对齐的方案，**尚未实现**。主人说「后面有需要再让你做」。
> 启用时读这个文件，或让我从 engram 取 `decision/dingtalk-auto-reply-plan`。

## 方案 B（人在环，主人推荐先做）

```
监听 dws event consume（Stream 长连接，NDJSON）
  → 过滤白名单（只盯指定人/群）
  → chat message list-direct 拉上下文
  → LLM 生成 2–3 个候选回复
  → 推给主人确认
  → 主人说「发1」
  → chat message send --ai-tag=false
```

**特点**：出错在主人看到之前，影响低；几乎零失控风险；开发量小。

## 方案 C（全自动）

技术栈与 B 相同，**只去掉确认门**。必须额外加：

| 必加机制 | 原因 |
|---|---|
| 严格触发判断 | 只有「明确是提问/需要回应」才回 |
| 并发队列 | 多条消息同时来不能乱套 |
| 冷却期 | 同会话 60 秒最多回 1 条，防止连发露馅 |
| 幂等 | 按 `openMessageId` 去重，断线重连会重放事件 |
| 硬编码黑名单 | 老板/客户/敏感词一律不回 |
| 失败重试 + 日志 | 不能静默失败 |
| 回滚窗口 | 发送后 60 秒内可 `chat message recall` |
| 随时喊停 | 主人的手动刹车 |

## 关键技术事实（已实测）

- `dws event list` 列出 30+ 个可订阅事件，IM 相关：
  - `user_im_message_receive_o2o_all` — 所有单聊消息
  - `user_im_message_receive_group_all` — 所有群聊消息
  - `user_im_message_receive_at` — 被 @ 的消息
  - `user_im_message_receive_user` — 指定某人发的消息
  - `user_im_message_read_o2o` / `_group` — 消息被已读
  - `user_im_message_reaction_o2o` / `_group` — 收到表情回应
- 底层是 **DingTalk Stream 长连接**，不需要公网 IP、不用开端口
- 常驻监听用 `pty_spawn` 起 `dws event consume <event> > log.ndjson`

## 落地阶段（建议顺序）

| 阶段 | 内容 | 验证点 | 风险 |
|---|---|---|---|
| **P0** | 只监听不发送 | 事件收得到吗？延迟？断线吗？ | 无 |
| **P1** | 加过滤 + 上下文 + 候选生成 | 生成质量够用吗 | 无 |
| **P2** | 推送 + 确认后发送 | 整链路跑通 | 低 |
| **P3** | 黑名单 + 冷却 + 日志 | 生产可用 | 低 |

**P0 约 10 分钟就能验证这条路通不通**，且完全无风险。

## 已知硬伤（C 方案尤其明显）

1. **`emotion send` 不支持 `--ai-tag`** → 一定带「通过AI发送」角标
2. **`--ai-tag=false` 的实际效果待客户端确认**（2026-12-02 对照实验中，`messageAiSendFlag` 无论 true/false 都是 `DWS`，读取接口看不出区别）
3. **公司合规未知** → 是否允许 AI 代发工作消息，需主人确认
4. **信任风险** → 同事发现是 AI 回复，信誉受损

## 恢复方式

主人说类似「做钉钉自动回复」「按 B 方案实现」时：
1. 读本文件 + engram `decision/dingtalk-auto-reply-plan`
2. 建 skill `dingtalk-auto-reply`
3. 从 **P0** 开始，只监听不发送
