---
id: "claim-never-disable-zoom"
title: "Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối "
object_type: "claim"
status: "active"
statement: "Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối thiểu phóng 2x, best practice là 5x."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a003", "a004"]
evidence:
  - atom: "a003"
    run: "webuiux-261219"
    source: "developer-mozilla-org-en-us-docs-web-html-reference-elements"
    evidence_uri: "_evidence/webuiux-261219/sources/mdn-viewport-meta.txt"
    quote: "Disabling zooming capabilities by setting user-scalable to a value of no prevents people experiencing low vision conditions from being able to read and understand page content."
  - atom: "a004"
    run: "webuiux-261219"
    source: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
    evidence_uri: "_evidence/webuiux-261219/sources/csstricks-ios-input-zoom.txt"
    quote: "You either disable all zooming (accessibility disaster!) or have to deal with setting 16px"
link_types:
  - link_type: "supported-by"
    target_id: "developer-mozilla-org-en-us-docs-web-html-reference-elements"
  - link_type: "supported-by"
    target_id: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
---

## Statement

Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối thiểu phóng 2x, best practice là 5x.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
