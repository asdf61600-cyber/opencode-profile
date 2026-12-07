# Agent 记忆 & 多 Agent 编排 · 调研笔记

> 调研日期：2026-11-27
> 方法：GitHub Search API，8 组关键词（agent memory / long-term memory / multi-agent orchestration / autonomous agents / agent framework memory / agentic memory / task orchestration），按 star 排序、去重后共 **269** 个仓库。
> 用途：需要选记忆方案或多 Agent 编排方案时，先读这份清单，再决定接哪个。

## 一、精选：记忆层

| 仓库 | 星 | 形态 | 为什么值得看 |
| --- | ---: | --- | --- |
| mem0ai/mem0 | 69.5k | Python / 自托管或托管 | 通用长期记忆层，drop-in，生态和集成最全；适合先跑通"记住/召回"闭环 |
| vectorize-io/hindsight | 63.8k | 记忆服务 | 主打"会学习的记忆"，适合对话型 agent 越用越准 |
| DeusData/codebase-memory-mcp | 49.2k | MCP + 图 | 代码库记忆，把代码/文档/基础设施连成持久图，最贴编码 agent |
| volcengine/OpenViking | 42.9k | 上下文数据库 | 记忆、知识 RAG、技能统一成一个上下文库，自进化 |
| topoteretes/cognee | 33.7k | Python 记忆平台 | 知识图谱式长期记忆，可配小模型本地跑 |
| rohitg00/agentmemory | 30.6k | 编码 agent 记忆 | 专为编码 agent，宣称有真实基准背书 |
| gastownhall/beads | 29.1k | 编码 agent 记忆升级 | 给现有编码 agent 加"记忆层"，接入成本低 |
| letta-ai/letta | 25.6k | 有状态 agent 平台 | MemGPT 路线：记忆块可自编辑，适合研究"agent 如何管理自己" |
| MemoriLabs/Memori | 17.6k | Python 记忆层 | LLM 无关，把 agent 执行轨迹转成结构化持久记忆 |
| memvid/memvid | 17.4k | 单文件记忆 | 不想维护 RAG/向量库时，一个文件搞定检索 |
| akitaonrails/ai-memory | 16.5k | CLI 记忆 | 编码 CLI 的长期记忆 + 跨厂商交接，贴合本机工作流 |
| NevaMind-AI/memU | 14.6k | 跨 agent 个人记忆 | 多个 agent 共享同一份"你"的记忆 |
| EverMind-AI/EverOS | 14.0k | Markdown 本地优先 | 文件即记忆，可读可改、自进化，最符合"可审计的记忆" |
| MemTensor/MemOS | 12.5k | 记忆 OS | 超持久 + 混合检索 + 跨任务技能复用 |
| trailhq/Trail-Code | 11.5k | 团队共享记忆 | 编码 agent 共享代码地图与团队历史决策 |
| Gentleman-Programming/engram | 8.3k | Go 单二进制 + MCP | 最省事：SQLite + FTS5，自带 MCP/HTTP/CLI/TUI |
| plastic-labs/honcho | 8.3k | Python 记忆库 | 构建有状态 agent 的记忆后端 |
| tigerless-labs/agent-memory | 4.0k | Markdown + 本地检索 | 极简、可读，带 sleep-time 整理机制 |

## 二、精选：多 Agent 编排

| 仓库 | 星 | 形态 | 为什么值得看 |
| --- | ---: | --- | --- |
| bytedance/deer-flow | 85.9k | SuperAgent harness | 长任务（研究/编码/创作），沙箱 + 工具 + 子 agent + 记忆 |
| ruvnet/ruflo | 82.5k | harness / swarm | 多玩家 swarm、自主工作流、对话式编排 |
| FoundationAgents/MetaGPT | 71.5k | 多 agent 框架 | 角色分工的"AI 软件公司"范式，影响了很多后续项目 |
| crewAIInc/crewAI | 61.3k | 角色编排 | 最主流的多 agent 框架，文档与生态成熟 |
| Yeachan-Heo/oh-my-claudecode | 41.1k | Claude Code 团队编排 | 把 Claude Code 变成可分工的团队 |
| OpenBMB/ChatDev | 34.9k | 多 agent 协作 | 研究/教学价值高，完整软件协作流程 |
| openai/openai-agents-python | 30.9k | 轻量多 agent | 官方、API 简洁，适合嵌入现有系统 |
| openai/swarm | 22.2k | 教学框架 | 理解 handoff / routine 的最佳读物 |
| cft0808/edict | 17.1k | 中文多 agent 编排 | 三省六部式分工，带实时看板和审计轨迹 |
| HKUDS/DeepCode | 16.9k | Agent harness | harness + loop engineering + 编排一体 |
| OrchestratorInc/agent-orchestrator | 15.2k | agent 车队 | 从任务到合并 PR，桌面 + 移动端监督 |
| omnigent-ai/omnigent | 11.6k | meta-harness | 统一编排 Claude Code / Codex / Cursor / Pi 等 |
| holaboss-ai/holaOS | 11.4k | agentic workspace | 企业自建 agent 工作台，100+ 集成 |
| hatchet-dev/hatchet | 8.4k | 任务编排引擎 | 持久化工作流 / 后台任务，适合把 agent 当 worker |
| kyegomez/swarms | 7.4k | 多 agent 框架 | 企业向，结构清晰 |
| open-multi-agent/open-multi-agent | 7.1k | TS 运行时 | 审批流 + 可验证运行记录，适合生产 |
| EverMind-AI/Raven | 6.3k | harness of harnesses | 持久、自进化的多 agent 生态 |
| Tencent/LoopForge | 6.1k | 编码交付编排 | 人工审批门禁，编排 CodeBuddy/Codex/Claude Code |
| VRSEN/agency-swarm | 4.6k | 编排框架 | 可靠、上手快 |
| awslabs/cli-agent-orchestrator | 1.7k | CLI agent 编排 | tmux 隔离，编排 Claude Code/Kiro/Codex |
| open-mercato/cezar | 1.2k | 编码 agent 编排 | **直接支持 OpenCode**，并行跑 Claude Code/Codex/Pi |

