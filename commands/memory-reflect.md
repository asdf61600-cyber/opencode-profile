---
description: 综合召回长期记忆（AGENTS.md + engram + EverOS），回答「以前决定/做过什么」。用法：/memory-reflect [主题或问题]；无参数时回顾近期记忆与偏好。
---

请执行一次全量记忆召回，主题/问题为：$ARGUMENTS（若为空，则回顾近期记忆与偏好）。

按以下顺序收集，每一步都要真实调用工具，不要凭印象回答：

1. 读取 `C:\Users\Administrator\.config\opencode\AGENTS.md`，重点看「记忆协议」「已落地的记忆栈」「写入与召回纪律」及相关小节。
2. engram：调用 `mem_context`（近期上下文）和 `mem_search`（用 $ARGUMENTS 或关键词检索；无参数时用近期/偏好关键词）。
3. EverOS：调用 `search_memory`（关键词检索）和 `get_profile`（用户画像；若已获取过则跳过重复调用）。

综合三路结果后，用中文回答：

- 先给结论，再给细节。
- 每条结论后标注来源：`[AGENTS.md]` / `[engram#id]` / `[everos#id]`；没有可标注 id 时用 `[engram]` / `[everos]`。
- 三路结果矛盾时，说明矛盾点，不要擅自取舍。
- 某一路确实没查到或为空时，明说「没找到」，不要编造。
