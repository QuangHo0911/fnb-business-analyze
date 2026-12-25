#!/usr/bin/env node
/**
 * Stage 4 Hard Gate Validator (HG-05 — Rule 0 Brand Visual DNA + Cross-Platform Asset Quality).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateSchema } from '../../fnb-case-study-orchestrator/scripts/lib/schema_check.mjs';
import { readImageDimensions } from '../../fnb-case-study-orchestrator/scripts/lib/image_dims.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SCHEMA_PATH = path.resolve(SCRIPT_DIR, '../resources/stage4-art-contract.json');

let projectDir = '';
let checkFiles = false;
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === '--project-dir' && process.argv[i + 1]) projectDir = path.resolve(process.argv[++i]);
  if (process.argv[i] === '--check-files') checkFiles = true;
}
if (!projectDir) {
  console.error('Usage: node verify_brand_art.mjs --project-dir <dir> [--check-files]');
  process.exit(1);
}

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(`[HG-05/Stage4] ${msg}`); };

const dnaPath = path.join(projectDir, 'brand-visual-dna.md');
const jsonPath = path.join(projectDir, 'contracts/stage4-art.json');

check(fs.existsSync(dnaPath), `Rule 0 violation: Missing ${dnaPath} (Brand Visual DNA must be audited before artwork).`);
if (fs.existsSync(dnaPath)) {
  const dnaText = fs.readFileSync(dnaPath, 'utf8').trim();
  check(dnaText.length >= 200, `brand-visual-dna.md is too short or empty (${dnaText.length} chars < 200 min).`);
  const hexMatches = dnaText.match(/#[0-9A-Fa-f]{6}\b/g) || [];
  const uniqueHex = new Set(hexMatches.map(h => h.toUpperCase()));
  check(uniqueHex.size >= 3, `brand-visual-dna.md must document at least 3 verified HEX colors (found ${uniqueHex.size}).`);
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
    for (const img of (data.illustrations || [])) {
      check(img.inspectedViaReadFile === true, `Illustration ${img.relativePath} was not visually inspected via read_file.`);
      check(img.zeroTextVerified === true, `Illustration ${img.relativePath} zeroTextVerified must be true.`);
      if (checkFiles) {
        const fullPath = path.join(projectDir, img.relativePath);
        check(fs.existsSync(fullPath), `Missing artwork file on disk: ${fullPath}`);
        if (fs.existsSync(fullPath)) {
          const sizeKb = fs.statSync(fullPath).size / 1024;
          check(sizeKb >= 10, `Artwork ${img.relativePath} is ${sizeKb.toFixed(1)} KB (< 10 KB minimum; likely empty/corrupt).`);
          check(sizeKb <= 500, `Artwork ${img.relativePath} is ${sizeKb.toFixed(1)} KB (exceeds 500 KB web budget).`);
          const dims = readImageDimensions(fullPath);
          check(dims !== null, `Artwork ${img.relativePath} dimensions could not be decoded (corrupt or unsupported format).`);
          if (dims) {
            const ratio = dims.width / dims.height;
            check(dims.width >= 1200, `Artwork ${img.relativePath} width ${dims.width}px < 1200px minimum.`);
            check(Math.abs(ratio - 16 / 9) <= 0.08, `Artwork ${img.relativePath} aspect ratio ${ratio.toFixed(2)} is not 16:9 (~1.78).`);
          }
        }
      }
    }
  }
}

if (errors.length) {
  console.error('STAGE 4 HARD GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('STAGE 4 HARD GATE PASS (HG-05 Rule 0 Brand DNA + cross-platform 16:9 image check verified).');
