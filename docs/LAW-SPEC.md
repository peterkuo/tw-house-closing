# LAW-SPEC: Taiwan Real Estate Closing Costs (Deed Tax, Stamp Tax, Land Reg & Brokerage) (`tw-house-closing`)

## 1. Metadata & Effective Window
- **App Slug**: `tw-house-closing`
- **Jurisdiction**: Taiwan (TW — Ministry of Finance & Ministry of the Interior)
- **Statute / Scheme**: Deed Tax Act (契稅條例 6% on Assessed Building Value), Stamp Tax Act (印花稅法 0.1% on Official Contract Value), Land Act (地政規費 0.1%), & Real Estate Broking Management Act (仲介費買賣合計上限 6%)
- **Active Law Window**: `2020-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: TWD (NT$); rounded to nearest whole dollar (`round0` / `floor` per tax rule).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Ministry of Finance Taiwan (財政部賦稅署) | 契稅條例（買賣契稅6%按房屋評定標準價格）及印花稅法（不動產買賣契據千分之一） | https://www.etax.nat.gov.tw/ |
| S2 | Ministry of the Interior (內政部地政司) | 不動產經紀業報酬計收標準（買賣雙方合計上限6%）及土地登記規費千分之一 | https://www.land.moi.gov.tw/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `buildingAssessedValueTwd` | number | `>= 0` | `1000000` | Government-assessed building value (房屋評定標準價格), NOT market price. |
| `landAnnouncedValueTwd` | number | `>= 0` | `3000000` | Government-announced current land value (土地公告現值) for official deed stamp tax. |
| `contractPriceTwd` | number | `> 0` | `15000000` | Actual market transaction price for brokerage fee cap. |
| `mortgageAmountTwd` | number | `>= 0` | `10000000` | Bank mortgage principal (registration base = `1.2 × mortgageAmountTwd`). |
| `buyerBrokerPct` | number | `0..6` | `2.0` | Buyer brokerage fee % (statutory combined buyer+seller cap is `6%`; typical market split buyer `<=2%`, seller `<=4%`). |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Deed Tax (買賣契稅, Buyer, S1)**: **`6%`** of `buildingAssessedValueTwd` ONLY (land is exempt from deed tax).
2. **Stamp Tax (印花稅, Buyer, S1)**: **`0.1%`** (`0.001`) of `(landAnnouncedValueTwd + buildingAssessedValueTwd)` floored to whole TWD (`FLOOR`).
3. **Mortgage Registration Fee (抵押權設定規費, S2)**: **`0.1%`** of `(mortgageAmountTwd × 1.2)`.
4. **Brokerage Cap (S2)**: Combined buyer + seller brokerage fee cannot exceed **`6%`** of `contractPriceTwd`.

### 3.3 Exact Calculation Algorithm
```text
deedTaxTwd = round0(buildingAssessedValueTwd * 0.06)
stampTaxTwd = floor((landAnnouncedValueTwd + buildingAssessedValueTwd) * 0.001)
mortgageRegFeeTwd = round0(mortgageAmountTwd * 1.2 * 0.001)
buyerBrokerFeeTwd = round0(contractPriceTwd * (buyerBrokerPct / 100))
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Building assessed NT$1,000,000 -> Deed Tax 6% = NT$60,000)**: `buildingAssessedValueTwd=1000000, deedTaxTwd=60000` (S1).
2. **Case 2 (Land NT$3M + Building NT$1M = NT$4M -> Stamp Tax 0.1% = NT$4,000)**: `landAnnouncedValueTwd=3000000, buildingAssessedValueTwd=1000000, stampTaxTwd=4000` (S1).
3. **Case 3 (Mortgage NT$10,000,000 -> 1.2× = NT$12M × 0.1% = NT$12,000 reg fee)**: `mortgageAmountTwd=10000000, mortgageRegFeeTwd=12000` (S2).
4. **Case 4 (Contract NT$15,000,000, buyer 2% -> NT$300,000; statutory 6% cap = NT$900,000)**: `contractPriceTwd=15000000, buyerBrokerPct=2, buyerBrokerFeeTwd=300000, maxCombinedCapTwd=900000` (S2).
5. **Case 5 (Building NT$500k + Land NT$1.5M -> Deed Tax 30k + Stamp Tax 2k = NT$32,000)**: `buildingAssessedValueTwd=500000, landAnnouncedValueTwd=1500000, deedTaxTwd=30000, stampTaxTwd=2000` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Taiwan 2026 real estate closing taxes (6% deed tax on building value, 0.1% stamp tax, 0.1% mortgage reg on 1.2× loan, 6% brokerage cap) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T1-B14 | `implementation-bug` | Runtime `calculator.js:120` rounds stamp tax with `Math.round` instead of statutory `Math.floor`; kept as DRAFT (LOW priority). | S1, S2 |
| 2027-01-01 | T3-LOW #50 Remediation | `verified-enacted-in-force` | Upgraded `tw-house-closing` to `calculator-kit v1.2` (`1.1.0-shell`) backed by exact BigInt `descriptor.json` (`v004`); fixed `stampTaxTwd` to statutory `FLOOR` rounding (verified on non-1,000-multiple counterexamples O06–O10); verified 34 independent hand-calculated Oracles across `calc.js` and native descriptor engine; promoted to `R0-VERIFIED`. | S1, S2 |
