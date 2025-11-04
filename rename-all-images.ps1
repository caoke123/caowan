# 完整的图片重命名脚本 - 修复所有包含空格和特殊字符的文件名

$renameRules = @(
    # product 目录的重命名规则
    
    # ID2 系列（已部分修改，补充.png版本）
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID2 (1).png"; New = "id2-1.png" },
    
    # id1 系列
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (1).jpg"; New = "id1-1.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (2).jpg"; New = "id1-2.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (3).jpg"; New = "id1-3.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (4).jpg"; New = "id1-4.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (5).jpg"; New = "id1-5.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id1 (6).jpg"; New = "id1-6.jpg" },
    
    # ID27 系列
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (1).jpeg"; New = "id27-1.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (2).jpeg"; New = "id27-2.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (3).jpeg"; New = "id27-3.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (4).jpeg"; New = "id27-4.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (5).jpeg"; New = "id27-5.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "ID27 (6).jpeg"; New = "id27-6.jpeg" },
    
    # id26 系列
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (1).jpeg"; New = "id26-1.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (2).jpeg"; New = "id26-2.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (3).jpeg"; New = "id26-3.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (4).jpeg"; New = "id26-4.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (5).jpeg"; New = "id26-5.jpeg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "id26 (6).jpeg"; New = "id26-6.jpeg" },
    
    # selt2 系列
    @{ Path = "D:\chaowan\public\images\product"; Old = "selt2 (1).jpg"; New = "selt2-1.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "selt2 (2).jpg"; New = "selt2-2.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "selt2 (3).jpg"; New = "selt2-3.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "selt2 (4).jpg"; New = "selt2-4.jpg" },
    @{ Path = "D:\chaowan\public\images\product"; Old = "selt2 (5).jpg"; New = "selt2-5.jpg" }
)

# 执行重命名
$successCount = 0
$failCount = 0

foreach ($rule in $renameRules) {
    $oldPath = Join-Path $rule.Path $rule.Old
    $newPath = Join-Path $rule.Path $rule.New
    
    if (Test-Path $oldPath) {
        try {
            Rename-Item -Path $oldPath -NewName $rule.New -Force
            Write-Host "✓ [$($rule.Path.Split('\')[-1])] $($rule.Old) → $($rule.New)" -ForegroundColor Green
            $successCount++
        } catch {
            Write-Host "✗ 重命名失败: $($rule.Old) - $($_.Exception.Message)" -ForegroundColor Red
            $failCount++
        }
    } else {
        Write-Host "⚠ 文件不存在: $($rule.Old)" -ForegroundColor Yellow
    }
}

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "重命名完成！成功: $successCount, 失败: $failCount" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
