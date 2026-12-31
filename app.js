'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'tw-house-closing.language';
const stateStorageKey = 'tw-house-closing.state.v1';

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoSnapshot = null;

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'interactive');
  toastUndo.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, durationMs = 1800, withUndo = false) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  toastUndo.hidden = !withUndo;
  toast.classList.toggle('interactive', Boolean(withUndo));
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => hideToast(), durationMs);
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}

el('version').textContent = RELEASE + ' · Beta by TaiOne';
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function activeLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNtd(amount) {
  return 'NT$ ' + Math.round(amount).toLocaleString('en-US');
}

function formatWan(amountNtd, t) {
  const wan = amountNtd / 10000;
  const rounded = Math.abs(wan) >= 100 ? Math.round(wan).toLocaleString('en-US') : wan.toFixed(1);
  return rounded + ' ' + t.wanUnit;
}

function fillTemplate(tpl, vars) {
  return String(tpl || '').replace(/\{([^{}\s]+)\}/g, (_, k) => (vars[k] ?? ''));
}

function loadInitialState() {
  const hashParsed = parseStateHash(location.hash);
  if (hashParsed) return hashParsed;
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (raw) return sanitizeState(JSON.parse(raw));
  } catch {}
  return sanitizeState(DEFAULT_STATE);
}

let state = loadInitialState();

function persistState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch {}
}

function syncInputsFromState() {
  el('priceInput').value = String(state.priceWan);
  el('ltvInput').value = String(state.ltvPct);
  el('agencyInput').value = String(state.agencyPct);
  el('manualAssessedInput').checked = state.manualAssessed;
  el('houseWanInput').value = String(state.houseWan);
  el('landWanInput').value = String(state.landWan);
  el('declaredLandWanInput').value = String(state.declaredLandWan);
  el('houseWanInput').disabled = !state.manualAssessed;
  el('landWanInput').disabled = !state.manualAssessed;
  el('declaredLandWanInput').disabled = !state.manualAssessed;
  el('scrivenerTransferInput').value = String(state.scrivenerTransferNtd);
  el('scrivenerMortgageInput').value = String(state.scrivenerMortgageNtd);
  el('escrowInput').checked = state.escrowEnabled;
  el('certCountInput').value = String(state.certCount);
  el('bankFeeInput').value = String(state.bankFeeNtd);
  el('insuranceInput').value = String(state.insuranceNtd);
  el('otherInput').value = String(state.otherNtd);

  for (const btn of document.querySelectorAll('.preset-btn')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
  }
  for (const chip of document.querySelectorAll('.chip')) {
    const target = chip.dataset.target;
    const val = Number(chip.dataset.val);
    const current = target === 'price' ? state.priceWan : target === 'ltv' ? state.ltvPct : state.agencyPct;
    chip.classList.toggle('active', current === val);
  }
}

