# 交辦作業：《鬼島求生》3D 浮空群島大廳

> 給接手的 AI／開發者：先完整讀完本檔，再動手修改。回覆使用者請用繁體中文。

## 1. 專案背景
- Repo：`andy2898738/playground`（GitHub Pages：https://andy2898738.github.io/playground/）
- 原本是「遊戲世界大樓」多人小遊戲大廳（大樓＋電梯 UI），已改版為 **3D 奇幻浮空群島《鬼島求生》**（Three.js）。
- 1F 求生營地先前開發的原型資料已清除，大廳恢復乾淨狀態，準備重新設計 1F 玩法。

## 2. 目前狀態：✅ 3D 浮空群島大廳正常運作中
| 項目 | 狀態 |
|---|---|
| 3D 空島場景取代大樓／電梯 | ✅ |
| 點島第 1 下：選島＋飛空艇飛過去 | ✅ |
| 點同一島第 2 下：彈出「確定前往XXX遊玩嗎?」＋「是／否」 | ✅ |
| 1F 再點：提示可領空投／救濟金；4F 再點：封印籌備中提示 | ✅ |
| 2F 拉密 / 3F 射龍門 | ✅ |

## 3. 檔案結構與架構
- `index.html`：大廳主程式（Firebase Auth/Firestore、金幣、商店、好友／私訊、在線雷達、內嵌遊戲 iframe、postMessage 橋接）。
- `src/island-world.js`：3D 場景原始碼（浮島建模、飛空艇、雲海、天燈、標籤投影、Raycaster 點擊）。對外暴露 `window.IslandWorld`。
- `island-world.bundle.js`：**實際被載入的檔案**（esbuild IIFE，內含 Three.js）。
- `vendor/three.module.min.js`、`vendor/OrbitControls.js`：Three.js v0.160.0（僅建置時使用）。
- `sw.js`：快取名 `game-world-tower-v22`。
- `dragon-gate/`：3F 射龍門遊戲；2F 拉密在外部 repo `https://andy2898738.github.io/Rummikub/`。

### 修改大廳 3D 場景後的重建指令（在 repo 根目錄）
```bash
npx -y esbuild src/island-world.js --bundle --format=iife --minify \
  --alias:three=./vendor/three.module.min.js --outfile=island-world.bundle.js
```

## 4. ⚠️ 不可破壞的相容性約束
以下名稱被外部遊戲（拉密、射龍門）與雲端資料依賴，**只能改顯示文字，不能改 ID／鍵名**：
- 樓層 ID：`"1F" "2F" "3F" "4F"`；URL 參數 `?floor=2F`、`hub=`、`embedded=1`、`join=`
- Firestore：`players`、`publicProfiles`、`presence.floor`
- localStorage：`tower_*` 前綴
- postMessage 類型：`TOWER_EXIT_GAME`、`TOWER_OPEN_AUTH`、`TOWER_REQUEST_SESSION`、`TOWER_SESSION_SNAPSHOT`、`TOWER_CHILD_PROFILE_SYNC`
- 商店道具 ID：`frame_gold`、`frame_neon`、`floor2_gold`、`festive_tower`
