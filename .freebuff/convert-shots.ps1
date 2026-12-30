Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot 'shots'
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]72)

Get-ChildItem -Path $dir -Filter *.png | ForEach-Object {
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  $maxW = 1100
  $w = $img.Width; $h = $img.Height
  if ($w -gt $maxW) { $h = [int]($h * $maxW / $w); $w = $maxW }
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $w, $h)
  $g.Dispose(); $img.Dispose()
  $out = [System.IO.Path]::ChangeExtension($_.FullName, '.jpg')
  $bmp.Save($out, $codec, $encParams)
  $bmp.Dispose()
  Write-Output "$($_.Name) -> $([System.IO.Path]::GetFileName($out)) $((Get-Item $out).Length) bytes"
}
