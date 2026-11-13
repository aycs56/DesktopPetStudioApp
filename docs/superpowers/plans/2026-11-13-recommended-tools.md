# 推薦工具 Implementation Plan

> **For agentic workers:** 使用已讀取的 executing-plans，在現有 checkout 串行執行。依使用者明確授權直接實作與發布，不再要求設計確認。

**Goal:** 全站新增推薦工具選單與 3 秒輪播，移除播放／暫停按鈕，部署 GitHub Pages。

**Architecture:** 沿用原生 HTML/CSS/JS 與三語內容。靜態片段放入八頁，互動與樣式納入現有共用檔案，不加套件或遠端抓取。

**Tech Stack:** HTML、CSS、JavaScript、Python unittest／網站驗證、既有 Playwright 瀏覽器工具。

**Spec:** `docs/ai-team/2026-11-13-recommended-tools-plan.md` 最新 v1.2；`docs/ai-team/design/2026-11-13-recommended-tools/handoff.md`。

**Design and asset baseline:** RT-S1／RT-S2，v1.1 加使用者指定「移除播放／暫停」的 v1.2；四站原始圖示位於 `assets/images/recommended-tools/`。Header 保留「支援資訊」右方的位置。

**Acceptance and closeout:** 實際全站外連、三語、桌機／手機、3000ms、自動／手動切換、hover／focus／低動態與設計畫面對照；14 項既有測試、發布檢查與快取鍵。只提交本批網站檔案；推送前核對 repo/main/origin；核對同 SHA 工作流與正式網域正常快取請求。

## Global Constraints

- 唯一工作區、main、origin 沿用 AGENTS.md，禁止接觸桌寵工作區。
- 不顯示網址文字或系統性偵測文案；四個 HTTPS URL、名稱與用途不變。
- 不出現播放／暫停按鈕；每 3000ms 換片；滑鼠停留、焦點、背景與低動態時停止自動變換，離開閱讀區後恢復。
- 使用者於 2026-11-13 明確說「可以直接實作上到正式網站，並推到GitHub」，覆蓋本次修訂與發布。

## Task 1：同步可見設計與工程基線

- [x] 移除播放／暫停按鈕、更新三語控制說明與計時條件；保留箭頭與四個切換點。
- [x] 渲染修訂版、PM 核對完整需求，保存 v1.2 授權與證據。
- [x] 以正式頁面執行新增導覽的預期行為檢查，確認目前尚未具備此功能。

## Task 2：正式整合

Files：八個公開 HTML、assets/css/site.css、assets/js/site.js、tests/test_asset_cache_busting.py。

- [x] 插入共用選單與頁尾片段，沿用指定圖示；整合 CSS/JS，避免產品依賴 docs 原型。
- [x] CSS/JS 快取鍵全部更新為 `20261113-01`，同步既有 cache fixture。
- [x] 執行既有測試、發布檢查及真實使用者流程；檢查所有站點連結與無播放／暫停按鈕。
- [x] UI/UX 以 impeccable、Taste 比較正式畫面與確認設計；無必要缺陷才交 QA。

## Task 3：發布與驗證

- [x] 更新 README、工作規範、交接／追溯記錄與成功驗證方式。
- [ ] 明確暫存已驗證的本批檔案並 commit；核對身份後 push origin main。
- [ ] 對照遠端 SHA、Pages 工作流、公開 HTML/CSS/JS／圖示與 ads.txt；正常首次及重複載入驗證。
- [ ] 保存證據並關閉本次預覽／瀏覽器程序；正式設計與素材保留於網站內。

## 執行紀錄

- 開始 HEAD：`0ad94aaa25de28e10f54036ca5976c952fbaa02e`。
- 目前未提交內容全為本任務設計、圖示及工作規範；開始前工作區乾淨。ads.txt 已獨立發布。

- 設計階段 commit：`38222a8`。工程／本機驗收完成，證據見 `docs/ai-team/2026-11-13-recommended-tools-validation.md`。外部發布檢查在推送後依工作規範執行，結果回報至本次交付。
