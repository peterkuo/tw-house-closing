'use strict';

// Pure Taiwan home-buying closing cashflow engine (2026 statutory rates).
// Zero external dependencies; works identically in browser, offline.html, and Node tests.

const PRESETS = Object.freeze({
  resale: {
    agencyPct: 2,
    escrowEnabled: true,
    scrivenerTransferNtd: 14000,
    scrivenerMortgageNtd: 5000,
    bankFeeNtd: 5000,
    insuranceNtd: 2500,
    otherNtd: 0
  },
  presale: {
    agencyPct: 0,
    escrowEnabled: false,
    scrivenerTransferNtd: 14000,
    scrivenerMortgageNtd: 5000,
    bankFeeNtd: 5000,
    insuranceNtd: 2500,
    otherNtd: 0
  },
  fsbo: {
    agencyPct: 0,
    escrowEnabled: true,
    scrivenerTransferNtd: 14000,
    scrivenerMortgageNtd: 5000,
    bankFeeNtd: 5000,
    insuranceNtd: 2500,
    otherNtd: 0
  }
});

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  mode: 'resale',
  priceWan: 1500,
  ltvPct: 80,
  agencyPct: 2,
  manualAssessed: false,
  houseWan: 225,
  landWan: 525,
  declaredLandWan: 131.3,
  escrowEnabled: true,
  scrivenerTransferNtd: 14000,
  scrivenerMortgageNtd: 5000,
  certCount: 2,
  bankFeeNtd: 5000,
  insuranceNtd: 2500,
  otherNtd: 0
});

