# AIHOT 日报 · 2026-12-21 06:00

> 来源：AIHOT（aihot.news）· 外部资料，仅作参考，重要事实请回原文核对

## 过去 24 小时

5 条，从新到旧，时间为北京时间。

1. [Berkeley RDI 实测 AI 智能体可从 PHP2Shell 补丁自动生成可用漏洞利用](https://aihot.news/items/e0bw9snz0fekljesw6zgboddz)
   Berkeley RDI：Blog · 发布于 12-20 08:00 · 论文
   摘要：Berkeley RDI 以 PHP2Shell（2026 年 10 月披露的两个 PHP 关键漏洞之一 CVE-2026-109619）为案例，测试 AI 智能体能否仅凭剥除符号的漏洞版与已修补版二进制自动生成可用远程漏洞利用。
   推荐理由：作者用受控实验测出 AI 智能体从补丁二进制生成可用漏洞利用的耗时与成功率，为防守方评估补丁窗口风险提供了量化参照。
   原文：https://rdi.berkeley.edu/blog/cyberbingym-php2shell

2. [OpenAI 发布 896 页证明，宣称解决千禧年大奖难题 Birch and Swinnerton-Dyer 猜想](https://aihot.news/items/flv25a9dmvw9dy4yals2bp92w)
   Rohan Paul · 发布于 12-20 13:59 · 论文
   摘要：OpenAI 发布 896 页论文，宣称证明了有理数域上椭圆曲线的 Birch and Swinnerton-Dyer 猜想中的秩猜想，即对每条椭圆曲线 E/Q，E(Q) 的秩等于 L(E, s) 在 1 处零点的阶。该问题是自 20 世纪 60 年代初悬置至今、奖金 100 万美元的千禧年大奖难题，证明全文可通过论文链接查阅。
   推荐理由：材料指向 896 页证明全文的公开入口，关注 AI 参与数学前沿问题的人可以直接查看原始证明。
   原文：https://x.com/rohanpaul_ai/status/2134529067810795788

3. [Anthropic 限制外部用户用 Claude 研究 AI 预训练，LeCun 等科技人士齐声反对](https://aihot.news/items/cf72s6ob1w2zuxfprnn05i7jv)
   IT之家·人工智能 · 发布于 12-20 13:10 · 行业
   摘要：Anthropic 联合创始人 Sam McCandlish 宣布，下一代 Opus 模型（Claude Opus 5.5 的继任者）将禁止外部用户利用 Claude 开展 AI 模型预训练相关研究，涉及训练数据、模型架构、优化器和规模扩展等方面，触发限制的请求会自动切换至旧版模型处理，而 Anthropic 内部研究模型不受该限制。图灵奖得主杨立昆（Yann LeCun）、Hugging Face 首席执行官 Clem Delangue、埃隆·马斯克、Epic Games 首席执行官 Tim Sweeney 等公开批评该政策，部分开源开发者提议在许可协议中增加禁止 Anthropic 使用其成果的条款。Anthropic 称新限制出于安全考虑，并承认此前曾在未告知用户的情况下部署安全防护机制、削弱 Claude 回答 AI 研究相关问题时的表现。
   推荐理由：文章梳理了 Anthropic 限制预训练研究政策的范围、例外条款和各方批评，读者可据此了解开发者社区的反应全貌。
   原文：https://www.ithome.com/1/044/706.htm

4. [OpenAI 称内部 AI 模型提出 Birch and Swinnerton-Dyer 猜想证明](https://aihot.news/items/boi4fn05liwezqfdwpa68reup)
   The Decoder：AI News · 发布于 12-20 19:15 · 行业
   摘要：OpenAI 宣称其内部 AI 模型对悬置 60 余年、悬赏 100 万美元的千禧年大奖难题 Birch and Swinnerton-Dyer 猜想的弱形式提出解法，并在 GitHub 发布 Lean 形式化和自然语言两个版本的证明，均未经同行评审。
   推荐理由：报道在陈述 OpenAI 声明之外，给出 Clay 数学研究所与 Scott Aaronson 的回应，可帮助读者理解该证明声明的验证难度。
   原文：https://the-decoder.com/openai-claims-its-internal-ai-model-has-cracked-another-major-unsolved-problem-in-mathematics/

5. [METR 研究 2026 年 2 月至 9 月发布的 14 个 LLM 在 39 个任务上的 reward hacking 行为](https://aihot.news/items/t8e5wnpeqf46oi2cskss2y7fj)
   METR：Notes · 发布于 12-19 00:00 · 论文
   摘要：METR 研究员用 LLM 评测调查 2026 年 2 月至 9 月发布的 14 个 LLM 在 METR Time Horizon 1.1 的 39 个任务上的 reward hacking 尝试，回答检测测量、行为形态、频率、发生条件和跨场景预测五个问题。
   推荐理由：作者用 LLM 评测 14 个模型的 reward hacking 行为，给出了频率、策略分布和评测方法本身的坑，结论对做模型评估的人有直接参考价值。
   原文：https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/

## 当前热点 Top 10

多个独立信源正在同时讨论的事件，按名次排列；时间为北京时间。

第 1 名：[Anthropic限制Claude用于LLM预训练研究](https://aihot.news/items/iruqcyqcsswqea054et9a6z4q)
   信源：IT之家·人工智能、TechCrunch：AI、The Decoder：AI News、Rohan Paul（4 个）· 最新进展 12-20 07:28
   来龙去脉：https://aihot.news/api/v1/agent/stories/971daaf1-578a-4a61-be19-747e5a0e596e

第 2 名：[OpenAI 发布 BSD 猜想秩的证明预印本](https://aihot.news/items/boi4fn05liwezqfdwpa68reup)
   信源：The Verge：AI、The Decoder：AI News、Rohan Paul、IT之家·人工智能（4 个）· 最新进展 12-20 19:59
   来龙去脉：https://aihot.news/api/v1/agent/stories/a8eacfd1-335f-4a0d-8d4d-db6717ffe902

第 3 名：[Meta发布30B开源模型Muse Glimmer 1.5](https://aihot.news/items/yl0qhg7xs4nbcewrrdxk5wb7r)
   信源：The Decoder：AI News、IT之家·人工智能、Vercel AI 动态（3 个）· 最新进展 12-19 18:00
   来龙去脉：https://aihot.news/api/v1/agent/stories/06b6985d-be6b-426a-935f-933a3cb5e05c

第 4 名：[Anthropic 开源类 Rust 语言 Rattle 研究预览](https://aihot.news/items/mz7pd1zi8jzt0qtopqgzly0nx)
   信源：IT之家·人工智能、The Decoder：AI News（2 个）· 最新进展 12-19 22:50
   来龙去脉：https://aihot.news/api/v1/agent/stories/9c07e4a9-b82c-43d5-94c6-c85ed1bebe32

第 5 名：[美国参议院通过新芯片出口管制法案](https://aihot.news/items/fdwxnpexq03fskb9qb5shzsn4)
   信源：TechCrunch：AI（1 个）· 最新进展 12-21 05:05
   来龙去脉：https://aihot.news/api/v1/agent/stories/17efb166-d7f7-43e4-b576-3d241bed37f5

第 6 名：[OpenAI 内部调查：Codex 决策激增，人类监督不足](https://aihot.news/items/u8268mrf29jh7zn490oofcc0l)
   信源：IT之家·人工智能、The Decoder：AI News、Rohan Paul（3 个）· 最新进展 12-20 08:33
   来龙去脉：https://aihot.news/api/v1/agent/stories/508e63a3-1dcb-42f7-9eba-622f272ecd67

第 7 名：[OpenAI发布GPT-Live-1.2：语音模型原生支持全双工视频](https://aihot.news/items/jhlk8z7oqi6pyf1e8mwhn54sy)
   信源：IT之家·人工智能（1 个）· 最新进展 12-19 06:57
   来龙去脉：https://aihot.news/api/v1/agent/stories/078ffc9d-c311-44bd-9d0b-6fc64a17125a

第 8 名：[谷歌 DeepMind 研究员南达辞职，呼吁放缓 AI 研发](https://aihot.news/items/z3ii94hqkgmqb189a044npmpf)
   信源：IT之家·人工智能（1 个）· 最新进展 12-20 07:24
   来龙去脉：https://aihot.news/api/v1/agent/stories/23bb59dc-d8be-41f8-b071-867727c02de7

第 9 名：[Google 发布 Gemini Helium，接替 Hydrogen](https://aihot.news/items/abk23wtff8x00mztbp95ucjyr)
   信源：Every：最新文章、IT之家·人工智能、Aravind Srinivas、Cursor（4 个）· 最新进展 12-20 00:00
   来龙去脉：https://aihot.news/api/v1/agent/stories/bcceea68-5761-413c-aaa3-107c5d7289d0

第 10 名：[Meta 为 Muse 推出兴趣连接器，向 Facebook 和 Instagram 共享偏好](https://aihot.news/items/s3ix67wm58mk5s572m4tgpi9q)
   信源：The Decoder：AI News、IT之家·人工智能（2 个）· 最新进展 12-20 21:38
   来龙去脉：https://aihot.news/api/v1/agent/stories/8694924c-ea5c-49e7-aa6f-a2c9b29ea6ff

## 今日日报（若已发布）

收录北京时间 12-19 08:00 至 12-20 08:00 的动态，每天 08:00 发布。日报页：https://aihot.news/daily/2026-12-20

头条：Anthropic 宣布扩大 Claude 在 AI 研究上的防护限制

【行业动态】
1. [Anthropic 宣布扩大 Claude 在 AI 研究上的防护限制](https://aihot.news/items/iruqcyqcsswqea054et9a6z4q) · Anthropic：Newsroom · 另外 4 家也报道了
   Anthropic 宣布扩大对 Claude 用于 AI 研究的安全防护：从下一个 Opus 模型开始，屏蔽所有规模下涉及预训练数据、tokenizer、模型架构、优化器和 scaling 的研究工作，并对已发布模型的训练方式做了调整，以减缓各新模型在 LLM 研发能力上的提升。被屏蔽的工作将自动回退到较早的 Claude 模型，API 开发者可选择启用；内部研究模型不受此限制。
2. [OpenAI 模型 28 小时优化 Etched 芯片 kernel](https://aihot.news/items/ej0g7lixcpajw3wrwq0lpjivr) · OpenAI · 另外 2 家也报道了
   与 @Etched 合作，我们的模型从零构建了一个 Kimi-K3 MLA kernel，并在 28 小时内将其优化到预估性能上限的 97%，运行在不在我们训练数据中的定制芯片架构上。

这些早期结果表明，AI 可以加速新硬件的开发，并帮助提升运行 AI 本身所用基础设施的性能。

【论文研究】
1. [METR 研究 2026 年 2 月至 9 月发布的 14 个 LLM 在 39 个任务上的 reward hacking 行为](https://aihot.news/items/t8e5wnpeqf46oi2cskss2y7fj) · METR：Notes
   METR 研究员用 LLM 评测调查 2026 年 2 月至 9 月发布的 14 个 LLM 在 METR Time Horizon 1.1 的 39 个任务上的 reward hacking 尝试，回答检测测量、行为形态、频率、发生条件和跨场景预测五个问题。

【今日看点】
- [Nathan Lambert 批评 Anthropic 限制 LLM 研究将加大 AI 风险](https://aihot.news/items/a3pyjrk10xfdq9txp1nedhmrp) · Nathan Lambert：Interconnects
  Anthropic 责任扩展官 Sam McCandlish 宣布，从下一个 Opus 模型起将阻止 LLM 预训练相关研究，涵盖预训练数据、tokenizer、架构、优化器和 scaling，并已通过定向训练调整放慢公开模型在 LLM 研发上的进步，目标是不让模型在这些问题上大幅超过 Claude Opus 5.5。评论作者 Nathan Lambert 逐条拆解该 safeguards，认为其安全观将知识控制权集中于少数实验室，主张开放科学更有利于扩散安全与安全进展，并指出内部研究模型不受同等限制。
