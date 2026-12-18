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
  console.error('Usage: node verify_stage1_profile.mjs --project-dir <dir>');
  process.exit(1);
}

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(`[HG-02/Stage1] ${msg}`); };

const mdPath = path.join(projectDir, '00-business-profile.md');
const altMdPath = path.join(projectDir, 'README.md');
const jsonPath = path.join(projectDir, 'contracts/stage1-profile.json');

check(fs.existsSync(mdPath) || fs.existsSync(altMdPath), `Missing ${mdPath} (or consolidated README.md)`);
check(fs.existsSync(jsonPath), `Missing ${jsonPath}`);

if (fs.existsSync(jsonPath)) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  check(data.contractVersion === '1.0.0', 'contractVersion must be "1.0.0".');
  check(Boolean(data.legalEntity?.companyName && data.legalEntity?.taxCode), 'legalEntity.companyName and taxCode are required.');
  check(Number.isInteger(data.storeFootprint?.totalStores) && data.storeFootprint.totalStores >= 1, 'storeFootprint.totalStores must be integer >= 1.');
  check(Boolean(data.storeFootprint?.sourceUrl), 'storeFootprint.sourceUrl is required.');
  check(Array.isArray(data.storeVariants) && data.storeVariants.length >= 2, 'At least 2 storeVariants must be defined.');
  if (Array.isArray(data.storeVariants) && Number.isInteger(data.storeFootprint?.totalStores)) {
    const sumVariants = data.storeVariants.reduce((a, v) => a + (Number(v.estimatedStoreCount) || 0), 0);
    check(sumVariants === data.storeFootprint.totalStores, `Sum of variant store counts (${sumVariants}) must equal totalStores (${data.storeFootprint.totalStores}).`);
  }
  check(typeof data.coreThesis === 'string' && data.coreThesis.trim().length >= 20, 'coreThesis must be at least 20 chars.');
  check(Array.isArray(data.publicAnchors) && data.publicAnchors.length >= 2, 'At least 2 publicAnchors with sources required.');
  for (const a of (data.publicAnchors || [])) {
    check(Boolean(a.metric && a.value && a.source), `Incomplete publicAnchor entry: ${JSON.stringify(a)}`);
  }
  check(data.mediumGateMG01Passed === true, 'Medium Gate MG-01 (multi-source reconciliation) must be true.');
}

if (errors.length) {
  console.error('STAGE 1 HARD GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('STAGE 1 HARD GATE PASS (HG-02 · MG-01 verified).');
