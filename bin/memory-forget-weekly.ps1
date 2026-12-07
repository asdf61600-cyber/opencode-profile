<#
.SYNOPSIS
    MemoryForget 每周任务：先备份 engram，再跑只读报告。默认不删除任何记忆。

.DESCRIPTION
    流程: memory-backup.ps1 -> memory-forget.py --mode report -> memory-pages-dream.py --mode apply
    输出追加到 <Archive>\engram\runs\<stamp>-weekly.log，另写 runs\<stamp>.jsonl 审计。
    退出码: 0 成功 / 2 备份失败 / 3 删除失败（report 模式不会出现）/ 1 其他错误
#>
[CmdletBinding()]
param(
    [string]$Archive = 'C:\Users\Administrator\.memory-archive'
)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = New-Object System.Text.UTF8Encoding $false

$bin   = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format 'yyyyMMdd-HHmm'
$runs  = Join-Path $Archive 'engram\runs'
New-Item -ItemType Directory -Force -Path $runs | Out-Null
$log   = Join-Path $runs "$stamp-weekly.log"

function Write-Log([string]$msg) {
    $line = '[{0}] {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
    Write-Host $line
    Add-Content -LiteralPath $log -Value $line -Encoding UTF8
}

Write-Log "===== MemoryForget-Weekly start (stamp=$stamp) ====="
Write-Log "archive=$Archive"

# ---------------------------------------------------------------- 1) 备份
$backupScript = Join-Path $bin 'memory-backup.ps1'
& "$PSHOME\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File $backupScript -Archive $Archive -Stamp $stamp 2>&1 |
    Tee-Object -FilePath $log -Append
$backupRc = $LASTEXITCODE
if ($backupRc -ne 0) {
    Write-Log "[FAIL] 备份失败 (exit=$backupRc)，跳过报告，未删除任何数据"
    exit 2
}
Write-Log "[OK] 备份完成"

# ---------------------------------------------------------------- 2) 只读报告
# === 切换点：观察满 4 周、确认 candidates 与审计日志无异常后，把下一行的
# === --mode report 改成 --mode soft（软删 L3/L4）。改回 report 即回滚。
$forgetRc = 0
& python (Join-Path $bin 'memory-forget.py') --mode report --archive $Archive 2>&1 |
    Tee-Object -FilePath $log -Append
$forgetRc = $LASTEXITCODE

if ($forgetRc -ne 0) {
    Write-Log "[FAIL] memory-forget.py --mode report 退出码 $forgetRc"
    exit $forgetRc
}

Write-Log "[OK] 报告完成（未删除任何数据）"

# ---------------------------------------------------------------- 3) dream: 记忆蒸馏到 memory-pages
# 失败只记 WARN，不影响主流程退出码。
$dreamRc = 0
try {
    & python (Join-Path $bin 'memory-pages-dream.py') --mode apply 2>&1 |
        Tee-Object -FilePath $log -Append
    $dreamRc = $LASTEXITCODE
    if ($dreamRc -ne 0) {
        Write-Log "[WARN] memory-pages-dream.py 退出码 $dreamRc（不影响主流程）"
    } else {
        Write-Log "[OK] memory-pages-dream 完成"
    }
} catch {
    Write-Log "[WARN] memory-pages-dream.py 执行异常: $_（不影响主流程）"
}

Write-Log "===== MemoryForget-Weekly done ====="
exit 0