# Restore an OpenCode profile from this repository.
#
# Usage (Windows PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\restore.ps1
#
# Optional: -TargetDir to restore somewhere other than ~/.config/opencode
# (useful for a dry run into a temp folder).
#
# It backs up the existing profile first, then copies tracked files in place.
# It never writes secrets: you must fill the ${MAGPIE_API_KEY} placeholder.

param(
    [string]$TargetDir = (Join-Path $HOME '.config\opencode'),
    [switch]$SkipTasks,
    [switch]$SkipVerify
)

$ErrorActionPreference = 'Stop'

$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$dest = $TargetDir
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'

Write-Host "Source: $repo"
Write-Host "Target: $dest"

if (Test-Path $dest) {
    if ($dest -eq (Join-Path $HOME '.config\opencode')) {
        $backup = "$dest.bak-$stamp"
        Write-Host "Backing up current profile -> $backup"
        Copy-Item $dest $backup -Recurse -Force
    } else {
        Write-Host 'Custom target: copying into it as-is (no backup).'
    }
}

New-Item -ItemType Directory -Path $dest -Force | Out-Null

function Sync-Dir([string]$src, [string]$dst) {
    if (-not (Test-Path $src)) { return }
    if (Test-Path $dst) { Remove-Item $dst -Recurse -Force }
    Copy-Item $src $dst -Recurse -Force
    Write-Host "  restored $(Split-Path -Leaf $src)"
}

$items = @('AGENTS.md', 'opencode.json', 'package.json', 'agents', 'commands',
           'plugins', 'skills', 'references', 'dreams', 'news', 'tickets',
           'compaction-snapshots', 'memory-pages')
foreach ($item in $items) {
    $src = Join-Path $repo $item
    $dst = Join-Path $dest $item
    if (-not (Test-Path $src)) { continue }
    if (Test-Path $src -PathType Container) {
        Sync-Dir $src $dst
    } else {
        Copy-Item $src $dst -Force
        Write-Host "  restored $item"
    }
}

# Global instruction file referenced by opencode.json -> instructions.
$claudeSrc = Join-Path $repo 'claude\CLAUDE.md'
$claudeDst = Join-Path $HOME '.claude\CLAUDE.md'
if (Test-Path $claudeSrc) {
    New-Item -ItemType Directory -Path (Split-Path -Parent $claudeDst) -Force | Out-Null
    if (Test-Path $claudeDst) {
        Copy-Item $claudeDst "$claudeDst.bak-$stamp" -Force
    }
    Copy-Item $claudeSrc $claudeDst -Force
    Write-Host '  restored ~/.claude/CLAUDE.md'
} else {
    Write-Host '  [warn] claude/CLAUDE.md missing in repo; global instructions will be absent.'
}

$engramSrc = Join-Path $repo 'memory\engram.db'
if (Test-Path $engramSrc) {
    New-Item -ItemType Directory -Path (Join-Path $HOME '.engram') -Force | Out-Null
    Copy-Item $engramSrc (Join-Path $HOME '.engram\engram.db') -Force
    Write-Host '  restored engram.db'
}

$everosSrc = Join-Path $repo 'memory\everos'
if (Test-Path $everosSrc) {
    if (Test-Path (Join-Path $HOME '.everos')) { Remove-Item (Join-Path $HOME '.everos') -Recurse -Force }
    Copy-Item $everosSrc (Join-Path $HOME '.everos') -Recurse -Force
    Write-Host '  restored everos (index will be rebuilt by EverOS)'
}

# Production scripts + scheduled tasks.
$binSrc = Join-Path $repo 'bin'
if (Test-Path $binSrc) {
    $binDst = Join-Path $HOME '.opencode\bin'
    New-Item -ItemType Directory -Path $binDst -Force | Out-Null
    Get-ChildItem $binSrc -File | ForEach-Object {
        Copy-Item $_.FullName (Join-Path $binDst $_.Name) -Force
    }
    Write-Host '  restored ~/.opencode/bin scripts'
}

if (-not $SkipTasks) {
    $taskDir = Join-Path $repo 'bin\scheduled-tasks'
    if (Test-Path $taskDir) {
        Get-ChildItem $taskDir -Filter '*.xml' | ForEach-Object {
            $name = $_.BaseName
            & schtasks /create /tn $name /xml $_.FullName /f 2>&1 | Out-Null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "  registered task: $name"
            } else {
                Write-Host "  [warn] task $name needs admin rights; run this script elevated or create it manually."
            }
        }
    }
}

Write-Host ''
if (-not $SkipVerify) {
    $verify = Join-Path $repo 'verify.ps1'
    if (Test-Path $verify) {
        & powershell -ExecutionPolicy Bypass -File $verify -ProfileDir $dest
        exit $LASTEXITCODE
    }
}

Write-Host 'Done. Manual steps still required:'
Write-Host '  1) Replace ${MAGPIE_API_KEY} in opencode.json with your local gateway key.'
Write-Host '  2) Run: npm install  (inside the profile directory)'
Write-Host '  3) Install local services if you use them: engram, EverOS.'
Write-Host '  4) Restart OpenCode, then ask: Tell me about your superpowers'
