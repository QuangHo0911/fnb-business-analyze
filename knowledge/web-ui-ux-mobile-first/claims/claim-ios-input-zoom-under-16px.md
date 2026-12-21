---
id: "claim-ios-input-zoom-under-16px"
title: "Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px."
object_type: "claim"
status: "active"
statement: "Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a060", "c015"]
evidence:
  - atom: "a060"
    run: "webuiux-261219"
    source: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
    evidence_uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    quote: "If the font-size of an <input> is 16px or larger, Safari on iOS will focus into the input normally."
  - atom: "c015"
    run: "webuiux-261219"
    source: "weblog-west-wind-com-posts-2023-apr-17-preventing-ios"
    evidence_uri: "_evidence/webuiux-261219/sources/westwind-ios-input-zoom.txt"
    quote: "Not knowing about the 16px minimum size to avoid zooming requirement, I'd been running my app at 15.75px on the html tag style in my application.css. Which then caused all input fields to auto-zoom in on iOS Safari."
link_types:
  - link_type: "supported-by"
    target_id: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
  - link_type: "supported-by"
    target_id: "weblog-west-wind-com-posts-2023-apr-17-preventing-ios"
---

## Statement

Safari iOS tự zoom vào ô input khi font-size của input nhỏ hơn 16px.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