## 三、精选：方法论 / 必读

| 仓库 | 星 | 为什么值得看 |
| --- | ---: | --- |
| humanlayer/12-factor-agents | 27.5k | 生产级 agent 的 12 条原则，判断"该不该用 agent"的标尺 |
| deepset-ai/haystack | 27.1k | 编排 + RAG 的生产框架，模块化管线思路 |
| NirDiamant/GenAI_Agents | 25.1k | 50+ 教程，从聊天机器人到多 agent |
| FareedKhan-dev/all-agentic-architectures | 4.8k | 35 种 agent 架构（MemGPT/Reflexion/LATS/GraphRAG…） |
| pguso/ai-agents-from-scratch | 4.9k | 从零实现，真正理解函数调用、记忆、ReAct |

## 四、落地建议（给 OpenCode）

1. **最快见效**：`engram` 或 `ai-memory` —— 单二进制/CLI，接成 MCP 或 shell 工具，给编码会话加长期记忆。
2. **通用方案**：`mem0` —— 有托管和自托管，适合先验证"记住偏好/项目背景"。
3. **文件派**：`EverOS` / `tigerless-labs/agent-memory` —— 纯 Markdown，和现在的 `AGENTS.md` 思路一致，最容易审计和迁移。
4. **代码记忆**：`codebase-memory-mcp` 或 `Trail-Code` —— 给 agent 一张代码地图，减少重复探索。
5. **编排**：先用 `openai-agents-python` 理解 handoff；要跑编码 agent 车队，看 `omnigent` / `cezar` / `cli-agent-orchestrator`。

