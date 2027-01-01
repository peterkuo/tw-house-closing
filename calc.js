/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.twHouseClosingCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('tw-house-closing: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "tw-mof-moi-house-closing-2026",
    region: "TW",
    taxYear: 2026,
    effectiveFrom: "2020-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Ministry of Finance (財政部賦稅署) & Ministry of the Interior (內政部地政司) — Deed Tax Act (契稅條例 6%), Stamp Tax Act (印花稅法 0.1% floor), Land Act (土地法規費 0.1%), & Real Estate Broking Management Act (仲介費買賣合計上限 6%)",
    officialUrl: "https://www.etax.nat.gov.tw/",
    currency: "TWD",
    timeZone: "Asia/Taipei"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'tw-house-closing-state-v2',
    mirrorV2: 'tw-house-closing-mirror-v2',
    optIn: 'tw-house-closing-optin-v2',
    optInGen: 'tw-house-closing-optingen-v2',
    lang: 'tw-house-closing-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "contractPriceTwd": "15000000",
  "buildingAssessedValueTwd": "1000000",
  "landAnnouncedValueTwd": "3000000",
  "mortgageAmountTwd": "10000000",
  "buyerBrokerPct": "2",
  "declaredLandValueTwd": "750000",
  "titleCertCount": "2",
  "escrowEnabled": "true",
  "scrivenerFeeTwd": "19000",
  "bankAndInsuranceFeeTwd": "7500",
  "otherClosingFeeTwd": "0"
});

  const PRESETS = Object.freeze({
  "resale": {
    "contractPriceTwd": "15000000",
    "buildingAssessedValueTwd": "1000000",
    "landAnnouncedValueTwd": "3000000",
    "mortgageAmountTwd": "10000000",
    "buyerBrokerPct": "2",
    "declaredLandValueTwd": "750000",
    "titleCertCount": "2",
    "escrowEnabled": "true",
    "scrivenerFeeTwd": "19000",
    "bankAndInsuranceFeeTwd": "7500",
    "otherClosingFeeTwd": "0"
  },
  "presale": {
    "contractPriceTwd": "18000000",
    "buildingAssessedValueTwd": "1500000",
    "landAnnouncedValueTwd": "3500000",
    "mortgageAmountTwd": "14400000",
    "buyerBrokerPct": "0",
    "declaredLandValueTwd": "875000",
    "titleCertCount": "2",
    "escrowEnabled": "false",
    "scrivenerFeeTwd": "19000",
    "bankAndInsuranceFeeTwd": "7500",
    "otherClosingFeeTwd": "0"
  },
  "fsbo": {
    "contractPriceTwd": "12000000",
    "buildingAssessedValueTwd": "800000",
    "landAnnouncedValueTwd": "2400000",
    "mortgageAmountTwd": "9600000",
    "buyerBrokerPct": "0",
    "declaredLandValueTwd": "600000",
    "titleCertCount": "2",
    "escrowEnabled": "true",
    "scrivenerFeeTwd": "19000",
    "bankAndInsuranceFeeTwd": "7500",
    "otherClosingFeeTwd": "0"
  },
  "allCash": {
    "contractPriceTwd": "10000000",
    "buildingAssessedValueTwd": "700000",
    "landAnnouncedValueTwd": "2000000",
    "mortgageAmountTwd": "0",
    "buyerBrokerPct": "1",
    "declaredLandValueTwd": "500000",
    "titleCertCount": "2",
    "escrowEnabled": "true",
    "scrivenerFeeTwd": "14000",
    "bankAndInsuranceFeeTwd": "0",
    "otherClosingFeeTwd": "0"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeTwHouseClosing: evaluate,
    evaluateRuntimeWithDrafts
  });
});
