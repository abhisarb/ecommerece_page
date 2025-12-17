# Script to remove comments from CSS, JS, and HTML files

$files = @(
    "desktop_view\index.html",
    "desktop_view\navbar_colorful.css",
    "desktop_view\script.js",
    "desktop_view\styles.css",
    "mobile_view\background_colorful.css",
    "mobile_view\index.html",
    "mobile_view\navbar_colorful.css",
    "mobile_view\script.js",
    "mobile_view\styles.css"
)

foreach ($file in $files) {
    $fullPath = "c:\abhijeet\myproject\ecommerce_frontend\$file"
    Write-Host "Processing: $file" -ForegroundColor Cyan
    
    if (Test-Path $fullPath) {
        $content = Get-Content $fullPath -Raw
        $extension = [System.IO.Path]::GetExtension($file)
        
        # Remove comments based on file type
        if ($extension -eq ".css") {
            # Remove CSS comments /* ... */
            $content = $content -replace '/\*[\s\S]*?\*/', ''
        }
        elseif ($extension -eq ".js") {
            # Remove single-line comments //
            $content = $content -replace '//.*$', '' -replace "`r`n", "`n"
            # Remove multi-line comments /* ... */
            $content = $content -replace '/\*[\s\S]*?\*/', ''
        }
        elseif ($extension -eq ".html") {
            # Remove HTML comments <!-- ... -->
            $content = $content -replace '<!--[\s\S]*?-->', ''
        }
        
        # Remove excessive blank lines (more than 2 consecutive)
        $content = $content -replace '(\r?\n){3,}', "`r`n`r`n"
        
        # Save the file
        Set-Content -Path $fullPath -Value $content -NoNewline
        Write-Host "  ✓ Completed: $file" -ForegroundColor Green
    }
    else {
        Write-Host "  ✗ File not found: $file" -ForegroundColor Red
    }
}

Write-Host "`nAll comments removed successfully!" -ForegroundColor Green
