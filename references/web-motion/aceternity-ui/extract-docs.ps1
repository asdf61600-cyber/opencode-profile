# Extract per-component docs (title, description, props table, Tailwind CSS snippets) from the published component pages.
# Raw HTML is kept under pages-raw/ for provenance; docs.md is the readable digest.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8 = New-Object System.Text.UTF8Encoding($false)

$names = @(
  "meteors", "background-beams", "sparkles", "aurora-background", "wavy-background",
  "text-generate-effect", "typewriter-effect", "flip-words", "encrypted-text", "squiggly-text",
  "3d-card", "moving-border", "magnetic-button", "tracing-beam", "canvas-reveal-effect"
)

function Save-Text([string]$path, [string]$text) {
  $parent = Split-Path -Parent $path
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
  [System.IO.File]::WriteAllText($path, $text, $utf8)
}

function Clean-Html([string]$s) {
  $t = $s -replace '<[^>]+>', ''
  $t = [System.Net.WebUtility]::HtmlDecode($t)
  return ($t -replace '\s+', ' ').Trim()
}

$pageSlugs = @{ "3d-card" = "3d-card-effect" }  # registry name -> page slug where they differ

foreach ($name in $names) {
  $slug = if ($pageSlugs.ContainsKey($name)) { $pageSlugs[$name] } else { $name }
  $pageUrl = "https://ui.aceternity.com/components/$slug"
  $htmlPath = "$root\pages-raw\$name.html"
  if (-not (Test-Path $htmlPath)) {
    if (-not (Test-Path (Split-Path -Parent $htmlPath))) { New-Item -ItemType Directory -Force -Path (Split-Path -Parent $htmlPath) | Out-Null }
    Invoke-WebRequest -Uri $pageUrl -OutFile $htmlPath -UseBasicParsing
  }
  $html = Get-Content $htmlPath -Raw

  $title = ""
  $m = [regex]::Match($html, '<h1[^>]*>(.*?)</h1>', 'Singleline')
  if ($m.Success) { $title = Clean-Html $m.Groups[1].Value }

  $desc = ""
  $m = [regex]::Match($html, '<h1[^>]*>.*?</h1>.*?<p[^>]*>(.*?)</p>', 'Singleline')
  if ($m.Success) { $desc = Clean-Html $m.Groups[1].Value }

  $propsMd = ""
  $tables = [regex]::Matches($html, '<table[^>]*>(.*?)</table>', 'Singleline')
  $propTables = @()
  foreach ($tbl in $tables) {
    $rows = [regex]::Matches($tbl.Groups[1].Value, '<tr[^>]*>(.*?)</tr>', 'Singleline')
    $lines = @()
    foreach ($row in $rows) {
      $cells = [regex]::Matches($row.Groups[1].Value, '<t[dh][^>]*>(.*?)</t[dh]>', 'Singleline')
      $vals = @()
      foreach ($c in $cells) { $vals += (Clean-Html $c.Groups[1].Value) }
      if ($vals.Count -gt 0) { $lines += '| ' + ($vals -join ' | ') + ' |' }
    }
    if ($lines.Count -gt 1 -and $lines[0] -match 'Prop') {
      $nCols = ($lines[0].Split('|').Count - 2)
      $sep = '| ' + ((@('---') * $nCols) -join ' | ') + ' |'
      $lines = @($lines[0], $sep) + $lines[1..($lines.Count - 1)]
      $propTables += ($lines -join "`n")
    }
  }
  if ($propTables.Count -gt 0) { $propsMd = ($propTables -join "`n`n") }

  # Pull @theme inline {...} CSS snippets out of the RSC payload with brace matching.
  $cssBlocks = New-Object System.Collections.Generic.List[string]
  $cssSeen = New-Object System.Collections.Generic.HashSet[string]
  $idx = 0
  while (($idx = $html.IndexOf('@theme inline', $idx)) -ge 0) {
    $start = $idx
    $depth = 0
    $i = $html.IndexOf('{', $start)
    if ($i -lt 0) { break }
    $j = $i
    for (; $j -lt $html.Length; $j++) {
      $ch = $html[$j]
      if ($ch -eq '{') { $depth++ }
      elseif ($ch -eq '}') { $depth--; if ($depth -eq 0) { break } }
    }
    $block = $html.Substring($start, $j - $start + 1)
    $block = $block -replace '\\n', "`n" -replace '\\"', '"'
    $norm = ($block -replace '\s+', ' ').Trim()
    if ($cssSeen.Add($norm)) { $cssBlocks.Add($block) }
    $idx = $j + 1
  }

  $md = New-Object System.Text.StringBuilder
  [void]$md.AppendLine("# $title")
  [void]$md.AppendLine()
  [void]$md.AppendLine($desc)
  [void]$md.AppendLine()
  [void]$md.AppendLine("- Source page: $pageUrl")
  [void]$md.AppendLine("- Install: ``npx shadcn@latest add @aceternity/$name``")
  [void]$md.AppendLine("- Registry JSON: ``registry/$name.json`` (saved locally, code under ``components/$name/``)")
  if (Test-Path "$root\components\$name\demo") {
    [void]$md.AppendLine("- Demo/usage code: ``components/$name/demo/``")
  }
  [void]$md.AppendLine()
  if ($propsMd) {
    [void]$md.AppendLine("## Props")
    [void]$md.AppendLine()
    [void]$md.AppendLine($propsMd)
    [void]$md.AppendLine()
  }
  if ($cssBlocks.Count -gt 0) {
    [void]$md.AppendLine("## Tailwind CSS additions (from page)")
    foreach ($b in $cssBlocks) {
      [void]$md.AppendLine('```css')
      [void]$md.AppendLine($b)
      [void]$md.AppendLine('```')
    }
    [void]$md.AppendLine()
  }
  Save-Text "$root\components\$name\docs.md" $md.ToString()
  Write-Host "$name : docs written (props=$($propsMd.Length -gt 0), css=$($cssBlocks.Count))"
}
