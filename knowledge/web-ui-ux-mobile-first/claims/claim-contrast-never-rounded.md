---
id: "claim-contrast-never-rounded"
title: "Không được làm tròn tỷ lệ tương phản: 4.499:1 không đạt ngưỡng 4.5:1."
object_type: "claim"
status: "active"
statement: "Không được làm tròn tỷ lệ tương phản: 4.499:1 không đạt ngưỡng 4.5:1."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a023", "b011"]
evidence:
  - atom: "a023"
    run: "webuiux-261219"
    source: "www-w3-org-wai-wcag22-understanding-contrast-minimum-html"
    evidence_uri: "_evidence/webuiux-261219/sources/w3c-understanding-contrast-minimum.txt"
    quote: "ratio, the computed values should not be rounded (e.g., 4.499:1 would not meet the 4.5:1 threshold)."
  - atom: "b011"
    run: "webuiux-261219"
    source: "webaim-org-articles-contrast"
    evidence_uri: "_evidence/webuiux-261219/sources/webaim-contrast.txt"
    quote: "You cannot round a contrast ratio up to 4.5:1. For example, #777777—a commonly-used shade of gray with a 4.47:1 contrast ratio—does not meet this requirement"
link_types:
  - link_type: "supported-by"
    target_id: "www-w3-org-wai-wcag22-understanding-contrast-minimum-html"
  - link_type: "supported-by"
    target_id: "webaim-org-articles-contrast"
---

## Statement

Không được làm tròn tỷ lệ tương phản: 4.499:1 không đạt ngưỡng 4.5:1.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
