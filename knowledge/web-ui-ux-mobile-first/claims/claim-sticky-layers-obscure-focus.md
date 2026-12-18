---
id: "claim-sticky-layers-obscure-focus"
title: "Sticky header, sticky footer, non-modal dialog và cookie banner là các lớp thường che phần"
object_type: "claim"
status: "active"
statement: "Sticky header, sticky footer, non-modal dialog và cookie banner là các lớp thường che phần tử đang focus."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a036", "a037"]
evidence:
  - atom: "a036"
    run: "webuiux-261219"
    source: "www-w3-org-wai-wcag22-understanding-focus-not-obscured"
    evidence_uri: "_evidence/webuiux-261219/sources/w3c-understanding-focus-not-obscured.txt"
    quote: "Typical types of content that can overlap focused items are sticky footers, sticky headers, and non-modal dialogs."
  - atom: "a037"
    run: "webuiux-261219"
    source: "www-w3-org-wai-wcag22-understanding-focus-not-obscured"
    evidence_uri: "_evidence/webuiux-261219/sources/w3c-understanding-focus-not-obscured.txt"
    quote: "A notification implemented as sticky content, such as a cookie banner, will fail this success criterion if it entirely obscures a component receiving focus."
link_types:
  - link_type: "supported-by"
    target_id: "www-w3-org-wai-wcag22-understanding-focus-not-obscured"
---

## Statement

Sticky header, sticky footer, non-modal dialog và cookie banner là các lớp thường che phần tử đang focus.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
