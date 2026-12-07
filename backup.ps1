# Refresh this repository from the current machine's OpenCode profile.
#
# Usage (Windows PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\backup.ps1
#
# Safety: service.json / evomap-node.json are never copied, credential-like
# fields are replaced with placeholders, and scan_secrets.py gates every push.

$ErrorActionPreference = 'Stop'

$root = Join-Path $HOME '.config\opencode'
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$scanner = Join-Path $HOME '.config\opencode\skills\sync-profile-repo\scan_secrets.py'

if (-not (Test-Path $root)) { throw "Profile not found: $root" }

Write-Host "Refreshing $repo from $root"

# Copy a directory without nesting into an existing target.
function Sync-Dir([string]$src, [string]$dst) {
    if (-not (Test-Path $src)) { return }
    if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
    Copy-Item $src $dst -Recurse -Force
}

$dirs = @('agents', 'commands', 'plugins', 'skills', 'references', 'dreams',
          'news', 'tickets', 'compaction-snapshots', 'memory-pages')
foreach ($d in $dirs) {
    Sync-Dir (Join-Path $root $d) (Join-Path $repo $d)
}

Copy-Item (Join-Path $root 'AGENTS.md') (Join-Path $repo 'AGENTS.md') -Force
Copy-Item (Join-Path $root 'package.json') (Join-Path $repo 'package.json') -Force

# Replace credential-like values anywhere in the object tree, not just one path.
function Protect-Secrets($node) {
    if ($null -eq $node) { return }
    if ($node -is [System.Collections.IDictionary]) {
        foreach ($k in @($node.Keys)) {
            if ($k -match '(?i)api_?key|token|secret|password|passwd') {
                $node[$k] = '${REDACTED}'
            } else {
                Protect-Secrets $node[$k]
            }
        }
        return
    }
    if ($node -is [System.Management.Automation.PSCustomObject]) {
        foreach ($p in @($node.PSObject.Properties)) {
            if ($p.Name -match '(?i)api_?key|token|secret|password|passwd') {
                $p.Value = '${REDACTED}'
            } else {
                Protect-Secrets $p.Value
            }
        }
        return
    }
    if ($node -is [System.Collections.IEnumerable] -and $node -isnot [string]) {
        foreach ($item in $node) { Protect-Secrets $item }
    }
}

$cfg = Get-Content (Join-Path $root 'opencode.json') -Raw -Encoding UTF8 | ConvertFrom-Json
Protect-Secrets $cfg
if ($cfg.providers.magpie.settings.apiKey) {
    $cfg.providers.magpie.settings.apiKey = '${MAGPIE_API_KEY}'
}
$cfg | ConvertTo-Json -Depth 20 | Set-Content (Join-Path $repo 'opencode.json') -Encoding UTF8

New-Item -ItemType Directory -Path (Join-Path $repo 'memory') -Force | Out-Null
if (Test-Path (Join-Path $HOME '.engram\engram.db')) {
    Copy-Item (Join-Path $HOME '.engram\engram.db') (Join-Path $repo 'memory\engram.db') -Force
}
if (Test-Path (Join-Path $HOME '.everos')) {
    $everosDst = Join-Path $repo 'memory\everos'
    if (Test-Path $everosDst) { Remove-Item $everosDst -Recurse -Force }
    Copy-Item (Join-Path $HOME '.everos') $everosDst -Recurse -Force
}

# Rebuildable index data must never be committed.
$lancedb = Join-Path $repo 'memory\everos\.index'
if (Test-Path $lancedb) { Remove-Item $lancedb -Recurse -Force }

# Drop junk that should never be committed.
Remove-Item (Join-Path $repo 'tickets\__pycache__') -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item (Join-Path $repo 'plugins\opencode-pty-v2\node_modules') -Recurse -Force -ErrorAction SilentlyContinue

# Hard gate: never push a credential, and never push to a public repo.
if (Test-Path $scanner) {
    & python $scanner
    if ($LASTEXITCODE -ne 0) { throw 'Secret scan failed. Push aborted.' }
} else {
    throw "Secret scanner not found: $scanner"
}

$private = (& gh api repos/asdf61600-cyber/opencode-profile --jq '.private' 2>$null)
if ("$private".Trim() -ne 'true') {
    throw "Repository is not private (private=$private). Push aborted."
}

git -C $repo add -A
$stat = (git -C $repo diff --cached --stat | Select-Object -Last 1)
if (-not $stat) {
    Write-Host 'Nothing to commit.'
    exit 0
}
git -C $repo -c user.name='opencode-profile' -c user.email='opencode-profile@local' `
    commit -m "backup: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" -m "$stat"
git -C $repo push
Write-Host "Pushed. $stat"
