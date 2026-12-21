# Fetch Aceternity UI registry items (official distribution channel: https://ui.aceternity.com/registry/{name}.json)
# Usage: powershell -ExecutionPolicy Bypass -File fetch-registry.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object System.Text.UTF8Encoding($false)

$names = @(
  "meteors",
  "background-beams",
  "sparkles",
  "aurora-background",
  "wavy-background",
  "text-generate-effect",
  "typewriter-effect",
  "flip-words",
  "encrypted-text",
  "squiggly-text",
  "3d-card",
  "moving-border",
  "magnetic-button",
  "tracing-beam",
  "canvas-reveal-effect"
)

function Save-Text([string]$path, [string]$text) {
  $parent = Split-Path -Parent $path
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
  [System.IO.File]::WriteAllText($path, $text, $utf8)
}

foreach ($name in $names) {
  $regUrl = "https://ui.aceternity.com/registry/$name.json"
  $regRaw = "$root\registry\$name.json"
  if (-not (Test-Path (Split-Path -Parent $regRaw))) { New-Item -ItemType Directory -Force -Path (Split-Path -Parent $regRaw) | Out-Null }
  Invoke-WebRequest -Uri $regUrl -OutFile $regRaw -UseBasicParsing
  $reg = Get-Content $regRaw -Raw | ConvertFrom-Json

  foreach ($f in $reg.files) {
    Save-Text "$root\components\$name\files\$($f.path)" $f.content
  }

  $demoUrl = "https://ui.aceternity.com/registry/$name-demo.json"
  $demoRaw = "$root\registry\$name-demo.json"
  try {
    Invoke-WebRequest -Uri $demoUrl -OutFile $demoRaw -UseBasicParsing
    $demo = Get-Content $demoRaw -Raw | ConvertFrom-Json
    foreach ($f in $demo.files) {
      Save-Text "$root\components\$name\demo\$($f.path)" $f.content
    }
    $demoStatus = "ok"
  } catch {
    $demoStatus = "missing"
    if (Test-Path $demoRaw) { Remove-Item $demoRaw -Force }
  }

  $meta = [ordered]@{
    name              = $reg.name
    type              = $reg.type
    dependencies      = @($reg.dependencies)
    registryDependencies = @($reg.registryDependencies)
    files             = @($reg.files | ForEach-Object { $_.path })
    demo              = $demoStatus
    sourceUrl         = $regUrl
  }
  Save-Text "$root\components\$name\meta.json" ($meta | ConvertTo-Json -Depth 5)
  Write-Host "$name : component ok, demo $demoStatus"
}
