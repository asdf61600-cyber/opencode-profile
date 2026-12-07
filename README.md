# OpenCode 个人档案（我的 AI 助手备份）

这个仓库是用来**换电脑时把 AI 助手还原成原样**的。

## 里面有什么

| 目录/文件 | 作用 |
|---|---|
| `AGENTS.md` | **最重要的**：你的偏好、规则、我的行为准则。每次会话自动加载。 |
| `memory-pages/` | 长期记忆页面（偏好、决策、经验、摘要）。 |
| `memory/engram.db` | 事实记忆数据库（engram）。 |
| `memory/everos/` | 经历记忆（EverOS Markdown）。 |
| `skills/` | 已安装的技能（含你自己写的）。 |
| `agents/` | 子 Agent 定义（reviewer / scout / implementer / ui-drafter）。 |
| `commands/` | 斜杠命令。 |
| `plugins/` | 自定义插件（压缩记忆、模型列表、PTY 等）。 |
| `references/` | 参考文档。 |
| `dreams/` `news/` | 每晚整理、资讯摘要。 |
| `tickets/` | 跨天工单台账（SQLite + CLI）。 |
| `opencode.json` | 配置模板（**密钥已脱敏**）。 |
| `package.json` | 插件依赖（superpowers 等，可重装）。 |

## 怎么在新电脑还原

前提：新机已装 OpenCode（v2.4+）、Git、Node.js/npm。engram / EverOS 这类本地服务也需要单独装（脚本会提示）。

### Windows（PowerShell）

```powershell
git clone https://github.com/asdf61600-cyber/opencode-profile.git
cd opencode-profile
powershell -ExecutionPolicy Bypass -File .\restore.ps1
```

脚本会：
1. 先把新机现有的 `~/.config/opencode` 备份成 `.bak-时间戳`
2. 把本仓库文件复制过去
3. 提示你手工填写密钥、重装插件、重启 OpenCode

### 也可以直接让新机的 OpenCode 自己还原

把这句话发给新电脑上的 OpenCode：

> 读 https://github.com/asdf61600-cyber/opencode-profile 的 README 和 restore.ps1，按它把我这台机器的 OpenCode 还原成仓库里的样子，覆盖前先备份。

## 还原后必须手工做的事

1. **填密钥**：`opencode.json` 里的 `${MAGPIE_API_KEY}` 换成你本地网关的密钥；EverOS / 其它 MCP 的 token 需要重新配。
2. **装依赖**：在 `~/.config/opencode` 里运行 `npm install`（会装 superpowers 等插件）。
3. **装本地服务**：engram、EverOS（如果新机要用记忆功能）。
4. **重启 OpenCode**，新会话问一句 "Tell me about your superpowers" 验证插件生效。

## 安全说明

- 仓库是**私有**的，但**仍然不要往里放真密钥**。
- 已排除：`service.json`（含口令）、`evomap-node.json`（含节点密钥）、`node_modules`、`vendor/`、`.bak` 备份。
- `opencode.json` 里的 `apiKey` 已替换为 `${MAGPIE_API_KEY}` 占位符。

## 更新备份

在你的电脑上运行（或让我帮你跑）：

```powershell
powershell -ExecutionPolicy Bypass -File .\backup.ps1
```

它会重新打包当前配置并提交推送。**注意**：它会读取当前 `~/.config/opencode`，所以密钥脱敏逻辑必须保持生效。