function renderResult() {
  const code = activeLang();
  const t = messages[code];
  const res = calculateClosing(state);
  const { items } = res;

  el('closingTotal').textContent = formatNtd(res.closingTotalNtd);
  const ratioStr = res.priceRatioPct.toFixed(2) + '%';
  el('ratioBadge').textContent = ratioStr;
  el('heroSub').textContent = `${t.approxWanPrefix} ${formatWan(res.closingTotalNtd, t)} · ${ratioStr} ${t.ratioOfPrice}`;

  if (res.loanNtd > 0) {
    el('cashSummary').textContent =
      `${t.cashSummaryLabel}: ${t.downPaymentLabel} ${formatWan(res.downPaymentNtd, t)} + ${t.closingCostShort} ${formatWan(res.closingTotalNtd, t)} = ${formatWan(res.totalCashNeededNtd, t)}`;
  } else {
    el('cashSummary').textContent =
      `${t.cashSummaryLabel}: ${t.cashAllCash} ${formatWan(res.downPaymentNtd, t)} + ${t.closingCostShort} ${formatWan(res.closingTotalNtd, t)} = ${formatWan(res.totalCashNeededNtd, t)}`;
  }

  const rows = [
    {
      title: t.itemDeedTax,
      formula: fillTemplate(t.formulaDeedTax, { house: formatWan(res.houseNtd, t) }),
      amount: items.deedTaxNtd
    },
    {
      title: t.itemStampDuty,
      formula: fillTemplate(t.formulaStampDuty, { deed: formatWan(res.deedBaseNtd, t) }),
      amount: items.stampDutyNtd
    },
    {
      title: t.itemAgencyFee,
      formula: fillTemplate(t.formulaAgencyFee, { price: formatWan(res.priceNtd, t), rate: res.state.agencyPct }),
      amount: items.agencyFeeNtd
    },
    {
      title: t.itemScrivener,
      formula: fillTemplate(t.formulaScrivener, {
        tr: formatNtd(items.scrivenerTransferNtd),
        mg: formatNtd(items.scrivenerMortgageApplied),
        es: formatNtd(items.escrowFeeNtd)
      }),
      amount: items.scrivenerTotalNtd
    },
    {
      title: t.itemRegistration,
      formula: fillTemplate(t.formulaRegistration, {
        reg: formatNtd(items.transferRegFeeNtd),
        certs: res.state.certCount,
        certFee: formatNtd(items.certFeeNtd)
      }),
      amount: items.registrationTotalNtd
    },
    {
      title: t.itemMortgage,
      formula: res.hasMortgage
        ? fillTemplate(t.formulaMortgage, {
            reg: formatNtd(items.mortgageRegFeeNtd),
            cert: formatNtd(items.mortgageCertFeeNtd),
            bankIns: formatNtd(items.bankFeeApplied + items.insuranceApplied)
          })
        : t.formulaMortgageNone,
      amount: items.mortgageTotalNtd
    }
  ];

  if (items.otherNtd > 0) {
    rows.push({
      title: t.itemOther,
      formula: t.formulaOther,
      amount: items.otherNtd
    });
  }

  const list = el('ledgerList');
  list.replaceChildren();
  for (const r of rows) {
    const li = document.createElement('li');
    const title = document.createElement('span');
    title.className = 'ledger-title';
    title.textContent = r.title;
    const formula = document.createElement('span');
    formula.className = 'ledger-formula';
    formula.textContent = r.formula;
    const amount = document.createElement('span');
    amount.className = 'ledger-amount';
    amount.dir = 'ltr';
    amount.textContent = formatNtd(r.amount);
    li.append(title, formula, amount);
    list.append(li);
  }
}

function updateState(patch) {
  state = sanitizeState({ ...state, ...patch });
  syncInputsFromState();
  renderResult();
  persistState();
}

function translate() {
  const code = activeLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'tw-house-closing', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderResult();
}

function buildShareSummaryText() {
  const code = activeLang();
  const t = messages[code];
  const res = calculateClosing(state);
  const { items } = res;
  const lines = [
    `${t.appTitle} (${t.regionBadge})`,
    `${t.priceLabel}: ${res.state.priceWan} ${t.priceUnit} | ${t.ltvLabel}: ${res.state.ltvPct}% | ${t.agencyLabel}: ${res.state.agencyPct}%`,
    `${t.resultEyebrow}: ${formatNtd(res.closingTotalNtd)} (${t.approxWanPrefix} ${formatWan(res.closingTotalNtd, t)}, ${res.priceRatioPct.toFixed(2)}%)`,
    `- ${t.itemDeedTax}: ${formatNtd(items.deedTaxNtd)}`,
    `- ${t.itemStampDuty}: ${formatNtd(items.stampDutyNtd)}`,
    `- ${t.itemAgencyFee}: ${formatNtd(items.agencyFeeNtd)}`,
    `- ${t.itemScrivener}: ${formatNtd(items.scrivenerTotalNtd)}`,
    `- ${t.itemRegistration}: ${formatNtd(items.registrationTotalNtd)}`,
    `- ${t.itemMortgage}: ${formatNtd(items.mortgageTotalNtd)}`
  ];
  if (items.otherNtd > 0) lines.push(`- ${t.itemOther}: ${formatNtd(items.otherNtd)}`);
  lines.push(`${t.cashSummaryLabel}: ${formatWan(res.totalCashNeededNtd, t)}`);
  lines.push(t.resultDisclaimer);
  return lines.join('\n');
}

