'use strict';

// Class (A) region-locked app (TW): UI provides zh-TW (local) + en (international fallback).
// All other languages safely fall back to English per webapp-kit/languages.md exemption.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "TW Home Closing",
    "regionBadge": "Taiwan Only · TW",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help",
    "close": "Close",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "clear": "Clear",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",

    "presetLabel": "Transaction type",
    "presetResale": "Resale",
    "presetPresale": "Pre-sale",
    "presetFsbo": "Direct / FSBO",

    "priceLabel": "Purchase price",
    "priceUnit": "10k TWD",
    "ltvLabel": "Mortgage LTV",
    "ltvUnit": "%",
    "agencyLabel": "Buyer agency fee",
    "agencyUnit": "%",

    "advancedSummary": "Assessed tax values & fee fine-tuning",
    "autoAssessedNote": "Auto-estimated from price (15% house / 35% land) unless switched to manual.",
    "manualAssessedLabel": "Enter exact tax bill & land values manually",
    "houseAssessedLabel": "Assessed house value",
    "landAssessedLabel": "Assessed land value",
    "declaredLandLabel": "Declared land value",
    "scrivenerTransferLabel": "Scrivener transfer fee",
    "scrivenerMortgageLabel": "Scrivener mortgage fee",
    "escrowLabel": "Escrow service (buyer 0.03%)",
    "certCountLabel": "Title certificates (NT$80 ea)",
    "bankFeeLabel": "Bank origination fee",
    "insuranceLabel": "Fire & quake insurance (Yr 1)",
    "otherLabel": "Other closing prepayments",
    "unitNtd": "TWD",
    "unitSheets": "pcs",

    "resultEyebrow": "Closing cashflow beyond down payment",
    "ratioOfPrice": "of purchase price",
    "approxWanPrefix": "≈",
    "wanUnit": "0k",
    "wanDisplayUnit": "×10k TWD",
    "cashSummaryLabel": "Total cash needed at closing",
    "downPaymentLabel": "Down payment",
    "closingCostShort": "Closing fees",
    "cashAllCash": "All-cash purchase",

    "itemDeedTax": "Deed tax",
    "itemStampDuty": "Stamp duty",
    "itemAgencyFee": "Agency fee",
    "itemScrivener": "Scrivener & escrow",
    "itemRegistration": "Land registration",
    "itemMortgage": "Mortgage setup & bank",
    "itemOther": "Other closing items",

    "formulaDeedTax": "Assessed house {house} × 6%",
    "formulaStampDuty": "Public deed {deed} × 0.1%",
    "formulaAgencyFee": "Price {price} × {rate}%",
    "formulaScrivener": "Transfer {tr} + mortgage {mg} + escrow {es}",
    "formulaRegistration": "Transfer reg 0.1% ({reg}) + {certs} certs ({certFee})",
    "formulaMortgageNone": "No mortgage (0% LTV)",
    "formulaMortgage": "1.2× loan reg 0.1% ({reg}) + cert {cert} + bank/ins {bankIns}",
    "formulaOther": "Utilities / HOA / tax proration",

    "copySummary": "Copy breakdown",
    "shareScenario": "Share link",
    "resetDefaults": "Reset",
    "copiedToast": "Closing breakdown copied.",
    "sharedToast": "Share link copied.",
    "copyFailedToast": "Copy failed. Please select and copy manually.",
    "resetToast": "Defaults restored.",
    "undoAction": "Undo",
    "undoneToast": "Previous values restored.",

    "resultDisclaimer": "Local estimate only; not formal legal or tax advice. Actual amounts depend on official tax/land office assessments and scrivener statements (2026 Taiwan statutory rates: 6% deed tax, 0.1% stamp duty, 0.1% registration fee).",

    "guideSectionTitle": "How to use & 2026 Taiwan statutory basis",
    "guideStep1": "Enter your purchase price (in 10,000 TWD), mortgage ratio, and buyer agency rate. Preset tabs quickly switch between Resale (2% agency + escrow), Pre-sale (0% agency, no escrow), and Direct/FSBO (0% agency + escrow).",
    "guideStep2": "Taiwan’s deed tax and stamp duty are calculated on official assessed house/land values—not market price. Expand Assessed tax values & fee fine-tuning to enter exact figures from your tax notice or scrivener quote.",
    "guideLegalTitle": "Statutory sources & disclaimer (Taiwan Only)",
    "guideLegalBody": "1. Deed Tax (契稅條例 Art. 3): 6% of assessed house value on purchase.\n2. Stamp Duty (印花稅法 Art. 5 & 7): 0.1% of public deed value (assessed house + assessed land).\n3. Land Registration & Mortgage Setup (土地法 Art. 65 & 76): 0.1% of declared land + assessed house value, NT$80 per certificate; mortgage registration is 0.1% on 1.2× loan amount plus NT$80.\n4. Agency Fee: Ministry of the Interior cap (combined ≤ 6%; buyer typically 0%–2%).\n5. Scrivener, escrow (typically 0.03% buyer share), bank origination, and Year-1 fire/quake insurance are market defaults and fully editable.\n\nDisclaimer: All calculations run 100% locally in your browser with zero data upload. Results are for reference only and do not constitute formal legal, accounting, or tax advice.",
    "shareApp": "Share this app"
  },
  "zh-TW": {
    "name": "繁體中文",
    "appTitle": "台灣買房交屋總帳",
    "regionBadge": "台灣制度專用 · TW",
    "pastTitle": "歷史版本",
    "pastCurrent": "目前版本",
    "pastHint": "開啟舊版會另開分頁，版本固定、設定分開保存，不影響目前版本。也可下載單檔 HTML。",
    "openPast": "開啟",
    "savePast": "下載",
    "pastAll": "顯示全部版本",
    "pastLoading": "載入中…",
    "pastEmpty": "目前沒有可用的舊版。",
    "pastUnavailable": "無法載入。請確認網路連線後重新展開歷史版本。",
    "language": "語言",
    "auto": "自動偵測",
    "help": "使用說明",
    "close": "關閉",
    "installApple": "在 Safari 點「分享」→「加入主畫面」→「加入」。",
    "installAndroid": "在 Chrome 點「⋮」，選擇「安裝」或「加到主畫面」，再依畫面提示操作。",
    "download": "下載離線版 HTML",
    "browserUpdates": "連網開啟或重新載入時，瀏覽器會自動檢查並套用新版。",
    "updates": "主畫面版只在你按「檢查更新並安裝」時更新，下次開啟時生效。",
    "downloadHelp": "另存目前版本為離線 HTML。下載不會更新主畫面版。要用新版，請更新後再下載。",
    "fixedVersion": "離線 HTML 即使連網也不會自動更新。想用新版時，請重新下載。",
    "author": "TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。",
    "feedback": "回報問題／建議／敲碗",
    "clear": "清除",
    "checkUpdate": "檢查更新並安裝",
    "checking": "檢查中…",
    "latest": "已是最新版。",
    "updated": "新版已下載，下次開啟時生效。",
    "updateFailed": "更新失敗，請確認連線後再試。",

    "presetLabel": "交易型態預設",
    "presetResale": "中古屋",
    "presetPresale": "預售屋交屋",
    "presetFsbo": "屋主自售",

    "priceLabel": "成交總價",
    "priceUnit": "萬元",
    "ltvLabel": "貸款成數",
    "ltvUnit": "%",
    "agencyLabel": "買方仲介費",
    "agencyUnit": "%",

    "advancedSummary": "公契現值與各項代書／銀行細項微調",
    "autoAssessedNote": "預設依成交總價自動估算（房屋評定 15%、土地現值 35%）；拿到稅單可直接切換手動輸入實數。",
    "manualAssessedLabel": "改用手動輸入房屋評定與土地現值",
    "houseAssessedLabel": "房屋評定現值",
    "landAssessedLabel": "土地公告現值",
    "declaredLandLabel": "土地申報地價",
    "scrivenerTransferLabel": "移轉登記代書費",
    "scrivenerMortgageLabel": "抵押設定代書費",
    "escrowLabel": "履約保證買方分擔（萬分之 3）",
    "certCountLabel": "買賣權狀張數（每張 80 元）",
    "bankFeeLabel": "銀行開辦／徵信費",
    "insuranceLabel": "住宅火險＋地震險（首年）",
    "otherLabel": "其他預收／分攤雜支",
    "unitNtd": "元",
    "unitSheets": "張",

    "resultEyebrow": "自備款以外交屋總花費",
    "ratioOfPrice": "佔成交總價",
    "approxWanPrefix": "約",
    "wanUnit": "萬",
    "wanDisplayUnit": "萬元",
    "cashSummaryLabel": "交屋當下應備現金總額",
    "downPaymentLabel": "頭期自備款",
    "closingCostShort": "交屋費用",
    "cashAllCash": "全額現金購屋",

    "itemDeedTax": "契稅",
    "itemStampDuty": "印花稅",
    "itemAgencyFee": "仲介服務費",
    "itemScrivener": "代書與履約保證費",
    "itemRegistration": "地政移轉登記規費",
    "itemMortgage": "房貸設定與銀行費用",
    "itemOther": "其他預收／分攤雜支",

    "formulaDeedTax": "房屋評定 {house} × 6%",
    "formulaStampDuty": "公契總現值 {deed} × 0.1%",
    "formulaAgencyFee": "成交總價 {price} × {rate}%",
    "formulaScrivener": "過戶 {tr}＋設定 {mg}＋履保 {es}",
    "formulaRegistration": "移轉規費 0.1% ({reg})＋權狀 {certs} 張 ({certFee})",
    "formulaMortgageNone": "未申請貸款（成數 0%）",
    "formulaMortgage": "1.2 倍設定費 ({reg})＋書狀 {cert}＋開辦與保險 {bankIns}",
    "formulaOther": "水電瓦斯外管／管理費預收／稅費分攤",

    "copySummary": "複製交屋明細",
    "shareScenario": "分享試算連結",
    "resetDefaults": "重設預設",
    "copiedToast": "已複製交屋總帳明細",
    "sharedToast": "已複製分享試算連結",
    "copyFailedToast": "無法自動複製，請長按或選取明細文字複製",
    "resetToast": "已重設為預設試算條件",
    "undoAction": "復原",
    "undoneToast": "已還原先前試算條件",

    "resultDisclaimer": "僅供本機試算參考，非正式法律／稅務意見；實際金額以稅捐、地政機關核定及代書結算清單為準（依 2026 年現行買賣契稅 6%、印花稅 0.1%、地政規費 0.1% 等常數）。",

    "guideSectionTitle": "使用方式與 2026 年台灣法規常數依據",
    "guideStep1": "輸入成交總價（萬元）、貸款成數與買方仲介費率；也可直接點選上方「中古屋 / 預售屋交屋 / 屋主自售」一鍵切換常見費率組合。",
    "guideStep2": "台灣買房的契稅與印花稅並非按市價計算，而是依房屋評定現值與土地公告現值計算。展開「公契現值與各項代書／銀行細項微調」即可填入稅單或代書報價實數。",
    "guideLegalTitle": "依據法規與免責聲明（僅適用台灣地區）",
    "guideLegalBody": "1. 契稅（《契稅條例》第 3 條）：買賣契稅按核定契價（通常為房屋評定現值）6% 課徵。\n2. 印花稅（《印花稅法》第 5、7 條）：不動產買賣公契按「房屋評定現值＋土地公告現值」千分之一（0.1%）貼花。\n3. 地政登記與設定規費（《土地法》第 65、76 條）：所有權移轉登記費為申報地價與建物現值千分之一（0.1%），權狀每張 NT$80；抵押權設定登記費常採貸款額 1.2 倍之千分之一（0.1%），他項權利證明書 NT$80。\n4. 仲介服務費：依內政部報酬計收標準上限，買賣合計不得逾 6%，買方實務常見 0%–2%。\n5. 代書費、履約保證（買方常態分擔 0.03%）、銀行開辦費與首年火險地震險屬市場常見估算值，均可於細項微調修改。\n\n免責聲明：本工具 100% 於本機瀏覽器試算、絕不上傳任何數字；僅供本機試算參考，非正式法律、會計或稅務意見。",
    "shareApp": "分享這個 App"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base, ...parts] = tag.toLowerCase().replaceAll('_', '-').split('-');
  if (base === 'zh') {
    if (parts.includes('hant')) return 'zh-TW';
    if (parts.some(part => ['tw', 'hk', 'mo'].includes(part))) return 'zh-TW';
    return;
  }
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
