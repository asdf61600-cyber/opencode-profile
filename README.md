# OpenCode 个人档案（可公开的 Agent 配置 + 技能库）

> **这个仓库现在是公开的**，供同事直接使用。个人记忆的完整备份在本机，**不在**这个仓库里。

这个仓库有两层用途：

1. **同事使用**：直接 `clone` 拿走技能、子 Agent、命令
2. **换电脑还原**：还原 OpenCode 规则 + 技能 + 生产线脚本

## 里面有什么

| 目录/文件 | 作用 | 是否含个人信息 |
|---|---|---|
| `skills/` | 已安装的技能 + `INDEX.md` 索引 + lint/统计工具 | 低 |
| `agents/` | 子 Agent 定义 | 低 |
| `commands/` | 斜杠命令 | 低 |
| `plugins/` | 自定义插件（压缩记忆、模型列表、PTY） | 低 |
| `AGENTS.md` | 行为准则 + 我的偏好 | **中** |
| `claude/CLAUDE.md` | 全局指令文件 | **中** |
| `memory-pages/` | 长期记忆页面（偏好/决策/经验） | **中** |
| `engram-export.md` | 记忆快照（脱敏后的技术笔记） | 低 |
| `bin/` | 生产线脚本（memory-dream / forget / backup） | 低 |
| `bin/scheduled-tasks/` | 计划任务 XML | 低 |
| `opencode.json` | 配置模板（**凭据已替换为 `${REDACTED}` / `${MAGPIE_API_KEY}`**） | 低 |
| `package.json` | 插件依赖 | 低 |

**明确不在仓库里的**：
- `engram.db`（原始记忆数据库，含工作细节，已从 Git 历史彻底移除）
- `everos/`（经历记忆 Markdown）
- `service.json`、`evomap-node.json`（含口令和节点密钥）

## 同事怎么用（只要技能）

```powershell
git clone https://github.com/asdf61600-cyber/opencode-profile.git
# 拷贝 skills/ agents/ commands/ 到你自己的 ~/.config/opencode/ 即可
```

技能清单看 `skills/INDEX.md`（53 个，含触发词和体积）。

## 怎么在新电脑完整还原

前提：OpenCode v2.4+、Git、Node.js/npm；engram / EverOS 本地服务需单独装。

```powershell
git clone https://github.com/asdf61600-cyber/opencode-profile.git
cd opencode-profile
powershell -ExecutionPolicy Bypass -File .\restore.ps1
```

`restore.ps1` 会：备份现有配置 → 还原规则/技能/子 Agent/命令/插件/生产线脚本 → 注册计划任务（需管理员）→ 跑 `verify.ps1` 自检。

**engram 数据库不在仓库里**，`engram-export.md` 是脱敏快照，仅供阅读；
要重建记忆库请人工阅读后用 `mem_save` 重新保存。

### 干跑（不动真实目录）

```powershell
.\restore.ps1 -TargetDir D:\tmp\oc-test -SkipTasks -SkipVerify
```

## 还原后必须手工做的事

1. **填密钥**：`opencode.json` 里的 `${MAGPIE_API_KEY}` 换成本机网关密钥；其他 `${REDACTED}` 同理。
2. **装依赖**：在 `~/.config/opencode` 运行 `npm install`。
3. **装本地服务**：engram、EverOS。
4. **重启 OpenCode**，问一句 "Tell me about your superpowers" 验证。

## 怎么自检还原是否成功

```powershell
powershell -ExecutionPolicy Bypass -File .\verify.ps1
```

退出码 0 才算成功。

## 更新备份（只在你自己的机器上跑）

```powershell
powershell -ExecutionPolicy Bypass -File .\backup.ps1
```

流程：目录先删后拷（防嵌套）→ 递归脱敏 credential 字段 → 排除二进制记忆库 → 生成 engram 脱敏导出 → **密钥扫描 + 私密路径清理，不通过就中止** → 提交推送。

## 安全闸门

- `backup.ps1` 推送前强制跑 `skills/sync-profile-repo/scan_secrets.py`（GitHub token / OpenAI key / 私钥 / credential 赋值）
- `backup.ps1` 推送前跑 `skills/sync-profile-repo/redact.py`（内网 IP / 邮箱 / 钉钉 ID）
- `backup.ps1` 推送前跑 `skills/sync-profile-repo/export_engram.py`（重建脱敏快照）
- 二进制记忆库（`engram.db` / `everos/`）在 `.gitignore` 和 Git 历史里都已移除

## 分享边界

**公开仓库允许的**：技能、子 Agent、命令、插件、生产线脚本、脱敏后的规则与记忆快照。
**永不公开的**：原始记忆数据库、经历记忆 Markdown、任何真实凭据、产品视觉规范、同事信息。

## License

MITNC-1.0 (MIT + NO CLAUDE)。See LICENSE。禁止 Anthropic/Claude 及其关联方使用。
