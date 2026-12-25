# AGENTS.md

Guidance for coding and research agents working in `fnb-business-analyze`.

## Overview

`fnb-business-analyze` is a bottom-up Vietnamese F&B business and financial research repository. It combines:
- **Reconciled 3-statement case studies** grounded in public receipts, VAT e-invoices, investor disclosures, and field proxies (`case-study/`).
- **Mobile-first interactive Visual Essays** modeled on *The Pudding* (zero build step, vanilla HTML/CSS/JS, served directly via GitHub Pages).
- **Ontology-first Knowledge Packs** covering F&B accounting standards, disclaimers, TL;DR synthesis, and mobile-first UI/UX (`knowledge/`).
- **A 6-stage agent pipeline** enforced by workspace skills and automated validators (`.agents/skills/`).

## Repository Layout

```text
fnb-business-analyze/
├── AGENTS.md
├── README.md
├── case-study/
│   ├── _design-system/                   # Shared visual essay DS (tokens.css, essay.css, ontology/, scripts/)
│   ├── _standards/
│   │   └── illustration-style-guide.md   # Locked house style + Rule 0 (Brand Visual DNA Gate)
│   ├── every-half/                       # Case study (includes service-blueprint/ & 04-roastery-sourcing-and-cx-revenue-model.md)
│   └── highlands-coffee/                 # Case study (standard Stage 1–6 artifact layout)
├── knowledge/
│   ├── fnb-business-finance/             # USAR, Starbucks US GAAP, Circular 99/2025/TT-BTC
│   ├── disclaimers/                      # Legal, linguistic, and UX disclaimer frameworks
│   ├── tldr-fnb-case-study/              # TL;DR frameworks for F&B case studies
│   ├── web-ui-ux-mobile-first/           # Mobile-first UX, WCAG 2.2, CWV, mobile visual essays
│   └── *.ontology.proposal.yaml          # Pack & content ontology proposals
└── .agents/skills/                       # 7 workspace skills (orchestrator + Stages 1–6)
```

Standard per-case-study files inside `case-study/<slug>/`:
- `00-business-profile.md` (Stage 1)
- `01-demand-receipt-forensics.md` (Stage 2)
- `01-monthly-financial-statements.md`, `02-bottom-up-workings-and-assumptions.md`, `03-source-register-and-evidence-audit.md`, `data/*.csv` (Stage 3)
- `brand-visual-dna.md`, `assets/*.jpg` (Stage 4)
- `04-essay-script.md` (Stage 5)
- `index.html`, `styles.css`, `app.js`, `README.md` (Stage 6)
- `contracts/stage{1..6}-*.json` and `<slug>.pipeline-run.json`

## Environment & External Dependencies

- **Node.js** — runs orchestrator scaffolding and `.mjs` validators (Stages 1, 2, 4, and chained HG-12).
- **Python 3** — runs local HTTP preview server and `.py` validators (Stages 3, 5, 6).
- **Playwright (Python)** — required for Stage 6 QA (`verify_web_qa.py`) and visual screenshot capture.
- **Composed external skills/scripts** referenced by the workspace skills (do not duplicate their rules):
  - `design-os-vietnamese` (`https://github.com/jangtrinh/design-os-vietnamese`, installed at `~/.gemini/config/plugins/design-os-vietnamese/` or pointed via `DESIGN_OS_VN_VALIDATOR`; `verify_essay_copy.py` resolves `validate_copy.py` dynamically).
  - `product-designer` (`~/.gemini/config/skills/product-designer/SKILL.md`).

## 6-Stage Case Study Pipeline

Entry point: `.agents/skills/fnb-case-study-orchestrator/SKILL.md`.
Modes: `full_staged` (default, Stages 1–6), `analysis_only` (stops after Stage 3 / `HUM-03`), `resume_stage` (localized re-run from a chosen stage).

Every stage is governed by 3 gate tiers:
- **Human Soft Gates (`HUM-01`..`HUM-06`)** — pause after each stage and present a concise summary + links/images for approval. Only skip when the user explicitly requests `auto_approved` (`--auto-approve`).
- **Agent Medium Gates (`MG-01`..`MG-10`)** — self-checks, cross-source reconciliation, and `read_file` visual inspection recorded in each stage's JSON contract.
- **Executable Hard Gates (`HG-01`..`HG-12`)** — automated validators returning exit code `0`.

