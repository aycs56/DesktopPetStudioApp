# Desktop Pet Studio Workshop JSON Creator Guide

Version: v1.3.1
Applies to: v1.3.1 pet, pose and care JSON packages, plus the separate PetFX effect-sharing workflow.

Updated: 2026-12-19. The application version is v1.3.1; pet, pose and care manifests still use `schema_version: 1`.

## Pet Collection, Menu Names, and Covers

In v1.3.1, add pet packages to your collection, set menu names and covers, then preview before confirming use. Collections are stored in the current player folder; a successful local save does not mean Steam Cloud has finished syncing.

A full-pet package's `title` supplies its collection and Workshop menu name without changing `pet_config.json`'s `pet_name`. Older packages fall back to `name` or the folder name; standalone JSON uses `pet_name` or its filename. The optional `"cover_path": "cover.png"` must be relative to the package and remain inside it. Absolute paths and paths outside the package are not accepted. Missing or invalid covers use a placeholder; older packages remain usable.

The packager converts the cover to a static PNG. Input limits are 8 MiB, a maximum edge of 4096 px, and 8,388,608 total pixels. The first decoded frame is scaled proportionally to fit 512 × 512 and source metadata is removed. Unsafe or unreadable images are rejected. These local limits do not replace Steam's separate requirement that an uploaded preview be smaller than 1 MB.

The collection resides at the current player's `profile/pet_library/<content-id>/`. Import copies supported settings, the cover, and every required referenced animation/audio asset into portable package-relative paths. It does not move or edit the source or replace the current pet. Missing required assets fail the import without adding a usable partial collection entry. Reopening the collection does not require choosing the source folder again. Identical normalized content reuses an existing entry; different content with the same name can coexist.

Selection and animation preview are read-only. Only confirming Use replaces the current pet and settings. JSON retains an Open only, without adding to collection action with the same confirmation. The collection includes pets that have never been activated. Steam mode uses the current SteamID's existing Auto-Cloud root; local mode and other Steam accounts stay separate. Adding local-mode pets to the current Steam collection requires an explicit manual action.

You cannot add items when the known Cloud capacity is insufficient. If byte or file quotas are unknown, the app cannot confirm that synchronization is available. It cannot yet obtain a complete file-count quota or a synchronization-complete status. Saving locally does not mean uploading succeeded. Exit the app and check Steam’s synchronization status before switching computers. Collection imports do not publish Workshop items.

When packaging, you can choose to add the result to My collection. The app saves the output package first, then copies valid settings, the cover and all required animation/audio assets into the current player's collection without modifying the source or replacing the current pet. Identical content is not added twice; different content with the same name can coexist. If adding to the collection fails, the saved package remains available for another import after resolving the error. This option does not publish anything or confirm Steam Cloud synchronization.

## Publishing to Steam Workshop

### Share your first pet without writing JSON

1. Back up your current pet. Start with a clean creator profile and artwork you have permission to share. Keep one pose per folder. Use ordered PNG frames directly or prepare a transparent 3 × 2 sheet.
2. In the pose editor, choose **Crop grid image**. For a six-frame sheet, set **Frame count** to 6 and use **Build even grid** if detection is wrong. Check the order from left to right, top row first. Align the feet, leave transparent margins, export the PNGs, choose **Use exported frames**, save and preview.
3. Both built-in and custom poses accept dialogue, one line per alternative. The pet picks a line from that pose's `bubble_texts` at the configured `bubble_interval_sec`. For a full pet replace idle, walk, drag, fall, top, left, right and focus. Add a custom pose for a special move.
4. In **Creator Workshop**, use **Package a pose** for one action or **Package current pet** for the whole character. Choose a fresh output folder. Pets do not need a WebEffects template. Packaging only creates a local copy.
5. Use **Choose and scan Workshop folder** to test that copy. Preview a full pet and add it to your collection before switching. Use **Import selected item(s)** for a pose, then play it from the context menu. Check frames, sound and dialogue. Review personal reminders and text in the source profile before packaging for others.
6. Launch the app through Steam. Choose **Publish or update Steam Workshop item**, then the folder directly containing `desktop_pet_studio_workshop.json`. The entire folder will be shared. Select a PNG or JPG preview under 1 MB, such as a suitable `cover.png`. Add title, description, tags and visibility. Leave the existing ID blank for a new item. Confirm publishing rights. Complete any agreement requested on Steam yourself.
7. Have another player subscribe via the item page, wait for the download, open the Workshop in the app and test the pet or pose. Refresh subscriptions manually if the list is out of date. If the item is missing, check visibility, agreements, moderation and whether the game's Workshop is open to players.
8. Keep the ID and package. When updating, select the original folder and check `steam_published_file_id`. For a repackaged copy enter your own original ID. If the result is unclear check your Steam items before trying again.

In v1.3.1, add `bubble_texts_i18n` to a pose to match dialogue to the interface language. Older versions and missing translations fall back to the original `bubble_texts`. Use the field inside `pose` for a single pose or on each standard or custom pose in `pet_config.json` for a full pet. Provide a list of lines per language code. Import the package, change the interface language and replay the same pose to check.

## Automatic Scale and Mirror Frames

When you use **Package Current Pet**, **Package Selected Pose**, or export a pet profile, Desktop Pet Studio copies the original assets and automatically prepares portable rendered frames. This stage creates every supported scale from `0.5x` through `4x`; poses that need both directions, such as walking and dragging, also receive mirrored frames.

