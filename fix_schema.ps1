$filePath = "i:\下载\antigravity-1\sections\header-navigation-hamburger.liquid"
$lines = Get-Content $filePath -Encoding UTF8
$startRemove = 2535 - 1  # 0-indexed: line 2535
$endRemove = 2677 - 1    # 0-indexed: line 2677 (keep line 2678 which is the real presets)

$newLines = @()
for ($i = 0; $i -lt $lines.Count; $i++) {
    if ($i -lt $startRemove -or $i -gt $endRemove) {
        $newLines += $lines[$i]
    }
}

$newLines | Set-Content $filePath -Encoding UTF8
Write-Host "Done. Removed lines 2535-2677. New file has $($newLines.Count) lines."
