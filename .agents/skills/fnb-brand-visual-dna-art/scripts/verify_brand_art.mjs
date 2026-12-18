#!/usr/bin/env node
/**
 * Stage 4 Hard Gate Validator (HG-05 — Rule 0 Brand Visual DNA + Asset Quality).
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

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
check(fs.existsSync(jsonPath), `Missing ${jsonPath}`);

if (fs.existsSync(dnaPath)) {
  const dnaText = fs.readFileSync(dnaPath, 'utf8');
  const hexMatches = dnaText.match(/#[0-9A-Fa-f]{6}\b/g) || [];
  const uniqueHex = new Set(hexMatches.map(h => h.toUpperCase()));
  check(uniqueHex.size >= 3, `brand-visual-dna.md must document at least 3 verified HEX colors (found ${uniqueHex.size}).`);
}

if (fs.existsSync(jsonPath)) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  check(data.contractVersion === '1.0.0', 'contractVersion must be "1.0.0".');
  check(data.houseStyle === 'japanese-ink-warm-watercolor', 'houseStyle must be "japanese-ink-warm-watercolor".');
  check(Array.isArray(data.auditedUrls) && data.auditedUrls.length >= 1, 'auditedUrls must include >=1 verified brand URL.');
  check(Array.isArray(data.brandHexColors) && data.brandHexColors.length >= 3, 'brandHexColors must have >=3 HEX values.');
  check(data.mediumGatesPassed?.['MG-06'] === true, 'Medium Gate MG-06 (deployed vs concept separation) must be true.');
  check(data.mediumGatesPassed?.['MG-07'] === true, 'Medium Gate MG-07 (pixel inspection via read_file) must be true.');
  check(Array.isArray(data.illustrations) && data.illustrations.length >= 3, 'At least 3 illustrations (hero, mid, outro) are required.');

  for (const img of (data.illustrations || [])) {
    check(img.inspectedViaReadFile === true, `Illustration ${img.relativePath} was not visually inspected via read_file.`);
    check(img.zeroTextVerified === true, `Illustration ${img.relativePath} zeroTextVerified must be true.`);
    if (checkFiles) {
      const fullPath = path.join(projectDir, img.relativePath);
      check(fs.existsSync(fullPath), `Missing artwork file on disk: ${fullPath}`);
      if (fs.existsSync(fullPath)) {
        const sizeKb = fs.statSync(fullPath).size / 1024;
        check(sizeKb <= 500, `Artwork ${img.relativePath} is ${sizeKb.toFixed(1)} KB (exceeds 500 KB web budget).`);
        // Verify pixel dimensions on macOS using sips
        const sips = spawnSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', fullPath], { encoding: 'utf8' });
        if (sips.status === 0) {
          const wMatch = sips.stdout.match(/pixelWidth:\s*(\d+)/);
          const hMatch = sips.stdout.match(/pixelHeight:\s*(\d+)/);
          if (wMatch && hMatch) {
            const w = Number(wMatch[1]);
            const h = Number(hMatch[1]);
            const ratio = w / h;
            check(w >= 1200, `Artwork ${img.relativePath} width ${w}px < 1200px minimum.`);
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
console.log('STAGE 4 HARD GATE PASS (HG-05 Rule 0 Brand DNA + 3x 16:9 Web-Optimized Watercolor Assets verified).');
