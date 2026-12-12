# THE GODSLAYER local dev server (live reload)
# Run dev.bat (double-click). Serves this folder at http://localhost:8000/
# /__reload returns the newest file change time; index.html polls it and reloads the page when it changes.
param([int]$Port = 8000)

$root = $PSScriptRoot
$watch = '\.(html|js|css|png|jpe?g|webp|gif|svg|mp3|mp4|woff2?)$'
$types = @{
  '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'
  '.json'='application/json'; '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.webp'='image/webp'
  '.gif'='image/gif'; '.svg'='image/svg+xml'; '.mp3'='audio/mpeg'; '.mp4'='video/mp4'; '.woff2'='font/woff2'
  '.woff'='font/woff'; '.txt'='text/plain; charset=utf-8'; '.md'='text/plain; charset=utf-8'
}

function Get-Stamp {
  $newest = Get-ChildItem -LiteralPath $root -Recurse -File -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -notmatch '\\\.(git|vs)\\' -and $_.Name -match $watch } |
    Measure-Object -Property LastWriteTimeUtc -Maximum
  if ($newest.Maximum) { return $newest.Maximum.Ticks.ToString() } else { return '0' }
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try { $listener.Start() } catch {
  Write-Host "Port $Port is already in use. Is the server already running in another window?" -ForegroundColor Red
  Read-Host 'Press Enter to close'; exit 1
}
Write-Host "THE GODSLAYER dev server: http://localhost:$Port/" -ForegroundColor Yellow
Write-Host 'The page reloads by itself when files change. Close this window to stop.'

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $req = $ctx.Request; $res = $ctx.Response
  try {
    $res.Headers.Add('Cache-Control', 'no-store')
    $path = [Uri]::UnescapeDataString($req.Url.AbsolutePath)
    if ($path -eq '/__reload') {
      $bytes = [Text.Encoding]::UTF8.GetBytes((Get-Stamp))
      $res.ContentType = 'text/plain'; $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length); continue
    }
    if ($path -eq '/') { $path = '/index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path.TrimStart('/')))
    if (-not $file.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($file)) {
      $res.StatusCode = 404; continue
    }
    $ext = [IO.Path]::GetExtension($file).ToLower()
    $res.ContentType = if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' }
    $res.Headers.Add('Accept-Ranges', 'bytes')
    $fs = [IO.File]::Open($file, 'Open', 'Read', 'ReadWrite')
    try {
      $len = $fs.Length; $start = 0; $end = $len - 1
      $range = $req.Headers['Range']
      if ($range -match '^bytes=(\d*)-(\d*)$') {   # video/audio seeking
        if ($matches[1]) { $start = [int64]$matches[1]; if ($matches[2]) { $end = [Math]::Min([int64]$matches[2], $len - 1) } }
        elseif ($matches[2]) { $start = [Math]::Max(0, $len - [int64]$matches[2]) }
        $res.StatusCode = 206
        $res.Headers.Add('Content-Range', "bytes $start-$end/$len")
      }
      $count = $end - $start + 1
      $res.ContentLength64 = $count
      if ($req.HttpMethod -ne 'HEAD') {
        $fs.Position = $start; $buf = New-Object byte[] 65536
        while ($count -gt 0) {
          $n = $fs.Read($buf, 0, [int][Math]::Min($buf.Length, $count)); if ($n -le 0) { break }
          $res.OutputStream.Write($buf, 0, $n); $count -= $n
        }
      }
    } finally { $fs.Close() }
  } catch {
    # browser cancelled the request (e.g. page reloaded mid-download) - ignore
  } finally {
    try { $res.Close() } catch {}
  }
}
