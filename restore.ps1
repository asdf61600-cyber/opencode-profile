# Restore an OpenCode profile from this repository.
#
# Usage (Windows PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\restore.ps1
#
# It backs up the existing profile first, then copies tracked files in place.
# It never writes secrets: you must fill the ${MAGPIE_API_KEY} placeholder.

$ErrorActionPreference = 'Stop'

$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$dest = Join-Path $HOME '.config\opencode'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = "$dest.bak-$stamp"

Write-Host "Source: $repo"
Write-Host "Target: $dest"

if (Test-Path $dest) {
    Write-Host "Backing up current profile -> $backup"
    Copy-Item $dest $backup -Recurse -Force
}

New-Item -ItemType Directory -Path $dest -Force | Out-Null

$items = @('AGENTS.md', 'opencode.json', 'package.json', 'agents', 'commands',
           'plugins', 'skills', 'references', 'dreams', 'news', 'tickets',
           'compaction-snapshots', 'memory-pages')
foreach ($item in $items) {
    $src = Join-Path $repo $item
    if (Test-Path $src) {
        Copy-Item $src (Join-Path $dest $item) -Recurse -Force
        Write-Host "  restored $item"
    }
}

$engramSrc = Join-Path $repo 'memory\engram.db'
if (Test-Path $engramSrc) {
    New-Item -ItemType Directory -Path (Join-Path $HOME '.engram') -Force | Out-Null
    Copy-Item $engramSrc (Join-Path $HOME '.engram\engram.db') -Force
    Write-Host '  restored engram.db'
}

$everosSrc = Join-Path $repo 'memory\everos'
if (Test-Path $everosSrc) {
    Copy-Item $everosSrc (Join-Path $HOME '.everos') -Recurse -Force
    Write-Host '  restored everos'
}

Write-Host ''
Write-Host 'Done. Manual steps still required:'
Write-Host '  1) Replace ${MAGPIE_API_KEY} in opencode.json with your local gateway key.'
Write-Host '  2) Run: npm install  (inside the profile directory)'
Write-Host '  3) Install local services if you use them: engram, EverOS.'
Write-Host '  4) Restart OpenCode, then ask: Tell me about your superpowers'
