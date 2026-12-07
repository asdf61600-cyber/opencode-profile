<#
.SYNOPSIS
    MemoryDream 夜间任务：调用 memory-dream.py 做一次 LLM 记忆整合（Auto Dream 四阶段）。

.DESCRIPTION
    每天 03:30 由计划任务 MemoryDream-Nightly 触发。
    - 脚本内部有门槛：距上次 dream >= 20h 且新增记忆 >= 5 条，否则跳过（退出码 0）。
    - 只写 ~/.config/opencode/dreams 与 memory-pages 白名单页；绝不删除/修改记忆库。
    - 日志追加到 dreams/runs/<yyyyMMdd-HHmmss>.log。
    - 退出码原样传出（0 正常/跳过，2 网关失败，3 JSON 解析失败，4 页面校验失败），
      但失败不会影响系统：任务本身只是记录，无后续依赖。

.NOTES
    Python 只用标准库；无需安装依赖。
#>
[CmdletBinding()]
param(
    [string]$Dreams = (Join-Path $env:USERPROFILE '.config\opencode\dreams'),
    [string]$Python = ''
)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = New-Object System.Text.UTF8Encoding $false
# python 重定向输出时默认用系统代码页（GBK），强制 UTF-8 才能和上面的 OutputEncoding 对上
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONUTF8 = '1'

$bin   = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$runs  = Join-Path $Dreams 'runs'
New-Item -ItemType Directory -Force -Path $runs | Out-Null
$log   = Join-Path $runs "$stamp.log"

$utf8NoBom = New-Object System.Text.UTF8Encoding $false

function Write-Log([string]$msg) {
    $line = '[{0}] {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
    Write-Host $line
    [IO.File]::AppendAllText($log, $line + "`r`n", $utf8NoBom)
}

if (-not $Python) {
    $cmd = Get-Command python -ErrorAction SilentlyContinue
    if ($cmd) { $Python = $cmd.Source }
}
if (-not $Python -or -not (Test-Path -LiteralPath $Python)) {
    Write-Log '[FAIL] 找不到 python 解释器，未执行 dream'
    exit 127
}

Write-Log "===== MemoryDream-Nightly start (stamp=$stamp) ====="
Write-Log "python=$Python"
Write-Log "script=$bin\memory-dream.py"
Write-Log "log=$log"

& $Python (Join-Path $bin 'memory-dream.py') --mode apply 2>&1 | ForEach-Object {
    Write-Log ([string]$_)
}
$rc = $LASTEXITCODE

$meaning = switch ($rc) {
    0 { '正常或按门槛跳过（未改记忆库）' }
    2 { '网关调用失败（页面未改）' }
    3 { 'LLM 输出 JSON 解析失败（页面未改，原始输出已留存）' }
    4 { '页面校验失败（旧页保留）' }
    default { "未知退出码 $rc" }
}

if ($rc -eq 0) {
    Write-Log "[OK] exit=$rc：$meaning"
} else {
    Write-Log "[FAIL] exit=$rc：$meaning"
}
Write-Log "===== MemoryDream-Nightly done ====="

# 失败只返回退出码，不抛异常，不阻塞系统或其他任务。
exit $rc