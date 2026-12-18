---
id: "claim-ios-input-zoom-under-16px"
title: "Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px."
object_type: "claim"
status: "active"
statement: "Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a060"]
evidence:
  - atom: "a060"
    run: "webuiux-261219"
    source: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
    evidence_uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    quote: "If the font-size of an <input> is 16px or larger, Safari on iOS will focus into the input normally."
link_types:
  - link_type: "supported-by"
    target_id: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
---

## Statement

Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
