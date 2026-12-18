#!/usr/bin/env node
/**
 * Orchestrator Hard Gate Validator (HG-01 & HG-12 + --verify-downstream).
 *
 * Modes:
 *   1. Input Gate:
 *      node verify_fnb_case_study_run.mjs --check-input --slug <slug> --brand "<Brand>" --mode <full_staged|analysis_only|resume_stage> --approval <human_gate|auto_approved>
 *   2. Run Manifest & Chained Downstream Gate:
 *      node verify_fnb_case_study_run.mjs --run-manifest <path/to/slug.pipeline-run.json> [--verify-downstream]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const SKILLS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--check-input' || tok === '--verify-downstream') {
      out[tok.slice(2)] = true;
    } else if (tok.startsWith('--') && i + 1 < argv.length) {
      out[tok.slice(2)] = argv[++i];
    }
  }
  return out;
}

const args = parseArgs(process.argv);
const errors = [];

function check(cond, code, msg) {
  if (!cond) errors.push(`[${code}] ${msg}`);
}

if (args['check-input']) {
  check(Boolean(args.slug) && /^[a-z0-9-]+$/.test(args.slug), 'HG-01', `Invalid or missing --slug ("${args.slug || ''}").`);
  check(Boolean(args.brand) && args.brand.trim().length >= 2, 'HG-01', 'Missing or too-short --brand name.');
  check(['full_staged', 'analysis_only', 'resume_stage'].includes(args.mode), 'HG-01', `Invalid --mode ("${args.mode || ''}").`);
  check(['human_gate', 'auto_approved'].includes(args.approval), 'HG-01', `Invalid --approval ("${args.approval || ''}").`);
  if (errors.length) {
    console.error('INPUT GATE FAILED:\n' + errors.map(e => '  - ' + e).join('\n'));
    process.exit(1);
  }
  console.log(`HG-01 INPUT GATE PASS: slug=${args.slug}, brand="${args.brand}", mode=${args.mode}, approval=${args.approval}`);
  process.exit(0);
}

if (!args['run-manifest']) {
  console.error('Usage: --check-input ... OR --run-manifest <manifest.json> [--verify-downstream]');
  process.exit(1);
}

const manifestPath = path.resolve(args['run-manifest']);
if (!fs.existsSync(manifestPath)) {
  console.error(`[HG-12] Run manifest not found: ${manifestPath}`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const projectDir = path.resolve(manifest.projectDir || path.dirname(manifestPath));
const mode = manifest.pipelineConfig?.mode || 'full_staged';

// Basic manifest checks
check(manifest.contractVersion === '1.0.0', 'HG-01', 'contractVersion must be "1.0.0".');
check(manifest.pipelineConfig?.illustrationStyle === 'japanese-ink-warm-watercolor', 'HG-01', 'illustrationStyle must be locked to "japanese-ink-warm-watercolor".');

const requiredGates = mode === 'analysis_only'
  ? ['HUM-01', 'HUM-02', 'HUM-03']
  : ['HUM-01', 'HUM-02', 'HUM-03', 'HUM-04', 'HUM-05', 'HUM-06'];

for (const g of requiredGates) {
  const st = manifest.humanGates?.[g]?.status;
  check(st === 'approved' || st === 'auto_approved', 'HG-12', `Human Soft Gate ${g} is "${st || 'missing'}" (must be approved or auto_approved).`);
}

if (args['verify-downstream']) {
  const downstream = [
    {
      stage: 'stage1',
      cmd: 'node',
      argv: [path.join(SKILLS_ROOT, 'fnb-business-intelligence/scripts/verify_stage1_profile.mjs'), '--project-dir', projectDir]
    },
    {
      stage: 'stage2',
      cmd: 'node',
      argv: [path.join(SKILLS_ROOT, 'fnb-forensic-demand-pricing/scripts/verify_stage2_demand.mjs'), '--project-dir', projectDir]
    },
    {
      stage: 'stage3',
      cmd: 'python3',
      argv: [path.join(SKILLS_ROOT, 'fnb-bottom-up-financial-model/scripts/verify_financial_model.py'), '--project-dir', projectDir]
    }
  ];

  if (mode !== 'analysis_only') {
    downstream.push(
      {
        stage: 'stage4',
        cmd: 'node',
        argv: [path.join(SKILLS_ROOT, 'fnb-brand-visual-dna-art/scripts/verify_brand_art.mjs'), '--project-dir', projectDir, '--check-files']
      },
      {
        stage: 'stage5',
        cmd: 'python3',
        argv: [path.join(SKILLS_ROOT, 'fnb-visual-essay-copy-structure/scripts/verify_essay_copy.py'), '--project-dir', projectDir]
      },
      {
        stage: 'stage6',
        cmd: 'python3',
        argv: [path.join(SKILLS_ROOT, 'fnb-visual-essay-web-qa/scripts/verify_web_qa.py'), '--project-dir', projectDir]
      }
    );
  }

  for (const job of downstream) {
    console.log(`\n--- Running downstream validator: ${job.stage} ---`);
    const res = spawnSync(job.cmd, job.argv, { encoding: 'utf8' });
    if (res.stdout) process.stdout.write(res.stdout);
    if (res.stderr) process.stderr.write(res.stderr);
    check(res.status === 0, 'HG-12', `Downstream validator for ${job.stage} exited with code ${res.status}.`);
  }
}

check(manifest.handoffReadiness?.readyToPublish === true, 'HG-12', 'handoffReadiness.readyToPublish must be true.');
check(Array.isArray(manifest.handoffReadiness?.blockingReasons) && manifest.handoffReadiness.blockingReasons.length === 0, 'HG-12', 'handoffReadiness.blockingReasons must be empty.');

if (errors.length) {
  console.error(`\nORCHESTRATOR HARD GATE FAILED (${errors.length} error(s)):\n` + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}

console.log(`\nHG-12 CHAINED ORCHESTRATOR GATE PASS: ${manifest.brandName} (${manifest.slug}) · Errors: 0 · readyToPublish: true`);
