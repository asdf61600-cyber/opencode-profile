# Batch download emotions v4 - fix PS 5.1 ConvertFrom-Json array bug
# Emotions already sent in earlier runs; just download from conversation.

$ErrorActionPreference = 'Continue'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$dws = "$env:APPDATA\npm\dws.ps1"
$me  = "DNrNPIszCl1iSiPwo6wsM1Pcg9EIaj2VWYv"
$dir = "$env:USERPROFILE\.config\opencode\skills\dingtalk-send\emotions"
Set-Location $dir

# FIX: unroll the array explicitly - PS 5.1 wraps top-level JSON arrays
$json = Get-Content "$dir\_raw.json" -Raw -Encoding utf8 | ConvertFrom-Json
$list = @($json | ForEach-Object { $_ })
Write-Output ("Total emotions: " + $list.Count)

$since = (Get-Date).AddHours(-4).ToString('yyyy-MM-dd HH:mm:ss')
$convOut = & $dws chat message list-direct --open-dingtalk-id $me --time $since --forward true --limit 200 --format json 2>&1 | Out-String
$cs = $convOut.IndexOf('{')
if ($cs -lt 0) { Write-Output "list failed"; exit 1 }
$msgs = @((($convOut.Substring($cs)) | ConvertFrom-Json).result.messages | ForEach-Object { $_ })
Write-Output ("Messages: " + $msgs.Count)

# index mediaId -> message
$byMedia = @{}
foreach ($m in $msgs) {
  if ($null -ne $m.resourceRefs) {
    foreach ($r in @($m.resourceRefs | ForEach-Object { $_ })) {
      if ($r.resourceId) { $byMedia[[string]$r.resourceId] = $m }
    }
  }
}
Write-Output ("Indexed: " + $byMedia.Keys.Count)

$manifest = @()
$ok = 0
$miss = 0
$i = 0
foreach ($e in $list) {
  $i++
  $eid = [string]$e.emotionId
  $mid = [string]$e.mediaId
  $tag = "{0:D2}_{1}" -f $i, $eid

  $m = $byMedia[$mid]
  if ($null -eq $m) {
    Write-Output ("[" + $i + "] " + $tag + " NOT FOUND")
    $miss++
    continue
  }

  $dest = "$tag.img"
  if (Test-Path $dest) { Remove-Item $dest -Force }
  $null = & $dws chat +messages-resource-download --type mediaId --resource-id $mid --message-id $m.openMessageId --open-conversation-id $m.openConversationId --output $dest 2>&1

  if (-not (Test-Path $dest)) {
    Write-Output ("[" + $i + "] " + $tag + " DL FAILED")
    $miss++
    continue
  }

  $b = [System.IO.File]::ReadAllBytes((Resolve-Path $dest))[0..3]
  $ext = '.bin'
  if ($b[0] -eq 0xFF -and $b[1] -eq 0xD8) { $ext = '.jpg' }
  elseif ($b[0] -eq 0x89 -and $b[1] -eq 0x50) { $ext = '.png' }
  elseif ($b[0] -eq 0x47 -and $b[1] -eq 0x49) { $ext = '.gif' }
  elseif ($b[0] -eq 0x52 -and $b[1] -eq 0x49) { $ext = '.webp' }
  $final = "$tag$ext"
  Move-Item $dest $final -Force
  $sz = (Get-Item $final).Length
  Write-Output ("[" + $i + "/" + $list.Count + "] " + $tag + " " + $ext + " " + $sz + "B")
  $ok++

  $manifest += [pscustomobject]@{
    index     = $i
    emotionId = $eid
    mediaId   = $mid
    mediaSize = $e.mediaSize
    file      = $final
    bytes     = $sz
  }
  Start-Sleep -Milliseconds 120
}

$manifest | ConvertTo-Json -Depth 3 | Out-File "$dir\_manifest.json" -Encoding utf8
Write-Output ""
Write-Output ("Done: ok=" + $ok + " miss=" + $miss + " total=" + $list.Count)
