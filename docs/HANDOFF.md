# tw-house-closing 接手紀錄

## 發布與歸檔狀態（重要）

- **狀態：待 GH 發布員統一建倉發布**
- **目標遠端：`peterkuo/tw-house-closing`**（尚未執行 `gh repo create`、`git push` 或 `publish-app.mjs --publish`）
- **預期公開網址**：`https://peterkuo.github.io/tw-house-closing/`
- **地區分類（ISO 3166-1 alpha-2）**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="TW"`（台灣買房交屋總帳試算）
- **介面語系設定**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，產品 UI 僅實作 `zh-TW` ＋ `en`（其餘語系於 `detectLanguage` 安全回退至 `en`）；`tools/directory-names.json` 已填齊 18 語系簡短公開名稱（註明台灣）。
- **版本標記**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`）。

## 施工前查核與適用條件

- 查核日期：2026-12-26（依 `webapp-kit` `AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`、`docs/TASTE.md`）。
- 主要裝置：全裝置工具（行動裝置單手直向優先 + 桌機雙欄即時對照）。
- 分享歸類（R053）：屬**成果／帶參數設定型工具**，於主畫面結果區提供「複製交屋明細」與「分享試算連結」（含 `#mode=...&price=...` 參數），並於重設預設提供 4 秒 Top Layer Undo Toast（R098、R099）。
- 不可省略之核心功能與免責：涵蓋契稅（6%）、印花稅（0.1%）、仲介服務費（0–2%）、代書與履保費、地政移轉登記規費（0.1%＋書狀 NT$80/張）、房貸設定（1.2 倍×0.1%＋NT$80＋開辦＋火險地震險）與其他預收雜支；結果區及「？」說明頁清楚標示「僅供本機試算參考，非正式法律／稅務意見」及 2026 年依據法規來源。

## 檔案分工、資料保存與離線機制

- `index.html` / `style.css` / `locales.js` / `calculator.js` / `app.js`：純前端零依賴試算與介面，設定以 `tw-house-closing.state.v1`（含 `schemaVersion: 1`）與 `tw-house-closing.language` 儲存於 `localStorage`（全包 `try/catch`）。
- `offline.html`：由 `node tools/prepare-preview.mjs`（呼叫 `tools/offline.mjs`）自動打包產生，內聯 CSS、`version.js`、`locales.js`、`calculator.js`、`app.js` 與完整 MIT `LICENSE`，保留 `#feedback` 白名單連結。
- `sw.js` / `site.js` / `download.js` / `versions.js`：區分瀏覽器自動更新與主畫面安裝版手動更新；GoatCounter 僅於 `https://peterkuo.github.io/tw-house-closing/` 線上頂層可見時送出純路徑統計（不夾帶 `#` 參數或輸入數字）。
- `tools/icons.mjs`：自製幾何屋簷與帳冊線條 PNG 圖示（180 / 192 / 512 px，不使用 starter `+` 圖示）。

## 本機預覽、測試與驗收指令

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs tw-house-closing
node ../webapp-kit/tools/stability-smoke.mjs tw-house-closing
node tools/preview.mjs
```

## 已測項目與結果、實機待測項目

- **自動化驗收（2026-12-26）**：
  - `node tools/prepare-preview.mjs`：PASS（產出 `v001` 與 `offline.html`）。
  - `node --test tools/verify.mjs`：PASS（全數通過，含 `calculator.js` 計算公式驗證、`locales.js` 雙語與回退、離線單檔、`sw.js`、`directory-names.json` 18 語驗證、無孤兒控件）。
  - `node ../webapp-kit/tools/stability-lint.mjs tw-house-closing`：PASS（0 error, 0 warn）。
  - `node ../webapp-kit/tools/stability-smoke.mjs tw-house-closing`：PASS（5/5 gates：clean-load、corrupt-storage、1280×800 / 390×844 / 844×390 無溢位、offline-mode、rapid-clicks）。
- **待辦與實機待測**：
  - 待 **GH 發布員**單線建立 `peterkuo/tw-house-closing` 並推送 `main`、啟用 GitHub Pages、投遞 `directory-queue`（帶 `data-region="TW"` 與 `Beta` 標籤）。
  - 上線後補 iOS Safari / Android Chrome 加入主畫面與實機操作驗收；轉正式版前再補齊 5 角色黑盒假人驗貨（Persona QA）並依需求評估是否擴充 18 語系或維持 (A) 類豁免。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T10:10:06.227Z
- **GitHub 儲存庫**：https://github.com/peterkuo/tw-house-closing（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/tw-house-closing/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs tw-house-closing --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
- 2027-01-01 (v004): 完成 T3-LOW #50 法規修繕與 `calculator-kit v1.2`（`1.1.0-shell`）全面升級：
  - 依 `docs/LAW-SPEC.md` 修正印花稅 `stampTaxTwd` 為法定 `FLOOR`（無條件捨去至整數元，修補原 `Math.round` 非千元倍數偏差），並以單一真實來源 `tools/calculator-kit/descriptor.json` 編譯 `calc.js` + `calc-descriptor.js`。
  - 建立 `tools/test-profile.json`（`v004`、`confirmed`）與 34 筆獨立手算 Oracle（`tools/oracles/compact.json` → `tools/oracles/index.json` + `tools/r230-probes.json`），保留 18 語 `tools/directory-names.json` 與自訂屋簷帳冊圖示 `tools/icons.mjs`。
  - `docs/LAW-SPEC.md` 晉升為 `R0-VERIFIED`。
