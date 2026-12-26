# tw-house-closing 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes tw-house-closing`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- 只有本產品負責窗口可依授權改本產品。App 交付內容修改後先核對 `origin/main`，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、共用庫 `stability-lint.mjs` 與 `stability-smoke.mjs`，確認離線檔與來源同步。

## 本專案特有需求與已核准例外

- **(A) 類硬地區限定 App（`data-region="TW"`）**：本工具專門試算台灣（中華民國）不動產買賣交屋費用（契稅、印花稅、買方仲介費、代書與履保費、地政登記規費、房貸設定與銀行開辦費）。
- **介面語系豁免條款（Beta / 地區限定）**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」，產品內文 UI 僅提供台灣母語 `zh-TW` 與國際通用 `en`，其餘語系於 `detectLanguage` 安全回退至 `en`；公開清單 `tools/directory-names.json` 仍維持完整 18 語系簡短名稱並標明台灣地區。
- **Beta 發表標記**：目前版本為 `v001 · Beta`（`version.js` 維持 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`）。
- **法規與免責聲明**：結果區底部與「？」說明頁須保留「僅供本機試算參考，非正式法律／稅務意見」及所依據法規條文／年度常數來源（2026 年檢核）。
