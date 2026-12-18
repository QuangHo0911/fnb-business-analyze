#!/usr/bin/env node
/**
 * Scaffolds a new F&B Case Study project directory with standard subfolders
 * and an initial pipeline-run manifest.
 *
 * Usage:
 *   node init_fnb_case_study.mjs --dir "/path/to/case-study/<slug>" --slug "<slug>" --brand "<Brand Name>" [--mode full_staged] [--approval human_gate]
 */
import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const out = { mode: 'full_staged', approval: 'human_gate' };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k.startsWith('--') && i + 1 < argv.length) {
      out[k.slice(2)] = argv[++i];
    }
  }
  return out;
}

const args = parseArgs(process.argv);
if (!args.dir || !args.slug || !args.brand) {
  console.error('ERROR: Required flags: --dir, --slug, --brand');
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(args.slug)) {
  console.error(`ERROR: Invalid --slug "${args.slug}". Use lowercase a-z, 0-9, and hyphens only.`);
  process.exit(1);
}

const projectDir = path.resolve(args.dir);
for (const sub of ['', 'assets', 'data', 'contracts']) {
  fs.mkdirSync(path.join(projectDir, sub), { recursive: true });
}

const manifestPath = path.join(projectDir, `${args.slug}.pipeline-run.json`);
if (!fs.existsSync(manifestPath)) {
  const initGate = () => ({ status: args.approval === 'auto_approved' ? 'auto_approved' : 'pending', approvedAt: '', notes: '' });
  const manifest = {
    contractVersion: '1.0.0',
    slug: args.slug,
    brandName: args.brand,
    projectDir,
    createdAt: new Date().toISOString(),
    pipelineConfig: {
      mode: args.mode,
      approvalMode: args.approval,
      illustrationStyle: 'japanese-ink-warm-watercolor',
      visualEssayReference: 'https://pudding.cool/2020/10/police-misconduct/'
    },
    humanGates: {
      'HUM-01': initGate(),
      'HUM-02': initGate(),
      'HUM-03': initGate(),
      'HUM-04': initGate(),
      'HUM-05': initGate(),
      'HUM-06': initGate()
    },
    stages: {
      stage1: { status: 'pending', contractPath: 'contracts/stage1-profile.json' },
      stage2: { status: 'pending', contractPath: 'contracts/stage2-demand.json' },
      stage3: { status: 'pending', contractPath: 'contracts/stage3-finance.json' },
      stage4: { status: 'pending', contractPath: 'contracts/stage4-art.json' },
      stage5: { status: 'pending', contractPath: 'contracts/stage5-copy.json' },
      stage6: { status: 'pending', contractPath: 'contracts/stage6-web-qa.json' }
    },
    handoffReadiness: {
      readyToPublish: false,
      blockingReasons: ['Pipeline initialized; stages not yet executed.']
    }
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Initialized F&B Case Study project at: ${projectDir}`);
  console.log(`Manifest created: ${manifestPath}`);
} else {
  console.log(`Project manifest already exists (preserved): ${manifestPath}`);
}
