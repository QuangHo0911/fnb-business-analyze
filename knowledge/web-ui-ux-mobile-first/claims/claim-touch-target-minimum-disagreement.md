---
id: "claim-touch-target-minimum-disagreement"
title: "Mâu thuẫn ngưỡng tối thiểu: Google/Material khuyến nghị tối thiểu 48dp trong khi WCAG 2.5."
object_type: "claim"
status: "active"
statement: "Mâu thuẫn ngưỡng tối thiểu: Google/Material khuyến nghị tối thiểu 48dp trong khi WCAG 2.5.8 AA chỉ yêu cầu 24 CSS px."
claim_type: "CONTRADICTION"
confidence: "MEDIUM"
atom_ids: ["b034"]
evidence:
  - atom: "b034"
    run: "webuiux-261219"
    source: "support-google-com-accessibility-android-answer-7101858"
    evidence_uri: "_evidence/webuiux-261219/sources/google-android-touch-target.txt"
    quote: "Consider making sure these elements have a width and height of at least 48dp, as described in the Material Design Accessibility guidelines."
link_types:
  - link_type: "supported-by"
    target_id: "support-google-com-accessibility-android-answer-7101858"
  - link_type: "contradicts"
    target_id: "claim-wcag-target-size-minimum-24"
resolution: "Both stand: WCAG 2.2 SC 2.5.8 (24x24 CSS px, AA) is a conformance floor, while Google/Material 48dp, Apple 44pt default and NN/g 1cm are platform design targets for comfortable touch; the pack adopts >=24px as mandatory and >=44px as the design target for primary controls."
---

## Statement

Mâu thuẫn ngưỡng tối thiểu: Google/Material khuyến nghị tối thiểu 48dp trong khi WCAG 2.5.8 AA chỉ yêu cầu 24 CSS px.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
