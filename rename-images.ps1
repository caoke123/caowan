# 图片重命名脚本 - 将包含空格和括号的文件名改为规范格式
# Script to rename image files from "name (number).ext" to "name-number.ext"

$imagePath = "D:\chaowan\public\images\product"

# 定义重命名规则 - 从旧名称映射到新名称
$renameRules = @(
    # id25 系列
    @{ Old = "id25 (1).jpeg"; New = "id25-1.jpeg" },
    @{ Old = "id25 (2).jpeg"; New = "id25-2.jpeg" },
    @{ Old = "id25 (3).jpeg"; New = "id25-3.jpeg" },
    
    # ID2 系列
    @{ Old = "ID2 (1).jpeg"; New = "id2-1.jpeg" },
    @{ Old = "ID2 (2).jpeg"; New = "id2-2.jpeg" },
    @{ Old = "ID2 (3).jpeg"; New = "id2-3.jpeg" },
    @{ Old = "ID2 (4).jpeg"; New = "id2-4.jpeg" },
    @{ Old = "ID2 (5).jpeg"; New = "id2-5.jpeg" },
    
    # id3 系列
    @{ Old = "id3 (1).jpeg"; New = "id3-1.jpeg" },
    @{ Old = "id3 (2).jpeg"; New = "id3-2.jpeg" },
    @{ Old = "id3 (3).jpeg"; New = "id3-3.jpeg" },
    @{ Old = "id3 (4).jpeg"; New = "id3-4.jpeg" },
    
    # ID4 系列
    @{ Old = "ID4 (1).jpeg"; New = "id4-1.jpeg" },
    @{ Old = "ID4 (2).jpeg"; New = "id4-2.jpeg" },
    
    # id5 系列
    @{ Old = "id5 (1).jpeg"; New = "id5-1.jpeg" },
    @{ Old = "id5 (2).jpeg"; New = "id5-2.jpeg" },
    @{ Old = "id5 (3).jpeg"; New = "id5-3.jpeg" },
    
    # id9 系列
    @{ Old = "id9 (1).jpeg"; New = "id9-1.jpeg" },
    @{ Old = "id9 (2).jpeg"; New = "id9-2.jpeg" },
    @{ Old = "id9 (3).jpeg"; New = "id9-3.jpeg" },
    @{ Old = "id9 (4).jpeg"; New = "id9-4.jpeg" },
    @{ Old = "id9 (5).jpeg"; New = "id9-5.jpeg" }
)

# 执行重命名
foreach ($rule in $renameRules) {
    $oldPath = Join-Path $imagePath $rule.Old
    $newPath = Join-Path $imagePath $rule.New
    
    if (Test-Path $oldPath) {
        Rename-Item -Path $oldPath -NewName $rule.New -Force
        Write-Host "✓ 重命名: $($rule.Old) → $($rule.New)"
    } else {
        Write-Host "✗ 文件不存在: $($rule.Old)"
    }
}

Write-Host "`n重命名完成！"
