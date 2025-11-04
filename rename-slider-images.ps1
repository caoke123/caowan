# slider 目录的图片重命名脚本

$sliderPath = "D:\chaowan\public\images\slider"

$renameRules = @(
    @{ Old = "organic1 copy.png"; New = "organic1-copy.png" },
    @{ Old = "organic2 copy.png"; New = "organic2-copy.png" },
    @{ Old = "organic3 copy.png"; New = "organic3-copy.png" }
)

Write-Host "开始重命名 slider 目录中的文件..." -ForegroundColor Cyan
Write-Host ""

$successCount = 0
$failCount = 0

foreach ($rule in $renameRules) {
    $oldPath = Join-Path $sliderPath $rule.Old
    $newPath = Join-Path $sliderPath $rule.New
    
    if (Test-Path $oldPath) {
        try {
            Rename-Item -Path $oldPath -NewName $rule.New -Force
            Write-Host "✓ [slider] $($rule.Old) → $($rule.New)" -ForegroundColor Green
            $successCount++
        } catch {
            Write-Host "✗ 重命名失败: $($rule.Old) - $($_.Exception.Message)" -ForegroundColor Red
            $failCount++
        }
    } else {
        Write-Host "⚠ 文件不存在: $($rule.Old)" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Slider 目录重命名完成！成功: $successCount, 失败: $failCount" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
