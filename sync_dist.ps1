$ErrorActionPreference = "Continue"

Write-Host "Rebuilding frontend assets..."
npm run build

Write-Host "Cleaning dist_shared directory..."
# Remove everything except vendor to save time (unless you want to delete vendor too?)
Get-ChildItem -Path "dist_shared" -Exclude "vendor" | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "Creating necessary directories..."
New-Item -ItemType Directory -Path "dist_shared\public_html" -Force | Out-Null

$foldersToCopy = @("app", "bootstrap", "config", "database", "resources", "routes", "storage")
$filesToCopy = @("artisan", "composer.json", "composer.lock", "package.json", "package-lock.json", "vite.config.ts", ".env.example")

Write-Host "Copying backend folders..."
foreach ($folder in $foldersToCopy) {
    if (Test-Path $folder) {
        Copy-Item -Path $folder -Destination "dist_shared\$folder" -Recurse -Force
        if ($folder -eq "bootstrap") {
            # Remove cached config and routes to prevent wrong DB credentials on server
            Remove-Item -Path "dist_shared\bootstrap\cache\*.php" -Force -ErrorAction SilentlyContinue
        }
    }
}

Write-Host "Copying root files..."
foreach ($file in $filesToCopy) {
    if (Test-Path $file) {
        Copy-Item -Path $file -Destination "dist_shared\" -Force
    }
}

Write-Host "Copying public directory to public_html..."
Copy-Item -Path "public\*" -Destination "dist_shared\public_html\" -Recurse -Force

Write-Host "Sync Complete!"
