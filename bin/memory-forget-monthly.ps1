<#
.SYNOPSIS
    MemoryForget 每月任务：EverOS flush + 归档 + engram 备份 + 只读报告。不做任何删除。

.DESCRIPTION
    1) POST /api/v2/memory/flush（EverOS 1.7.1 必须带 session_id，没有“全部 flush”接口；
       默认从最近 7 天的 memory Markdown 里发现 session_id，最多 $MaxFlushSessions 个，
       也可用 -FlushSessionId 指定，或 -SkipFlush 跳过）
    2) robocopy C:\Users\Administrator\.everos\opencode -> <Archive>\everos\<stamp>\opencode
    3) memory-backup.ps1（engram JSON + DB 快照）
    4) memory-forget.py --mode report

    输出追加到 <Archive>\engram\runs\<stamp>-monthly.log。
    退出码: 0 成功；1 有关键步骤失败（EverOS flush 失败只记警告，视为非关键）。
#>
[CmdletBinding()]
param(
    [string]$Archive          = 'C:\Users\Administrator\.memory-archive',
    [string]$EverOSBase       = 'http://127.0.0.1:8000',
    [string]$EverOSMemory     = 'C:\Users\Administrator\.everos\opencode',
    [string]$EverOSApp        = 'opencode',
    [string]$EverOSProject    = 'default',
    [string]$FlushSessionId   = '',
    [int]$MaxFlushSessions    = 10,
    [switch]$SkipFlush
)

$ErrorActionPreference = 'Continue'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = New-Object System.Text.UTF8Encoding $false

$bin   = Split-Path -Parent $MyInvocation.MyCommand.Path
$stamp = Get-Date -Format 'yyyyMMdd-HHmm'
$runs  = Join-Path $Archive 'engram\runs'
New-Item -ItemType Directory -Force -Path $runs | Out-Null
$log   = Join-Path $runs "$stamp-monthly.log"

function Write-Log([string]$msg, [string]$level = 'INFO') {
    $line = '[{0}] [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $level, $msg
    Write-Host $line
    Add-Content -LiteralPath $log -Value $line -Encoding UTF8
}

Write-Log "===== MemoryForget-Monthly start (stamp=$stamp) ====="
Write-Log "archive=$Archive everos=$EverOSBase memory=$EverOSMemory"

$failed = @()

# ---------------------------------------------------------------- 1) EverOS flush
if ($SkipFlush) {
    Write-Log "flush: -SkipFlush，跳过" 'WARN'
}
else {
    $sessionIds = @()
    if ($FlushSessionId) {
        $sessionIds = @($FlushSessionId -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ })
    }
    else {
        # 从最近 7 天的 Markdown 中读取 **session_id**: xxx（EverOS 没有 session 列表 API）
        $cutoff = (Get-Date).AddDays(-7)
        $mdFiles = @(Get-ChildItem -LiteralPath $EverOSMemory -Recurse -File -Filter *.md -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $cutoff } |
            Sort-Object LastWriteTime -Descending |
            Select-Object -First 30)
        foreach ($f in $mdFiles) {
            $hits = Select-String -LiteralPath $f.FullName -Pattern '^\*\*session_id\*\*:\s*(\S+)' -AllMatches -ErrorAction SilentlyContinue
            foreach ($h in $hits) {
                $sid = $h.Matches[0].Groups[1].Value
                if ($sid -and ($sessionIds -notcontains $sid)) { $sessionIds += $sid }
                if ($sessionIds.Count -ge $MaxFlushSessions) { break }
            }
            if ($sessionIds.Count -ge $MaxFlushSessions) { break }
        }
        Write-Log "flush: 自动发现 session_id = $($sessionIds -join ',')"
    }

    if ($sessionIds.Count -eq 0) {
        Write-Log "flush: 没有可 flush 的 session_id（EverOS 1.7.1 的 /memory/flush 必须带 session_id），跳过" 'WARN'
    }
    else {
        foreach ($sid in $sessionIds) {
            # EverOS 1.7.1: project_id 必须是作用域名 "default"；"default_project" 只是目录名，
            # 传进去会被服务端以 422 INVALID_INPUT 拒绝。
            $body = @{ session_id = $sid; app_id = $EverOSApp; project_id = $EverOSProject } | ConvertTo-Json -Compress
            try {
                $resp = Invoke-RestMethod -Uri "$EverOSBase/api/v2/memory/flush" -Method Post -Body $body `
                    -ContentType 'application/json' -TimeoutSec 600
                $status = if ($resp.data) { $resp.data.status } else { $resp.status }
                Write-Log "flush[$sid]: OK status=$status"
            }
            catch {
                Write-Log "flush[$sid]: 失败 $($_.Exception.Message)" 'WARN'
            }
        }
    }
}

# ---------------------------------------------------------------- 2) EverOS Markdown 归档
$roboSrc = $EverOSMemory
$roboDst = Join-Path $Archive "everos\$stamp\opencode"
New-Item -ItemType Directory -Force -Path $roboDst | Out-Null
if (-not (Test-Path -LiteralPath $roboSrc)) {
    Write-Log "robocopy: 源目录不存在 $roboSrc" 'ERROR'
    $failed += 'everos_archive'
}
else {
    & robocopy $roboSrc $roboDst /MIR /R:2 /W:2 /NFL /NDL /NP /NJH /NJS 2>&1 |
        Tee-Object -FilePath $log -Append
    $roboRc = $LASTEXITCODE
    if ($roboRc -ge 8) {
        Write-Log "robocopy: 失败 exit=$roboRc -> $roboDst" 'ERROR'
        $failed += 'everos_archive'
    }
    else {
        Write-Log "robocopy: OK exit=$roboRc -> $roboDst"
    }
}

# ---------------------------------------------------------------- 3) engram 备份
& "$PSHOME\powershell.exe" -NoProfile -ExecutionPolicy Bypass `
    -File (Join-Path $bin 'memory-backup.ps1') -Archive $Archive -Stamp $stamp 2>&1 |
    Tee-Object -FilePath $log -Append
$backupRc = $LASTEXITCODE
if ($backupRc -ne 0) {
    Write-Log "backup: 失败 exit=$backupRc" 'ERROR'
    $failed += 'engram_backup'
}
else {
    Write-Log "backup: OK"
}

# ---------------------------------------------------------------- 4) 只读报告（不删除）
& python (Join-Path $bin 'memory-forget.py') --mode report --archive $Archive 2>&1 |
    Tee-Object -FilePath $log -Append
$reportRc = $LASTEXITCODE
if ($reportRc -ne 0) {
    Write-Log "report: 失败 exit=$reportRc" 'ERROR'
    $failed += 'report'
}
else {
    Write-Log "report: OK（未删除任何数据）"
}

if ($failed.Count -gt 0) {
    Write-Log "===== MemoryForget-Monthly FAILED: $($failed -join ',') =====" 'ERROR'
    exit 1
}
Write-Log "===== MemoryForget-Monthly done ====="
exit 0