---
description: 启动 AI 原型流水线（先验证业务逻辑、再做高保真、最后才编码）。用法：/prototype [想做的产品一句话描述]
---

任务：按 `ai-prototype-pipeline` skill 跑原型流水线，主题：$ARGUMENTS（若为空，先问我想做什么产品）。

1. **建目录**：在当前项目下建 `prototype/`，后续所有产物按 skill 的目录约定落盘。
2. **阶段 A 起步**：先找我要"产品背景卡"（产品名/形态/目标用户/核心任务/使用场景/MVP 范围/明确不做/关键业务规则/平台限制/未确定问题）。我给不全就用 skill 的提示词 #1 先做需求澄清，把"必须现在确认"的问题一次问清。
3. **硬闸门**：每个阶段结束停下，用五段式汇报（当前阶段/本轮产物/关键决策/待确认问题/是否达下一阶段标准），等我确认才进下一阶段。不许跳步、不许一次出整套高保真。
4. **独立评审**：阶段 E（低保真走查）和阶段 I（高保真验收）必须派 `reviewer` 子代理全新上下文评审，产物写进 `04-review.md` / 验收记录。
5. **原型实现**：低保真=灰阶可点 HTML 放 `prototype/lo-fi/`；高保真=带样式可点 HTML 放 `prototype/hi-fi/`，先出 `05-state-matrix.md` 再批量套版；页面 ID 全程不变。
6. **交付**：验收通过后输出 `prototype/06-handoff.md`（V1.0 交付说明），我说"开始实现"才进编码，届时用 `spec-driven-development` 转 spec。

提示词全文在 `~/.config/opencode/skills/ai-prototype-pipeline/references/prompts.md`，按阶段取用，不要凭记忆改写。
