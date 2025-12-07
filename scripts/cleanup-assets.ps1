# Asset Cleanup Script
# This script removes unused placeholder files

Write-Host "Cleaning up unused placeholder assets..." -ForegroundColor Cyan

$filesToRemove = @(
    "public/placeholder-logo.png",
    "public/placeholder-logo.svg",
    "public/placeholder-user.jpg",
    "public/placeholder.jpg"
)

$removed = 0
$notFound = 0

foreach ($file in $filesToRemove) {
    if (Test-Path $file) {
        Remove-Item $file -Force
        Write-Host "[OK] Removed: $file" -ForegroundColor Green
        $removed++
    } else {
        Write-Host "[SKIP] Not found: $file" -ForegroundColor Yellow
        $notFound++
    }
}

Write-Host ""
Write-Host "Cleanup complete!" -ForegroundColor Cyan
Write-Host "Removed: $removed files" -ForegroundColor Green
Write-Host "Not found: $notFound files" -ForegroundColor Yellow
Write-Host ""
Write-Host "Note: placeholder.svg is kept as it is used as a fallback." -ForegroundColor Gray
