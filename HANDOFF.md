# 交辦作業：《鬼島求生》3D 浮空群島大廳 ＋ 1F 求生營地 2.5D 放置經營

> 給接手的 AI／開發者：先完整讀完本檔，再動手修改。回覆使用者請用繁體中文。

## 1. 專案背景
- Repo：`andy2898738/playground`（GitHub Pages：https://andy2898738.github.io/playground/）
- 大廳為 **3D 奇幻浮空群島《鬼島求生》**（Three.js）。
- **最新進展**：已完成 **1F「求生營地碼頭」2.5D 固定視角無人物放置經營版**，並通過手機直式（393×852）與桌機（1280×800）瀏覽器實測（0 console error）。

## 2. 已完成項目（✅）
| 項目 | 狀態 | 說明 |
|---|---|---|
| 大廳 1F 入口串接 | ✅ | 點 1F 第 1 下選島、第 2 下跳確認窗進入 `./survival-camp/` iframe；與大廳金幣共用、晝夜模式同步，存檔寫入 Firestore `players/{playerId}.camp` |
| 2.5D 固定視角大廳同款浮空島 | ✅ | 沿用大廳 `0x3d7c54` 翠綠草皮、`0x4b5868` 凹凸岩盤、`0x2dd4bf` 青色魔晶、`0xd97736` 橘色金字塔帳篷金旗、石圈營火、木頭碼頭；無人物與搖桿，直接點擊 3D 設備或標籤即互動；手機直式 393×852 自動縮放全覽 |
| 帳篷室內＋家具布置 | ✅ | 點帳篷進入 2.5D 室內，含 **🛋️ 布置**（6 種家具購買擺放）、**📦 儲物箱** |
| 放置種植系統 | ✅ | 初期 6 格（可擴充至 9／12 格）、離線計時、澆水加速 20%、**地瓜苗免費（0 幣）**破產友善 |
| 營火與料理加工台 | ✅ | 營火免費直烤＋料理台解鎖（100 幣）做濃湯、烤鴨、煙燻培根、牛排、複合豪華料理；含「🔥抓火候」小遊戲（+25% 小費） |
| 動物孵蛋與肉品加工 | ✅ | 商店買蛋（雞／鴨／豬／牛）→ 孵蛋巢孵化 → 小小隻 Low-Poly 動物漫步 → 餵作物加速 50% → 加工成生肉 → 二次加工料理 |
| Service Worker 快取 | ✅ | `sw.js` 已升級為 `game-world-tower-v24` 並預快取 `survival-camp/` 資源 |

## 3. 檔案結構與建置指令
- `index.html`：大廳主程式（已接通 1F `./survival-camp/`、`skyMode` 同步與 `TOWER_CHILD_PROFILE_SYNC` 的 `camp` 雲端同步）。
- `src/camp/`（1F 2.5D 求生營地原始碼）：
  - `src/camp/data.js`：家具、作物、動物、料理配方、升級數值表。
  - `src/camp/state.js`：狀態管理、離線時間計算、`postMessage` 橋接與 `localStorage` 備援。
  - `src/camp/world.js`：大廳同款 Three.js 2.5D 固定視角浮空營地、手機直式自動全覽縮放、1-tap 點擊互動、可布置帳篷室內。
  - `src/camp/main.js`：UI 面板控制與就地更新倒數計時器。
- `survival-camp/`（實際執行目錄）：
  - `survival-camp/index.html`、`survival-camp/styles.css`、`survival-camp/camp.bundle.js`

### 重建指令（在 repo 根目錄）
```bash
# 重建大廳 3D 群島
npx -y esbuild src/island-world.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=island-world.bundle.js

# 重建 1F 求生營地 2.5D 版
npx -y esbuild src/camp/main.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=survival-camp/camp.bundle.js
```
重建後若更新版本，請同步遞增 `index.html` / `survival-camp/index.html` 的 `?v=` 參數與 `sw.js` 的 `CACHE_NAME`。

## 4. ⚠️ 不可破壞的相容性約束
- 樓層 ID：`"1F" "2F" "3F" "4F"`；URL 參數 `?floor=`、`hub=`、`embedded=1`、`join=`
- Firestore：`players`（營地存檔放於 `players/{playerId}.camp`）、`publicProfiles`、`presence.floor`
- localStorage：`tower_*` 前綴（營地本機備援：`tower_camp_v3_*`）
- postMessage 類型：`TOWER_EXIT_GAME`、`TOWER_OPEN_AUTH`、`TOWER_REQUEST_SESSION`、`TOWER_SESSION_SNAPSHOT`、`TOWER_CHILD_PROFILE_SYNC`