## 五、Top 50 高星总榜（原始池）| # | 星 | 仓库 | 语言 | 简介 |
| ---: | ---: | --- | --- | --- |
| 1 | 311515 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | JavaScript | The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development for Claude Code, Code |
| 2 | 85869 | [bytedance/deer-flow](https://github.com/bytedance/deer-flow) | Python | An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories, tools, skill, suba |
| 3 | 82532 | [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | TypeScript | 馃寠 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conversational AI systems. |
| 4 | 71497 | [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT) | Python | 馃専 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming |
| 5 | 69536 | [mem0ai/mem0](https://github.com/mem0ai/mem0) | Python | The Memory Layer for AI Agents - Drop-in memory infrastructure for AI agents and apps. Context that persists. Built for production. |
| 6 | 63792 | [vectorize-io/hindsight](https://github.com/vectorize-io/hindsight) | Python | Hindsight: Agent Memory That Learns |
| 7 | 61323 | [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | Python | Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers agents to work toge |
| 8 | 56781 | [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | Go | Secure, fast, efficient, battle-tested at Alibaba's scale. Hybrid architecture code review tool: deterministic pipelines + LLM Agent, precis |
| 9 | 49240 | [DeusData/codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) | C | Local code intelligence for developers and AI agents. Connect code, docs and infrastructure in a persistent graph, with CBM Lens, MCP tools, |
| 10 | 48107 | [zhayujie/CowAgent](https://github.com/zhayujie/CowAgent) | Python | Open-source personal AI assistant & Agent Harness. Plans tasks, runs tools and skills, self-evolves with memory and knowledge. Multi-agent,  |
| 11 | 42920 | [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | Python | Self-evolving Context Database for AI Agents. Unify Agent Memory, Knowledge RAG and Skills. |
| 12 | 41218 | [codewhale-hq/Codewhale](https://github.com/codewhale-hq/Codewhale) | Rust | Open-source Rust coding agent for terminal, web, and desktop. Any model, multi-agent fleets, MCP & plugins, OS sandboxing, and session recei |
| 13 | 41093 | [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | TypeScript | Teams-first Multi-agent orchestration for Claude Code |
| 14 | 40782 | [pingcap/tidb](https://github.com/pingcap/tidb) | Go | TiDB is built for agentic workloads that grow unpredictably, with ACID guarantees and native support for transactions, analytics, and vector |
| 15 | 34891 | [OpenBMB/ChatDev](https://github.com/OpenBMB/ChatDev) | Python | ChatDev 2.0: Dev All through LLM-powered Multi-Agent Collaboration |
| 16 | 33667 | [topoteretes/cognee](https://github.com/topoteretes/cognee) | Python | Cognee is the open-source AI memory platform for agents. Give your AI agents persistent long-term memory with small models for free |
| 17 | 31222 | [TencentCloud/TencentDB-Agent-Memory](https://github.com/TencentCloud/TencentDB-Agent-Memory) | TypeScript | TencentDB Agent Memory is a team-level memory hub for AI Agents 鈥?turning conversations, docs, and code into four reusable memory assets (Ch |
| 18 | 30895 | [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | Python | A lightweight, powerful framework for multi-agent workflows |
| 19 | 30615 | [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory) | TypeScript | #1 Persistent memory for AI coding agents based on real-world benchmarks |
| 20 | 29145 | [gastownhall/beads](https://github.com/gastownhall/beads) | Go | Beads - A memory upgrade for your coding agent |
| 21 | 27450 | [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) | TypeScript | What are the principles we can use to build LLM-powered software that is actually good enough to put in the hands of production customers? |
| 22 | 27120 | [deepset-ai/haystack](https://github.com/deepset-ai/haystack) | Python | Open-source AI orchestration framework for building context-engineered, production-ready LLM applications. Design modular pipelines and agen |
| 23 | 25566 | [letta-ai/letta](https://github.com/letta-ai/letta) | - | Platform for stateful agents: AI with advanced memory that can learn and self-improve over time. |
| 24 | 25144 | [NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents) | Jupyter Notebook | 50+ tutorials and implementations for Generative AI Agent techniques, from basic conversational bots to complex multi-agent systems. |
| 25 | 22354 | [jnMetaCode/agency-agents-zh](https://github.com/jnMetaCode/agency-agents-zh) | Shell | 馃幁 277 涓嵆鎻掑嵆鐢ㄧ殑 AI 涓撳瑙掕壊 鈥?鏀寔 Claude Code/Cursor/Copilot 绛?20 绉嶅伐鍏凤紝瑕嗙洊宸ョ▼/璁捐/钀ラ攢/閲戣瀺绛?20 涓儴闂ㄣ€傚惈 64 涓腑鍥藉競鍦哄師鍒涙櫤鑳戒綋锛堝皬绾功/鎶栭煶/寰俊/椋炰功/閽夐拤/Qt 涓婁綅鏈?鏈烘璁捐锛夈€傛惌閰嶇紪鎺掑櫒 agen |
| 26 | 22176 | [openai/swarm](https://github.com/openai/swarm) | Python | Educational framework exploring ergonomic, lightweight multi-agent orchestration. Managed by OpenAI Solution team. |
| 27 | 22085 | [1jehuang/jcode](https://github.com/1jehuang/jcode) | Rust | High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows |
| 28 | 21749 | [xerj-org/xerj](https://github.com/xerj-org/xerj) | Rust | AI search engine and MCP server for bots and agents. One Rust binary indexes code, docs, logs, JSONL/CSV and PDFs for BM25 full-text, vector |
| 29 | 20809 | [kortix-ai/CompanyOS](https://github.com/kortix-ai/CompanyOS) | TypeScript | Kortix CompanyOS 鈥?the open-source operating system for the AI-native company. Connect every data source, orchestrate agents, and keep their |
| 30 | 20008 | [agent0ai/agent-zero](https://github.com/agent0ai/agent-zero) | Python | Agent Zero AI framework |
| 31 | 19996 | [wanshuiyin/Auto-claude-code-research-in-sleep](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) | Python | ARIS 鈿旓笍 (Auto-Research-In-Sleep) 鈥?Lightweight Markdown-only skills for autonomous ML research: cross-model review loops, idea discovery, an |
| 32 | 19927 | [elizaOS/eliza](https://github.com/elizaOS/eliza) | Java | Open source agentic operating system |
| 33 | 18441 | [xming521/WeClone](https://github.com/xming521/WeClone) | Python | Build a portrait of your life. Assistants that know you better. Clones that sound more like you. |
| 34 | 18387 | [arc53/DocsGPT](https://github.com/arc53/DocsGPT) | Python | Private AI platform for agents, assistants and enterprise search. Built-in Agent Builder, Deep research, Document analysis, Multi-model supp |
| 35 | 17758 | [TransformerOptimus/SuperAGI](https://github.com/TransformerOptimus/SuperAGI) | Python | <鈿★笍> SuperAGI - A dev-first open source autonomous AI agent framework. Enabling developers to build, manage & run useful autonomous agents q |
| 36 | 17625 | [MemoriLabs/Memori](https://github.com/MemoriLabs/Memori) | Python | Memori is agent-native memory infrastructure. A LLM-agnostic layer that turns agent execution and conversation into structured, persistent s |
| 37 | 17438 | [memvid/memvid](https://github.com/memvid/memvid) | Rust | Memory layer for AI Agents. Replace complex RAG pipelines with a serverless, single-file memory layer. Give your agents instant retrieval an |
| 38 | 17272 | [xbtlin/ai-berkshire](https://github.com/xbtlin/ai-berkshire) | HTML | AI 鏃朵唬鐨勪集鍏嬪笇灏旓細鍩轰簬 Claude Code / Codex 鐨勪环鍊兼姇璧勭爺绌舵鏋躲€傚反鑿茬壒路鑺掓牸路娈垫案骞陈锋潕褰曞洓澶у笀鏂规硶璁?+ 澶欰gent骞惰鐮旂┒銆倈 AI-era Berkshire: a value investing research framework built  |
| 39 | 17135 | [cft0808/edict](https://github.com/cft0808/edict) | Python | 馃彌锔?涓夌渷鍏儴鍒?路 OpenClaw Multi-Agent Orchestration System 鈥?9 specialized AI agents with real-time dashboard, model config, and full audit trail |
| 40 | 16875 | [HKUDS/DeepCode](https://github.com/HKUDS/DeepCode) | Python | "DeepCode: Open Agentic Coding (Agent Harness & Loop Engineering & Multi-Agent Orchestration)" |
| 41 | 16488 | [akitaonrails/ai-memory](https://github.com/akitaonrails/ai-memory) | Rust | Solution for long term memory for agent coding CLIs and to facilitate handoff between different agent vendors |
| 42 | 16199 | [raga-ai-hub/RagaAI-Catalyst](https://github.com/raga-ai-hub/RagaAI-Catalyst) | Python | Python SDK for Agent AI Observability, Monitoring and Evaluation Framework. Includes features like agent, llm and tools tracing, debugging m |
| 43 | 15584 | [NanmiCoder/cc-haha](https://github.com/NanmiCoder/cc-haha) | TypeScript | 鏈湴浼樺厛鐨勮法骞冲彴 Claude Code / AI Agent 妗岄潰宸ヤ綔鍙帮細澶?Agent 鍗忎綔銆丟it Worktree銆佷唬鐮?Diff銆佹妧鑳藉競鍦恒€佸妯″瀷銆丆omputer Use銆佹闈㈠疇鐗╋紱鏀寔寰俊銆侀涔︺€侀拤閽夊強 H5 绛夎繙绋嬭闂€?/ Local-first Claude  |
| 44 | 15208 | [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | TypeScript | Plan, run and supervise fleets of agents from task to merged PR. Desktop (macOS, Windows, Linux) + iPhone & Android apps.  Supports Claude C |
| 45 | 14647 | [NevaMind-AI/memU](https://github.com/NevaMind-AI/memU) | Python | Personal memory across agents |
| 46 | 14016 | [EverMind-AI/EverOS](https://github.com/EverMind-AI/EverOS) | Python | One portable memory layer for every AI agent: local-first, Markdown-native, user-owned, and self-evolving across apps, tools, and workflows. |
| 47 | 14016 | [OpenByteInc/QuantDinger](https://github.com/OpenByteInc/QuantDinger) | Python | The most complete open-source, self-hosted Agentic Trading OS鈥擜I research, Python strategies, factor discovery, backtesting, optimization, p |
| 48 | 13066 | [simular-ai/Agent-S](https://github.com/simular-ai/Agent-S) | Python | Agent S: the state-of-the-art open source computer use agents |
| 49 | 12523 | [MemTensor/MemOS](https://github.com/MemTensor/MemOS) | TypeScript | Self-evolving memory OS for LLM & AI Agents: ultra-persistent memory, hybrid-retrieval, and cross-task skill reuse, with 35.24% token saving |
| 50 | 11832 | [EKKOLearnAI/ekko-studio](https://github.com/EKKOLearnAI/ekko-studio) | TypeScript | Ekko Studio is a local-first AI workspace for multi-agent chat, coding, and visual workflows, available on desktop and the web. |