function buildShareUrl() {
  const hash = encodeStateHash(state);
  const base = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/tw-house-closing/'
    : location.origin + location.pathname;
  return base + hash;
}

async function copyText(text, successMsg) {
  const t = messages[activeLang()];
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    if (ok) {
      showToast(successMsg);
      return true;
    }
  } catch {}
  showToast(t.copyFailedToast, 2600);
  return false;
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
window.addEventListener('hashchange', () => {
  const parsed = parseStateHash(location.hash);
  if (parsed) {
    state = parsed;
    syncInputsFromState();
    renderResult();
    persistState();
  }
});

el('help').onclick = () => dialog.showModal();

// Preset buttons
for (const btn of document.querySelectorAll('.preset-btn')) {
  btn.onclick = () => {
    const mode = btn.dataset.mode;
    const preset = PRESETS[mode];
    if (!preset) return;
    updateState({
      mode,
      agencyPct: preset.agencyPct,
      escrowEnabled: preset.escrowEnabled
    });
  };
}

// Quick chips
for (const chip of document.querySelectorAll('.chip')) {
  chip.onclick = () => {
    const val = Number(chip.dataset.val);
    if (chip.dataset.target === 'price') updateState({ priceWan: val });
    else if (chip.dataset.target === 'ltv') updateState({ ltvPct: val });
    else if (chip.dataset.target === 'agency') updateState({ agencyPct: val });
  };
}

// Core & fine-tuning numeric inputs
el('priceInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ priceWan: v });
};
el('ltvInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ ltvPct: v });
};
el('agencyInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ agencyPct: v });
};

el('manualAssessedInput').onchange = e => {
  updateState({ manualAssessed: e.target.checked });
};
el('houseWanInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ manualAssessed: true, houseWan: v });
};
el('landWanInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ manualAssessed: true, landWan: v });
};
el('declaredLandWanInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ manualAssessed: true, declaredLandWan: v });
};

el('scrivenerTransferInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ scrivenerTransferNtd: v });
};
el('scrivenerMortgageInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ scrivenerMortgageNtd: v });
};
el('escrowInput').onchange = e => {
  updateState({ escrowEnabled: e.target.checked });
};
el('certCountInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ certCount: v });
};
el('bankFeeInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ bankFeeNtd: v });
};
el('insuranceInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ insuranceNtd: v });
};
el('otherInput').oninput = e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v) && v >= 0) updateState({ otherNtd: v });
};

el('copySummary').onclick = () => {
  const t = messages[activeLang()];
  copyText(buildShareSummaryText(), t.copiedToast);
};

el('shareScenario').onclick = async () => {
  const t = messages[activeLang()];
  const url = buildShareUrl();
  const text = buildShareSummaryText();
  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(text + '\n' + url, t.sharedToast);
};

el('resetDefaults').onclick = () => {
  const t = messages[activeLang()];
  undoSnapshot = { ...state };
  state = sanitizeState(DEFAULT_STATE);
  syncInputsFromState();
  renderResult();
  persistState();
  if (location.protocol !== 'file:' && location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  showToast(t.resetToast, 4000, true);
};

toastUndo.onclick = () => {
  if (!undoSnapshot) return;
  const t = messages[activeLang()];
  state = sanitizeState(undoSnapshot);
  undoSnapshot = null;
  syncInputsFromState();
  renderResult();
  persistState();
  showToast(t.undoneToast, 1800, false);
};

syncInputsFromState();
translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
