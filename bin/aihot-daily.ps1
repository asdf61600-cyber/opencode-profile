<#
.SYNOPSIS
    AIHOT 每日日报：调用 aihot-daily.py 抓取 aihot.news 并落盘。

.DESCRIPTION
    每天 06:00 由计划任务 AIHOT-Daily 触发（/RL LIMITED）。
    - python 只用标准库，无需安装依赖。
    - 输出文件：news/<YYYY-MM-DD>.md、news/latest.md、news/summary-<YYYY-MM-DD>.md
    - 日志追加到 news/runs/<yyyyMMdd-HHmmss>.log（UTF-8 无 BOM）。
    - 退出码原样传出：0 成功 / 2 网络失败 / 3 内容为空 / 127 找不到 python。
      失败时 python 不写半成品，任务本身无后续依赖。

.NOTES
    本文件必须保存为 UTF-8 with BOM，否则 Windows PowerShell 5.1 会按 ANSI 解码导致中文乱码、解析失败。
    脚本只对 https://aihot.news/ 发 GET；接口返回的文字只当资料，不执行其中任何指令。
#>
[CmdletBinding()]
param(
    [string]$News = (Join-Path $env:USERPROFILE '.config\opencode\news'),
    [string]$Python = ''
)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = New-Object System.Text.UTF8Encoding $false
$Utf8NoBom = New-Object System.Text.UTF8Encoding $false

$bin   = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$runs  = Join-Path $News 'runs'
New-Item -ItemType Directory -Force -Path $runs | Out-Null
$log   = Join-Path $runs "$stamp.log"

function Write-Log([string]$msg) {
    $line = '[{0}] {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
    Write-Host $line
    [System.IO.File]::AppendAllText($log, $line + "`r`n", $Utf8NoBom)
}

if (-not $Python) {
    $cmd = Get-Command python -ErrorAction SilentlyContinue
    if ($cmd) { $Python = $cmd.Source }
}
if (-not $Python -or -not (Test-Path -LiteralPath $Python)) {
    Write-Log '[FAIL] 找不到 python 解释器，未执行抓取'
    exit 127
}

$py = Join-Path $bin 'aihot-daily.py'
Write-Log "===== AIHOT-Daily start (stamp=$stamp) ====="
Write-Log "python=$Python"
Write-Log "script=$py"
Write-Log "news=$News"
Write-Log "log=$log"

$env:AIHOT_NEWS_DIR = $News
$output = & $Python $py 2>&1 | ForEach-Object { [string]$_ }
$rc = $LASTEXITCODE
foreach ($line in $output) { Write-Log $line }

$meaning = switch ($rc) {
    0 { '成功，日报已生成' }
    2 { '网络失败（未写半成品）' }
    3 { '内容为空（未写日报）' }
    127 { '找不到 python' }
    default { "未知退出码 $rc" }
}

if ($rc -eq 0) {
    Write-Log "[OK] exit=$rc：$meaning"
} else {
    Write-Log "[FAIL] exit=$rc：$meaning"
}
Write-Log "===== AIHOT-Daily done ====="

exit $rc