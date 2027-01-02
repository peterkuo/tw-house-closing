'use strict';

// Class (A) region-locked app (TW): UI provides zh-TW (default) + en.
const messages = {
  'zh-TW': {
    title: '台灣買房交屋總帳試算器 (2026)',
    skipToMain: '跳至試算表單',
    appName: '台灣買房交屋總帳',
    appSub: '2026 · 契稅6% · 印花稅0.1%無條件捨去 · 1.2倍抵押設定0.1% · 仲介費上限6%',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載可永久離線執行的單一 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '契稅條例 6% · 印花稅法 0.1% (無條件捨去) · 土地法規費 0.1% (貸款 1.2 倍) · 仲介費買賣合計上限 6%',
    msTotalClosing: '交屋總花費',
    msStatutory: '法定稅費規費',
    msBroker: '買方仲介費',
    inputsHeading: '房屋交易與公契條件 (2026)',
    resetBtn: '重設',
    presetResale: '中古屋 (2%仲介)',
    presetPresale: '預售屋交屋',
    presetFsbo: '屋主自售',
    presetAllCash: '全額現金購屋',
    lblContractPrice: '成交總價 (TWD)',
    hintContractPrice: '1 – 500,000,000 元（整數，不含千分位逗號）。供計算買方仲介費、法定 6% 上限與履保費。',
    lblMortgageAmount: '房貸本金 (TWD)',
    hintMortgageAmount: '0 – 500,000,000 元。抵押權設定規費以貸款金額 × 1.2 倍之千分之一計算；填 0 表示無貸款。',
    lblBuildingAssessed: '房屋評定標準價格 (TWD)',
    hintBuildingAssessed: '0 – 500,000,000 元。依稅單評定現值（非市價）；買賣契稅 6% 僅按建物課徵，土地免徵契稅。',
    lblLandAnnounced: '土地公告現值 (TWD)',
    hintLandAnnounced: '0 – 500,000,000 元。與房屋評定現值合計為公契價額，印花稅 0.1% 採無條件捨去至整數元。',
    lblBuyerBrokerPct: '買方仲介費率 (%)',
    hintBuyerBrokerPct: '0 – 6%（最多 2 位小數）。內政部法定買賣雙方合計上限 6%，買方實務常見 0%–2%。',
    lblDeclaredLand: '土地申報地價 (TWD)',
    hintDeclaredLand: '0 – 500,000,000 元。地政所有權移轉規費以「申報地價＋建物現值」0.1% 計算。',
    lblTitleCertCount: '買賣權狀張數 (張)',
    hintTitleCertCount: '0 – 20 張（整數）。每張書狀費 NT$80（通常土地與建物各 1 張共 2 張）。',
    lblEscrow: '履約保證買方分擔 (0.03%)',
    optEscrowYes: '計入（成交價 × 0.03%）',
    optEscrowNo: '不計入（NT$0）',
    hintEscrow: '中古屋或自售常見履約保證總費率 0.06% 由買賣雙方各半（買方 0.03%）。',
    lblScrivenerFee: '代書過戶與設定費 (TWD)',
    hintScrivenerFee: '0 – 500,000 元。市場常見參考值約 NT$14,000（移轉）＋ NT$5,000（設定）。',
    lblBankAndIns: '銀行開辦與首年火險地震險 (TWD)',
    hintBankAndIns: '0 – 500,000 元。有貸款時套用（例：開辦 NT$5,000＋保險 NT$2,500）；無貸款自動為 0。',
    lblOtherClosing: '其他交屋預收／分攤雜支 (TWD)',
    hintOtherClosing: '0 – 5,000,000 元。預售屋外水電瓦斯管線費、管理費預收或房屋／地價稅分攤。',
    saveToggle: '在此瀏覽器記住輸入數值',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '買房交屋總帳試算結果',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiTotalClosing: '自備款以外交屋總花費',
    kpiTotalCash: '交屋應備現金總額',
    kpiStatutory: '法定政府稅費與規費',
    kpiClosingRatio: '交屋費用佔總價比',
    breakdownHeading: '法定稅費、地政規費與交屋明細',
    rowDeedTax: '買賣契稅（建物評定現值 × 6%）',
    rowPublicDeed: '公契總現值（土地公告＋建物評定）',
    rowStampTax: '公契印花稅（0.1% 無條件捨去）',
    rowMortgageRegBase: '抵押權設定金額（房貸 × 1.2 倍）',
    rowMortgageRegFee: '抵押權設定規費（設定額 × 0.1%）',
    rowLandRegTotal: '所有權移轉規費＋權狀書狀費',
    rowMortgageExtras: '他項權利書狀＋銀行開辦與保險',
    rowBuyerBroker: '買方仲介服務費',
    rowBrokerCap: '法定買賣合計仲介費上限（6%）',
    rowEscrowScrivener: '代書費＋履約保證買方分擔',
    rowOtherClosing: '其他交屋預收／分攤雜支',
    rowDownPayment: '頭期自備款（成交價 − 房貸本金）',
    manualCopyLabel: '剪貼簿遭封鎖 — 請選取並複製以下文字：',
    sourcesHeading: '2026 法源依據與適用範圍說明',
    caveatText: '本試算器依 2026 年現行台灣《契稅條例》、《印花稅法》、《土地法》及內政部《不動產經紀業報酬計收標準》於本機精確以整數新台幣計算（印花稅 0.1% 依法無條件捨去至整數元，契稅 6% 僅計建物評定現值）。實際繳納金額以稅捐稽徵機關、地政事務所核定及代書結算單為準；僅供個人試算參考，非正式法律或稅務意見。',
    aboutBody: '台灣買房交屋總帳試算器由 TaiOne 製作，100% 本機離線運作、不回傳任何個人資產或交易金額。',
    browserUpdates: '連線時自動檢查更新',
    updates: '主畫面版請點「檢查更新」套用新版',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本',
    updated: '新版已下載，下次開啟生效',
    updateFailed: '更新檢查失敗，請稍後再試',
    copied: '已複製交屋總帳摘要',
    shared: '已複製乾淨工具連結（不含個人輸入數值）',
    copyFailed: '無法自動複製，請於下方手動複製區塊選取',
    csvDone: '已匯出 CSV 檔案',
    errInvalidInput: '輸入數值格式或範圍不正確，請檢查紅框欄位',
    stStandard: '已完成 2026 台灣買房交屋總帳試算（含 1.2 倍房貸設定規費與法定稅費）。',
    stAllCash: '全額現金購屋（無貸款）：抵押權設定規費、他項書狀與銀行開辦／保險費均為 NT$0。',
    stHighBroker: '提醒：買方仲介費率超過常見 2%，請確認買賣雙方合計不超過內政部法定 6% 上限。',
    undoNotice: '已套用新情境或重設輸入。',
    undoBtn: '復原',
    corruptNotice: '偵測到本機儲存資料損毀。',
    recoverDefaults: '修復儲存',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '清除本機儲存失敗，請重試。',
    retryClear: '重試清除',
    conflictNotice: '其他分頁已更新已儲存的數值。',
    reloadLatest: '載入最新版',
    overwriteSaved: '覆蓋已存資料'
  },
  'en': {
    title: 'Taiwan Home Closing Cost Calculator (2026)',
    skipToMain: 'Skip to calculator form',
    appName: 'TW Home Closing Cost',
    appSub: '2026 · 6% Deed Tax · 0.1% Stamp Tax (Floor) · 1.2× Mortgage Reg · 6% Broker Cap',
    langLabel: 'Language',
    offlineSave: 'Offline HTML',
    offlineTitle: 'Download standalone single-file HTML for permanent offline use',
    about: 'About',
    close: 'Close',
    lawBadge: 'Deed Tax 6% · Stamp Tax 0.1% (Floor) · Land Reg 0.1% (1.2× Loan) · Combined Broker Cap 6%',
    msTotalClosing: 'Closing Cost',
    msStatutory: 'Taxes & Reg',
    msBroker: 'Broker Fee',
    inputsHeading: 'Transaction & Official Valuation Inputs (2026)',
    resetBtn: 'Reset',
    presetResale: 'Resale (2% Broker)',
    presetPresale: 'Pre-sale Handover',
    presetFsbo: 'Direct / FSBO',
    presetAllCash: 'All-Cash Purchase',
    lblContractPrice: 'Contract Price (TWD)',
    hintContractPrice: '1 – 500,000,000 TWD (whole integer, no commas). Used for brokerage fee, 6% statutory cap, and escrow.',
    lblMortgageAmount: 'Mortgage Principal (TWD)',
    hintMortgageAmount: '0 – 500,000,000 TWD. Mortgage registration fee is 0.1% of 1.2× loan amount; enter 0 for all-cash.',
    lblBuildingAssessed: 'Building Assessed Value (TWD)',
    hintBuildingAssessed: '0 – 500,000,000 TWD. Government tax-bill value (NOT market price); 6% deed tax applies to building only.',
    lblLandAnnounced: 'Land Announced Value (TWD)',
    hintLandAnnounced: '0 – 500,000,000 TWD. Added to building assessed value for 0.1% stamp tax (floored to whole TWD).',
    lblBuyerBrokerPct: 'Buyer Brokerage Rate (%)',
    hintBuyerBrokerPct: '0 – 6% (max 2 decimals). MOI statutory combined buyer+seller cap is 6% (buyer typically 0%–2%).',
    lblDeclaredLand: 'Declared Land Value (TWD)',
    hintDeclaredLand: '0 – 500,000,000 TWD. Transfer registration fee is 0.1% of (declared land + assessed building).',
    lblTitleCertCount: 'Title Certificates (pcs)',
    hintTitleCertCount: '0 – 20 pcs (integer). NT$80 per certificate (typically 2: land + building).',
    lblEscrow: 'Buyer Escrow Share (0.03%)',
    optEscrowYes: 'Include (0.03% of contract price)',
    optEscrowNo: 'Exclude (NT$0)',
    hintEscrow: 'Typical Taiwan escrow is 0.06% split equally between buyer and seller (0.03% buyer share).',
    lblScrivenerFee: 'Scrivener Transfer & Mortgage Fee (TWD)',
    hintScrivenerFee: '0 – 500,000 TWD. Typical market default: NT$14,000 transfer + NT$5,000 mortgage setup.',
    lblBankAndIns: 'Bank Origination & Yr-1 Insurance (TWD)',
    hintBankAndIns: '0 – 500,000 TWD. Applied only when mortgaged (e.g., NT$5,000 bank + NT$2,500 fire/quake); 0 if all-cash.',
    lblOtherClosing: 'Other Closing Prepayments (TWD)',
    hintOtherClosing: '0 – 5,000,000 TWD. Utility/gas connection, HOA reserve, or property/land tax proration.',
    saveToggle: 'Remember inputs in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Taiwan Closing Cost Breakdown',
    copyBtn: 'Copy Summary',
    csvBtn: 'Export CSV',
    shareBtn: 'Share Link',
    printBtn: 'Print A4',
    kpiTotalClosing: 'Closing Costs Beyond Down Payment',
    kpiTotalCash: 'Total Cash Needed at Closing',
    kpiStatutory: 'Statutory Taxes & Reg Fees',
    kpiClosingRatio: 'Closing Cost % of Price',
    breakdownHeading: 'Statutory Tax, Land Registry & Closing Ledger',
    rowDeedTax: 'Deed Tax (Building Assessed × 6%)',
    rowPublicDeed: 'Public Deed Value (Land + Building)',
    rowStampTax: 'Stamp Tax (0.1% Floored to TWD)',
    rowMortgageRegBase: 'Mortgage Registered Base (1.2× Loan)',
    rowMortgageRegFee: 'Mortgage Registration Fee (0.1%)',
    rowLandRegTotal: 'Transfer Reg Fee + Title Certificates',
    rowMortgageExtras: 'Mortgage Cert + Bank & Insurance',
    rowBuyerBroker: 'Buyer Brokerage Fee',
    rowBrokerCap: 'Statutory 6% Combined Broker Cap',
    rowEscrowScrivener: 'Scrivener Fee + Buyer Escrow',
    rowOtherClosing: 'Other Closing Prepayments',
    rowDownPayment: 'Down Payment (Price − Mortgage)',
    manualCopyLabel: 'Clipboard blocked — select and copy text below:',
    sourcesHeading: '2026 Statutory Sources & Scope',
    caveatText: 'Calculated 100% locally in exact whole TWD under Taiwan’s 2026 Deed Tax Act (6% on assessed building value), Stamp Tax Act (0.1% floored to whole TWD), Land Act (0.1% registration fees), and MOI Brokerage Cap (6% combined). Actual amounts depend on official tax/land office assessments and scrivener settlement; for personal estimation only, not legal or tax advice.',
    aboutBody: 'Taiwan Home Closing Cost Calculator by TaiOne runs 100% offline in your browser with zero data uploaded.',
    browserUpdates: 'Checks for updates automatically when online',
    updates: 'Use “Check updates” to update this installed app',
    checkUpdate: 'Check updates',
    checking: 'Checking…',
    latest: 'Already up to date',
    updated: 'Update saved; applies on next launch',
    updateFailed: 'Update check failed. Try again later',
    copied: 'Closing breakdown copied',
    shared: 'Clean tool link copied (no personal inputs included)',
    copyFailed: 'Clipboard unavailable; use the manual copy box below',
    csvDone: 'CSV file exported',
    errInvalidInput: 'Invalid input format or range — please check highlighted field',
    stStandard: '2026 Taiwan closing cost breakdown calculated (including 1.2× mortgage reg fee & statutory taxes).',
    stAllCash: 'All-cash purchase (no mortgage): mortgage reg fee, mortgage cert, and bank/insurance are NT$0.',
    stHighBroker: 'Note: Buyer brokerage rate exceeds typical 2%; ensure combined buyer + seller fee stays within the 6% statutory cap.',
    undoNotice: 'Preset applied or inputs reset.',
    undoBtn: 'Undo',
    corruptNotice: 'Corrupted local storage detected.',
    recoverDefaults: 'Recover storage',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear and reset inputs',
    clearFailedNotice: 'Failed to clear local storage. Please retry.',
    retryClear: 'Retry clear',
    conflictNotice: 'Another tab updated the saved values.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite saved'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') module.exports = { messages };
