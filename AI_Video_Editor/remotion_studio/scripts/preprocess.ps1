<#
.SYNOPSIS
  Normalizzazione CFR obbligatoria (Anti-Desync) con FFmpeg per AI_Video_Editor.
  Converte un file a_roll.mp4 (spesso VFR da smartphone) in Constant Frame Rate (30 o 60 fps)
  salvando la copia di lavoro a_roll_cfr.mp4 nella stessa cartella del progetto.

.EXAMPLE
  .\remotion_studio\scripts\preprocess.ps1 -Project project_01 -Fps 30
  .\remotion_studio\scripts\preprocess.ps1 -InputFile "02_raw_footage\project_01\a_roll.mp4" -Fps 60
#>
param(
  [string]$Project = "",
  [string]$InputFile = "",
  [ValidateSet(30, 60)]
  [int]$Fps = 30
)

$ErrorActionPreference = "Stop"

# Assicura che il PATH includa eventuali installazioni winget recenti
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Error "FFmpeg non trovato nel PATH. Installalo con: winget install --id Gyan.FFmpeg --source winget -e"
  exit 1
}

$workspaceRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")

if ([string]::IsNullOrWhiteSpace($InputFile)) {
  if ([string]::IsNullOrWhiteSpace($Project)) {
    Write-Error "Specifica -Project <nome_progetto> oppure -InputFile <percorso_video>."
    exit 1
  }
  $InputFile = Join-Path $workspaceRoot "02_raw_footage\$Project\a_roll.mp4"
}

if (-not (Test-Path $InputFile)) {
  Write-Error "File sorgente non trovato: $InputFile"
  exit 1
}

$resolvedInput = (Resolve-Path $InputFile).Path
$dir = Split-Path $resolvedInput -Parent
$baseName = [System.IO.Path]::GetFileNameWithoutExtension($resolvedInput)
$outputFile = Join-Path $dir "${baseName}_cfr.mp4"

Write-Host "[PREPROCESS] Normalizzazione CFR ($Fps fps) in corso..." -ForegroundColor Cyan
Write-Host "  Input : $resolvedInput"
Write-Host "  Output: $outputFile"

& ffmpeg -y -i $resolvedInput `
  -r $Fps -fps_mode cfr `
  -c:v libx264 -pix_fmt yuv420p -crf 18 -preset fast `
  -c:a aac -b:a 192k -ar 48000 `
  -movflags +faststart `
  $outputFile

if ($LASTEXITCODE -ne 0) {
  Write-Error "FFmpeg ha restituito codice di errore $LASTEXITCODE."
  exit $LASTEXITCODE
}

Write-Host "[OK] File CFR pronto: $outputFile" -ForegroundColor Green
