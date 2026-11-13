# 推薦工具 v1.2 驗證與發布紀錄

範圍：八個公開 HTML 的 Header 與頁尾推薦區。需求／授權：使用者指定 Header 位於支援資訊右方，移除播放／暫停按鈕，並直接實作、上線、推送 GitHub。ads.txt 已於 `0ad94aa` 單獨上線；設計與原始圖示本地階段 commit 為 `38222a8`。

## 開發與實際流程驗證

| 需求／故事 | 操作與預期 | 結果／證據 |
| --- | --- | --- |
| RT1／US-RT1 | 全站展開推薦選單，順序接在支援資訊後；四個名稱與圖示，沒有網址文字 | passed；Chrome／Edge／WebKit，各 8 頁 × 3 語系 × 2 寬度，合計 144 組 |
| RT1、RT2／US-RT1、US-RT2 | 實際逐一點擊四站並在新分頁載入 | passed；OW2 與 AutoKey 原網址、R6 導向 zh-tw、Game Translation 導向 zh-Hant，主機名稱皆正確；noopener noreferrer 保留 |
| RT2、RT6／US-RT2 | 讀取四站用途並前往網站；無系統偵測文案、無播放／暫停按鈕 | passed；四張靜態卡片及三語內容均存在，輪播每次只顯示一張 |
| RT3／US-RT2 | 保持輪播可見、游標與焦點在外，量測兩次自動切換 | passed；正式首頁實測 2999.8ms（目標 3000ms） |
| RT4／US-RT2 | 上一個／下一個與指示點切換、第一個反向循環至第四個、鍵盤焦點停留與離開 | passed；焦點停留時停止換片，離開後恢復；無播放控制 |
| RT4／US-RT1 | Tab 至站點、Esc 收合 | passed；焦點回到推薦工具 summary |
| RT5／兩則故事 | 繁中／簡中／英文、1440／390px、新元件內容界線、44px 控制 | passed；Chrome／Edge／WebKit 144 組及 320–1600px 設計檢查；沒有新增元件水平溢出 |
| RT5／US-RT2 | reduced-motion 模式停留超過 3 秒 | passed；沒有自動切換，可手動操作 |
| RT7／兩則故事 | 關閉 JavaScript 的桌機與手機 | passed；原生選單可展開、四張推薦卡片及描述皆可讀 |
| 相鄰既有流程 | 英文 1440px 雙列 Header 下點選隱私政策錨點 | passed；修正前標題 top 95.5px 被 129px Header 擋住；新增相同 breakpoint 的 150px scroll-margin 後 top 149.5px，標題完整露出 |

執行工具：既有 Playwright 套件，Chrome／Edge 為安裝的瀏覽器，WebKit 使用現有 2342 runtime 及匹配套件。這不等於在 macOS 真實 Safari 上測試。初次 WebKit 工具版本指向不存在的 2203，改用已安裝相容版本後 48 組全部通過，沒有另行安裝套件。

## 開發檢查與缺陷處理

- `python -m unittest discover -s tests`：14 項通過。
- `python scripts/validate_site.py --require-publish-config`：通過。
- `node --check assets/js/site.js`、`git diff --check`：通過。
- 八頁 CSS／JS 均使用 `20261113-01`；既有 cache fixture 已同步。
- 正式首頁導覽缺少功能的檢查先得到預期失敗，整合後實際瀏覽器驗證通過。
- 首次整合時新增 JS 立即查 DOM，與既有日期測試的最小 DOM stub 不相容；根因確認後改為與網站一致的 DOMContentLoaded 初始化，原 14 項測試通過。無需修改既有日期測試或其期待結果。
- 手機隱私權頁既有 Google scope 長網址造成整頁 469px 寬：以 `0ad94aa` 原始 HTML/CSS/JS 重播後仍為 469px（390px viewport）。該問題存在於本批之前，內容與排版不在本次修訂範圍；本次驗證另確認新增 Header／推薦區／卡片界線均在 viewport 內。

## 設計師完工檢查與 QA 接受

UI/UX 以 impeccable 與 Taste 比較同狀態、同 1440×1000 畫面：正式與設計的推薦區高度 505px、卡片 812×220px、標題 23.2px、背景 rgb(232,244,240) 一致；已實際開啟成對圖片及手機、Edge、WebKit 渲染。圖示來源、內容、焦點環、標題與按鈕都符合 v1.2。

必要修正清單：英文雙列 Header 的錨點留白已修正並重新驗證；無其他本次範圍未完成項目。功能對照 RT1–RT7 全數通過。一般文字對比最低 5.42:1，控制框線 3.33:1。沒有新增套件、偵測請求或追蹤；公開連結保持語意化錨點，七頁索引及 404 排除規則維持既有設定。

證據：`design/2026-11-13-recommended-tools/product-validation/` 保存正式畫面、成對設計圖、瀏覽器及計時結果。可重跑檢查腳本與完整補充截圖保留在忽略的 `output/playwright/`，不是產品執行依賴。

## 發布

操作者依工作規範的 2026-11-13 已確認流程發布；正式部署結果以 GitHub 同 SHA 工作流與公開網域正常快取請求為準。部署前本紀錄不宣稱公開網站已更新。無新增 worktree 或分支；整合目標為本網站 main。