- The original PNG, GIF, PPM, or PGM files remain the source of your work. Generated frames only make loading faster and never replace the originals.
- The package includes `derived_frames/` and a validation manifest. When a player imports or subscribes, the app verifies frame order, filenames, file sizes, modification times, and content before reusing a rendered scale. If anything differs, it safely regenerates that variant.
- The packaging dialog shows **Preparing animation frames for every scale** progress. A package is not marked complete until this stage finishes, so keep the original files and leave sufficient disk space for large images or high-frame-count GIFs.
- You do not need to write `derived_frames/` into JSON manually. The built-in packager handles it. For a manually created Workshop package, keep JSON and `assets/` paths relative; the player's app creates its own local cache when needed.

## 1. Workshop Package Structure

A Workshop package is a folder that contains at least:

```text
MyPosePack/
  desktop_pet_studio_workshop.json
  assets/
    frame_01.png
    frame_02.png
    frame_03.png
    frame_04.png
    frame_05.png
    frame_06.png
    wave.wav
```

`desktop_pet_studio_workshop.json` is the entry file. Put images and sounds in `assets/` and reference them with relative paths so other players can load the package after subscribing.

You can also place a single JSON manifest directly inside the Workshop scan folder:

```text
WorkshopLibrary/
  test_pose.json
  assets/
    frame_01.png
    frame_02.png
    frame_03.png
    frame_04.png
    frame_05.png
    frame_06.png
    wave.wav
```

In this layout, `assets/frame_01.png` is resolved relative to the JSON file. If the JSON is stored at `config/test_pose.json`, the assets should be stored under `config/assets/`.

## 2. Single Pose Package Example

```json
{
  "schema_version": 1,
  "id": "my-wave-pose",
  "title": "Wave Hello",
  "type": "pose",
  "content_kind": "single_pose",
  "assets_mode": "bundled",
  "pose": {
    "name": "Wave Hello",
    "category": "custom",
    "animation_paths": [
      "assets/frame_01.png",
      "assets/frame_02.png",
      "assets/frame_03.png",
      "assets/frame_04.png",
      "assets/frame_05.png",
      "assets/frame_06.png"
    ],
    "playback_speed": 1.25,
    "sound_path": "assets/wave.wav",
    "hotkey": "",
    "hotkey_enabled": true,
    "bubble_texts": ["Hi, I am here!", "Let's do our best today."],
    "bubble_texts_i18n": {
      "zh": ["嗨，我在這裡！", "今天也一起加油"],
      "zh_cn": ["嗨，我在这里！", "今天也一起加油"],
      "en": ["Hi, I am here!", "Let's do our best today."],
      "ja": ["やあ、ここだよ！", "今日も一緒に頑張ろう。"],
      "fr": ["Coucou, je suis là !", "On fait de notre mieux aujourd’hui !"],
      "de": ["Hallo, hier bin ich!", "Geben wir heute unser Bestes!"],
      "es": ["¡Hola, aquí estoy!", "¡Hoy daremos lo mejor de nosotros!"],
      "ru": ["Привет, я здесь!", "Давай сегодня постараемся!"],
      "pt": ["Oi, estou aqui!", "Vamos dar o nosso melhor hoje!"],
      "ko": ["안녕, 나 여기 있어!", "오늘도 같이 힘내자!"]
    },
    "bubble_interval_sec": 20,
    "enabled": true,
    "live_mode_disabled": false,
    "movement": {
      "enabled": true,
      "mode": "hop",
      "speed": 1.2,
      "distance_px": 160,
      "vertical_px": 36,
      "duration_sec": 2.4,
      "loop": false,
      "gravity": false
    }
  },
  "ai_asset_prompts": [
    {
      "id": "wave_ai_prompt",
      "name": "Wave Pose AI Guide",
      "pose_id": "wave",
      "zh": "請用我上傳的角色或風格參考圖，幫我製作桌寵揮手打招呼動畫。請直接輸出 1 張 3 x 2 的六宮格透明背景 PNG 圖片，內含 6 個完整動畫影格；不得拆成 6 個獨立檔案。 必須忠實保留我上傳角色的臉部、身形、肢體數量、衣著、配件與既有特徵。不得自行新增、移除、替換或改變原角色既有特徵與角色身份；只能讓原圖中確實存在的部位做對應動作。 每一格都請使用 256 x 256 px 的透明畫布。六格必須使用完全相同的畫布大小、角色大小、鏡頭、角色中心點與底部中心定位；完整保留角色與所有配件，不要被格子邊緣裁切。 六宮格必須嚴格排成 3 欄 x 2 列。相鄰格子之間必須保留正好 5px 的透明間距。 每一格外側邊框或留白處都必須加上完整、細的青色裁切輔助虛線與角標。裁切輔助虛線與角標必須嚴格使用色碼 #0CB8EC（RGB 12, 184, 236；100% 不透明）。 四個邊角一律使用 90 度垂直直角的 L 形或十字角標，線段必須是水平或垂直直線；禁止圓角、弧線、圓點、圓形標記或任何曲線。 輔助線與角標只能位於格子外側邊框或留白，且不得壓到角色、既有特徵、配件或任何動作內容，也不可放進每格圖片內容內。不要文字、格號、標籤、無間距 sprite sheet、拼貼或浮水印。",
      "zh_cn": "请用我上传的角色或风格参考图，帮我制作桌宠挥手打招呼动画。请直接输出 1 张 3 x 2 的六宫格透明背景 PNG 图片，内含 6 个完整动画帧；不得拆成 6 个独立文件。 必须忠实保留我上传角色的脸部、身形、肢体数量、衣着、配件与既有特征。不得自行新增、移除、替换或改变原角色既有特征与角色身份；只能让原图中确实存在的部位做对应动作。 每一格都请使用 256 x 256 px 的透明画布。六格必须使用完全相同的画布大小、角色大小、镜头、角色中心点与底部中心定位；完整保留角色与所有配件，不要被格子边缘裁切。 六宫格必须严格排成 3 列 x 2 行。相邻格子之间必须保留正好 5px 的透明间距。 每一格外侧边框或留白处都必须加上完整、细的青色裁切辅助虚线与角标。裁切辅助虚线与角标必须严格使用色码 #0CB8EC（RGB 12, 184, 236；100% 不透明）。 四个边角一律使用 90 度垂直直角的 L 形或十字角标，线段必须是水平或垂直直线；禁止圆角、弧线、圆点、圆形标记或任何曲线。 辅助线与角标只能位于格子外侧边框或留白，且不得压到角色、既有特征、配件或任何动作内容，也不可放进每格图片内容内。不要文字、格号、标签、无间距 sprite sheet、拼贴或水印。",
      "en": "Use my uploaded character or style reference to create a waving desktop pet animation. Output one transparent-background 3 x 2 six-panel PNG image containing six complete animation frames; do not split the frames into separate files. Faithfully preserve the uploaded character's face, body shape, limb count, clothing, accessories, and existing features. Do not add, remove, replace, or alter the original character's existing features or identity; animate only parts that actually exist in the source artwork. Make every panel a 256 x 256 px transparent canvas. Keep exactly the same canvas size, character scale, camera, character center point, and bottom-center anchor across all six panels; keep the full character and any accessories inside each panel with no edge cropping. Arrange the six panels strictly in 3 columns by 2 rows. Leave exactly 5px of transparent spacing between adjacent panels. Every panel must have a complete thin cyan dashed crop-guide border and corner marks placed only in the outer border or gutter. Crop guides and corner marks must use exactly #0CB8EC (RGB 12, 184, 236; 100% opacity). Use only sharp 90-degree square L-shaped or crosshair corner marks with horizontal and vertical straight lines. Never use rounded corners, arcs, dots, circular marks, or any curved strokes. Guides and corner marks must never overlap the character, existing features, accessories, or motion content, and must not appear inside a panel's image area. No text, panel numbers, labels, zero-gap sprite sheet, collage, or watermark."
    }
  ]
}
```

