#!/usr/bin/env node
/**
 * Stage 1 Hard Gate Validator (HG-02a — Business Intelligence & Profile).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSchema } from '../../fnb-case-study-orchestrator/scripts/lib/schema_check.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.resolve(SCRIPT_DIR, '../resources/stage1-profile-contract.json');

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
const check = (cond, msg) => { if (!cond) errors.push(`[HG-02a/Stage1] ${msg}`); };

const mdPath = path.join(projectDir, '00-business-profile.md');
const altMdPath = path.join(projectDir, 'README.md');
const chosenMd = fs.existsSync(mdPath) ? mdPath : (fs.existsSync(altMdPath) ? altMdPath : null);
const jsonPath = path.join(projectDir, 'contracts/stage1-profile.json');

check(Boolean(chosenMd), `Missing ${mdPath} (or consolidated README.md)`);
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
    const fp = data.storeFootprint;
    if (Array.isArray(data.storeVariants) && Number.isInteger(fp?.totalStores)) {
      for (const v of data.storeVariants) {
        check(
          Number.isInteger(v.estimatedStoreCount) && v.estimatedStoreCount >= 1,
          `Variant ${v.id || v.variantId || '?'} estimatedStoreCount (${v.estimatedStoreCount}) must be integer >= 1.`
        );
      }
      const sumVariants = data.storeVariants.reduce((a, v) => a + (Number(v.estimatedStoreCount) || 0), 0);
      check(
        sumVariants === fp.totalStores,
        `Sum of variant store counts (${sumVariants}) must equal totalStores (${fp.totalStores}).`
      );
    }
    if (Number.isInteger(fp?.companyOwnedStores) && Number.isInteger(fp?.franchisedStores)) {
      check(
        fp.companyOwnedStores + fp.franchisedStores === fp.totalStores,
        `companyOwnedStores (${fp.companyOwnedStores}) + franchisedStores (${fp.franchisedStores}) != totalStores (${fp.totalStores}).`
      );
    }
    check(data.mediumGateMG01Passed === true, 'Medium Gate MG-01 (multi-source reconciliation) must be true.');
  }
}

if (errors.length) {
  console.error('STAGE 1 HARD GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('STAGE 1 HARD GATE PASS (HG-02a · MG-01 & schema verified).');
