---
name: fnb-visual-essay-web-qa
description: Stage 6 of the F&B Case Study Visual Essay pipeline. Builds the mobile-first The Pudding-style static visual essay web bundle (index.html, styles.css, app.js) composing /product-designer and design-os-vietnamese, inspects Desktop and Mobile Playwright screenshots (MG-10), and enforces executable Hard Gates HG-07 through HG-11 (zero raw emojis, OG image & AI disclosure, zero JS/image errors, zero mobile overflow at 390px/360px, interactive smoke tests) before Soft Gate HUM-06.
---

# F&B Visual Essay Web Build & QA (`Stage 6`)

Turns the approved Stage 1–5 data, brand watercolor artwork, and Vietnamese essay script into a standalone, GitHub Pages-ready **The Pudding-style mobile-first visual essay** (`index.html`, `styles.css`, `app.js`), verified by headless Playwright across Desktop and Mobile viewports.

## Mandatory Composed Skills (DO NOT Duplicate Their Rules)

1. **`/product-designer`** (`/Users/apple/.gemini/config/skills/product-designer/SKILL.md`): Read before building UI, charts, scrollytelling cards, and micro-interactions.
2. **`vn-design-system-ux`** (`/Users/apple/.gemini/config/plugins/design-os-vietnamese/skills/vn-design-system-ux/SKILL.md`): Follow stacked-diacritic line-height gates and microcopy character caps.
3. **Shared Design System & Ontology (Mandatory — `R-001..R-010`):**
   - Link directly to `../_design-system/tokens.css` and `../_design-system/essay.css` (do **not** copy `styles.base.css`).
   - Query `python3 case-study/_design-system/scripts/query_design_system.py "<keyword>"` before coding components.
   - Read `case-study/_design-system/ontology/rubric-v1.md` (`min(C1..C4) >= 3`).
   - Put essay-specific chart layout inside `local.css` (`R-007`), reading chart colors from `--c-data-*` via `getComputedStyle` (`R-008`).

## Shared Visual Essay Design System (`case-study/_design-system/`)

- **Canvas & Accent:** `#f9f9f9` warm paper, `#171717` ink, `#ffffff` cards, `#fffcee` / `#d8ce78` Primary Document Card, single shared Navy accent **`#000080`** (`R-006`, never override with Stage 4 Brand DNA colors — `R-002`).
- **Typography (`R-011` supersedes `R-009`):**
  - **Inter only** (vietnamese subset; `JetBrains Mono` removed): `√φ` 4px scale (`12 / 16 / 20 / 24 / 32 / 40 / 52px`), headings `-0.04em`, body/caption/numbers `0em`, prose `line-height: 1.65`, UI `line-height: 1.50`. Enable `tabular-nums` on financial numbers, receipts, `[T1]/[T2]/[T3]` tags, and table headers.
- **Breakpoints (`R-005`):** Mobile-first default `< 40em`, tablet/2-col `@media (min-width: 40em)`, desktop scrollytelling `@media (min-width: 64em)` (`400px` `.text-column` + sticky `.viz-tile`).
- **Required Slots (`R-003`, `R-004`):** `#progress-bar` -> sticky `header.masthead` wrapping `details.toc-menu` ("Mục lục" dropdown on mobile) + `nav.chapter-nav` -> `.hero` -> `#tldr` -> `#disclaimer` -> `main` acts -> `#method` (AI disclosure) -> `footer.site-footer`.
- **Single-side Accent Bar Prohibition (`R-010`):** Never put a thick colored stripe (`>= 2px` border or `::before`/`::after` edge bar) on any single edge (`top`, `bottom`, `left`, `right`) of cards, boxes, pills, or step bodies.
- **Watercolor Paper Blend:** All Stage 4 watercolor editorial illustrations render with `mix-blend-mode: multiply` so `#f9f9f9` paper merges seamlessly without hard rectangular borders.
- **Interactive Modules (Vanilla JS, Zero Build Step):**
  - Sample Document Tabs + `(+)` expandable annotations (`.receipt-tab`, `.annot-btn`).
  - Mad-Libs inline `<select>` filter with `#fc5185` pulse ring (`.madlib-select`).
  - Semantic color-matched Sunburst / Donut + SVG Unit Chart with `.control-select` filters & `.scale-range` scenario slider.
- **Metadata & Disclosures:**
  - Include `<meta property="og:image" content="assets/hero-<slug>.jpg">` pointing to a verified local asset.
  - Include transparent AI illustration disclosure inside `#method` / Methodology section.

## DON'T Rules (Hard Prohibitions)

- **DON'T use raw Unicode emojis** (`☕`, `🚀`, `✅`, `📊`, `🔥`, etc.) anywhere in `index.html`, `styles.css`, or `app.js` — use crisp inline monochrome SVG icons only.
- **DON'T leave horizontal overflow on Mobile** (`390×844` or `360×740`) — hide long secondary masthead metadata under `@media (max-width: 600px)` if needed (`scrollWidth <= innerWidth` is mandatory).
- **DON'T invent numbers in `app.js` or HTML** — every figure must reconcile 1-to-1 with Stage 3 CSVs.
- **DON'T skip visual inspection (`MG-10`)** — always capture Desktop & Mobile screenshots via Playwright and inspect them with `read_file` before declaring Stage 6 ready.
- **DON'T commit or push to Git/GitHub Pages without explicit user instruction.**

## Outputs Required

1. `index.html`, `styles.css`, `app.js` in `<projectDir>/`
2. `contracts/stage6-web-qa.json` matching `resources/stage6-web-qa-contract.json`

## Quality Gates

### Medium Gate
- **MG-10 (Playwright Visual Inspection):** Capture Desktop (`1440×900`) and Mobile (`390×844`) screenshots (via `verify_web_qa.py --capture-screenshots <scratch-dir>`) and inspect them with `read_file` to verify paper blend, typography spacing, chart legibility, and zero visual overlap. Set `mediumGateMG10Passed: true` only after inspection.

### Hard Gates (`HG-07` through `HG-11`)
Run:
```sh
python3 case-study/_design-system/scripts/verify_design_system.py --slug "<slug>"
python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py \
  --project-dir "<projectDir>"
```
This script enforces:
- **HG-07:** Zero raw Unicode emojis across `index.html`, `styles.css`, `app.js`.
- **HG-08:** `og:image` points to an existing local image file AND `#method` contains transparent AI illustration disclosure.
- **HG-09:** Local HTTP Playwright load at `1440×900` with `0` `pageerror`, `0` `console.error`, and `100%` of `<img>` loaded (`complete && naturalWidth > 0`).
- **HG-10:** Zero horizontal overflow (`scrollWidth <= innerWidth`) at both `390×844` and `360×740`.
- **HG-11:** Interactive smoke test across `.receipt-tab`, `.annot-btn`, `.madlib-select`, `.control-select`, and `.scale-range` (when present) with `0` JS errors.

### Soft Gate (`HUM-06`)
Present the Desktop/Mobile QA verification summary, confirm `HG-07..HG-11` PASS, and ask the user for final approval (`HUM-06`) before running the Orchestrator's final `--verify-downstream` check (`HG-12`).