After import, `pose` becomes a custom right-click pose. The app generates a local pose id, so `pose.id` can be omitted.

## 3. Full Pet Package Example

A full pet package points the manifest to a saved `pet_config.json`:

```json
{
  "schema_version": 1,
  "id": "my-complete-pet",
  "title": "Luna Desktop Pet",
  "type": "pet",
  "content_kind": "full_pet",
  "config_path": "pet_config.json",
  "cover_path": "cover.png",
  "assets_mode": "bundled"
}
```

`pet_config.json` uses the same format as a player's saved pet profile. It may include base poses, right-click poses, reminders, Do Not Disturb settings, and hotkeys. The packaging tool removes Google OAuth/token paths and existing Workshop subscription records from shared full pet packages to avoid leaking local private settings.

A full pet package may provide `ai_asset_prompts`. If it does not, Desktop Pet Studio generates default AI Asset Guide entries from the poses in `pet_config.json`. The guide tells players to upload a character or style reference first, then generate matching pose assets.

## 4. Manifest Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schema_version` | number | No | Recommended value: `1`, reserved for future compatibility. |
| `id` | string | No | Workshop item id. On Steam this may be the published file id. If omitted, the folder name is used. |
| `steam_published_file_id` | string | No | Steam item ID written automatically after the first successful in-app publish. Keep it to update the existing item on a later publish. |
| `title` | string | No | Collection and Workshop menu name; does not change `pet_name`. |
| `cover_path` | string | No | Package-relative cover path, such as `cover.png`; the packager writes a static PNG. Missing covers use a placeholder. |
| `type` | string | Yes | `pose`, `pet`, or `care`. |
| `content_kind` | string | No | `single_pose`, `full_pet`, or `care`, useful for creator-side organization. |
| `assets_mode` | string | No | Recommended value: `bundled`, meaning the package includes its own assets. |
| `config_path` | string | Required for pet | Path to the full pet config, such as `pet_config.json`. |
| `pose` | object | Recommended for pose | Complete pose settings for a single pose package. |
| `animation_paths` | array | Legacy support | Older pose packages may list animation files at the manifest root. New packages should use `pose.animation_paths`. |
| `bubble_texts` | array | No | Older pose packages may list bubble lines at the manifest root. New packages should use `pose.bubble_texts`. |
| `sound_path` | string | No | Older pose packages may list a WAV sound at the manifest root. New packages should use `pose.sound_path`. |
| `ai_asset_prompts` | array | No | AI Asset Guide prompt templates. Pose packages appear directly; full pet packages appear as expandable groups. |

## 5. AI Asset Prompt Fields

Use `ai_asset_prompts` to provide AI asset instructions for this package in multiple languages. The app shows the player’s current language first, then uses Chinese or English if that translation is missing.

