Add-Type -AssemblyName System.Drawing

$root = Join-Path $PSScriptRoot '..\public'
$files = Get-ChildItem -Path $root -Recurse -Include *.jpg,*.jpeg | Where-Object { $_.FullName -notmatch '\\logo\\' }

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)

foreach ($f in $files) {
  $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
  $isPng = $bytes[0] -eq 0x89 -and $bytes[1] -eq 0x50
  $img = [System.Drawing.Image]::FromFile($f.FullName)
  $maxW = 1600
  $w = $img.Width; $h = $img.Height
  if ($w -gt $maxW) { $h = [int]($h * $maxW / $w); $w = $maxW }
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $w, $h)
  $g.Dispose(); $img.Dispose()
  $tmp = "$($f.FullName).tmp"
  $bmp.Save($tmp, $codec, $encParams)
  $bmp.Dispose()
  $outBytes = [System.IO.File]::ReadAllBytes($tmp)
  if ($isPng -or $outBytes.Length -lt $bytes.Length) {
    [System.IO.File]::WriteAllBytes($f.FullName, $outBytes)
  }
  Remove-Item $tmp -Force
  Write-Output "$($f.Name): $($bytes.Length) -> $((Get-Item $f.FullName).Length) (wasPng=$isPng)"
}
