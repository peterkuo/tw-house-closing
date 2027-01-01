'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "tw-house-closing",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "C"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "TW",
    "jurisdiction": "Taiwan",
    "taxYear": 2026,
    "effectiveFrom": "2020-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Ministry of Finance (財政部賦稅署) & Ministry of the Interior (內政部地政司) — Deed Tax Act (契稅條例 6%), Stamp Tax Act (印花稅法 0.1% floor), Land Act (土地法規費 0.1%), & Real Estate Broking Management Act (仲介費買賣合計上限 6%)",
    "officialUrl": "https://www.etax.nat.gov.tw/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Taipei",
    "sources": [
      "Ministry of Finance Taiwan (財政部賦稅署) — 契稅條例（買賣契稅 6% 按房屋評定標準價格）及印花稅法（不動產買賣契據千分之一無條件捨去）: https://www.etax.nat.gov.tw/",
      "Ministry of the Interior (內政部地政司) — 不動產經紀業報酬計收標準（買賣雙方合計上限 6%）及土地登記規費千分之一（土地法第 65、76 條）: https://www.land.moi.gov.tw/"
    ],
    "exclusions": [
      "Excludes seller-side Land Value Increment Tax (土地增值稅) and House & Land Tax 2.0 (房地合一稅 2.0), as well as developer utility/gas pipe fees and HOA advance deposits unless entered in Other Closing Fees.",
      "Does not compute local property tax (房屋稅) or land value tax (地價稅) daily proration automatically; enter agreed proration in Other Closing Fees if applicable."
    ],
    "assumptions": [
      "All TWD amounts are computed in exact BigInt whole New Taiwan Dollars (moneyDigits = 0); Stamp Tax uses statutory FLOOR (無條件捨去至整數元) per Stamp Tax Act practice, while Deed Tax, Registration Fees, and Brokerage Fees use HALF_UP integer TWD.",
      "Buyer brokerage percentage is stored to 2 decimal places (scale = 2, 0.00%–6.00%) within the statutory 6% combined buyer+seller cap."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "tw-mof-moi-house-closing-2026",
      "from": "2020-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "tw2026"
    }
  ],
  "format": {
    "currency": "TWD",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "contractPriceTwd",
      "type": "money",
      "min": "1",
      "max": "500000000",
      "default": "15000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "buildingAssessedValueTwd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "1000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "landAnnouncedValueTwd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "3000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "mortgageAmountTwd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "10000000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "buyerBrokerPct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "600",
      "default": "2",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "declaredLandValueTwd",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "750000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "titleCertCount",
      "type": "integer",
      "min": "0",
      "max": "20",
      "default": "2",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "escrowEnabled",
      "type": "boolean",
      "default": "true",
      "privacy": "private",
      "required": true
    },
    {
      "id": "scrivenerFeeTwd",
      "type": "money",
      "min": "0",
      "max": "500000",
      "default": "19000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "bankAndInsuranceFeeTwd",
      "type": "money",
      "min": "0",
      "max": "500000",
      "default": "7500",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "otherClosingFeeTwd",
      "type": "money",
      "min": "0",
      "max": "5000000",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "tw2026": {
      "zero": "0",
      "one": "1",
      "three": "3",
      "six": "6",
      "ten": "10",
      "twelve": "12",
      "certFeePerSheet": "80",
      "hundred": "100",
      "thousand": "1000",
      "tenThousand": "10000"
    }
  },
  "nodes": [
    {
      "id": "guardContractPrice",
      "op": "round.clamp",
      "args": [
        "$in.contractPriceTwd"
      ],
      "hardMin": "1",
      "hardMax": "500000000",
      "errorField": "contractPriceTwd"
    },
    {
      "id": "guardBuildingAssessed",
      "op": "round.clamp",
      "args": [
        "$in.buildingAssessedValueTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "buildingAssessedValueTwd"
    },
    {
      "id": "guardLandAnnounced",
      "op": "round.clamp",
      "args": [
        "$in.landAnnouncedValueTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "landAnnouncedValueTwd"
    },
    {
      "id": "guardMortgageAmount",
      "op": "round.clamp",
      "args": [
        "$in.mortgageAmountTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "mortgageAmountTwd"
    },
    {
      "id": "guardBuyerBrokerPct",
      "op": "round.clamp",
      "args": [
        "$in.buyerBrokerPct"
      ],
      "hardMin": "0",
      "hardMax": "600",
      "errorField": "buyerBrokerPct"
    },
    {
      "id": "guardDeclaredLand",
      "op": "round.clamp",
      "args": [
        "$in.declaredLandValueTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000000",
      "errorField": "declaredLandValueTwd"
    },
    {
      "id": "guardTitleCertCount",
      "op": "round.clamp",
      "args": [
        "$in.titleCertCount"
      ],
      "hardMin": "0",
      "hardMax": "20",
      "errorField": "titleCertCount"
    },
    {
      "id": "guardScrivenerFee",
      "op": "round.clamp",
      "args": [
        "$in.scrivenerFeeTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000",
      "errorField": "scrivenerFeeTwd"
    },
    {
      "id": "guardBankAndInsFee",
      "op": "round.clamp",
      "args": [
        "$in.bankAndInsuranceFeeTwd"
      ],
      "hardMin": "0",
      "hardMax": "500000",
      "errorField": "bankAndInsuranceFeeTwd"
    },
    {
      "id": "guardOtherClosingFee",
      "op": "round.clamp",
      "args": [
        "$in.otherClosingFeeTwd"
      ],
      "hardMin": "0",
      "hardMax": "5000000",
      "errorField": "otherClosingFeeTwd"
    },
    {
      "id": "deedTaxTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.buildingAssessedValueTwd",
        "$p.six",
        "$p.hundred"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardBuildingAssessed"
      ]
    },
    {
      "id": "publicDeedValueTwd",
      "op": "math.add",
      "args": [
        "$in.landAnnouncedValueTwd",
        "$in.buildingAssessedValueTwd"
      ],
      "requires": [
        "$n.guardLandAnnounced",
        "$n.guardBuildingAssessed"
      ]
    },
    {
      "id": "stampTaxTwd",
      "op": "math.mulDivRound",
      "args": [
        "$n.publicDeedValueTwd",
        "$p.one",
        "$p.thousand"
      ],
      "rounding": "FLOOR"
    },
    {
      "id": "hasMortgage",
      "op": "logic.gt",
      "args": [
        "$in.mortgageAmountTwd",
        "$p.zero"
      ],
      "requires": [
        "$n.guardMortgageAmount"
      ]
    },
    {
      "id": "mortgageRegBaseTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.mortgageAmountTwd",
        "$p.twelve",
        "$p.ten"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardMortgageAmount"
      ]
    },
    {
      "id": "mortgageRegFeeTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.mortgageAmountTwd",
        "$p.twelve",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardMortgageAmount"
      ]
    },
    {
      "id": "buyerBrokerFeeTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.contractPriceTwd",
        "$in.buyerBrokerPct",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardContractPrice",
        "$n.guardBuyerBrokerPct"
      ]
    },
    {
      "id": "maxCombinedCapTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.contractPriceTwd",
        "$p.six",
        "$p.hundred"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardContractPrice"
      ]
    },
    {
      "id": "transferRegBaseTwd",
      "op": "math.add",
      "args": [
        "$in.declaredLandValueTwd",
        "$in.buildingAssessedValueTwd"
      ],
      "requires": [
        "$n.guardDeclaredLand",
        "$n.guardBuildingAssessed"
      ]
    },
    {
      "id": "transferRegFeeTwd",
      "op": "math.mulDivRound",
      "args": [
        "$n.transferRegBaseTwd",
        "$p.one",
        "$p.thousand"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "titleCertFeeTwd",
      "op": "math.mul",
      "args": [
        "$in.titleCertCount",
        "$p.certFeePerSheet"
      ],
      "requires": [
        "$n.guardTitleCertCount"
      ]
    },
    {
      "id": "landRegTotalTwd",
      "op": "math.add",
      "args": [
        "$n.transferRegFeeTwd",
        "$n.titleCertFeeTwd"
      ]
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "certFeeVal",
      "op": "math.add",
      "args": [
        "$p.certFeePerSheet",
        "$p.zero"
      ]
    },
    {
      "id": "mortgageCertFeeTwd",
      "op": "logic.if",
      "args": [
        "$n.hasMortgage",
        "$n.certFeeVal",
        "$n.zeroVal"
      ]
    },
    {
      "id": "bankAndInsAppliedTwd",
      "op": "logic.if",
      "args": [
        "$n.hasMortgage",
        "$in.bankAndInsuranceFeeTwd",
        "$n.zeroVal"
      ],
      "requires": [
        "$n.guardBankAndInsFee"
      ]
    },
    {
      "id": "mortgageSetupTotalTwd",
      "op": "agg.sum",
      "args": [
        "$n.mortgageRegFeeTwd",
        "$n.mortgageCertFeeTwd",
        "$n.bankAndInsAppliedTwd"
      ]
    },
    {
      "id": "escrowRawTwd",
      "op": "math.mulDivRound",
      "args": [
        "$in.contractPriceTwd",
        "$p.three",
        "$p.tenThousand"
      ],
      "rounding": "HALF_UP",
      "requires": [
        "$n.guardContractPrice"
      ]
    },
    {
      "id": "escrowFeeTwd",
      "op": "logic.if",
      "args": [
        "$in.escrowEnabled",
        "$n.escrowRawTwd",
        "$n.zeroVal"
      ]
    },
    {
      "id": "statutoryTaxAndRegTwd",
      "op": "agg.sum",
      "args": [
        "$n.deedTaxTwd",
        "$n.stampTaxTwd",
        "$n.mortgageRegFeeTwd",
        "$n.landRegTotalTwd",
        "$n.mortgageCertFeeTwd"
      ]
    },
    {
      "id": "totalClosingCostTwd",
      "op": "agg.sum",
      "args": [
        "$n.deedTaxTwd",
        "$n.stampTaxTwd",
        "$n.buyerBrokerFeeTwd",
        "$n.landRegTotalTwd",
        "$n.mortgageSetupTotalTwd",
        "$n.escrowFeeTwd",
        "$in.scrivenerFeeTwd",
        "$in.otherClosingFeeTwd"
      ],
      "requires": [
        "$n.guardScrivenerFee",
        "$n.guardOtherClosingFee"
      ]
    },
    {
      "id": "downPaymentRawTwd",
      "op": "math.sub",
      "args": [
        "$in.contractPriceTwd",
        "$in.mortgageAmountTwd"
      ]
    },
    {
      "id": "downPaymentTwd",
      "op": "math.max",
      "args": [
        "$n.downPaymentRawTwd",
        "$p.zero"
      ]
    },
    {
      "id": "totalCashNeededTwd",
      "op": "math.add",
      "args": [
        "$n.downPaymentTwd",
        "$n.totalClosingCostTwd"
      ]
    },
    {
      "id": "closingCostRatioBps",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalClosingCostTwd",
        "$p.tenThousand",
        "$in.contractPriceTwd"
      ],
      "rounding": "HALF_UP"
    }
  ],
  "outputs": [
    {
      "id": "deedTaxTwd",
      "ref": "$n.deedTaxTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "publicDeedValueTwd",
      "ref": "$n.publicDeedValueTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "stampTaxTwd",
      "ref": "$n.stampTaxTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "hasMortgage",
      "ref": "$n.hasMortgage",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "mortgageRegBaseTwd",
      "ref": "$n.mortgageRegBaseTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "mortgageRegFeeTwd",
      "ref": "$n.mortgageRegFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "buyerBrokerFeeTwd",
      "ref": "$n.buyerBrokerFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "maxCombinedCapTwd",
      "ref": "$n.maxCombinedCapTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "transferRegFeeTwd",
      "ref": "$n.transferRegFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "titleCertFeeTwd",
      "ref": "$n.titleCertFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "landRegTotalTwd",
      "ref": "$n.landRegTotalTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "mortgageCertFeeTwd",
      "ref": "$n.mortgageCertFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "bankAndInsAppliedTwd",
      "ref": "$n.bankAndInsAppliedTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "mortgageSetupTotalTwd",
      "ref": "$n.mortgageSetupTotalTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "escrowFeeTwd",
      "ref": "$n.escrowFeeTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "statutoryTaxAndRegTwd",
      "ref": "$n.statutoryTaxAndRegTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalClosingCostTwd",
      "ref": "$n.totalClosingCostTwd",
      "type": "money",
      "primary": true
    },
    {
      "id": "downPaymentTwd",
      "ref": "$n.downPaymentTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalCashNeededTwd",
      "ref": "$n.totalCashNeededTwd",
      "type": "money",
      "primary": false
    },
    {
      "id": "closingCostRatioBps",
      "ref": "$n.closingCostRatioBps",
      "type": "integer",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
