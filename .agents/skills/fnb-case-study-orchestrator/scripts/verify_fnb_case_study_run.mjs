#!/usr/bin/env node
/**
 * Orchestrator Hard Gate Validator (HG-01 & HG-12 — Strict Publish Mode).
 *
 * Modes:
 *   1. Input Gate:
 *      node verify_fnb_case_study_run.mjs --check-input --slug <slug> --brand "<Brand>" --mode <full_staged|analysis_only|resume_stage> --approval <human_gate|auto_approved>
 *   2. Run Manifest & Chained Downstream Gate (downstream ON by default):
 *      node verify_fnb_case_study_run.mjs --run-manifest <path/to/slug.pipeline-run.json> [--verify-downstream] [--skip-downstream] [--allow-draft]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { validateSchema } from './lib/schema_check.mjs';
import { verifyArtifactHashes } from './lib/hash_utils.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_ROOT = path.resolve(SCRIPT_DIR, '../..');
const SCHEMA_PATH = path.resolve(SCRIPT_DIR, '../resources/fnb-pipeline-run-contract.json');

function parseArgs(argv) {
  const out = {};
  for (let i = 2; i < argv.length; i++) {
    const tok = argv[i];
    if (['--check-input', '--verify-downstream', '--skip-downstream', '--allow-draft'].includes(tok)) {
      out[tok.slice(2)] = true;
    } else if (tok.startsWith('--') && i + 1 < argv.length) {
      out[tok.slice(2)] = argv[++i];
    }
  }
  return out;
}

function parseIsoMs(ts) {
  if (typeof ts !== 'string' || !ts.trim()) return NaN;
  return Date.parse(ts);
}

const args = parseArgs(process.argv);
const errors = [];
const check = (cond, code, msg) => { if (!cond) errors.push(`[${code}] ${msg}`); };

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
  console.error('Usage: --check-input ... OR --run-manifest <manifest.json> [--skip-downstream] [--allow-draft]');
  process.exit(1);
}

const manifestPath = path.resolve(args['run-manifest']);
if (!fs.existsSync(manifestPath)) {
  console.error(`[HG-12] Run manifest not found: ${manifestPath}`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
for (const sErr of validateSchema(manifest, schema)) {
  check(false, 'HG-01', `Schema: ${sErr}`);
}

const manifestDir = path.dirname(manifestPath);
const rawProjectDir = manifest.projectDir || '.';
if (path.isAbsolute(rawProjectDir)) {
  check(false, 'HG-01', `projectDir must be relative (got absolute path "${rawProjectDir}").`);
}
const projectDir = path.resolve(manifestDir, path.isAbsolute(rawProjectDir) ? '.' : rawProjectDir);

const mode = manifest.pipelineConfig?.mode || 'full_staged';
const approvalMode = manifest.pipelineConfig?.approvalMode;
const readyToPublish = manifest.handoffReadiness?.readyToPublish === true;
const isAnalysisOnly = mode === 'analysis_only';
const requiredStages = isAnalysisOnly
  ? ['stage1', 'stage2', 'stage3']
  : ['stage1', 'stage2', 'stage3', 'stage4', 'stage5', 'stage6'];
const requiredGates = isAnalysisOnly
  ? ['HUM-01', 'HUM-02', 'HUM-03']
  : ['HUM-01', 'HUM-02', 'HUM-03', 'HUM-04', 'HUM-05', 'HUM-06'];

// 1. All required stages must be completed
for (const sk of requiredStages) {
  const st = manifest.stages?.[sk]?.status;
  check(st === 'completed', 'HG-12', `Stage ${sk} status is "${st || 'missing'}" (must be "completed").`);
}

// 2. Strict Human Gate provenance (Mức chặt)
const createdMs = parseIsoMs(manifest.createdAt);
check(!Number.isNaN(createdMs), 'HG-01', `Invalid createdAt timestamp: ${manifest.createdAt}`);

const effectiveGateTime = {};
for (const g of requiredGates) {
  const entry = manifest.humanGates?.[g] || {};
  const st = entry.status;

  if (readyToPublish) {
    check(
      st === 'approved',
      'HG-12',
      `Strict publish gate: ${g} status is "${st || 'missing'}" (must be strictly "approved"; "auto_approved" is draft-only).`
    );
    check(
      typeof entry.approvedBy === 'string' && entry.approvedBy.trim().length >= 2,
      'HG-12',
      `Strict publish gate: ${g} requires non-empty approvedBy.`
    );
    for (const hErr of verifyArtifactHashes(projectDir, entry.artifactHashes)) {
      check(false, 'HG-12', `${g} ${hErr}`);
    }
  } else if (args['allow-draft']) {
    check(st === 'approved' || st === 'auto_approved', 'HG-12', `Draft gate ${g} is "${st || 'missing'}".`);
  } else {
    check(false, 'HG-12', `handoffReadiness.readyToPublish is false (pass --allow-draft for draft-only validation).`);
  }

  const tsStr = entry.reAuditApprovedAt || entry.approvedAt;
  const tsMs = parseIsoMs(tsStr);
  if (st === 'approved' || st === 'auto_approved') {
    check(!Number.isNaN(tsMs), 'HG-12', `${g} missing valid ISO approvedAt/reAuditApprovedAt timestamp.`);
    if (!Number.isNaN(tsMs) && !Number.isNaN(createdMs)) {
      check(tsMs >= createdMs, 'HG-12', `${g} approval time (${tsStr}) is earlier than createdAt (${manifest.createdAt}).`);
      effectiveGateTime[g] = tsMs;
    }
  }
}

// DAG timestamp ordering (allows Stage 4 Art & Stage 5 Copy in parallel after Stage 3)
const edges = isAnalysisOnly
  ? [['HUM-01', 'HUM-02'], ['HUM-02', 'HUM-03']]
  : [
      ['HUM-01', 'HUM-02'],
      ['HUM-02', 'HUM-03'],
      ['HUM-03', 'HUM-04'],
      ['HUM-03', 'HUM-05'],
      ['HUM-04', 'HUM-06'],
      ['HUM-05', 'HUM-06'],
    ];
for (const [prevG, nextG] of edges) {
  if (prevG in effectiveGateTime && nextG in effectiveGateTime) {
    check(
      effectiveGateTime[prevG] <= effectiveGateTime[nextG],
      'HG-12',
      `Gate order violation: ${prevG} (${new Date(effectiveGateTime[prevG]).toISOString()}) is later than ${nextG} (${new Date(effectiveGateTime[nextG]).toISOString()}).`
    );
  }
}

if (readyToPublish) {
  check(
    approvalMode === 'human_gate',
    'HG-12',
    `Strict publish gate: pipelineConfig.approvalMode must be "human_gate" (got "${approvalMode}").`
  );
  check(!args['skip-downstream'], 'HG-12', 'Cannot pass --skip-downstream when readyToPublish is true.');
}

// 3. Downstream validators run ON BY DEFAULT
if (!args['skip-downstream']) {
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

  if (!isAnalysisOnly) {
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

check(
  Array.isArray(manifest.handoffReadiness?.blockingReasons) && manifest.handoffReadiness.blockingReasons.length === 0,
  'HG-12',
  'handoffReadiness.blockingReasons must be empty.'
);

if (errors.length) {
  console.error(`\nORCHESTRATOR HARD GATE FAILED (${errors.length} error(s)):\n` + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}

console.log(`\nHG-12 CHAINED ORCHESTRATOR GATE PASS: ${manifest.brandName} (${manifest.slug}) · Errors: 0 · readyToPublish: ${readyToPublish}`);
