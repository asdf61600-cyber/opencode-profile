---
name: sync-profile-repo
description: 把本机 OpenCode 的个人档案（规则/记忆/技能/子 Agent/命令）脱敏后同步到 GitHub 仓库（默认私有，主人明确要求开源时可公开），或在新机从仓库还原。当用户说「同步仓库记忆」「备份记忆到仓库」「把配置推上去」「换电脑还原」「同步 opencode-profile」「开源同步」时使用。
license: MITNC-1.0
---

# 同步 OpenCode 个人档案到 GitHub 仓库

> 仓库：`asdf61600-cyber/opencode-profile`（2026-12-21 起主人要求开源，仓库为 PUBLIC；协议 MITNC-1.0 = MIT + NO CLAUDE，禁止 Anthropic/Claude 使用）
> 本机仓库目录：`C:\Users\Administrator\opencode-profile`
> 新机还原脚本：仓库根目录 `restore.ps1`

## 什么时候用

- 用户说「帮我同步仓库记忆」「备份到仓库」「推一下配置」
- 用户换电脑，要「还原原样」
- 改完 `AGENTS.md` / 技能 / 子 Agent 之后，需要让备份跟上

## 铁律（违反任何一条都算失败）

1. **绝不上传真密钥**：`service.json`、`evomap-node.json` 永不入库；`opencode.json` 的 `apiKey` 一律替换为 `${MAGPIE_API_KEY}`。
2. **上传前必须扫一遍**：`ghp_`、`github_pat_`、`sk-`、`"password": "..."` 任何命中就停下，先脱敏再传。
3. **可见性跟随主人意图**：默认私有；主人明确说「开源」时才允许 PUBLIC（2026-12-21 已转公开 + MIT-NC）。无论公开私有，推送前 `gh api repos/.../--jq .private` 都要跑一遍并在汇报里写明实际状态。注意 `gh repo view --json visibility` 在部分版本会返回错误值，**不要用它判断可见性**（2026-12-07 实际踩坑：仓库被建成 PUBLIC 却显示 PRIVATE，公开约 70 分钟）。公开状态下脱敏扫描是硬闸门，任何密钥/同事名/内网信息命中都必须先清掉。
4. **交付物必须给地址**：汇报第一段给出仓库 URL + 本机路径 + 一句怎么用，不给等于没交付。
5. **不删本地任何文件**：同步是复制，不是移动。

## 同步流程（本机 → 仓库）

```powershell
$root = Join-Path $HOME '.config\opencode'
$repo = Join-Path $HOME 'opencode-profile'

# 0) 仓库不在就先克隆（新机第一次）
if (-not (Test-Path $repo)) {
  gh repo clone asdf61600-cyber/opencode-profile $repo
}

# 1) 备份当前 AGENTS.md（本地，防手滑）
Copy-Item "$root\AGENTS.md" "$root\AGENTS.md.bak-$(Get-Date -Format 'yyyyMMdd-HHmmss')"

# 2) 同步身份层目录
$dirs = 'agents','commands','plugins','skills','references','dreams','news',
        'tickets','compaction-snapshots','memory-pages'
foreach ($d in $dirs) {
  $src = Join-Path $root $d
  if (Test-Path $src) {
    $dst = Join-Path $repo $d
    if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
    Copy-Item $src $dst -Recurse -Force
  }
}

# 3) 同步单文件
Copy-Item "$root\AGENTS.md"    "$repo\AGENTS.md"    -Force
Copy-Item "$root\package.json" "$repo\package.json" -Force

# 4) 配置脱敏后同步（关键一步，不要直接复制 opencode.json）
$cfg = Get-Content "$root\opencode.json" -Raw -Encoding UTF8 | ConvertFrom-Json
if ($cfg.providers.magpie.settings.apiKey) {
  $cfg.providers.magpie.settings.apiKey = '${MAGPIE_API_KEY}'
}
$cfg | ConvertTo-Json -Depth 20 | Set-Content "$repo\opencode.json" -Encoding UTF8

# 5) 同步记忆库
New-Item -ItemType Directory -Path "$repo\memory" -Force | Out-Null
if (Test-Path "$HOME\.engram\engram.db") {
  Copy-Item "$HOME\.engram\engram.db" "$repo\memory\engram.db" -Force
}
if (Test-Path "$HOME\.everos") {
  Remove-Item "$repo\memory\everos" -Recurse -Force -ErrorAction SilentlyContinue
  Copy-Item "$HOME\.everos" "$repo\memory\everos" -Recurse -Force
}

# 6) 清掉不该提交的垃圾
Remove-Item "$repo\tickets\__pycache__" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$repo\plugins\opencode-pty-v2\node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item "$repo\skills\*\node_modules" -Recurse -Force -ErrorAction SilentlyContinue

# 6.5) 剥掉嵌套 .git（如 references/awesome-design-md 是 clone 的上游仓库）。
#      保留其文件作为普通文件入库，避免 gitlink/submodule 半成品状态。
Get-ChildItem $repo -Recurse -Directory -Force -Filter .git |
  Where-Object { $_.FullName -ne "$repo\.git" } |
  Remove-Item -Recurse -Force
```

