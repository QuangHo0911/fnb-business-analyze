---
id: "claim-never-disable-zoom"
title: "Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối "
object_type: "claim"
status: "active"
statement: "Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối thiểu phóng 2x, best practice là 5x."
claim_type: "FAILURE_MODE"
confidence: "HIGH"
atom_ids: ["a003", "a004", "c016", "c017"]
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
  - atom: "c016"
    run: "webuiux-261219"
    source: "weblog-west-wind-com-posts-2023-apr-17-preventing-ios"
    evidence_uri: "_evidence/webuiux-261219/sources/westwind-ios-input-zoom.txt"
    quote: "So on Android with Chrome or Chromium style browser (also with FireFox Mobile), maximum-scale=1 won't manually pinch and zoom beyond the 100% bound, which is a serious accessibility problem"
  - atom: "c017"
    run: "webuiux-261219"
    source: "www-a11yproject-com-checklist"
    evidence_uri: "_evidence/webuiux-261219/sources/a11yproject-checklist.txt"
    quote: "Ensure that viewport zoom is not disabled."
link_types:
  - link_type: "supported-by"
    target_id: "developer-mozilla-org-en-us-docs-web-html-reference-elements"
  - link_type: "supported-by"
    target_id: "css-tricks-com-16px-or-larger-text-prevents-ios-form-zoom"
  - link_type: "supported-by"
    target_id: "weblog-west-wind-com-posts-2023-apr-17-preventing-ios"
  - link_type: "supported-by"
    target_id: "www-a11yproject-com-checklist"
---

## Statement

Tắt zoom bằng user-scalable=no ngăn người thị lực kém đọc được nội dung; WCAG yêu cầu tối thiểu phóng 2x, best practice là 5x.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