```json
"ai_asset_prompts": [
  {
    "id": "idle_prompt",
    "name": "Idle Rest Pose",
    "pose_id": "idle",
    "description": "Generate extra idle pose assets for this pet.",
    "zh": "請用我上傳的角色圖，製作原地休息姿勢。請直接輸出 1 張 3 x 2 的六宮格透明背景 PNG 圖片，內含 6 個完整動畫影格；不得拆成 6 個獨立檔案。 必須忠實保留我上傳角色的臉部、身形、肢體數量、衣著、配件與既有特徵。不得自行新增、移除、替換或改變原角色既有特徵與角色身份；只能讓原圖中確實存在的部位做對應動作。 每一格都請使用 256 x 256 px 的透明畫布。六格必須使用完全相同的畫布大小、角色大小、鏡頭、角色中心點與底部中心定位；完整保留角色與所有配件，不要被格子邊緣裁切。 六宮格必須嚴格排成 3 欄 x 2 列。相鄰格子之間必須保留正好 5px 的透明間距。 每一格外側邊框或留白處都必須加上完整、細的青色裁切輔助虛線與角標。裁切輔助虛線與角標必須嚴格使用色碼 #0CB8EC（RGB 12, 184, 236；100% 不透明）。 四個邊角一律使用 90 度垂直直角的 L 形或十字角標，線段必須是水平或垂直直線；禁止圓角、弧線、圓點、圓形標記或任何曲線。 輔助線與角標只能位於格子外側邊框或留白，且不得壓到角色、既有特徵、配件或任何動作內容，也不可放進每格圖片內容內。不要文字、格號、標籤、無間距 sprite sheet、拼貼或浮水印。",
    "zh_cn": "请用我上传的角色图，制作原地休息姿势。请直接输出 1 张 3 x 2 的六宫格透明背景 PNG 图片，内含 6 个完整动画帧；不得拆成 6 个独立文件。 必须忠实保留我上传角色的脸部、身形、肢体数量、衣着、配件与既有特征。不得自行新增、移除、替换或改变原角色既有特征与角色身份；只能让原图中确实存在的部位做对应动作。 每一格都请使用 256 x 256 px 的透明画布。六格必须使用完全相同的画布大小、角色大小、镜头、角色中心点与底部中心定位；完整保留角色与所有配件，不要被格子边缘裁切。 六宫格必须严格排成 3 列 x 2 行。相邻格子之间必须保留正好 5px 的透明间距。 每一格外侧边框或留白处都必须加上完整、细的青色裁切辅助虚线与角标。裁切辅助虚线与角标必须严格使用色码 #0CB8EC（RGB 12, 184, 236；100% 不透明）。 四个边角一律使用 90 度垂直直角的 L 形或十字角标，线段必须是水平或垂直直线；禁止圆角、弧线、圆点、圆形标记或任何曲线。 辅助线与角标只能位于格子外侧边框或留白，且不得压到角色、既有特征、配件或任何动作内容，也不可放进每格图片内容内。不要文字、格号、标签、无间距 sprite sheet、拼贴或水印。",
    "en": "Use my uploaded character reference to create an idle resting pose. Output one transparent-background 3 x 2 six-panel PNG image containing six complete animation frames; do not split the frames into separate files. Faithfully preserve the uploaded character's face, body shape, limb count, clothing, accessories, and existing features. Do not add, remove, replace, or alter the original character's existing features or identity; animate only parts that actually exist in the source artwork. Make every panel a 256 x 256 px transparent canvas. Keep exactly the same canvas size, character scale, camera, character center point, and bottom-center anchor across all six panels; keep the full character and any accessories inside each panel with no edge cropping. Arrange the six panels strictly in 3 columns by 2 rows. Leave exactly 5px of transparent spacing between adjacent panels. Every panel must have a complete thin cyan dashed crop-guide border and corner marks placed only in the outer border or gutter. Crop guides and corner marks must use exactly #0CB8EC (RGB 12, 184, 236; 100% opacity). Use only sharp 90-degree square L-shaped or crosshair corner marks with horizontal and vertical straight lines. Never use rounded corners, arcs, dots, circular marks, or any curved strokes. Guides and corner marks must never overlap the character, existing features, accessories, or motion content, and must not appear inside a panel's image area. No text, panel numbers, labels, zero-gap sprite sheet, collage, or watermark.",
    "ja": "アップロードしたキャラクター画像を使い、待機ポーズを作成してください。透明背景の 3 x 2・6 コマ PNG を 1 枚だけ出力し、完全なアニメーションフレームを 6 枚含めてください。フレームを個別ファイルに分割しないでください。 アップロードしたキャラクターの顔、体型、手足の数、服、アクセサリー、既存の特徴を忠実に維持してください。元のキャラクターの特徴やアイデンティティを追加、削除、置換、変更せず、元絵に実在する部位だけを動かしてください。 各コマは 256 x 256 px の透明キャンバスにしてください。6 コマすべてでキャンバスサイズ、キャラクターの大きさ、カメラ、キャラクター中心、下中央アンカーを完全に一致させ、キャラクターとアクセサリーが端で切れないようにしてください。 6 コマは必ず 3 列 x 2 行に配置し、隣接するコマの間には正確に 5px の透明な間隔を入れてください。 各コマの外側の枠または余白には、細いシアン色の破線の切り抜きガイドと角マークを完全に付けてください。切り抜きガイドと角マークは必ず #0CB8EC（RGB 12, 184, 236、100% 不透明）を使用してください。 角マークは水平・垂直の直線だけで作る鋭い 90 度の L 字または十字にしてください。丸角、弧、点、円形マーク、曲線は使用しないでください。 ガイドと角マークはキャラクター、既存の特徴、アクセサリー、動きの内容に重ならず、各コマの画像領域内にも表示しないでください。文字、コマ番号、ラベル、隙間のないスプライトシート、コラージュ、透かしは禁止です。"
  }
]
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | No | Prompt template id. The app generates one if omitted. |
| `name` | string | Recommended | Display name in the AI Asset Guide list. Using the pose name is recommended. |
| `pose_id` | string | No | Related pose id, useful for creator organization. |
| `description` | string | No | Short note for creators or players. |
| `zh`, `zh_cn`, `en`, `ja`, `fr`, `de`, `es`, `ru`, `pt`, `ko` | string | At least one | Multilingual prompt text. |

Notes:

- If a single pose package has `ai_asset_prompts`, the templates appear directly in the AI Asset Guide.
- If a full pet package has `ai_asset_prompts`, the AI Asset Guide shows an expandable group with the package title, then the pose prompts underneath it.
- If a full pet package does not have `ai_asset_prompts`, the app generates default prompts from the pose names in `pet_config.json`.
- The Workshop tab shows `Go to Guide` when prompts are available and `No Guide` when they are not.
- Prompt text should clearly request `one transparent-background 3 x 2 six-panel PNG image` containing six complete frames. Each panel should be `256 x 256 px` with the same canvas and bottom-center anchor, exactly `5px` of transparent spacing between panels, and a thin `#0CB8EC` (RGB `12, 184, 236`) dashed crop guide with sharp `90-degree` corner marks in the outer border or blank margin. Guides must not overlap the character or accessories; request no text, panel numbers, or watermark. Players can use the AI Asset Helper's Grid Image Crop tool to export separate animation frames before adding them to `animation_paths`.

