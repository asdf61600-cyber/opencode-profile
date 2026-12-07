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
            } elseif ($p.Value -is [string]) {
                # Redact the Windows user name from paths; restore.ps1 users
                # adapt these lines anyway (different machine = different user).
                $p.Value = $p.Value -replace '(?i)[A-Za-z]:\\Users\\[^\\]+', 'C:\Users\${USER}'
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
$cfg | ConvertTo-Json -Depth 20 | Set-Content (Join-Path $repo 'opencode.json') -Encoding UTF8

New-Item -ItemType Directory -Path (Join-Path $repo 'memory') -Force | Out-Null

# Binary memory stores NEVER enter the (public) repo. A redacted text export
# is generated instead.
$engramDb = Join-Path $HOME '.engram\engram.db'
$exporter = Join-Path $HOME '.config\opencode\skills\sync-profile-repo\export_engram.py'
if ((Test-Path $engramDb) -and (Test-Path $exporter)) {
    & python $exporter
    if ($LASTEXITCODE -ne 0) { throw 'engram export failed. Push aborted.' }
}

# Personal identifier scrubbing for the public repo.
$redactor = Join-Path $HOME '.config\opencode\skills\sync-profile-repo\redact.py'
if (Test-Path $redactor) {
    & python $redactor
    if ($LASTEXITCODE -ne 0) { throw 'Redaction pass reported errors. Push aborted.' }
}

# Drop junk that should never be committed.
Remove-Item (Join-Path $repo 'tickets\__pycache__') -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item (Join-Path $repo 'plugins\opencode-pty-v2\node_modules') -Recurse -Force -ErrorAction SilentlyContinue

# Hard gate: never push a credential.
if (Test-Path $scanner) {
    & python $scanner
    if ($LASTEXITCODE -ne 0) { throw 'Secret scan failed. Push aborted.' }
} else {
    throw "Secret scanner not found: $scanner"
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
