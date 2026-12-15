$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$source = Join-Path $root "skills-src"
$target = Join-Path $root "skills-dist"

if (-not (Test-Path $source)) {
  Write-Error "Pasta skills-src nao encontrada."
  exit 1
}

New-Item -ItemType Directory -Force -Path $target | Out-Null

$folders = Get-ChildItem -Path $source -Directory | Sort-Object Name
foreach ($folder in $folders) {
  $zip = Join-Path $target ($folder.Name + ".zip")
  Compress-Archive -Path (Join-Path $folder.FullName "*") -DestinationPath $zip -Force
  Write-Output ("Pacote: " + $folder.Name + ".zip")
}

Write-Output ("Total: " + $folders.Count)
