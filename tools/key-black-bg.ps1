Add-Type -AssemblyName System.Drawing

function Key-BlackBackground {
  param(
    [string]$Source,
    [string]$Dest,
    [int]$Threshold = 22
  )

  $srcBmp = [System.Drawing.Bitmap]::FromFile($Source)
  $w = $srcBmp.Width
  $h = $srcBmp.Height
  $out = New-Object System.Drawing.Bitmap $w, $h, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $gfx = [System.Drawing.Graphics]::FromImage($out)
  $gfx.DrawImage($srcBmp, 0, 0, $w, $h)
  $gfx.Dispose()
  $srcBmp.Dispose()

  $rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $data = $out.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $stride = $data.Stride
  $len = $stride * $h
  $bytes = New-Object byte[] $len
  [Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $len)

  $visited = New-Object bool[] ($w * $h)
  $qx = New-Object System.Collections.Generic.Queue[int]
  $qy = New-Object System.Collections.Generic.Queue[int]

  function TryEnqueue([int]$x, [int]$y) {
    if ($x -lt 0 -or $y -lt 0 -or $x -ge $w -or $y -ge $h) { return }
    $vi = $y * $w + $x
    if ($visited[$vi]) { return }
    $i = $y * $stride + ($x * 4)
    $b = $bytes[$i]
    $g = $bytes[$i + 1]
    $r = $bytes[$i + 2]
    if ($r -gt $Threshold -or $g -gt $Threshold -or $b -gt $Threshold) { return }
    $visited[$vi] = $true
    $qx.Enqueue($x)
    $qy.Enqueue($y)
  }

  for ($x = 0; $x -lt $w; $x++) {
    TryEnqueue $x 0
    TryEnqueue $x ($h - 1)
  }
  for ($y = 0; $y -lt $h; $y++) {
    TryEnqueue 0 $y
    TryEnqueue ($w - 1) $y
  }

  while ($qx.Count -gt 0) {
    $x = $qx.Dequeue()
    $y = $qy.Dequeue()
    $i = $y * $stride + ($x * 4)
    $bytes[$i + 3] = 0
    TryEnqueue ($x + 1) $y
    TryEnqueue ($x - 1) $y
    TryEnqueue $x ($y + 1)
    TryEnqueue $x ($y - 1)
  }

  for ($y = 1; $y -lt $h - 1; $y++) {
    for ($x = 1; $x -lt $w - 1; $x++) {
      $i = $y * $stride + ($x * 4)
      if ($bytes[$i + 3] -eq 0) { continue }
      $nearClear = $false
      foreach ($ox in -1, 0, 1) {
        foreach ($oy in -1, 0, 1) {
          if ($ox -eq 0 -and $oy -eq 0) { continue }
          $ni = ($y + $oy) * $stride + (($x + $ox) * 4)
          if ($bytes[$ni + 3] -eq 0) { $nearClear = $true }
        }
      }
      if (-not $nearClear) { continue }
      $mx = [Math]::Max($bytes[$i + 2], [Math]::Max($bytes[$i + 1], $bytes[$i]))
      if ($mx -lt 48) {
        $bytes[$i + 3] = [byte][Math]::Min(255, $mx * 6)
      }
    }
  }

  [Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $len)
  $out.UnlockBits($data)
  $out.Save($Dest, [System.Drawing.Imaging.ImageFormat]::Png)
  $out.Dispose()
  Write-Output "Wrote $Dest"
}

$root = Split-Path -Parent $PSScriptRoot
Key-BlackBackground -Source "$root\assets\images\banner-hero.jpg" -Dest "$root\assets\images\banner-hero.png" -Threshold 24
Key-BlackBackground -Source "$root\assets\images\solution-arm.png" -Dest "$root\assets\images\solution-arm-cut.png" -Threshold 20
