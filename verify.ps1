# Verify a restored OpenCode profile.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File .\verify.ps1
#   powershell -ExecutionPolicy Bypass -File .\verify.ps1 -ProfileDir D:\tmp\oc
#
# Exit code 0 = all checks passed, 1 = at least one check failed.

param(
    [string]$ProfileDir = (Join-Path $HOME '.config\opencode')
)

$ErrorActionPreference = 'Continue'
$failed = 0

function Check([string]$name, [scriptblock]$test) {
    try {
        $ok = & $test
    } catch {
        $ok = $false
    }
    if ($ok) {
        Write-Host "  [PASS] $name"
    } else {
        Write-Host "  [FAIL] $name"
        $script:failed++
    }
}

Write-Host "Verifying $ProfileDir"

Check 'AGENTS.md exists' { Test-Path (Join-Path $ProfileDir 'AGENTS.md') }

Check 'opencode.json parses' {
    $null = Get-Content (Join-Path $ProfileDir 'opencode.json') -Raw -Encoding UTF8 | ConvertFrom-Json
    $true
}

Check 'apiKey placeholder replaced (no ${MAGPIE_API_KEY} left)' {
    $raw = Get-Content (Join-Path $ProfileDir 'opencode.json') -Raw -Encoding UTF8
    -not ($raw -match '\$\{MAGPIE_API_KEY\}')
}

Check 'repository is PRIVATE (never public)' {
    $v = & gh api repos/asdf61600-cyber/opencode-profile --jq '.private' 2>$null
    "$v".Trim() -eq 'true'
}

Check 'skills directory present' { Test-Path (Join-Path $ProfileDir 'skills') }

Check 'superpowers installed' {
    Test-Path (Join-Path $ProfileDir 'node_modules\superpowers\package.json')
}

Check 'compaction hook registered' {
    $p = Join-Path $ProfileDir 'compaction-snapshots\status.json'
    if (-not (Test-Path $p)) { return $false }
    $s = Get-Content $p -Raw -Encoding UTF8 | ConvertFrom-Json
    $s.ok -eq $true
}

Check 'global instructions ~/.claude/CLAUDE.md' {
    Test-Path (Join-Path $HOME '.claude\CLAUDE.md')
}

Check 'engram database' { Test-Path (Join-Path $HOME '.engram\engram.db') }

Check 'production scripts in ~/.opencode/bin' {
    (Test-Path (Join-Path $HOME '.opencode\bin\memory-dream.py')) -and
    (Test-Path (Join-Path $HOME '.opencode\bin\memory-pages-dream.py'))
}

Check 'scheduled task MemoryDream-Nightly' {
    $null = Get-ScheduledTask -TaskName 'MemoryDream-Nightly' -ErrorAction Stop
    $true
}

Write-Host ''
if ($failed -eq 0) {
    Write-Host 'All checks passed.'
    exit 0
}
Write-Host "$failed check(s) failed."
exit 1
