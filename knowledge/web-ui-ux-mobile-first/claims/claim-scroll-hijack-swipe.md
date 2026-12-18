---
id: "claim-scroll-hijack-swipe"
title: "Cách swipe/tap thay scroll ghi đè hành vi cuộn mặc định của trình duyệt, không nên dùng."
object_type: "claim"
status: "active"
statement: "Cách swipe/tap thay scroll ghi đè hành vi cuộn mặc định của trình duyệt, không nên dùng."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["b008", "b009"]
evidence:
  - atom: "b008"
    run: "webuiux-261219"
    source: "pudding-cool-process-responsive-scrollytelling"
    evidence_uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    quote: "it overrides default scrolling behavior and browser functionality, which I do not recommend."
  - atom: "b009"
    run: "webuiux-261219"
    source: "www-nngroup-com-articles-scrolljacking-101"
    evidence_uri: "_evidence/webuiux-261219/sources/nng-scrolljacking.txt"
    quote: "When a website alters the default scroll functionality, it “hijacks” the user’s control over their device and can generate disorientation."
link_types:
  - link_type: "supported-by"
    target_id: "pudding-cool-process-responsive-scrollytelling"
  - link_type: "supported-by"
    target_id: "www-nngroup-com-articles-scrolljacking-101"
---

## Statement

Cách swipe/tap thay scroll ghi đè hành vi cuộn mặc định của trình duyệt, không nên dùng.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
