---
id: "claim-prefers-reduced-motion"
title: "Media query prefers-reduced-motion phát hiện người dùng đã bật cài đặt giảm chuyển động kh"
object_type: "claim"
status: "active"
statement: "Media query prefers-reduced-motion phát hiện người dùng đã bật cài đặt giảm chuyển động không thiết yếu trên thiết bị."
claim_type: "FACT"
confidence: "HIGH"
atom_ids: ["a040", "a041", "e001"]
evidence:
  - atom: "a040"
    run: "webuiux-261219"
    source: "developer-mozilla-org-en-us-docs-web-css-reference-at-rules"
    evidence_uri: "_evidence/webuiux-261219/sources/mdn-prefers-reduced-motion.txt"
    quote: "The prefers-reduced-motion CSS media feature is used to detect if a user has enabled a setting on their device to minimize the amount of non-essential motion."
  - atom: "a041"
    run: "webuiux-261219"
    source: "developer-apple-com-tutorials-data-design-human-interface"
    evidence_uri: "_evidence/webuiux-261219/sources/apple-hig-accessibility.txt"
    quote: "When this setting is active, ensure your app or game responds by reducing automatic and repetitive animations, including zooming, scaling, and peripheral motion."
  - atom: "e001"
    run: "webuiux-261219"
    source: "web-dev-articles-prefers-reduced-motion"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-prefers-reduced-motion.txt"
    quote: "The prefers-reduced-motion media query detects whether the user has requested\nthe operating system to minimize the amount of animation or motion it uses."
link_types:
  - link_type: "supported-by"
    target_id: "developer-mozilla-org-en-us-docs-web-css-reference-at-rules"
  - link_type: "supported-by"
    target_id: "developer-apple-com-tutorials-data-design-human-interface"
  - link_type: "supported-by"
    target_id: "web-dev-articles-prefers-reduced-motion"
---

## Statement

Media query prefers-reduced-motion phát hiện người dùng đã bật cài đặt giảm chuyển động không thiết yếu trên thiết bị.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