| Stage | Skill | Core Outputs | Hard Gate Validator | Human Gate |
| :---: | :--- | :--- | :--- | :---: |
| **1** | `fnb-business-intelligence` | `00-business-profile.md`, `contracts/stage1-profile.json` | `verify_stage1_profile.mjs` (`HG-02a`) | `HUM-01` |
| **2** | `fnb-forensic-demand-pricing` | `01-demand-receipt-forensics.md`, `contracts/stage2-demand.json` | `verify_stage2_demand.mjs` (`HG-02b`) | `HUM-02` |
| **3** | `fnb-bottom-up-financial-model` | Financial statements, workings, source register, 3 `data/*.csv`, `contracts/stage3-finance.json` | `verify_financial_model.py` (`HG-03`, `HG-04`) | `HUM-03` |
| **4** | `fnb-brand-visual-dna-art` | `brand-visual-dna.md`, 3× 16:9 `assets/*.jpg`, `contracts/stage4-art.json` | `verify_brand_art.mjs --check-files` (`HG-05`) | `HUM-04` |
| **5** | `fnb-visual-essay-copy-structure` | `04-essay-script.md`, `contracts/stage5-copy.json` | `verify_essay_copy.py` (`HG-06`) | `HUM-05` |
| **6** | `fnb-visual-essay-web-qa` | `index.html`, `styles.css`, `app.js`, `README.md`, `contracts/stage6-web-qa.json` | `verify_web_qa.py` (`HG-07..11`) | `HUM-06` |

## Common Commands

### Local preview
```sh
python3 -m http.server 8000
```
- `http://localhost:8000/case-study/every-half/`
- `http://localhost:8000/case-study/highlands-coffee/`
- `http://localhost:8000/case-study/every-half/service-blueprint/every-half-cx-blueprint.html`

### Validate input & scaffold a new case study
```sh
node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
  --check-input --slug "<slug>" --brand "<Brand Name>" --mode full_staged --approval human_gate

node .agents/skills/fnb-case-study-orchestrator/scripts/init_fnb_case_study.mjs \
  --dir "case-study/<slug>" --slug "<slug>" --brand "<Brand Name>"
```
`--slug` must match `^[a-z0-9-]+$`.

### Run stage validators
```sh
node .agents/skills/fnb-business-intelligence/scripts/verify_stage1_profile.mjs --project-dir "case-study/<slug>"
node .agents/skills/fnb-forensic-demand-pricing/scripts/verify_stage2_demand.mjs --project-dir "case-study/<slug>"
python3 .agents/skills/fnb-bottom-up-financial-model/scripts/verify_financial_model.py --project-dir "case-study/<slug>"
node .agents/skills/fnb-brand-visual-dna-art/scripts/verify_brand_art.mjs --project-dir "case-study/<slug>" --check-files
python3 .agents/skills/fnb-visual-essay-copy-structure/scripts/verify_essay_copy.py --project-dir "case-study/<slug>"
python3 .agents/skills/fnb-visual-essay-web-qa/scripts/verify_web_qa.py --project-dir "case-study/<slug>"
python3 case-study/_design-system/scripts/verify_design_system.py --slug "<slug>"
python3 case-study/_design-system/scripts/query_design_system.py "<keyword>"
```
To capture `MG-10` QA screenshots before writing `contracts/stage6-web-qa.json`, pass `--capture-screenshots <scratch-dir> --skip-contract` to `verify_web_qa.py`. Keep scratch screenshots outside the repo.

### Run chained orchestrator gate (`HG-12`) & negative test suite
```sh
node .agents/skills/fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs \
  --run-manifest "case-study/<slug>/<slug>.pipeline-run.json"
python3 .agents/skills/fnb-case-study-orchestrator/scripts/test_gates_negative.py
```
Requires `contractVersion: "1.0.0"`, relative `projectDir` (no `/Users/...`), `illustrationStyle: "japanese-ink-warm-watercolor"`, all required stages `"completed"`, all downstream validators exiting `0` (run by default), `handoffReadiness.readyToPublish: true`, empty `blockingReasons`, and strict `HUM-*` provenance (`approvalMode: "human_gate"`, strictly `"approved"` with `approvedBy`, valid DAG timestamps allowing Stage 4 & 5 in parallel after Stage 3, and matching SHA-256 `artifactHashes`). `auto_approved` is draft-only (`readyToPublish: false`).

## Non-Negotiable Rules

### 1. Evidence & Research Integrity
- Tag every material financial figure with **`[T1: Fact]`** (primary/verifiable evidence), **`[T2: Proxy]`** (local market benchmarks), or **`[T3: Assumption]`** (modeling assumptions requiring Channel Check).
- Log cross-source discrepancies (e.g. old press store count vs official Locations page, target vs actuals) in a **Corrections Log** (`MG-01`).
- Never invent internal financials, guess blurred receipt digits, or treat corporate VAT bulk orders (e.g. 5–10 drinks) as retail AOV.
- Cite web domains as directly verified only when backed by `BROWSER_HOST_FACTS`. Never bypass logins, paywalls, or CAPTCHAs.

### 2. Accounting Rigor
- Reference `knowledge/fnb-business-finance/fnb-monthly-pnl-structure.md` for P&L structure (Starbucks US GAAP consolidated P&L, USAR store-level unit economics, Circular 99/2025/TT-BTC balance sheet).
- Always convert Gross → Net Sales (`Gross / (1 + VAT%) × (1 - Discount%)`).
- Always apply Total Loaded Labor `>= 1.25×` gross salary (`~1.30×` Vietnam standard: 21.5% employer social insurance + 8.33% 13th-month accrual); `HG-04` fails below `1.25×`.
- Keep Balance Sheet reconciled (`Assets === Liabilities + Equity`), variant totals matching consolidated retail P&L, and every number in `index.html` / `app.js` matching Stage 3 CSVs 1-to-1.

