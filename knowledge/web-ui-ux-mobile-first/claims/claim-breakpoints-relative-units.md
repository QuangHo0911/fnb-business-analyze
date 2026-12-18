---
id: "claim-breakpoints-relative-units"
title: "Breakpoint nên khai báo bằng đơn vị tương đối, không theo kích thước tuyệt đối của một thi"
object_type: "claim"
status: "active"
statement: "Breakpoint nên khai báo bằng đơn vị tương đối, không theo kích thước tuyệt đối của một thiết bị cụ thể."
claim_type: "FACT"
confidence: "HIGH"
atom_ids: ["a006", "a007"]
evidence:
  - atom: "a006"
    run: "webuiux-261219"
    source: "developer-mozilla-org-en-us-docs-learn-web-development-core"
    evidence_uri: "_evidence/webuiux-261219/sources/mdn-responsive-design.txt"
    quote: "If using breakpoints, best practices encourage defining media query breakpoints with relative units rather than absolute sizes of an individual device."
  - atom: "a007"
    run: "webuiux-261219"
    source: "web-dev-articles-responsive-web-design-basics"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-responsive-basics.txt"
    quote: "content shouldn't rely on a particular viewport width to render well."
link_types:
  - link_type: "supported-by"
    target_id: "developer-mozilla-org-en-us-docs-learn-web-development-core"
  - link_type: "supported-by"
    target_id: "web-dev-articles-responsive-web-design-basics"
---

## Statement

Breakpoint nên khai báo bằng đơn vị tương đối, không theo kích thước tuyệt đối của một thiết bị cụ thể.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