## 6. Pose Fields

| Field | Type | Default | Effect |
| --- | --- | --- | --- |
| `name` | string | `Untitled Pose` | Name shown in the right-click menu and pose list after import. |
| `category` | string | `custom` | Workshop-imported poses are treated as `custom`. |
| `animation_paths` | array | `[]` | PNG/GIF/PPM/PGM animation paths. Relative paths such as `assets/frame_01.png` are recommended. |
| `playback_speed` | number | `1.0` | Animation playback multiplier, clamped from `0.25` to `4.0`. |
| `sound_path` | string | `""` | Optional WAV sound played when the right-click pose is called. |
| `hotkey` | string | `""` | Optional suggested hotkey, such as `F6` or `Ctrl+Alt+K`. Players can change it. |
| `hotkey_enabled` | boolean | `true` | Whether the suggested pose hotkey starts enabled. |
| `bubble_texts` | array | `[]` | Bubble text lines for this pose. The app chooses one randomly. |
| `bubble_texts_i18n` | object | `{}` | In v1.3.1, add `bubble_texts_i18n` to a pose to match dialogue to the interface language. Older versions and missing translations fall back to the original `bubble_texts`. Use the field inside `pose` for a single pose or on each standard or custom pose in `pet_config.json` for a full pet. Provide a list of lines per language code. Import the package, change the interface language and replay the same pose to check. |
| `bubble_interval_sec` | number | `45` | Auto bubble interval in seconds, minimum `1`. |
| `enabled` | boolean | `true` | Whether the pose starts enabled after import. |
| `live_mode_disabled` | boolean | `false` | Stored inverse of the UI's Live mode display switch. With OBS dedicated capture on, `false` displays and plays this pose while `true` hides it; when OBS capture is off, only `enabled` controls playback. |
| `movement` | object | disabled | Custom desktop pet movement. See the next section. |
| `twitch_trigger` | object | disabled | Optional Twitch live trigger rule for Bits, subscriptions, and gift subscriptions. See below. |
| `focus_key_speed_enabled` | boolean | `false` | Used by the `focus` base pose only. When enabled, a bubble shows the milliseconds between key presses. |
| `focus_key_speed_prefix` | string | `按鍵速度 ` | Used by `focus` only. Text before the calculated value and built-in `ms`. |
| `focus_key_speed_suffix` | string | `，主人手速快到出現殘影!!` | Used by `focus` only. Text after the calculated value and built-in `ms`. |

### Fixed Focus Game Mode

Full pet packages may define Fixed Focus Game Mode in `poses.focus`. When a player enables it from the pose workspace or beside Idle in the pet right-click menu, the pet stays at the position where it was enabled and does not walk, attach, or fall. Players can still left-drag it to a preferred position; after release, that new position remains fixed. Each key press restarts this pose animation. The bundled default bubble interval is 60 seconds. Supply six separate transparent PNG frames with a stable center point so the locked pet does not appear to shake.

```json
"focus": {
  "animation_paths": [
    "assets/focus_01.png",
    "assets/focus_02.png",
    "assets/focus_03.png",
    "assets/focus_04.png",
    "assets/focus_05.png",
    "assets/focus_06.png"
  ],
  "playback_speed": 1.0,
  "focus_key_speed_enabled": true,
  "focus_key_speed_prefix": "Key speed ",
  "focus_key_speed_suffix": ", that was fast!"
}
```

The app calculates only the time gap between key-down events. It never stores, shares, or writes the actual keys a player presses.

### Twitch Live Pose Rules

Creators can add `twitch_trigger` to any base or custom pose. Once a player connects their own Twitch account, Bits in the configured range, subscriptions, or gift subscriptions can trigger that pose. This is safe creator content: it never contains a Twitch account, authorization code, or token.

```json
"twitch_trigger": {
  "enabled": true,
  "subscription_enabled": true,
  "gift_subscription_enabled": true,
  "min_bits": 100,
  "max_bits": 499,
  "duration_sec": 8,
  "bubble_texts": [
    "Thank you, {viewer_name}, for {amount} {currency}!",
    "{viewer_name} says: {viewer_message}"
  ]
}
```

