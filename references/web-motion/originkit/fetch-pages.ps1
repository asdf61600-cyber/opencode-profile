$ErrorActionPreference = "Stop"
Set-Location "C:\Users\Administrator\.config\opencode\references\web-motion\originkit"
New-Item -ItemType Directory -Force -Path "pages" | Out-Null
$names = @(
  "satin-crescent-bloom",
  "hexagon-hyperspace",
  "glimmer-vale",
  "grain-mass",
  "transparent-glass-cube",
  "lattice-flight",
  "rain-puddle",
  "lumaweave",
  "morph-solid",
  "glowing-particles",
  "particle-saturn",
  "tornado",
  "petal-vortex",
  "typo-torus",
  "coverflowgallery"
)
foreach ($n in $names) {
  $out = "pages\$n.html"
  if (Test-Path $out) { "skip $n"; continue }
  try {
    Invoke-WebRequest -Uri "https://www.originkit.dev/components/$n" -OutFile $out -UseBasicParsing
    "{0}  {1:N0} bytes" -f $n, (Get-Item $out).Length
  } catch {
    "FAIL $n : $($_.Exception.Message)"
  }
  Start-Sleep -Seconds 1
}
