---
title: 环境与配置位置
updated: 2026-12-29
sources:
  - AGENTS.md
  - session:2026-12-29（Strata 思考档位接入）
  - opencode.json
  - engram:2(config/opencode-memory-stack)
  - engram#3
  - engram#5
  - engram#6
  - engram#7
  - engram#12
---

# 环境与配置位置

## 系统

- Windows，终端 PowerShell；路径用 Windows 风格，命令优先给 PowerShell 版本。
- Python 3.12.5；Node 22.23.5（context-mode 要求 Node >= 24.15，故未采用，见 decisions.md）。
- 本机常驻 Adobe Photoshop（做图片/设计稿处理；遇到过 Montserrat 缺失字体问题）。

## 本地 AI 网关 magpie

- OpenAI 兼容网关：`http://127.0.0.1:3425/v1`，回环请求密钥任意（配置里用 `magpie`）。
- 默认模型：`magpie/group/never-stuck`（provider `magpie`，网关内模型 ID `group/never-stuck`）。
- provider 配置在 `~/.config/opencode/opencode.json`；模型目录插件 `~/.config/opencode/plugins/magpie-models.js`。
- **Strata 模型思考档位已启用**（2026-12-29，主人拍板正式启用）：`strata/qwen4-35b-a3b-ud-q8_k_xl` 在 opencode.json `providers.magpie.models` 注入 none/low/high 三档（variants 数组，每项 `{id, settings:{reasoningEffort}}`）。端到端实测：#none→reasoning=0、#high→reasoning=3102 且难题正确做信息论下界分析；网关后端认 `reasoning_effort`（curl 四组对照验证），`none` 可完全关思考。**用法**：TUI 模型选择器切档 / 模型引用 `magpie/strata/qwen4-35b-a3b-ud-q8_k_xl#high` / agent 配置 `variant` 字段。**铁律**：别直接改 `plugins/magpie-models.js`（magpie 自动生成重写；插件头注释明确 opencode.json 用户字段优先、V2 config models 在 transform 之后叠加）。备份 `opencode.json.bak-20261229-variants-test`（回滚=拷回）。medium/xhigh/max 未在该后端验证，未加入。验证方法备查：`session.create` 传 `#variant` → `fetch opencode:///api/session/<id>/message` 看 `model.variant` 和 `tokens.reasoning`（返回结构 `{data:[...]}`）。

## OpenCode 配置位置

- 主配置：`C:\Users\Administrator\.config\opencode\opencode.json`（providers/mcp/servers）。
- 长期记忆文件：`C:\Users\Administrator\.config\opencode\AGENTS.md`（每会话自动加载）。
- 自定义命令：`~/.config/opencode/commands/`（如 `memory-reflect.md`、`dingtalk-send.md`、`prototype.md`）。
- 外部知识库：`~/.config/opencode/references/agent-memory-orchestration.md`（269 个记忆/编排仓库 + 精选）。
- 备份：`opencode.json.bak-*` / `service.json` 同目录。

## 记忆栈组件位置

- engram：`~/.opencode/bin/engram.exe`，DB `~/.engram/engram.db`（SQLite+FTS5）。
- EverOS：服务 `http://127.0.0.1:8000`，Markdown 在 `~/.everos`。
- **本地语义记忆栈已启用**（2026-12-17）：EverOS 的 `[embedding]`=Qwen3-Embedding-0.6B、`[rerank]`=Qwen3-Reranker-0.6B，均指向本机 `127.0.0.1:8091`（自建 FastAPI 服务，代码在 `Documents\默认项目\everos-local-embed-rerank\server.py`，非付费 API）；33 条存量已 backfill 向量化；MCP 检索方法 `EVEROS_SEARCH_METHOD=hybrid`。
- **8091 是按需拉起 + 闲置自退**（2026-12-19）：`EMBED_IDLE_TIMEOUT`（默认 900s）无请求即自退；OpenCode 的 everos MCP 启动时（shim `~/.opencode/bin/everos-mcp-keyword.py`）自动拉起；`everos-ensure.ps1`（登录+每15min）在 8091 不在线时也拉起。**关键**：EverOS 只在服务启动时探测 embed 能力，所以 EverOS 冷启动前必须让 8091 已就绪，否则 `capabilities.embed=false`，向量语义静默降级为关键词。
- 运维脚本：`~/.opencode/bin/memory-*.py/.ps1`，keep 清单 `memory-keep.json`。
- 归档：`~/.memory-archive`；遗忘计划任务 `MemoryForget-Weekly/Monthly`。
- 本页体系：`~/.config/opencode/memory-pages/`。