| Field | Type | Default | Effect |
| --- | --- | --- | --- |
| `enabled` | boolean | `false` | Enables this Bits rule after import. |
| `subscription_enabled` | boolean | `false` | Lets a regular subscription trigger this pose after import. |
| `gift_subscription_enabled` | boolean | `false` | Lets a gift subscription trigger this pose after import. |
| `min_bits` | number | `1` | Minimum Bits needed to trigger, at least `1`. |
| `max_bits` | number | `0` | Maximum Bits; use `0` for no upper limit. It cannot be lower than `min_bits`. |
| `duration_sec` | number | `8` | `1` to `60` seconds. How long the live pose plays before the pet returns to its previous action. |
| `bubble_texts` | array | `[]` | Dedicated lines; the app randomly picks one after a match. |

Bubble templates support `{viewer_name}`, `{viewer_message}`, `{amount}`, `{currency}`, `{platform}`, `{event_type}`, and `{tier}`. Bits use `{amount}` / `{currency}`; subscriptions use `{tier}`. If several Bits rules overlap, the narrowest matching range wins. Players must connect their own Twitch account in Streamer Mode and authorize subscription events; Workshop JSON must not and cannot include private Twitch authorization data.

## 7. Movement Fields

`movement` lets creators define how the desktop pet moves during a pose. Desktop Pet Studio accepts only allowlisted JSON fields and never executes code from Workshop packages.

Poses with horizontal movement automatically mirror to match the actual travel direction. Creators only need to provide PNG or GIF art facing right: `wander`, `patrol`, `hop`, `drift`, and `sequence` steps with horizontal movement are flipped at runtime while moving left. `shake`, idle, attached, and falling poses are not flipped automatically.

| Field | Type | Default | Range | Effect |
| --- | --- | --- | --- | --- |
| `enabled` | boolean | `false` | true/false | Enables this movement definition. |
| `mode` | string | `none` | See below | Movement mode. |
| `speed` | number | `1.0` | `0.1` to `4.0` | Movement speed multiplier. |
| `distance_px` | number | `180` | `0` to `2400` | Horizontal travel distance or shake strength. |
| `vertical_px` | number | `32` | `-1200` to `1200` | Vertical travel distance or jump height. Negative values can drift upward. |
| `duration_sec` | number | `8.0` | `0.1` to `120.0` | Reference duration for curved movement or sequences. |
| `loop` | boolean | `false` | true/false | Whether the movement repeats. |
| `gravity` | boolean | `true` | true/false | If `false`, natural falling is paused while this pose movement runs. |
| `steps` | array | `[]` | sequence only | Multi-step keyframes. |

### Movement Modes

| `mode` | Effect | Good for |
| --- | --- | --- |
| `none` | No movement. | Expressions and idle poses. |
| `wander` | Randomly chooses left or right targets and may move near screen edges. | Lively walking and exploration. |
| `patrol` | Moves left and right around the trigger position. | Guarding, patrolling, back-and-forth walking. |
| `hop` | Moves horizontally with a small arc. | Greeting, excitement, popping into view. |
| `shake` | Rapidly shakes in place. | Surprise, anger, reminders. |
| `drift` | Smoothly floats or glides. | Floating, magic, ghost-like motion. |
| `sequence` | Follows the `steps` keyframes. | Custom performances, jumps, slides, windups, and dashes. |

## 8. Sequence Steps

`sequence` defines movement with multiple keyframes. Each step is relative to the end of the previous step.

```json
"movement": {
  "enabled": true,
  "mode": "sequence",
  "loop": false,
  "gravity": false,
  "steps": [
    {"dx": 0, "dy": -36, "duration_ms": 220, "easing": "ease_out"},
    {"dx": 140, "dy": 22, "duration_ms": 520, "easing": "ease_in_out"},
    {"dx": -70, "dy": 0, "duration_ms": 360, "easing": "linear"}
  ]
}
```

| Field | Type | Default | Range | Effect |
| --- | --- | --- | --- | --- |
| `dx` | number | `0` | `-2000` to `2000` | Horizontal offset for this step. Positive moves right; negative moves left. |
| `dy` | number | `0` | `-1200` to `1200` | Vertical offset for this step. Negative moves up; positive moves down. |
| `duration_ms` | number | `300` | `30` to `30000` | Step duration. |
| `easing` | string | `linear` | See below | Movement timing curve. |

### Easing

| `easing` | Effect |
| --- | --- |
| `linear` | Constant speed. |
| `ease_in` | Starts slowly and gets faster. |
| `ease_out` | Starts quickly and slows near the end. |
| `ease_in_out` | Slow at the start and end, faster in the middle. |

## 9. Common Movement Examples

### Lively Wander

```json
"movement": {
  "enabled": true,
  "mode": "wander",
  "speed": 1.4,
  "distance_px": 420,
  "gravity": true
}
```

### Surprised Shake

```json
"movement": {
  "enabled": true,
  "mode": "shake",
  "speed": 1.8,
  "distance_px": 10,
  "vertical_px": 4,
  "duration_sec": 1.2,
  "loop": false,
  "gravity": false
}
```

### Floating Character

```json
"movement": {
  "enabled": true,
  "mode": "drift",
  "speed": 0.8,
  "distance_px": 120,
  "vertical_px": -20,
  "duration_sec": 5,
  "loop": true,
  "gravity": false
}
```

