---
id: "claim-mobile-first-single-column-then-enhance"
title: "Mobile first: dựng layout một cột cho màn hẹp trước, sau đó dùng media query để thêm layou"
object_type: "claim"
status: "active"
statement: "Mobile first: dựng layout một cột cho màn hẹp trước, sau đó dùng media query để thêm layout nhiều cột khi đủ bề rộng."
claim_type: "FACT"
confidence: "HIGH"
atom_ids: ["a005", "b001", "d001"]
evidence:
  - atom: "a005"
    run: "webuiux-261219"
    source: "developer-mozilla-org-en-us-docs-learn-web-development-core"
    evidence_uri: "_evidence/webuiux-261219/sources/mdn-responsive-design.txt"
    quote: "A common approach when using media queries is to create a simple single-column layout for narrow-screen devices (for example, mobile phones), then check for wider screens and implement a multiple-column layout when you know that you have enough screen width to handle it."
  - atom: "b001"
    run: "webuiux-261219"
    source: "pudding-cool-process-responsive-scrollytelling"
    evidence_uri: "_evidence/webuiux-261219/sources/pudding-responsive-scrollytelling.txt"
    quote: "The main advantage of starting with mobile first is that it forces you to pare down your experience to the"
  - atom: "d001"
    run: "webuiux-261219"
    source: "design-system-service-gov-uk-styles-layout"
    evidence_uri: "_evidence/webuiux-261219/sources/govuk-ds-layout.txt"
    quote: "Design for small screens first, starting with a single-column layout."
link_types:
  - link_type: "supported-by"
    target_id: "developer-mozilla-org-en-us-docs-learn-web-development-core"
  - link_type: "supported-by"
    target_id: "pudding-cool-process-responsive-scrollytelling"
  - link_type: "supported-by"
    target_id: "design-system-service-gov-uk-styles-layout"
---

## Statement

Mobile first: dựng layout một cột cho màn hẹp trước, sau đó dùng media query để thêm layout nhiều cột khi đủ bề rộng.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