## compaction-memory 插件（2026-11-27 起）

- 插件：`C:\Users\Administrator\.config\opencode\plugins\compaction-memory.js`（OpenCode 自动发现，无需写 opencode.json）。
- 快照：`C:\Users\Administrator\.config\opencode\compaction-snapshots\<session>.md` 与 `.json`；同目录 `status.json`（`ok:true` = hook 已注册）。
- 作用：压缩前提取文件路径、目录、工具调用、用户指令并按 session 累积合并，避免默认压缩摘要丢失关键信息（engram#3, 2026-11-27）。

## 钉钉/dws 与相关 skills（2026-12-02）

- dws CLI 当前版本 v1.0.70：`$env:APPDATA\npm\dws.ps1`；旧版残留 `~/.winsight/runtime/dws/dws.exe`（v1.0.37）勿用（engram#7, 2026-12-02）。
- 自建 skill：`~/.config/opencode/skills/dingtalk-send/SKILL.md` + `~/.config/opencode/commands/dingtalk-send.md`；A2UI/白板流程写在 `references/a2ui-card-and-whiteboard.md`（engram#6, engram#12, 2026-12-02）。
- 原型流水线 skill：`~/.config/opencode/skills/ai-prototype-pipeline/`（SKILL.md、references/prompts.md、commands/prototype.md），产物约定在项目 `prototype/` 目录（engram#5, 2026-12-02）。
- 官方钉钉 skills 参考：`~/.claude/skills/dingtalk-*`（engram#7, 2026-12-02）。

## 杂项（2026-12-12 从 AGENTS.md 分层搬迁）

- **EvoMap** 已按用户要求暂时停用（2026-11-30）：计划任务 `EvoMapHeartbeat` 已 Disabled，不再自动心跳/联网；凭证仍保留在 `~/.config/opencode/evomap-node.json`（含 node_secret，勿外传），脚本和日志保留；恢复前需用户明确要求。节点最后确认 claimed=true、reputation 51、credits 50。
- **黑框**已定位为 Autodesk Access 更新检查：服务 `Autodesk Access Service Host` 已于 2026-11-30 Stop + 改 Manual；`AdskLicensingService` 保留（3ds Max 授权必需、不弹窗）。
- **本机全局工具**（2026-11-28 进化批次，按需调用）：semgrep、gitleaks、trivy、sqlfluff、promptfoo、pa11y、mypy、monkeytype 等（以 `which`/`--version` 现场确认为准）。
- **本地网页搜索回退**（2026-12-21）：`C:\Users\Administrator\.opencode\bin\local-web-search.py`；PowerShell 用 `python "$HOME\.opencode\bin\local-web-search.py" "查询词"`。默认 DDG→Brave→Bing 自动回退；`--source github` 搜 GitHub repo 元数据；仅 Python 标准库、只读、不需密钥。当前实测 DDG 反爬、Brave 429、Bing 可用、GitHub API 可用但有匿名限流。用法/状态见同目录 `local-web-search.md`。
- **OpenMotion 本地栈**（2026-12-09 装）：源码 `Documents\默认项目\openmotion`（Studio/MCP，端口 4173）；PostgreSQL 17 + Memurai(Redis) 服务；SeaweedFS S3（端口 8333）；桌面版 Open Design；启动脚本与数据在 `C:\Users\Administrator\openmotion-data`，计划任务 `OpenMotion Local Stack` 登录自启。教程：`Documents\默认项目\OpenMotion-使用教程.md`。

## 磁盘排查工具 WhoShitsOnMyC（2026-12-17 装）

