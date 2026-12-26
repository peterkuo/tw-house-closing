# Taiwan Home Closing Cost (`tw-house-closing`)

An offline-ready static calculator that itemizes Taiwan home-buying closing cashflow beyond the down payment: **deed tax (契稅)**, **stamp duty (印花稅)**, **agency fee (仲介費)**, **scrivener & escrow fees (代書費與履約保證)**, **land registration fees (地政登記規費)**, and **mortgage setup & bank fees (房貸設定與開辦費)**.

> **Region Scope:** Class (A) region-locked utility for **Taiwan (`TW`)** real estate rules (`data-region="TW"`). UI supports Traditional Chinese (`zh-TW`) and English (`en`); all other browser languages safely fall back to English.

## Statutory Basis & Disclaimer (2026)

- **Deed Tax (契稅條例 Art. 3):** 6% of official assessed house value (default auto-estimated at 15% of purchase price; editable manually).
- **Stamp Duty (印花稅法 Art. 5 & 7):** 0.1% of public deed value (`assessed house + assessed land`).
- **Land Registration & Mortgage Setup (土地法 Art. 65 & 76):** 0.1% of `declared land + assessed house` plus NT$80 per certificate; mortgage registration is 0.1% of `1.2 × loan amount` plus NT$80.
- **Agency Fee:** Buyer rate preset options (`0%`, `1%`, `2%`) within Ministry of the Interior guidelines.
- **Disclaimer:** 100% local calculation with zero uploads. Estimates are for personal reference only and do not constitute formal legal or tax advice.

## Page Views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/tw-house-closing/`. The request excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and Offline Use

Browser tabs check for a new release on open or reload. An installed app keeps a separate copy and updates via **? → Check for updates and install**.

Press `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file `tw-house-closing.html` (`offline.html`) that continues working offline indefinitely.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Public directory listing labels (`tools/directory-names.json`) are populated for all 18 languages.

## Author and License

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
