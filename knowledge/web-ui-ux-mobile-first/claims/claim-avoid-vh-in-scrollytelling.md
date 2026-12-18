---
id: "claim-avoid-vh-in-scrollytelling"
title: "Không dùng đơn vị vh cho scrollytelling vì thanh địa chỉ mobile co giãn làm đổi chiều cao "
object_type: "claim"
status: "active"
statement: "Không dùng đơn vị vh cho scrollytelling vì thanh địa chỉ mobile co giãn làm đổi chiều cao viewport, khiến scroll trigger giật."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["b005", "b006"]
evidence:
  - atom: "b005"
    run: "webuiux-261219"
    source: "pudding-cool-process-responsive-scrollytelling"
    evidence_uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    quote: "That being said, don’t use vh for scrollytelling."
  - atom: "b006"
    run: "webuiux-261219"
    source: "web-dev-blog-viewport-units"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-viewport-units.txt"
    quote: "Although the viewport size can change, the vw and vh sizes do not. As a result, elements sized to be 100vh tall will bleed out of the viewport."
link_types:
  - link_type: "supported-by"
    target_id: "pudding-cool-process-responsive-scrollytelling"
  - link_type: "supported-by"
    target_id: "web-dev-blog-viewport-units"
---

## Statement

Không dùng đơn vị vh cho scrollytelling vì thanh địa chỉ mobile co giãn làm đổi chiều cao viewport, khiến scroll trigger giật.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
