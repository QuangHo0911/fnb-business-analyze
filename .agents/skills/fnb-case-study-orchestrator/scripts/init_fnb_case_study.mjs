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
    projectDir: '.',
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

// Scaffold Design System-compliant starter HTML + local.css + empty theme if absent (R-001..R-010)
const indexPath = path.join(projectDir, 'index.html');
if (!fs.existsSync(indexPath)) {
  const starterHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta property="og:image" content="assets/hero-${args.slug}.jpg" />
  <title>${args.brand} — Case Study</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../_design-system/tokens.css" />
  <link rel="stylesheet" href="../_design-system/essay.css" />
  <link rel="stylesheet" href="../_design-system/components.css" />
  <link rel="stylesheet" href="local.css" />
</head>
<body id="top">
  <div class="progress-bar" id="progress-bar" aria-hidden="true"></div>
  <header class="masthead">
    <div class="masthead__inner">
      <a class="masthead__brand" href="#top"><span>${args.brand}</span></a>
      <details class="toc-menu" id="toc-menu">
        <summary class="toc-menu__trigger"><span>Mục lục</span></summary>
        <nav class="chapter-nav" aria-label="Mục lục bài viết">
          <a class="chapter-nav__link" href="#act-1">Hồi 1</a>
          <a class="chapter-nav__link" href="#method">Nguồn</a>
        </nav>
      </details>
    </div>
  </header>
  <main class="essay-shell">
    <section class="hero" id="hero">
      <div class="hero__kicker">CASE STUDY</div>
      <h1>${args.brand}</h1>
      <p class="hero__deck">Tóm tắt câu hỏi nghiên cứu chính.</p>
      <div class="hero__meta"><span>Chờ cập nhật Stage 5–6</span></div>
    </section>
    <section class="tldr-card" id="tldr"><div class="tldr-card__head"><span>TÓM TẮT NHANH</span></div><p>Chờ điền Stage 5.</p></section>
    <aside class="disclaimer-box" id="disclaimer"><div class="disclaimer-box__head"><span>LƯU Ý GIỚI HẠN</span></div><p>Chờ điền Stage 5.</p></aside>
    <section id="act-1" class="prose-column"><p>Nội dung Hồi 1.</p></section>
    <section class="method-section" id="method"><h2>Về dữ liệu &amp; Phương pháp</h2><p>Chờ công bố nguồn dữ liệu và công cụ/model AI tạo minh họa.</p></section>
  </main>
  <footer class="site-footer"><span>${args.brand}</span><span>Visual Essay DS v1.0</span></footer>
  <script src="app.js"></script>
</body>
</html>
`;
  fs.writeFileSync(indexPath, starterHtml, 'utf8');
  console.log(`Starter index.html created (linked to ../_design-system/): ${indexPath}`);
}
const localCssPath = path.join(projectDir, 'local.css');
if (!fs.existsSync(localCssPath)) {
  fs.writeFileSync(
    localCssPath,
    `/* Essay-specific chart layout only (R-007). 0 raw hex, 0 @media px, 0 raw font-size, 0 single-side accent stripes (R-010). */\n`,
    'utf8'
  );
  console.log(`Starter local.css created: ${localCssPath}`);
}