function clampNum(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function estimateAssessedFromPrice(priceWan) {
  const houseWan = round1(priceWan * 0.15);
  const landWan = round1(priceWan * 0.35);
  const declaredLandWan = round1(landWan * 0.25);
  return { houseWan, landWan, declaredLandWan };
}

function sanitizeState(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const mode = Object.hasOwn(PRESETS, input.mode) ? input.mode : DEFAULT_STATE.mode;
  const priceWan = clampNum(input.priceWan, 10, 500000, DEFAULT_STATE.priceWan);
  const ltvPct = clampNum(input.ltvPct, 0, 95, DEFAULT_STATE.ltvPct);
  const agencyPct = clampNum(input.agencyPct, 0, 6, PRESETS[mode].agencyPct);
  const manualAssessed = Boolean(input.manualAssessed);
  const est = estimateAssessedFromPrice(priceWan);
  const houseWan = manualAssessed ? clampNum(input.houseWan, 0, priceWan * 2, est.houseWan) : est.houseWan;
  const landWan = manualAssessed ? clampNum(input.landWan, 0, priceWan * 2, est.landWan) : est.landWan;
  const declaredLandWan = manualAssessed
    ? clampNum(input.declaredLandWan, 0, Math.max(landWan * 2, priceWan), est.declaredLandWan)
    : est.declaredLandWan;

  return {
    schemaVersion: 1,
    mode,
    priceWan,
    ltvPct,
    agencyPct,
    manualAssessed,
    houseWan,
    landWan,
    declaredLandWan,
    escrowEnabled: typeof input.escrowEnabled === 'boolean' ? input.escrowEnabled : PRESETS[mode].escrowEnabled,
    scrivenerTransferNtd: Math.round(clampNum(input.scrivenerTransferNtd, 0, 200000, DEFAULT_STATE.scrivenerTransferNtd)),
    scrivenerMortgageNtd: Math.round(clampNum(input.scrivenerMortgageNtd, 0, 200000, DEFAULT_STATE.scrivenerMortgageNtd)),
    certCount: Math.round(clampNum(input.certCount, 0, 20, DEFAULT_STATE.certCount)),
    bankFeeNtd: Math.round(clampNum(input.bankFeeNtd, 0, 200000, DEFAULT_STATE.bankFeeNtd)),
    insuranceNtd: Math.round(clampNum(input.insuranceNtd, 0, 200000, DEFAULT_STATE.insuranceNtd)),
    otherNtd: Math.round(clampNum(input.otherNtd, 0, 5000000, DEFAULT_STATE.otherNtd))
  };
}

function calculateClosing(inputState) {
  const s = sanitizeState(inputState);
  const priceNtd = Math.round(s.priceWan * 10000);
  const loanNtd = Math.round(priceNtd * (s.ltvPct / 100));
  const downPaymentNtd = Math.max(0, priceNtd - loanNtd);

  const houseNtd = Math.round(s.houseWan * 10000);
  const landNtd = Math.round(s.landWan * 10000);
  const declaredLandNtd = Math.round(s.declaredLandWan * 10000);
  const hasMortgage = loanNtd > 0;

  // 1. 契稅 (Deed tax): 6% of assessed house value (《契稅條例》第 3 條)
  const deedTaxNtd = Math.round(houseNtd * 0.06);

  // 2. 印花稅 (Stamp duty): 0.1% of public deed value = house + land (《印花稅法》第 5、7 條)
  const deedBaseNtd = houseNtd + landNtd;
  const stampDutyNtd = Math.round(deedBaseNtd * 0.001);

  // 3. 仲介服務費 (Agency fee): purchase price * buyer rate
  const agencyFeeNtd = Math.round(priceNtd * (s.agencyPct / 100));

  // 4. 代書與履約保證費 (Scrivener + optional 0.03% buyer-half escrow)
  const scrivenerMortgageApplied = hasMortgage ? s.scrivenerMortgageNtd : 0;
  const escrowFeeNtd = s.escrowEnabled ? Math.round(priceNtd * 0.0003) : 0;
  const scrivenerTotalNtd = s.scrivenerTransferNtd + scrivenerMortgageApplied + escrowFeeNtd;

  // 5. 地政移轉登記規費 (Registration): 0.1% of (declared land + assessed house) + NT$80/certificate
  const transferRegFeeNtd = Math.round((declaredLandNtd + houseNtd) * 0.001);
  const certFeeNtd = s.certCount * 80;
  const registrationTotalNtd = transferRegFeeNtd + certFeeNtd;

  // 6. 房貸設定與銀行開辦相關費用 (Mortgage setup: 1.2x loan * 0.1% + NT$80 + bank + insurance)
  const mortgageRegisteredNtd = hasMortgage ? Math.round(loanNtd * 1.2) : 0;
  const mortgageRegFeeNtd = hasMortgage ? Math.round(mortgageRegisteredNtd * 0.001) : 0;
  const mortgageCertFeeNtd = hasMortgage ? 80 : 0;
  const bankFeeApplied = hasMortgage ? s.bankFeeNtd : 0;
  const insuranceApplied = hasMortgage ? s.insuranceNtd : 0;
  const mortgageTotalNtd = mortgageRegFeeNtd + mortgageCertFeeNtd + bankFeeApplied + insuranceApplied;

  // 7. 其他交屋預收／分攤雜支 (Optional other closing items)
  const otherNtd = s.otherNtd;

  const closingTotalNtd =
    deedTaxNtd +
    stampDutyNtd +
    agencyFeeNtd +
    scrivenerTotalNtd +
    registrationTotalNtd +
    mortgageTotalNtd +
    otherNtd;

  const totalCashNeededNtd = downPaymentNtd + closingTotalNtd;
  const priceRatioPct = priceNtd > 0 ? (closingTotalNtd / priceNtd) * 100 : 0;

  return {
    state: s,
    priceNtd,
    loanNtd,
    downPaymentNtd,
    houseNtd,
    landNtd,
    declaredLandNtd,
    deedBaseNtd,
    hasMortgage,
    mortgageRegisteredNtd,
    items: {
      deedTaxNtd,
      stampDutyNtd,
      agencyFeeNtd,
      scrivenerTotalNtd,
      scrivenerTransferNtd: s.scrivenerTransferNtd,
      scrivenerMortgageApplied,
      escrowFeeNtd,
      registrationTotalNtd,
      transferRegFeeNtd,
      certFeeNtd,
      mortgageTotalNtd,
      mortgageRegFeeNtd,
      mortgageCertFeeNtd,
      bankFeeApplied,
      insuranceApplied,
      otherNtd
    },
    closingTotalNtd,
    totalCashNeededNtd,
    priceRatioPct
  };
}

function encodeStateHash(state) {
  const s = sanitizeState(state);
  const p = new URLSearchParams();
  p.set('mode', s.mode);
  p.set('price', String(s.priceWan));
  p.set('ltv', String(s.ltvPct));
  p.set('agency', String(s.agencyPct));
  if (s.manualAssessed) {
    p.set('manual', '1');
    p.set('house', String(s.houseWan));
    p.set('land', String(s.landWan));
    p.set('decl', String(s.declaredLandWan));
  }
  if (!s.escrowEnabled) p.set('escrow', '0');
  if (s.scrivenerTransferNtd !== DEFAULT_STATE.scrivenerTransferNtd) p.set('scrt', String(s.scrivenerTransferNtd));
  if (s.scrivenerMortgageNtd !== DEFAULT_STATE.scrivenerMortgageNtd) p.set('scrm', String(s.scrivenerMortgageNtd));
  if (s.certCount !== DEFAULT_STATE.certCount) p.set('certs', String(s.certCount));
  if (s.bankFeeNtd !== DEFAULT_STATE.bankFeeNtd) p.set('bank', String(s.bankFeeNtd));
  if (s.insuranceNtd !== DEFAULT_STATE.insuranceNtd) p.set('ins', String(s.insuranceNtd));
  if (s.otherNtd > 0) p.set('other', String(s.otherNtd));
  return '#' + p.toString();
}

function parseStateHash(hashStr) {
  if (typeof hashStr !== 'string' || !hashStr.startsWith('#') || hashStr.length < 2) return null;
  const p = new URLSearchParams(hashStr.slice(1));
  const mode = p.get('mode');
  const hasAny = ['mode', 'price', 'ltv', 'agency', 'manual', 'house', 'land', 'decl', 'escrow', 'scrt', 'scrm', 'certs', 'bank', 'ins', 'other']
    .some(k => p.has(k));
  if (!hasAny) return null;
  const preset = Object.hasOwn(PRESETS, mode) ? PRESETS[mode] : PRESETS.resale;
  const patch = {
    mode: Object.hasOwn(PRESETS, mode) ? mode : DEFAULT_STATE.mode,
    priceWan: p.get('price') ?? DEFAULT_STATE.priceWan,
    ltvPct: p.get('ltv') ?? DEFAULT_STATE.ltvPct,
    agencyPct: p.get('agency') ?? preset.agencyPct,
    manualAssessed: p.get('manual') === '1',
    houseWan: p.get('house'),
    landWan: p.get('land'),
    declaredLandWan: p.get('decl'),
    escrowEnabled: p.has('escrow') ? p.get('escrow') !== '0' : preset.escrowEnabled,
    scrivenerTransferNtd: p.get('scrt') ?? DEFAULT_STATE.scrivenerTransferNtd,
    scrivenerMortgageNtd: p.get('scrm') ?? DEFAULT_STATE.scrivenerMortgageNtd,
    certCount: p.get('certs') ?? DEFAULT_STATE.certCount,
    bankFeeNtd: p.get('bank') ?? DEFAULT_STATE.bankFeeNtd,
    insuranceNtd: p.get('ins') ?? DEFAULT_STATE.insuranceNtd,
    otherNtd: p.get('other') ?? 0
  };
  return sanitizeState(patch);
}

if (typeof module !== 'undefined') {
  module.exports = {
    PRESETS,
    DEFAULT_STATE,
    estimateAssessedFromPrice,
    sanitizeState,
    calculateClosing,
    encodeStateHash,
    parseStateHash
  };
}
