# OpenCode 个人档案（我的 AI 助手备份）

> **这个仓库应当保持私有。** 公开前先读文末「分享边界」。

这个仓库是用来**换电脑时把 AI 助手还原成原样**的。

## 里面有什么

| 目录/文件 | 作用 |
|---|---|
| `AGENTS.md` | **最重要的**：你的偏好、规则、我的行为准则。每次会话自动加载。 |
| `claude/CLAUDE.md` | 另一个全局指令文件（`opencode.json` 的 `instructions` 指向它）。 |
| `memory-pages/` | 长期记忆页面（偏好、决策、经验、摘要）。 |
| `memory/engram.db` | 事实记忆数据库（engram）。 |
| `memory/everos/` | 经历记忆（EverOS Markdown），**不含索引**（可重建）。 |
| `skills/` | 已安装的技能 + `INDEX.md` 索引 + lint/统计工具。 |
| `agents/` | 子 Agent 定义。 |
| `commands/` | 斜杠命令。 |
| `plugins/` | 自定义插件（压缩记忆、模型列表、PTY）。 |
| `bin/` | **生产线脚本**：memory-dream / memory-pages-dream / memory-forget / memory-backup 等。 |
| `bin/scheduled-tasks/` | 计划任务 XML（`schtasks /create /xml` 可直接注册）。 |
| `references/` `dreams/` `news/` | 参考资料、每晚整理、资讯摘要。 |
| `tickets/` | 跨天工单台账（SQLite + CLI）。 |
| `opencode.json` | 配置模板（**凭据已替换为 `${REDACTED}` / `${MAGPIE_API_KEY}`**）。 |

## 怎么在新电脑还原

前提：新机已装 OpenCode（v2.4+）、Git、Node.js/npm。engram / EverOS 这类本地服务需单独安装。

### Windows（PowerShell）

```powershell
git clone https://github.com/asdf61600-cyber/opencode-profile.git
cd opencode-profile
powershell -ExecutionPolicy Bypass -File .\restore.ps1
```

`restore.ps1` 会：
1. 把现有 `~/.config/opencode` 备份成 `.bak-时间戳`
2. 复制规则、技能、子 Agent、命令、插件、记忆、生产线脚本
3. 注册计划任务（需要管理员权限，失败会提示）
4. 自动跑 `verify.ps1` 检查

### 干跑（不动真实目录）

```powershell
.\restore.ps1 -TargetDir D:\tmp\oc-test -SkipTasks -SkipVerify
```

### 也可以让新机的 OpenCode 自己还原

> 读 https://github.com/asdf61600-cyber/opencode-profile 的 README 和 restore.ps1，按它把我这台机器的 OpenCode 还原成仓库里的样子，覆盖前先备份。

## 还原后必须手工做的事

1. **填密钥**：`opencode.json` 里的 `${MAGPIE_API_KEY}` 换成本机网关密钥；其他 `${REDACTED}` 同理。
2. **装依赖**：在 `~/.config/opencode` 运行 `npm install`。
3. **装本地服务**：engram、EverOS。
4. **EverOS 数据要手工复制**：服务运行时索引被占用，`restore.ps1` 会跳过，先停服务再复制。
5. **重启 OpenCode**，问一句 "Tell me about your superpowers" 验证。

## 怎么自检还原是否成功

```powershell
powershell -ExecutionPolicy Bypass -File .\verify.ps1
```

十项检查，退出码 0 才算还原成功。

## 更新备份

```powershell
powershell -ExecutionPolicy Bypass -File .\backup.ps1
```

它会：目录先删后拷（不产生嵌套）→ 递归脱敏所有 credential 字段 → 排除 `service.json`/`evomap-node.json`/EverOS 索引 → **跑密钥扫描，不通过就中止** → 提交推送（commit 带 diffstat）。

## 安全

- 已排除：`service.json`（含口令）、`evomap-node.json`（含节点密钥）、`node_modules`、`vendor`、`.bak`、`memory/everos/.index`（可重建索引）。
- `opencode.json` 中所有 `apiKey/token/secret/password` 字段替换为占位符。
- 扫描器：`skills/sync-profile-repo/scan_secrets.py`，覆盖 GitHub token、OpenAI key、私钥头、credential 赋值。

## 分享边界

**这个仓库包含个人记忆，不应公开。** 如果要分享给别人，只导出这三样：

- `skills/`
- `agents/`
- `commands/`

并且先人工过一遍 `skills/` 里的示例数据和 `AGENTS.md` 的个人段落。

## 技能工具

| 工具 | 用途 |
|---|---|
| `skills/skill-lint.py` | 生成 `INDEX.md`，检查描述重复与体积超标 |
| `skills/skill-usage.py <id>` | 记录一次技能加载 |
| `skills/skill-usage-report.py` | 报告命中率与从未使用的技能 |
