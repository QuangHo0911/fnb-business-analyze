#!/usr/bin/env node
/**
 * Stage 2 Hard Gate Validator (HG-02b — Forensic Demand & Receipt Pricing).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSchema } from '../../fnb-case-study-orchestrator/scripts/lib/schema_check.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.resolve(SCRIPT_DIR, '../resources/stage2-demand-contract.json');

function isGenericUrlForT1(rawUrl) {
  try {
    const u = new URL(rawUrl);
    const p = u.pathname.replace(/\/+$/, '').toLowerCase();
    const q = u.search.toLowerCase();
    const host = u.hostname.toLowerCase();
    if (!p || p === '') return 'bare homepage URL';
    if (q.includes('q=') || q.includes('query=') || q.includes('keyword=')) return 'search-query URL';
    if (p.includes('/search') || p.endsWith('/product') || p.endsWith('/products') || p.includes('he-thong-cua-hang') || p.endsWith('/location') || p.endsWith('/stores')) {
      return 'catalog/locator/search URL';
    }
    if ((host.includes('maps.google.') || (host.includes('google.') && p.startsWith('/maps'))) && !p.includes('/place/')) {
      return 'generic Google Maps URL';
    }
    return null;
  } catch {
    return 'invalid URL';
  }
}

let projectDir = '';
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === '--project-dir' && process.argv[i + 1]) {
    projectDir = path.resolve(process.argv[++i]);
  }
}
if (!projectDir) {
  console.error('Usage: node verify_stage2_demand.mjs --project-dir <dir>');
  process.exit(1);
}

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(`[HG-02b/Stage2] ${msg}`); };

const mdPath = path.join(projectDir, '01-demand-receipt-forensics.md');
const altMdPath = path.join(projectDir, '02-bottom-up-workings-and-assumptions.md');
const chosenMd = fs.existsSync(mdPath) ? mdPath : (fs.existsSync(altMdPath) ? altMdPath : null);
const jsonPath = path.join(projectDir, 'contracts/stage2-demand.json');

check(Boolean(chosenMd), `Missing ${mdPath} (or consolidated 02-bottom-up-workings-and-assumptions.md)`);
if (chosenMd) {
  const content = fs.readFileSync(chosenMd, 'utf8').trim();
  check(content.length >= 200, `${path.basename(chosenMd)} is too short or empty (${content.length} chars < 200 min).`);
}

check(fs.existsSync(jsonPath), `Missing ${jsonPath}`);
if (fs.existsSync(jsonPath)) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  } catch (err) {
    check(false, `Invalid JSON in ${jsonPath}: ${err.message}`);
  }
  if (data) {
    const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
    for (const sErr of validateSchema(data, schema)) {
      check(false, `Schema: ${sErr}`);
    }
    for (const r of (data.verifiedReceipts || [])) {
      if (r.evidenceTier === 'T1' && typeof r.sourceUrl === 'string') {
        const genericReason = isGenericUrlForT1(r.sourceUrl);
        check(
          genericReason === null,
          `Receipt "${r.id || r.branch}" tagged "T1" uses ${genericReason}: ${r.sourceUrl}. Downgrade to T2/T3 or link a primary document URL.`
        );
      }
    }
    for (const v of (data.variantDemand || [])) {
      check(
        v.netAovVnd > 0 && v.ordersPerActiveDay > 0 && v.activeDaysPerMonth > 0 && v.monthlyNetSalesMVnd > 0,
        `Invalid non-positive demand values in variant ${v.variantId}.`
      );
      if (v.monthlyNetSalesMVnd > 0) {
        const impliedM = (v.netAovVnd * v.ordersPerActiveDay * v.activeDaysPerMonth) / 1e6;
        const relDiff = Math.abs(impliedM - v.monthlyNetSalesMVnd) / v.monthlyNetSalesMVnd;
        check(
          relDiff <= 0.15,
          `Variant ${v.variantId}: implied monthly sales (${impliedM.toFixed(1)}M) diverges >15% from declared monthlyNetSalesMVnd (${v.monthlyNetSalesMVnd}M).`
        );
      }
    }
    check(data.mediumGateMG02Passed === true, 'Medium Gate MG-02 (receipt-to-ops sanity & B2B AOV separation) must be true.');
  }
}

if (errors.length) {
  console.error('STAGE 2 HARD GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('STAGE 2 HARD GATE PASS (HG-02b · MG-02, schema & T1 URL check verified).');