- 磁盘快照对比工具（GPL-3.0，1.6k★，零依赖）：对比两次快照找「上次清理后谁又吃满 C 盘」，可把大目录迁到其他盘并建 Windows 目录联接（原路径不变）。
- CLI：`wsmc`（`npm install -g whoshitsonmyc`，v1.0.0）；便携主程序：`C:\Users\Administrator\Apps\wsmc\wsmc-v1.2.5.exe`（SHA-256 已核对=官方 latest.json）。
- 已设用户环境变量 `WSMC_EXE` 指向该 exe；配置/快照/删除日志在 `%LOCALAPPDATA%\WhoShitsOnMyC`。Skill：`~/.agents/skills/whoshitsonmyc/`（含 references）。
- 安全红线（SKILL 内）：除非用户明确许可禁止删除/迁移；删除只能走 `wsmc diff rm`（禁用 PowerShell/cmd 删）；系统/驱动目录禁删禁迁；首次由桌面弹窗确认风险。已实测 status ok、只读 scan 生成快照成功（22 文件/419KB），零删除。
- 未启用：定时/低空间自动扫描（`wsmc schedule`），需用户同意再开。

## 工具链可靠性修复（2026-12-29，主人拍板执行）

- **MCP 超时封顶**：opencode.json 全局 `mcp.timeout {startup:45000, catalog:60000, execution:300000}` + everos 每服务器 `startup:90000` + openmotion `pool:false`。防默认 execution=12h 静默挂死与断连连坐（社区方案：anomalyco/opencode #52237/#53157 + BSWEN 博客 2026-12-24；timeout 对象格式 v2.6.6 schema 已验证接受，日志零 normalization 警告）。
- **everos shim 非阻塞**（断连根因，日志累计 318 次）：`everos-mcp-keyword.py` 原来启动时阻塞等 8091 最多 60s > OpenCode 30s startup 超时 → 必断连；改为 fire-and-forget。备份 `everos-mcp-keyword.py.bak-20261229-toolfix`。
- **embed 服务启动修复**：本机 transformers 版本在 tokenizer 初始化时联网调 huggingface.co `model_info`（is_base_mistral 路径），直连被 RST（WinError 10054）→ 起不来；`everos-local-embed-rerank/server.py` 顶部加 `os.environ.setdefault("HF_ENDPOINT","https://hf-mirror.com")`（模型本地已全量缓存，实测修复后 20s 启动，/v1/embeddings 出真向量）。HF_HUB_OFFLINE 路线已排除（该版本 offline 模式同样崩）。
- **EverOS 重启后 cascade 探测到 embed**（日志 `cascade_startup_embed_available`）；`/health` 的 `capabilities.embed=false` 是启动探测超时残留显示，**不影响检索**——search_memory hybrid 实测返回结果。
- **strata 大写入截断修复**：模型 `limit.output:32768`（后端实测接受 max_tokens 65536）；修复前 ~20KB 单次 write 必截断（stop reason: length），修复后 26.7KB 单次写入完整落盘（尾行核对）。
- 备份：`opencode.json.bak-20261229-toolfix`；回滚 = 拷回备份 + 恢复 shim/server.py 各自 .bak。
- **遗留（未动，需主人另行拍板）**：① engram ambiguous_project（CLI 支持 `mcp --project NAME` 钉死，项目名待定）；② photoshop MCP 批量配方内部预算 600s > 全局 execution 300s，若长配方被 5 分钟掐断，给 photoshop 加每服务器 `timeout.execution:900000`。
- **遗留已清（2026-12-29 当晚，主人说「继续修」后追加）**：① engram ambiguous_project → opencode.json mcp.engram 加 `environment.ENGRAM_PROJECT=默认项目`，实测 mem_save/mem_search 全通（process_override）；③④ embed 双开竞态 → shim 与 ensure 共用原子 lockfile（`%TEMP%\everos-embed-spawn-8091.lock`，120s 窗口），跨语言去重实测通过；⑤ 新发现并修掉：`everos-ensure.ps1` 无 BOM + 中文注释在 PS 5.1 下吞代码行 → 已加 UTF-8 BOM。当天还抓到并清理了 8091 上的双开僵尸进程（非端口持有者 PID 45120）。

## 设计技能全家桶（2026-12-18 装）

