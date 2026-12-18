---
id: "claim-no-lazy-load-lcp-image"
title: "Ảnh trong viewport đầu tiên (đặc biệt ảnh LCP) phải eager-load; chỉ lazy-load ảnh ngoài vi"
object_type: "claim"
status: "active"
statement: "Ảnh trong viewport đầu tiên (đặc biệt ảnh LCP) phải eager-load; chỉ lazy-load ảnh ngoài viewport ban đầu."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a077", "b032"]
evidence:
  - atom: "a077"
    run: "webuiux-261219"
    source: "web-dev-articles-browser-level-image-lazy-loading"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-lazy-loading-images.txt"
    quote: "Always eager-load images visible in the first viewport"
  - atom: "b032"
    run: "webuiux-261219"
    source: "www-debugbear-com-docs-metrics-largest-contentful-paint"
    evidence_uri: "_evidence/webuiux-261219/sources/debugbear-lcp.txt"
    quote: "However, when lazy loading is used on LCP elements it can actually make your site slower"
link_types:
  - link_type: "supported-by"
    target_id: "web-dev-articles-browser-level-image-lazy-loading"
  - link_type: "supported-by"
    target_id: "www-debugbear-com-docs-metrics-largest-contentful-paint"
---

## Statement

Ảnh trong viewport đầu tiên (đặc biệt ảnh LCP) phải eager-load; chỉ lazy-load ảnh ngoài viewport ban đầu.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
