# 遺構影像素材資料夾 (`images/`)

請將正式授權之考古出土現場照、現況照或復原示意圖放置於此資料夾，並於 `data/sites.js` 對應更新 `photo` 與 `photo_after` 欄位：

- 建議檔名規則：`tn01.jpg`、`tn01_after.jpg`（支援 `.jpg`、`.png`、`.webp`、`.svg`）
- 若尚未置入圖片或路徑載入失敗，系統會自動渲染內建 SVG 策展佔位圖，不會出現破圖。
- 若某筆資料同時具備可正常載入的 `photo` 與 `photo_after`，點擊圖片開啟燈箱時將自動切換為「出土現場 vs 現況／復原」左右對照拉桿模式。
- 目錄中內建之 `tn05-excavation-demo.svg` 與 `tn05-restoration-demo.svg` 為示範對照示意圖，確認功能後可替換為實拍照片。