- **ui-ux-pro-max 已升级 0.1.0 → v2.15.0**（`~/.agents/skills/ui-ux-pro-max` + `~/.config/opencode/skills/ui-ux-pro-max`，旧版备份在 `~/.config/opencode/skill-backups/ui-ux-pro-max.bak-20261218-171704`）。v2.15 搜索引擎实测可用（`--design-system` 输出完整设计系统）。含 194 产品推理规则/80 风格/194 配色/74 字体对/25 图表/22 技术栈。
- **新增配套技能**（来自 nextlevelbuilder/ui-ux-pro-max-skill，MIT）：`design`（全套设计+CIP+logo）、`brand`（品牌语气）、`banner-design`（横幅）、`slides`（HTML 演示）、`ui-styling`（shadcn/Tailwind 组件）。`design-system` 因与已有 pstack 技能重名未装。
- **新增 65 个风格技能**（来自 bergside/awesome-design-skills，MIT，`~/.agents/skills/design-styles/` 下子目录，如 `glassmorphism`/`brutalism`/`minimal`/`editorial`；跳过 impeccable/retro 重名）。每个风格 = SKILL.md（AI 指令）+ DESIGN.md（人类说明），纯 Markdown 无脚本。
- 用法：改页面视觉时，先让我用 ui-ux-pro-max 的 `search.py --design-system` 生成方案，或直接 @ 某个风格名（如 @glassmorphism）套用其规范。
- 未装：`npx typeui.sh` CLI（在线拉取器，本地已有全套 65 个，无需）。

## Oil UI 设计技能（2026-12-19 装，MIT，4.7k★）

- **oil-ui**（`~/.agents/skills/oil-ui`，41 文件，含 scripts/references/assets）：全生命周期 UI 设计——0→1 出方向、按需 3 方向并排对比页、截图复刻、真实浏览器截图评审、DESIGN.md 冲突排查。仅开源版；现有「改造旧项目/多页/深度打磨/DESIGN.md 治理」属 Pro（$19.99，未买）。
- **oil-motion-effect**（32 文件）：动效手感——按下/开关反馈、转场、一镜到底；带 motion_check 脚本逐帧体检。
- **oil-ux**（3 文件）：交互流程——先定流程再交界面实现。
- 用法：`Use oil-ui to explore 3 distinct design directions for <产品>，并排对比页`；或「用 oil-ui 评审这个页面截图并列出要改什么」；动效说「用 oil-motion-effect 优化这个页面动效」。
- 脚本依赖：Python 3.10+ / Node 22+ / 本地 Chrome/Chromium/Edge（本机均有）；可选 check_update 访问 ui.oiloil.org，可设 `OIL_NO_UPDATE_CHECK=1` 关闭。

## Office 四件套 + discernment-nudge（anthropics/skills 官方，2026-12-19 装）

- 技能（`~/.agents/skills/`）：`docx`（61 文件）、`pptx`（58）、`xlsx`（53）、`pdf`（12）、`discernment-nudge`（2）。Apache-2.0（各技能自带 LICENSE.txt）；来自 github.com/anthropics/skills（MIT 仓库无根 LICENSE）。
- 作用：AI 直接创建/读取/编辑 Word (.docx/.dotx)、PowerPoint (.pptx/.potx)、Excel (.xlsx/.xlsm/.csv)、PDF（读文本/表格/合并/拆分/水印/表单/OCR）；discernment-nudge = 给重要回答后追加 2–3 个自检追问（每会话最多一次）。
- 依赖已装：Python `python-docx`/`openpyxl`/`python-pptx`/`pypdf`/`PyMuPDF(fitz)`/`Pillow`/`defusedxml`/`lxml`；npm 全局 `docx`、`pptxgenjs`（需 `NODE_PATH=$(npm root -g)` 或 skill 自带解析）；系统 `pandoc 3.15`、Poppler 26.09（pdftoppm/pdftotext）、LibreOffice 26.8.3（`C:\Program Files\LibreOffice\program\soffice.exe`，已把该目录加入用户 PATH）。
- 实测：docx 生成后读回 OK；pptxgenjs 生成 pptx + python-pptx 读回 OK；openpyxl 写读 OK；fitz 生成/读 PDF OK；pandoc 转 docx→markdown OK；LibreOffice headless 转 docx→PDF OK（28.4KB，文本可读回）。
- OCR（2026-12-21 补）：`tesseract 5.5.3`（`C:\Program Files\Tesseract-OCR\`，已加入用户 PATH）+ 中文语言包 `chi_sim`（42.3MB，在 tessdata）+ Python `pytesseract`、`pdf2image`。实测：中文图片 OCR 出「这是一张测试图片 识别成功 2026」、PDF→图片→OCR 链路 OK（200dpi 个别字有误，属精度限制，可提 DPI）。
- 注意：需要 `NODE_PATH`（`npm root -g`）才能 `require('docx')`/`require('pptxgenjs')`；LibreOffice 装完可能需重开终端才进 PATH。

