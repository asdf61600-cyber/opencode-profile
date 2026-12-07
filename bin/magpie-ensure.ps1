# Magpie 网关自愈看护：端口通就退出；不通就拉起托盘程序；带互斥锁防并发。
$ErrorActionPreference = "Stop"

$port = 3425
$exe = Join-Path $env:LOCALAPPDATA "Programs\magpie\magpie.exe"

function Test-Gateway {
    try {
        $client = New-Object System.Net.Sockets.TcpClient
        $client.Connect("127.0.0.1", $port)
        $client.Close()
        return $true
    } catch {
        return $false
    }
}

if (Test-Gateway) { exit 0 }
if (-not (Test-Path -LiteralPath $exe)) { exit 2 }

$mutex = New-Object System.Threading.Mutex($false, "Global\MagpieEnsure")
if (-not $mutex.WaitOne(0)) { exit 0 }

try {
    if (Test-Gateway) { exit 0 }
    Start-Process -FilePath $exe -ArgumentList @("tray")
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 2
        if (Test-Gateway) { exit 0 }
    }
    exit 1
} finally {
    try { $mutex.ReleaseMutex() } catch { }
}