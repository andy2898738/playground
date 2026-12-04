# 交辦作業：《鬼島求生》3D 浮空群島大廳 ＋ 1F 求生營地 3D RPG

> 給接手的 AI／開發者：先完整讀完本檔，再動手修改。回覆使用者請用繁體中文。

## 1. 專案背景
- Repo：`andy2898738/playground`（GitHub Pages：https://andy2898738.github.io/playground/）
- 原本是「遊戲世界大樓」多人小遊戲大廳，已改版為 **3D 奇幻浮空群島《鬼島求生》**（Three.js）。
- **最新進展**：已完成 **1F「求生營地碼頭」3D 求生 RPG（第一期）**，並通過桌機＋手機（393×852）瀏覽器實測（0 console error）。

## 2. 第一期已完成項目（✅）
| 項目 | 狀態 | 說明 |
|---|---|---|
| 大廳 1F 入口串接 | ✅ | 點 1F 第 1 下選島、第 2 下跳確認窗進入 `./survival-camp/` iframe；與大廳金幣即時雙向同步，存檔寫入 Firestore `players/{playerId}.camp` |
| 3D 求生營地浮空島 | ✅ | 雙模式移動（點地移動＋WASD／手機左下虛擬搖桿＋拖曳轉視角）、5 大互動區（求生帳篷、戶外農地、營火＆料理台、孵蛋與牧場、碼頭商人） |
| 角色捏臉與服裝系統 | ✅ | 性別、6 種膚色、9 款 2026 流行髮型＋8 種髮色、5 槽位模組化服裝（上衣／下裝／鞋子／頭飾／背飾），含 3D 即時旋轉預覽 |
| 求生帳篷室內空間 | ✅ | 3D 帳篷內部（睡墊、地毯、3D 儲物箱、3D 鏡面衣櫃），支援背包與儲物箱存取 |
| 放置種植系統 | ✅ | 初期 6 格（可擴充至 9／12 格）、離線計時、澆水加速 20%、**地瓜苗免費（0 幣）**破產友善 |
| 營火與料理加工台 | ✅ | 營火免費直烤＋料理台解鎖（100 幣）做濃湯、烤鴨、煙燻培根、牛排、複合豪華料理；含「🔥抓火候」小遊戲（+25% 小費） |
| 動物孵蛋與肉品加工 | ✅ | 商店買蛋（雞／鴨／豬／牛）→ 孵蛋巢孵化 → 圍欄 3D 動物漫步 → 餵作物加速 50% → 加工成生肉 → 二次加工料理高價變賣 |
| Service Worker 快取 | ✅ | `sw.js` 已升級為 `game-world-tower-v14` 並預快取 `survival-camp/` 資源 |

## 3. 檔案結構與建置指令
- `index.html`：大廳主程式（已接通 1F `./survival-camp/` 與 `TOWER_CHILD_PROFILE_SYNC` 的 `camp` 雲端同步）。
- `src/camp/`（3D 求生營地原始碼）：
  - `src/camp/data.js`：髮型、服裝槽位、作物、動物、料理配方、升級數值表。
  - `src/camp/avatar.js`：程式化 3D Q 版角色建模與行走動畫。
  - `src/camp/preview.js`：創角／衣櫃專用的 3D 即時旋轉預覽器。
  - `src/camp/state.js`：狀態管理、離線時間計算、`postMessage` 橋接與 `localStorage` 備援。
  - `src/camp/world.js`：Three.js 3D 浮空營地、雙模式移動、動態 3D 作物／蛋／動物、3D 帳篷室內。
  - `src/camp/main.js`：UI 面板控制、虛擬搖桿、就地更新倒數計時器。
- `survival-camp/`（實際執行目錄）：
  - `survival-camp/index.html`、`survival-camp/styles.css`、`survival-camp/camp.bundle.js`

### 重建指令（在 repo 根目錄）
```bash
# 重建大廳 3D 群島
npx -y esbuild src/island-world.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=island-world.bundle.js

# 重建 1F 求生營地 3D RPG
npx -y esbuild src/camp/main.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=survival-camp/camp.bundle.js
```
重建後若更新版本，請同步遞增 `index.html` / `survival-camp/index.html` 的 `?v=` 參數與 `sw.js` 的 `CACHE_NAME`。

## 4. ⚠️ 不可破壞的相容性約束
- 樓層 ID：`"1F" "2F" "3F" "4F"`；URL 參數 `?floor=`、`hub=`、`embedded=1`、`join=`
- Firestore：`players`（營地存檔放於 `players/{playerId}.camp`）、`publicProfiles`、`presence.floor`
- localStorage：`tower_*` 前綴（營地本機備援：`tower_camp_v1_*`）
- postMessage 類型：`TOWER_EXIT_GAME`、`TOWER_OPEN_AUTH`、`TOWER_REQUEST_SESSION`、`TOWER_SESSION_SNAPSHOT`、`TOWER_CHILD_PROFILE_SYNC`

## 5. 第二期規劃（待使用者確認後啟動）
1. **帳篷室內 3D 家具自由網格布置**：家具商店（床鋪、地毯、木桌、營燈、展示架、盆栽等）、室內點選格子擺放／旋轉／回收家具。
2. **帳篷外觀與空間升級**：小帳篷 → 豪華露營大帳 → 海島木屋，擴大可布置網格。
3. **更多服裝與飾品商店品項**：季節限定／成就解鎖套裝。
4. **好友串門子**：透過 `publicProfiles` 或獨立唯讀訪客快照，參觀好友的 3D 求生營地並幫忙澆水。