### 3. Visual DNA & Art (Rule 0)
- **Before generating any image**, read `case-study/_standards/illustration-style-guide.md` and create `brand-visual-dna.md` from official brand guidelines, live website CSS, and real store/product/uniform photos (separate deployed reality from student concepts).
- **Brand DNA boundary (`R-002`):** Use `brand-visual-dna.md` **solely** for generating watercolor illustrations; **never** pull brand HEX colors into web UI CSS/JS.
- Lock house style to **Japanese Ink & Warm Watercolor** (`japanese-ink-warm-watercolor`): soft organic fade into `#F9F9F9`, no hard rectangular borders, rendered in web CSS with `mix-blend-mode: multiply`.
- **Hard negative rules:** zero text, letters, numbers, brand logos, signage lettering, or watermarks in AI images; no generic stock or photorealistic 3D.
- Optimize `16:9` assets into `assets/` (`1280×720`, `<= 500 KB/image` per Stage 4 check; target `< 180 KB` for Hero/`og:image` per the style guide).
- Always inspect every generated image pixel-by-pixel with `read_file` (`MG-07`) before advancing.

### 4. Vietnamese Copy & Disclosures
- Follow `design-os-vietnamese` (`long-form-and-voice-over.md`, `vn-design-system-ux`) and Stage 5's 4-Act, 10-Step *The Pudding* structure.
- Use calm, concrete prose: no hype/superlatives (*"thần kỳ"*, *"cú lừa"*, *"luật thép"*, *"số 1"*, *"khủng"*), no translationese passives, no mid-sentence em-dashes (`PLAIN006`).
- `verify_essay_copy.py` must pass with **`0 errors`**, **`0 PLAIN006`**, and **`0 PLAIN007`**.
- Reference `knowledge/disclaimers/` for research disclaimers and keep AI illustration disclosure explicit inside `#method`.

### 5. Web & Mobile QA
- Static vanilla HTML/CSS/JS only (zero build step), linked directly to `../_design-system/tokens.css` and `../_design-system/essay.css` (`#f9f9f9` warm-paper canvas, Navy `#000080` accent, **Inter only** — `√φ` 4px scale with heading `-0.04em`, body/caption/numbers `0em`, `tabular-nums`, `R-011`).
- **Single-source ontology (`R-001..R-010`):** Query `case-study/_design-system/scripts/query_design_system.py` before building UI; put essay-specific chart layout inside `local.css` (`R-007`, `0` hex, `0` `@media px`, `0` raw `font-size`); **never** put thick colored accent bars on a single edge (`top`/`bottom`/`left`/`right`) of any card, box, or pill (`R-010`).
- **Required slots (`R-003`, `R-004`):** `#progress-bar` -> sticky `header.masthead` containing `details.toc-menu` ("Mục lục" dropdown on mobile) + `nav.chapter-nav` -> `.hero` -> `#tldr` -> `#disclaimer` -> `main` acts -> `#method` (with AI illustration disclosure) -> `footer.site-footer`.
- **Verification:** Pass both `verify_design_system.py` (`DS-R01..14`, `0` failures) and `verify_web_qa.py` (`HG-07..11`), and inspect against `case-study/_design-system/ontology/rubric-v1.md` in a clean Checker session.
- **Zero raw Unicode emojis** in `index.html`, `styles.css`, or `app.js` — use inline monochrome SVG icons only (`HG-07`).
- Include `<meta property="og:image" content="assets/hero-<slug>.jpg">` pointing to an existing local asset and AI illustration disclosure inside `#method` (`HG-08`).
- Require `0` `pageerror`, `0` `console.error`, 100% loaded `<img>` at `1440×900` (`HG-09`), zero horizontal overflow (`scrollWidth <= innerWidth`) at `390×844` and `360×740` (`HG-10`), and passing interactive smoke tests (`HG-11`). No scrolljacking and no bare `100vh` traps on mobile.
- Inspect Desktop (`1440×900`) and Mobile (`390×844`) Playwright screenshots via `read_file` (`MG-10`) before declaring Stage 6 complete.

### 6. Knowledge Packs (`knowledge/`)
- Each pack follows an ontology-first layout: `pack.json`, `ontology.yaml`, `index.json`, `sources/`, `claims/`, `entities/`, synthesized topic `.md` files, `_actions/`, `_evidence/`, and `_templates/`.
- Keep synthesized claims grounded in frozen/quoted files under `sources/`. When adding or changing knowledge packs, update root `README.md` if public navigation changes.

## Git & Publishing Hygiene

- Remote: `https://github.com/QuangHo0911/fnb-business-analyze.git` (branch `main`, GitHub Pages).
- Never commit or push without explicit user instruction.
- Never set `handoffReadiness.readyToPublish: true` while any Hard Gate fails or `blockingReasons` is non-empty.
- Do not commit `.DS_Store`, temporary QA screenshots, or scratch scripts.