### Short Patrol

```json
"movement": {
  "enabled": true,
  "mode": "patrol",
  "speed": 1.0,
  "distance_px": 260,
  "gravity": true
}
```

## 10. Recommended Values

- Most pose `playback_speed` values work well between `0.75` and `1.5`.
- Right-click pose `movement.duration_sec` is usually best from `1` to `4` seconds; longer actions may feel unresponsive.
- `shake.distance_px` usually looks best from `4` to `16`; larger values may look like teleporting.
- `hop.vertical_px` usually works well from `24` to `80`.
- `sequence` steps should usually be at least `120` ms to avoid abrupt motion.
- To make a pet float or jump without falling immediately, set `gravity` to `false`.

## 11. Common Mistakes

- Using local absolute paths such as `C:\...`: other players will not have those files. Use relative paths such as `assets/frame_01.png`.
- Placing a single JSON manifest in the scan folder but putting `assets` somewhere else: `assets` should be beside that JSON file.
- Adding one six-panel image directly as animation art: Desktop Pet Studio needs separate PNG frames or a GIF and does not cut sprite sheets automatically. First use the grid crop tool to split the AI-generated image into individual frames, then add those frames to the animation.
- Misspelling `mode`: unknown movement modes fall back to `none`.
- Misspelling `easing`: unknown easing values fall back to `linear`.
- Setting `distance_px` too high: the app keeps the pet on screen, but the motion may look like it snapped to an edge.
- Forgetting to turn off `gravity`: jump or float actions may switch into the falling pose and return to the area above the taskbar.

## 12. Care Content JSON (v1.1)

Creators can share shop items, work jobs, and events as a separate package, or include them in the `care` section of `pet_config.json` in a full pet package. A separate care package uses `type: "care"`. Players see its import availability in the Workshop list and use **Import Care** to add it to the currently open pet profile.

```json
{
  "schema_version": 1,
  "id": "orange-cat-care-pack",
  "title": "Orange Cat Tea-Time Jobs",
  "type": "care",
  "content_kind": "care",
  "assets_mode": "bundled",
  "shop_items": [
    {
      "id": "tuna_cookie",
      "name": "Tuna Cookie",
      "description": "A small snack that restores hunger.",
      "category": "food",
      "rarity": "common",
      "price": 18,
      "hunger_delta": 20,
      "affinity_delta": 2,
      "mood_delta": 4,
      "coin_delta": 0,
      "icon_path": "assets/tuna_cookie.png",
      "sound_path": "assets/crunch.wav",
      "bubble_texts": ["Crunchy, I love it!"],
      "affinity_bubble_rules": [
        {
          "id": "tuna_cookie_trusted",
          "name": "Trusted Treat",
          "min_affinity": 80,
          "max_affinity": 100,
          "bubble_texts": ["You remembered my favorite again!"]
        }
      ],
      "enabled": true,
      "stock": 3,
      "refresh_stock": 3,
      "refresh_group": "daily_snacks",
      "sort_order": 10
    }
  ],
  "work_jobs": [
    {
      "id": "tea_shop_helper",
      "name": "Tea Shop Helper",
      "description": "Tidy the tea counter for a short shift.",
      "duration_minutes": 5,
      "coin_reward": 35,
      "hunger_cost": 6,
      "affinity_delta": 2,
      "mood_delta": -6,
      "mood_risk_percent": 45,
      "bubble_texts": ["The tea counter is tidy!"],
      "enabled": true,
      "sort_order": 10
    }
  ],
  "care_events": [
    {
      "id": "hungry_nudge",
      "name": "Hungry Nudge",
      "trigger": "hunger_low",
      "min_hunger": 0,
      "max_hunger": 20,
      "min_affinity": 0,
      "max_affinity": 100,
      "min_mood": 0,
      "max_mood": 100,
      "hunger_delta": 0,
      "affinity_delta": 0,
      "mood_delta": 0,
      "coin_delta": 0,
      "bubble_texts": ["Do you have a little snack?"],
      "cooldown_minutes": 30,
      "enabled": true
    }
  ],
  "mood_settings": {
    "low_hunger_threshold": 20,
    "low_hunger_delay_minutes": 60,
    "low_hunger_check_minutes": 60,
    "low_hunger_drop_chance": 45,
    "low_hunger_drop_min": 3,
    "low_hunger_drop_max": 8
  },
  "refresh_settings": {
    "work_daily_limit": 3,
    "shop_daily_limit": 3,
    "work_offer_count": 3,
    "shop_offer_count": 6
  },
  "mood_bubble_rules": [
    {
      "id": "content_cat_happy",
      "name": "Happy Mood",
      "min_hunger": 80,
      "max_hunger": 100,
      "min_affinity": 80,
      "max_affinity": 100,
      "min_mood": 70,
      "max_mood": 100,
      "bubble_texts": ["I want to play with you today!", "I'm in a great mood. Tell me about your day."],
      "bubble_interval_sec": 180,
      "enabled": true
    }
  ]
}
```

### Supported Fields and Bounds

