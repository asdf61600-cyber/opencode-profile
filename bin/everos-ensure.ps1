# EverOS 自愈看护：健康就退出；不健康就后台拉起；带互斥锁防止并发重复启动。
$ErrorActionPreference = "Stop"

$port = 8000
$healthUrl = "http://127.0.0.1:$port/health"
$exe = Join-Path $env:LOCALAPPDATA "Programs\Python\Python312\Scripts\everos.exe"
$root = Join-Path $env:USERPROFILE ".everos"
$logDir = Join-Path $root "runs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

function Test-Healthy {
    try {
        $h = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 3
        return ($h.status -eq "ok")
    } catch {
        return $false
    }
}

if (Test-Healthy) { exit 0 }
if (-not (Test-Path -LiteralPath $exe)) { exit 2 }

$mutex = New-Object System.Threading.Mutex($false, "Global\EverOSEnsure")
if (-not $mutex.WaitOne(0)) { exit 0 }

try {
    if (Test-Healthy) { exit 0 }

    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $out = Join-Path $logDir ("ensure-{0}.out.log" -f $stamp)
    $err = Join-Path $logDir ("ensure-{0}.err.log" -f $stamp)

    Start-Process -FilePath $exe `
        -ArgumentList @("server", "start", "--root", $root) `
        -WindowStyle Hidden `
        -RedirectStandardOutput $out `
        -RedirectStandardError $err

    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 2
        if (Test-Healthy) { exit 0 }
    }
    exit 1
} finally {
    try { $mutex.ReleaseMutex() } catch { }
}