# 工作坊形象影片

角色名單、台詞與配色來自 `assets/js/workshop.js`。每位角色使用官網圖鑑裡的六張透明 PNG，每 160 毫秒換一幀。影片內不放角色序號、總數或代表名單長度的進度格。三語 WebVTT 和影片說明也沿用這項規則。

## 更新流程

在網站根目錄執行。首次使用需安裝 Node.js、Python 3.11 以上、NumPy、FFmpeg 與 ffprobe。FFmpeg 需支援 libx264 與 AAC。正式版以 Windows 的 Segoe UI 與 Consolas 字型製作。

```powershell
npm.cmd ci --prefix scripts/workshop-film --ignore-scripts
python -B scripts/workshop-film/build.py
```

先檢視 `output/workshop-film/` 的 MP4、封面、三語字幕與分鏡清單 `edl.json`。核對角色在小螢幕的動作與字幕位置後，再執行下列指令。

```powershell
python -B scripts/workshop-film/build.py --install
python -B -m unittest discover -s tests
python -B scripts/validate_site.py --require-publish-config
```

`--install` 只替換網站工作區的影片、封面與字幕，並更新 `creator-json.html` 內的影片長度及這些檔案的快取版本。推送與部署另依網站發布流程處理。

## 如何避免重做整部影片

- 新角色加入圖鑑並備妥六張圖後，下一次執行時會自動加入影片與片尾合照。編排見 `build.py` 的 `timeline()`。片頭沿用精選角色，午夜紅線與月夜守密人優先展示，其他角色依圖鑑順序播放。
- 片頭、各角色及片尾各為獨立鏡頭。保留本機 `output/workshop-film/segments/`。新增角色只需算出新鏡頭和合照，原有片段由 FFmpeg 直接串接。改台詞只影響字幕。共用場景程式、編碼設定、工具版本或字型有變動時，應另核對相關鏡頭。更換系統字型後請使用新的快取目錄。
- `scene.cjs` 使用鏡頭內的時間。片頭與片尾各四秒，每款角色三秒。配樂由 `score.py` 依時長合成，字幕跟著畫面切換。最後仍會重新合成音軌並封裝成單一 MP4。
- 分段與草稿都存放在 Git 忽略的 `output/`，全新工作區首次製作會重新算出所有片段。網站部署只需已驗證的成品。