| Section | Fields | Behavior and bounds |
| --- | --- | --- |
| `shop_items` | `id`, `name`, `description` | A unique item identifier and player-facing text. Importing the same `id` updates the existing item. |
| `shop_items` | `category`, `rarity` | Categories: `food`, `gift`, `collectible`. Rarities: `common`, `uncommon`, `rare`, `epic`. Unknown values use the safe defaults. |
| `shop_items` | `price`, `hunger_delta`, `affinity_delta`, `mood_delta`, `coin_delta` | Price: `0..999999`; hunger, affinity, and mood: `-100..100`; coins: `-999999..999999`. Coins are in-game only. |
| `shop_items` | `icon_path`, `sound_path` | Paths are relative to the manifest. Icons accept PNG/GIF/PPM/PGM; sounds accept WAV only. |
| `shop_items` | `bubble_texts`, `affinity_bubble_rules`, `enabled`, `stock`, `refresh_stock`, `refresh_group`, `sort_order` | `affinity_bubble_rules` is a conditional post-use response. A matching reaction bubble takes priority. `stock: -1` means unlimited and `0` means sold out. `refresh_stock` is the finite stock restored by a Shop refresh, bounded by `-1..9999`; when omitted, it uses `stock`. Sorting accepts `-9999..9999`. |
| `work_jobs` | `id`, `name`, `description` | A unique job identifier and player-facing text. Importing the same `id` updates the existing job. |
| `work_jobs` | `duration_minutes`, `coin_reward`, `hunger_cost`, `affinity_delta`, `mood_delta`, `mood_risk_percent` | Bounds: `1..480`, `0..99999`, `0..100`, `-100..100`, `-100..100`, and `0..100`. Negative mood effects apply according to `mood_risk_percent`, useful for demanding work. |
| `work_jobs` | `bubble_texts`, `enabled`, `sort_order` | Work can display a bubble when it starts or completes. |
| `care_events` | `id`, `name`, `trigger` | Supported triggers: `startup`, `hunger_low`, `hunger_high`, `affinity_low`, `affinity_high`, `mood_low`, `mood_high`, `work_complete`, `item_used`. |
| `care_events` | `min_hunger`, `max_hunger`, `min_affinity`, `max_affinity`, `min_mood`, `max_mood` | Each is `0..100`; every threshold must match before an event triggers. |
| `care_events` | `hunger_delta`, `affinity_delta`, `mood_delta`, `coin_delta`, `bubble_texts`, `cooldown_minutes`, `enabled` | Effects apply when triggered. `cooldown_minutes` is `0..1440` to prevent repeated events every 15-second tick. |
| `mood_settings` | `low_hunger_threshold`, `low_hunger_delay_minutes`, `low_hunger_check_minutes` | Controls prolonged-hunger mood risk. Bounds: `0..100`, `1..1440`, and `1..1440`. |
| `mood_settings` | `low_hunger_drop_chance`, `low_hunger_drop_min`, `low_hunger_drop_max` | Per-check chance and loss amount. Chance is `0..100`; loss values are `1..100`. |
| `refresh_settings` | `work_daily_limit`, `shop_daily_limit` | Separate daily refresh limits for Work and Shop, each bounded by `0..99`; they reset when the local date changes. |
| `refresh_settings` | `work_offer_count`, `shop_offer_count` | Visible offer counts for Work and Shop, bounded by `1..24` and `1..48`. Refresh picks again from enabled content. |
| `mood_bubble_rules` | `id`, `name`, `min_hunger/max_hunger`, `min_affinity/max_affinity`, `min_mood/max_mood` | A rule is eligible only when all `0..100` ranges match. |
| `mood_bubble_rules` | `bubble_texts`, `bubble_interval_sec`, `enabled` | The app randomly chooses from the text lines. Each rule has its own `15..86400` second interval. |

### Affinity Reactions and Mood Dialogue Rules

- `affinity_bubble_rules` and `mood_bubble_rules` share the same conditional range format. The former is checked after that item is used; the latter is checked during the regular care tick.
- An item applies its stat changes before its affinity reaction is checked. To make a line unlock at affinity 80, set `min_affinity` to `80`.
- If several everyday dialogue rules match, the app randomly selects one. Their `bubble_interval_sec` timers are independent.
- `mood_settings` replaces the player's current prolonged-hunger risk settings. Omit it when your package only adds dialogue text.
- `refresh_settings` replaces the player's current refresh rules. Include it only when your package intentionally defines Work or Shop rotation and balance. Work and Shop use separate daily allowances, and Shop refresh restores finite stock to each item's `refresh_stock`.

### Packaging and Safety

- Keep the care manifest and its `assets/` directory together. Never use absolute paths such as `C:\...`.
- A full pet package may keep `state`, `shop_items`, `inventory`, `work_jobs`, `events`, `mood_settings`, `refresh_settings`, and `mood_bubble_rules` inside `care` in `pet_config.json`. Built-in full-pet export copies referenced care icons and WAV files into its `assets/` directory.
- The app reads only supported JSON fields and permitted asset extensions. It does not run JSON as code.
- `source`, `source_id`, and `last_triggered_at` are maintained by the player's local profile and should be omitted from creator manifests.


<!-- effects-diy-v1 -->
## DIY web effects

Pet JSON packages use `title` and `cover_path`; PetFX effect packages use `displayName` and `cover` in `petfx.json`. These formats are not interchangeable. For an AI-made PetFX cover, request one 1:1 image, not the 3×2 pose sheet, and do not send it through pose cropping. See the in-app DIY web effects tutorial for the four-file examples, event bindings and anchor following.


<!-- effects-export-v1 -->
## Share your work on Workshop

1. Select your work, click “Export effect…” and choose a save location.
2. After exporting, click “Go to Workshop upload”.
3. Check the content folder, title and cover, then confirm publishing through the existing Workshop flow.

The export includes the package name, cover, animation assets, trigger rules and anchor points. Sign-in details, OBS connections and personal enabled preferences are not exported.
