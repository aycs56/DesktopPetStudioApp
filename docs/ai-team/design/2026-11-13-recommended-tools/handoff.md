# 推薦工具設計交接 v1.2

狀態：使用者已授權 v1.2 直接實作與發布，正式產品整合及本機驗收完成。需求來源：`../../2026-11-13-recommended-tools-plan.md` v1.2；後續 v1.1 檢查段落保留為歷史，以下 v1.2 授權與完工紀錄為準。

## 設計與素材

- 正式網站基線：本網站 `index.html`、`assets/css/site.css`、`assets/js/site.js`，Git `0ad94aa`（網站 UI 與前一版相同）。沿用青綠／米白、Segoe UI／Microsoft JhengHei 字型及現有桌寵素材。
- 審閱入口：`review.html`；完整首頁預覽：`index.html`；推薦區可重用片段：`components.html`；局部樣式及互動：`recommended-tools.css`、`recommended-tools.js`。所有設計頁 noindex；工程須將確認內容整合至正式共用檔案，不得讓產品依賴 docs 內原型。
- 畫面：RT-S1 頁首選單（桌機與窄版展開／收合）；RT-S2 頁尾輪播（四站、播放／暫停、手動切換、三語、低動態／無 JS）。審閱頁提供可見流程與尺寸／語言切換。
- 資產正式目標：`assets/images/recommended-tools/{ow2.svg,r6.svg,autokey.svg,game-translation.png}`；品牌圖示在 Header 32px、桌機卡片 80px、手機卡片 52px，object-fit:contain，不裁切。已下載原始網站圖示，設計及八個正式頁面均已採用。

| 資產 ID | 來源（2026-11-13 HTTP 200） | 用途 |
| --- | --- | --- |
| tool-ow2 | https://ow2.desktoppetstudio.com/favicon.svg | REROLL Overwatch 2 辨識 |
| tool-r6 | https://r6.desktoppetstudio.com/favicon.svg | R6 REROLL 辨識 |
| tool-autokey | https://autokey.desktoppetstudio.com/assets/autokey.svg | AutoKey 辨識 |
| tool-translation | https://gametranslation.desktoppetstudio.com/assets/app-icon.png?v=ab5ffa12fd7f | Game Translation 辨識 |

## 元件決策與量測

- Header 使用原生 details/summary，內容為網站導覽連結，非選值表單或指令選單。四筆固定選項不需搜尋／篩選。Tab 逐項訪問，Enter/Space 展開，Esc／外部點擊／焦點離開收合；窄螢幕保持同一導覽層次並可垂直捲動。
- Atlas：`navigation-menu`，https://huangchiyu.com/Vibe-UI-Atlas/components/navigation-menu/ ，以及 `carousel`，https://huangchiyu.com/Vibe-UI-Atlas/components/carousel/ 。2026-11-13 正式來源已讀取 HTTP 200；web 工具開啟失敗後用 HTTP 讀取取得頁面。
- 共享行為來源：`C:/Users/User/.codex/skills/ui-component-demo/references/component-pattern-library.html#navigation-disclosure`、`#data-and-media`。來源只提供行為依據，沒有宣稱視覺等同。
- 桌機 Header 內容寬度上限 1360px，推薦清單 296px；1240px 以下收納於既有行動選單。英文 1241–1560px 以第二列承載導覽，避免隱藏原連結或擠壓品牌。
- 底部內容寬度沿用 --content，上方 64px，背景 #e8f4f0；桌機雙欄，左側 300px，間距 48px；卡片白底，32px 內距、12px 圓角。680px 以下單欄，卡片 24px × 20px 內距。
- 必要狀態：收合／展開、hover／focus、輪播第 1–4 站、播放／暫停、低動態、窄版、三語。無遠端資料載入、無空集合，因此沒有虛構載入／錯誤／偵測提示。
- 輪播持續可見時每 3000ms 直接換片，無進出場淡化避免中途閱讀對比降低。滑鼠、焦點、背景與低動態暫停，手動操作後保留暫停；整張卡片開啟指定網站新分頁（noopener noreferrer）。
- 對比配對：#102b3a／白底（品牌）、#496673／白底（說明）、#08645e／#e8f4f0（控制）、#668b84／#e8f4f0（控制框線）。數值由 QA 計算，圖示和完整焦點環實際渲染檢查。
- 文案：所有新增標題、描述、CTA、切換／暫停與無障礙名稱已按 speak-human-tw 檢查；品牌名稱及四個 URL 保持不變。未含系統性偵測文字。

## 共用美感修整紀錄

| 位置 | 初版證據／問題 | 次數／日期 | 修正與結果 |
| --- | --- | --- | --- |
| RT-S1 Header | desktop-header/mobile-header；既有 details 通用邊框使 Header 出現不必要外框 | 1／2026-11-13／UI/UX | 保留選單面板邊框，移除 disclosure 本身外框；重驗通過 |
| RT-S2 推薦輪播 | desktop-footer；260px 標題欄讓「具」獨立斷行；SVG hidden property 未隱藏造成播放／暫停雙圖示且手機按鈕換行 | 1／2026-11-13／UI/UX | 左欄 300px、間距 48px；以 hidden attribute/CSS 切換單一圖示；重驗通過 |
| RT-S1 Header | 使用者回覆「Header推薦工具選單放在支援資訊右方」 | 2／2026-11-13／UI/UX | 移至導覽最後一項；手機為支援資訊下方；實際桌機／手機渲染重驗通過 |

初次產出為次數 0，不算修整。每位置最多三次；Header 兩次、輪播一次，沒有新增候選方向。補足手機無 JS 導覽與保留焦點時手動播放的功能修正已驗證，沒有新增視覺變體。

