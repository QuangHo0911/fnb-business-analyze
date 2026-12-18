#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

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
const check = (cond, msg) => { if (!cond) errors.push(`[HG-02/Stage2] ${msg}`); };

const mdPath = path.join(projectDir, '01-demand-receipt-forensics.md');
const altMdPath = path.join(projectDir, '02-bottom-up-workings-and-assumptions.md');
const jsonPath = path.join(projectDir, 'contracts/stage2-demand.json');

check(fs.existsSync(mdPath) || fs.existsSync(altMdPath), `Missing ${mdPath} (or consolidated 02-bottom-up-workings-and-assumptions.md)`);
check(fs.existsSync(jsonPath), `Missing ${jsonPath}`);

if (fs.existsSync(jsonPath)) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  check(data.contractVersion === '1.0.0', 'contractVersion must be "1.0.0".');
  check(typeof data.vatRate === 'number' && data.vatRate >= 0 && data.vatRate <= 0.2, 'vatRate must be a valid decimal (e.g. 0.08 or 0.10).');
  check(Array.isArray(data.verifiedReceipts) && data.verifiedReceipts.length >= 1, 'At least 1 verified public receipt/menu/invoice evidence item is required.');
  for (const r of (data.verifiedReceipts || [])) {
    check(Boolean(r.branch && r.sourceUrl && r.evidenceTier), `Receipt item missing fields: ${JSON.stringify(r)}`);
  }
  check(Array.isArray(data.variantDemand) && data.variantDemand.length >= 2, 'At least 2 variantDemand rows required.');
  for (const v of (data.variantDemand || [])) {
    check(v.netAovVnd > 0 && v.ordersPerActiveDay > 0 && v.activeDaysPerMonth > 0 && v.monthlyNetSalesMVnd > 0, `Invalid non-positive demand values in variant ${v.variantId}.`);
    const impliedM = (v.netAovVnd * v.ordersPerActiveDay * v.activeDaysPerMonth) / 1e6;
    const relDiff = Math.abs(impliedM - v.monthlyNetSalesMVnd) / v.monthlyNetSalesMVnd;
    check(relDiff <= 0.15, `Variant ${v.variantId}: implied monthly sales (${impliedM.toFixed(1)}M) diverges >15% from declared monthlyNetSalesMVnd (${v.monthlyNetSalesMVnd}M).`);
  }
  check(data.mediumGateMG02Passed === true, 'Medium Gate MG-02 (receipt-to-ops sanity & B2B AOV separation) must be true.');
}

if (errors.length) {
  console.error('STAGE 2 HARD GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('STAGE 2 HARD GATE PASS (HG-02 · MG-02 verified).');