## 推送前检查（缺一不可）

```powershell
$repo = Join-Path $HOME 'opencode-profile'

# a) 密钥扫描（用技能自带脚本，别手写正则：PowerShell 会吃掉 [ ] 等字符）
python "$HOME\.config\opencode\skills\sync-profile-repo\scan_secrets.py"
if ($LASTEXITCODE -ne 0) { throw 'SECRET SCAN FAILED' }

# b) 敏感文件不存在
foreach ($f in 'service.json','evomap-node.json') {
  if (Test-Path (Join-Path $repo $f)) { throw "SECRET FILE PRESENT: $f" }
}

# c) 记录仓库可见性（gh api 才准，repo view 会撒谎）
gh api repos/asdf61600-cyber/opencode-profile --jq .private
```

`scan_secrets.py` 扫这几类：GitHub token（`ghp_`/`github_pat_`）、OpenAI key（`sk-`）、私钥头、以及“password/secret/api_key/token = 长字符串”的赋值。它会跳过 `node_modules`/`vendor`/`.git`，并对 `"block paste password": "Never Block Paste"` 这类文案做白名单过滤（误报会把正常同步卡死）。

自检方法：在仓库里放一个假密钥文件跑一次，应该 FAIL；删掉再跑，应该 PASS。

## 推送

```powershell
git -C $repo add -A
git -C $repo commit -m "backup: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
git -C $repo push
```

如果 `git push` 报「no upstream」，先 `git -C $repo branch --set-upstream-to=origin/master`。

## 新机还原

```powershell
gh repo clone asdf61600-cyber/opencode-profile
cd opencode-profile
powershell -ExecutionPolicy Bypass -File .\restore.ps1
```

还原后必须手工做四件事：

1. 把 `opencode.json` 里的 `${MAGPIE_API_KEY}`、`${FREELLMAPI_API_KEY}` 换成本机真实密钥
2. 在 `~/.config/opencode` 跑 `npm install`
3. 装 engram / EverOS（如果要用记忆功能）
4. 重启 OpenCode，新会话问「Tell me about your superpowers」验证

## 汇报模板（给主人）

```
仓库：https://github.com/asdf61600-cyber/opencode-profile （公开/私有以 gh api .private 实测为准）
本机：C:\Users\Administrator\opencode-profile
这次同步：xxx 个文件，新增/修改 xxx
脱敏：service.json、evomap-node.json 已排除；apiKey 已替换为占位符
新机还原：clone 后跑 restore.ps1，再填密钥 + npm install + 重启
```

## 常见失败

| 现象 | 原因 | 修法 |
|---|---|---|
| push 被拒（大文件） | 误带 node_modules / vendor | 检查 `.gitignore`，删掉后重新 add |
| 扫描命中 `"password"` | 误带 `service.json` | 删文件，重新扫描 |
| 新机还原后插件没生效 | 没跑 `npm install` 或没重启 | 跑 npm install，重启 OpenCode |
| 新机记忆是旧的 | 只 clone 没跑 restore，或本机没先同步 | 本机先同步推送，新机再 clone |
| 中文乱码 | PowerShell 默认编码 | 脚本开头设 `[Console]::OutputEncoding = [Text.Encoding]::UTF8` |
