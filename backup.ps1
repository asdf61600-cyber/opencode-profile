# Refresh this repository from the current machine's OpenCode profile.
#
# Usage (Windows PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\backup.ps1
#
# Secrets are stripped: service.json / evomap-node.json are excluded,
# apiKey values are replaced with a placeholder, and node_modules is skipped.

$ErrorActionPreference = 'Stop'

$root = Join-Path $HOME '.config\opencode'
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Test-Path $root)) { throw "Profile not found: $root" }

Write-Host "Refreshing $repo from $root"

$dirs = @('agents', 'commands', 'plugins', 'skills', 'references', 'dreams',
          'news', 'tickets', 'compaction-snapshots', 'memory-pages')
foreach ($d in $dirs) {
    $src = Join-Path $root $d
    $dst = Join-Path $repo $d
    if (Test-Path $src) {
        if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
        Copy-Item $src $dst -Recurse -Force
    }
}

Copy-Item (Join-Path $root 'AGENTS.md') (Join-Path $repo 'AGENTS.md') -Force
Copy-Item (Join-Path $root 'package.json') (Join-Path $repo 'package.json') -Force

# Copy config with the API key replaced by a placeholder.
$cfg = Get-Content (Join-Path $root 'opencode.json') -Raw -Encoding UTF8 | ConvertFrom-Json
if ($cfg.providers.magpie.settings.apiKey) {
    $cfg.providers.magpie.settings.apiKey = '${MAGPIE_API_KEY}'
}
$cfg | ConvertTo-Json -Depth 20 | Set-Content (Join-Path $repo 'opencode.json') -Encoding UTF8

New-Item -ItemType Directory -Path (Join-Path $repo 'memory') -Force | Out-Null
if (Test-Path (Join-Path $HOME '.engram\engram.db')) {
    Copy-Item (Join-Path $HOME '.engram\engram.db') (Join-Path $repo 'memory\engram.db') -Force
}
if (Test-Path (Join-Path $HOME '.everos')) {
    Copy-Item (Join-Path $HOME '.everos') (Join-Path $repo 'memory\everos') -Recurse -Force
}

# Drop junk that should never be committed.
Remove-Item (Join-Path $repo 'tickets\__pycache__') -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item (Join-Path $repo 'plugins\opencode-pty-v2\node_modules') -Recurse -Force -ErrorAction SilentlyContinue

git -C $repo add -A
git -C $repo -c user.name='opencode-profile' -c user.email='opencode-profile@local' commit -m "backup: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
git -C $repo push
Write-Host 'Pushed.'
