<#
.SYNOPSIS
    engram 双备份：逻辑备份（engram export --all）+ 物理备份（sqlite3 backup API）。

.DESCRIPTION
    逻辑: <Archive>\engram\json\engram-<stamp>.json
    物理: <Archive>\engram\db\engram-<stamp>.db （有效 SQLite 文件，可直接还原）
    源库只读打开，事务页由 SQLite backup API 复制，不会锁死 engram 服务。

    成功返回 0；任何一步失败返回非 0（不产生“半份”备份同名文件）。
#>
[CmdletBinding()]
param(
    [string]$Archive  = 'C:\Users\Administrator\.memory-archive',
    [string]$Engram   = 'C:\Users\Administrator\.opencode\bin\engram.exe',
    [string]$Database = 'C:\Users\Administrator\.engram\engram.db',
    [string]$Stamp    = ''
)

$ErrorActionPreference = 'Stop'
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}
$OutputEncoding = New-Object System.Text.UTF8Encoding $false

if ([string]::IsNullOrWhiteSpace($Stamp)) { $Stamp = Get-Date -Format 'yyyyMMdd-HHmmss' }

$jsonDir = Join-Path $Archive 'engram\json'
$dbDir   = Join-Path $Archive 'engram\db'
New-Item -ItemType Directory -Force -Path $jsonDir, $dbDir | Out-Null

$jsonPath = Join-Path $jsonDir ("engram-$Stamp.json")
$dbPath   = Join-Path $dbDir   ("engram-$Stamp.db")

Write-Host "[backup] stamp=$Stamp archive=$Archive"

# ---------------------------------------------------------------- 1) 逻辑备份
if (-not (Test-Path -LiteralPath $Engram)) {
    Write-Host "[backup][FAIL] engram 可执行文件不存在: $Engram"
    exit 1
}
& $Engram export $jsonPath --all
if ($LASTEXITCODE -ne 0) {
    Write-Host "[backup][FAIL] engram export 失败 (exit=$LASTEXITCODE)"
    exit 1
}
if (-not (Test-Path -LiteralPath $jsonPath) -or (Get-Item -LiteralPath $jsonPath).Length -le 2) {
    Write-Host "[backup][FAIL] export 文件缺失或为空: $jsonPath"
    exit 1
}
Write-Host "[backup] logical OK -> $jsonPath"

# ---------------------------------------------------------------- 2) 物理备份
if (-not (Test-Path -LiteralPath $Database)) {
    Write-Host "[backup][FAIL] engram 数据库不存在: $Database"
    exit 1
}
$python = (Get-Command python -ErrorAction SilentlyContinue)
if (-not $python) {
    Write-Host "[backup][FAIL] 找不到 python"
    exit 1
}
$env:ENGRAM_DB_SRC = (Resolve-Path -LiteralPath $Database).Path
$env:ENGRAM_DB_DST = $dbPath

$pyCopy = @'
import os, sqlite3, sys
from urllib.parse import quote

src = os.environ["ENGRAM_DB_SRC"]
dst = os.environ["ENGRAM_DB_DST"]
uri = "file:" + quote(src.replace("\\", "/"), safe="/:") + "?mode=ro"

source = sqlite3.connect(uri, uri=True, timeout=30)
source.execute("PRAGMA query_only=1")
dest = sqlite3.connect(dst)
try:
    with dest:
        source.backup(dest)
    dest.execute("PRAGMA journal_mode=DELETE")
    ok = dest.execute("PRAGMA integrity_check").fetchone()[0]
    if ok != "ok":
        print("integrity_check:", ok)
        sys.exit(1)
    n_src = source.execute("SELECT count(*) FROM observations").fetchone()[0]
    n_dst = dest.execute("SELECT count(*) FROM observations").fetchone()[0]
    print("observations src=%d dst=%d" % (n_src, n_dst))
    if n_src != n_dst:
        sys.exit(1)
finally:
    dest.close()
    source.close()
'@

$pyOut = $pyCopy | & $python.Source -
$pyRc = $LASTEXITCODE
Write-Host "[backup] sqlite: $pyOut"
if ($pyRc -ne 0) {
    Write-Host "[backup][FAIL] sqlite backup 失败 (exit=$pyRc)"
    Remove-Item -LiteralPath $dbPath -Force -ErrorAction SilentlyContinue
    exit 1
}
if (-not (Test-Path -LiteralPath $dbPath)) {
    Write-Host "[backup][FAIL] 物理备份文件缺失: $dbPath"
    exit 1
}

# 机器可读输出（memory-forget.py 解析后写入审计日志）
Write-Host "BACKUP_JSON=$jsonPath"
Write-Host "BACKUP_DB=$dbPath"
Write-Host "[backup] OK"
exit 0