## 驗證狀態

首輪原型瀏覽器檢查：桌機 1440×1000／手機 390×844、三語、四圖示、3000ms 間隔、Esc 焦點歸還、反向循環、暫停、低動態、桌機無 JS 通過。腳本位於 `output/playwright/check_recommended_design.cjs`；Playwright CLI 長時間無回應後沿用已安裝 Playwright 直接執行瀏覽器檢核，沒有新增套件依賴。上述畫面問題由實際圖片檢視發現，修正後須重驗。

## 歷史：v1.1 PM 覆蓋檢查

PM 角色／2026-11-13；需求 v1.1、HTML v1.1；結果 `passed`，可供使用者確認。HTML SHA256：`6B78D49F1F1E850DF28A1E85BB6C51777B3BF2B8438BD295D3FB725F511BAA86`；CSS：`01D4964941DC0A9186DD5B4C8BD6CCE936FC7E7A85FC8EBC451161399FB3E7CF`；JS：`001778F9A5910A57495906A9B97D509ECB1022CAC8B2D2E6FD8F6D068F4A09A3`。

| 故事／需求 | 預期與設計位置 | 實際證據 | 結果 |
| --- | --- | --- | --- |
| US-RT1／RT1 | RT-S1：支援資訊之後、四站、名稱與圖示、無網址文字 | recommended-desktop-header.png、recommended-mobile-header.png；原始與 DOM 外連指向四個指定網址 | passed |
| US-RT2／RT2、RT6 | RT-S2：四站用途與前往網站，無偵測狀態文案 | recommended-desktop-footer.png、recommended-mobile-footer.png；文字逐項閱讀 | passed |
| US-RT2／RT3、RT4 | RT-S2：3 秒、自動／手動、暫停再播放、反向循環 | recommended-design-checks.json；實測間隔 3000.3ms，原型瀏覽器動作斷言通過 | passed |
| US-RT1、US-RT2／RT5 | RT-S1、RT-S2：三語、窄版、鍵盤、低動態 | 320/390/768/1280/1440/1600px × 三語無水平溢出；44px 控制、Esc 焦點回復、低動態不自動切換 | passed |
| US-RT1、US-RT2／RT7 | 原生選單與無 JS 全卡片 | 手機與桌機停用 JS 後四站皆可讀、選單可展開 | passed |

補充審閱：共享行為 library 與兩個 Atlas canonical Demo 已在實際 Chrome 開啟；`design-review-checks.json` 保存來源標題及 5 組對比（一般文字最低 5.42:1、控制邊界 3.33:1）。`review.html` 的流程、桌機／手機與語言控制均已操作驗證。

使用者確認狀態：`awaiting-user-confirmation`。目前只確認位置修訂指令，尚未收到採用整體 v1.1 的回覆。正式產品整合、全站真實使用路徑及跨瀏覽器驗收均待確認後實作；原型證據不等同正式產品交付。

工作區保存：設計、來源圖示與證據為正式待審成果，依 repo 規則尚未 commit/push。`output/playwright/` 為忽略的驗證腳本與補充截圖；本機 4187 預覽服務保留供使用者確認，CLI 瀏覽器已關閉。


## v1.2 使用者授權與 PM 重新確認（目前有效版本）

2026-11-13 使用者明確要求：「播放、暫停按鈕移除，可以直接實作上到正式網站，並推到GitHub」。此訊息授權整體設計採用、指定控制項移除、正式實作及 GitHub Pages 發布，不再重問可見版本確認。

v1.2 保持 Header 位於支援資訊右方，移除三語播放／暫停按鈕與相關狀態，僅保留前後箭頭及四個切換點。持續可見時每 3000ms 換片，hover／focus／背景／低動態停止，離開閱讀區後恢復。PM 已對 RT1–RT7 重驗：沒有被移除的控制項，完整四站、描述、圖示、固定順序與正確外連皆保留；Chrome 實際操作與 18 組尺寸／語系檢查通過，結果 passed。

此版已由使用者明確指定並授權直接實作。既有 v1.1 的「awaiting-user-confirmation」紀錄只作歷史，不再是未決事項。RT-S2 美感調整累計 2 次（第 2 次為使用者指定移除控制）；RT-S1 累計 2 次。首個原型的播放狀態及後續按鈕修正已由 v1.2 取代，不能作正式需求。

`baseline.css`／`baseline.js` 保存實作前網站基線，供設計獨立運作，避免正式共用 JS 更新後在預覽重複初始化。其資產 URL 已換成對同一組正式圖片的相對位置；不改原畫面。生產頁面不得引用這兩個設計檔案。


## 正式產品完工與 QA

2026-11-13 正式產品已整合至八個 HTML、assets/css/site.css 與 assets/js/site.js，沒有引用 docs 原型。驗收紀錄：`../../2026-11-13-recommended-tools-validation.md`；正式證據與目前設計雜湊：`product-validation/`。

設計師已按 impeccable／Taste 對照正式畫面，QA 執行完整相關路徑；RT1–RT7 通過，Chrome／Edge／WebKit 共 144 組，本機 14 項既有測試與發布檢查通過。修正英文雙列 Header 的錨點留白，標題 top 由 95.5px 改為 149.5px，避開 129px Header；同一留白同步設計 CSS。RT-S1 累計三次（含本次必要修正），RT-S2 累計兩次，停止額外美感調整。

原 v1.1 的等待確認與播放／暫停控制只屬歷史。本次確認與發布權限完整沿用使用者最後的明確指令；沒有待使用者決定事項。
