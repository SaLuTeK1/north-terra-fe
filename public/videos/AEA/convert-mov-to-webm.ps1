# Path to ffmpeg executable
$ffmpegPath = "D:\ffmpeg-7.1.1-essentials_build\bin\ffmpeg.exe"

# Input and output folders
$inputDir = "."
$outputDir = "ConvertedWebm"

# Create output folder if it doesn't exist
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

# Get all .mov files in the current directory
$files = Get-ChildItem -Path $inputDir -Filter *.mov

foreach ($file in $files) {
    # Clean filename (remove ' (X2 Size)' if present)
    $rawName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
    $cleanName = $rawName -replace '\s*\(X2 Size\)', ''
    $outputPath = Join-Path $outputDir "$cleanName.webm"

    Write-Host "Converting: $($file.Name) → $cleanName.webm"

    Start-Process $ffmpegPath -ArgumentList @(
        "-i", "`"$($file.FullName)`"",
        "-c:v", "libvpx-vp9",
        "-b:v", "2M",
        "-auto-alt-ref", "0",
        "-pix_fmt", "yuva420p",
        "`"$outputPath`""
    ) -NoNewWindow -Wait
}

Write-Host ""
Write-Host "Done. All videos are saved to '$outputDir'."
