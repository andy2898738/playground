# 交辦作業：《鬼島求生》3D 浮空群島大廳

> 給接手的 AI／開發者：先完整讀完本檔，再動手修改。回覆使用者請用繁體中文。

## 1. 專案背景
- Repo：`andy2898738/playground`（GitHub Pages：https://andy2898738.github.io/playground/）
- 原本是「遊戲世界大樓」多人小遊戲大廳（大樓＋電梯 UI），已改版為 **3D 奇幻浮空群島《鬼島求生》**（Three.js）。
- 使用者已確認並上線：commit `3caa868`（main）。

## 2. 目前狀態：✅ 主要任務已完成
| 項目 | 狀態 |
|---|---|
| 3D 空島場景取代大樓／電梯 | ✅ |
| 點島第 1 下：選島＋飛空艇飛過去 | ✅ |
| 點同一島第 2 下：彈出「確定前往XXX遊玩嗎?」＋「是／否」 | ✅ |
| 移除下方「搭乘電梯／飛空艇登島」按鈕 | ✅ |
| 1F 再點：提示可領空投／救濟金；4F 再點：封印籌備中提示 | ✅ |
| 品牌改名、manifest、Service Worker 快取版本 | ✅ |
| 瀏覽器實測（桌機＋手機 393×852、進入 3F 射龍門） | ✅ 0 console error |

## 3. 檔案結構與架構
- `index.html`：大廳主程式（Firebase Auth/Firestore、金幣、商店、好友／私訊、在線雷達、內嵌遊戲 iframe、postMessage 橋接）。
  - `FLOORS` 陣列：每筆新增 `island` 欄位（顯示用島名），`name` 保留遊戲名（拉密／射龍門），其他文案引用 `floor.name` 不受影響。
  - `renderTower()`：已改為呼叫 `window.IslandWorld` API（setActive / setFestive / setGoldRune / setSky）。
  - `window.handleIslandTap(id)`：點島邏輯（第一下選島、第二下開確認窗）。
  - `window.confirmEnterIsland(yes)`：確認窗「是」→ 呼叫原本的 `window.enterFloor(id)`。
  - `pushIslandOnlineCounts()`：在線雷達刷新後，把各島人數推給 3D 標籤。
  - `window.onIslandWorldReady`：3D 模組載入完成時回呼。
  - 確認窗 HTML：`#islandConfirmModal`；CSS 在 `</style>` 前的「《鬼島求生》3D 浮空群島舞台」區塊。
- `src/island-world.js`：3D 場景原始碼（浮島建模、飛空艇、雲海、天燈、標籤投影、Raycaster 點擊）。對外暴露 `window.IslandWorld`。
- `island-world.bundle.js`：**實際被載入的檔案**（esbuild IIFE，內含 Three.js），`index.html` 末端以 `<script src="island-world.bundle.js?v=1" defer>` 載入。
- `vendor/three.module.min.js`、`vendor/OrbitControls.js`：Three.js v0.160.0（僅建置時使用）。
- `sw.js`：快取名 `game-world-tower-v10`，預快取含 `./island-world.bundle.js?v=1`。
- `dragon-gate/`：3F 射龍門遊戲；2F 拉密在外部 repo `https://andy2898738.github.io/Rummikub/`。

### 修改 3D 場景後的重建指令（在 repo 根目錄）
```bash
npx -y esbuild src/island-world.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=island-world.bundle.js
```
重建後務必：把 `index.html` 的 `?v=1` 與 `sw.js` 內同名字串一起 +1，並把 `CACHE_NAME` 版本 +1，避免玩家吃到舊快取。

## 4. ⚠️ 不可破壞的相容性約束
以下名稱被外部遊戲（拉密、射龍門）與雲端資料依賴，**只能改顯示文字，不能改 ID／鍵名**：
- 樓層 ID：`"1F" "2F" "3F" "4F"`；URL 參數 `?floor=2F`、`hub=`、`embedded=1`、`join=`
- Firestore：`players`、`publicProfiles`、`presence.floor`
- localStorage：`tower_*` 前綴
- postMessage 類型：`TOWER_EXIT_GAME`、`TOWER_OPEN_AUTH`、`TOWER_REQUEST_SESSION`、`TOWER_SESSION_SNAPSHOT`、`TOWER_CHILD_PROFILE_SYNC`
- 商店道具 ID：`frame_gold`、`frame_neon`、`floor2_gold`（3D 黃金符文石碑）、`festive_tower`（3D 祈福天燈）

## 5. 待辦／可選後續（尚未做，需先問使用者）
1. 手機直向選到 3F 時，1F 浮島左緣略被畫面切到（標籤仍可點）。可調 `src/island-world.js` 中 `flyAirshipTo()` 的 `desiredCamTarget`（目前 `pos * 0.42`）或 `computeIdealCamPose()` 的寬度係數 `5.55`。
2. 射龍門遊戲內返回鍵仍顯示「🏢 回大樓」（`dragon-gate/` 內），以及 `index.html` 一處提示文字「🏢 遊戲大樓」；可改為「⛵ 回群島」。拉密在外部 repo，需另外處理。
3. `index.html` CSS 中仍保留舊大樓樣式（`.tower-structure`、`.floor-row`、`.elevator-*` 等），已不再使用，可清理。
4. 本機未提交的預覽檔：`iphone-preview.html`、`ghost-island-preview.html`（原型用，可刪除）。
5. 3D 標籤點擊目前在 3F 用標籤測過；直接點 3D 島體走同一個 `handleIslandTap`，理論上一致。

## 6. 驗證方式
- 本機：在 repo 根目錄執行 `python3 -m http.server 8090`，開 `http://localhost:8090/index.html`。
- 檢查清單：3D 場景非空白、無 console error；2F/3F 下方面板無進場按鈕；點 3F 一下只飛過去；再點跳確認窗；「否」關閉；「是」開啟 `dragon-gate/?floor=3F...` iframe；手機 393×852 排版不溢出。
