---
id: "claim-cwv-inp-200ms"
title: "Core Web Vitals: INP tốt khi ≤ 200 ms."
object_type: "claim"
status: "active"
statement: "Core Web Vitals: INP tốt khi ≤ 200 ms."
claim_type: "BENCHMARK"
confidence: "HIGH"
atom_ids: ["a070", "a071", "b030"]
evidence:
  - atom: "a070"
    run: "webuiux-261219"
    source: "web-dev-articles-vitals"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-vitals.txt"
    quote: "To provide a good user experience, pages should have a INP of 200 milliseconds or less."
  - atom: "a071"
    run: "webuiux-261219"
    source: "web-dev-articles-inp"
    evidence_uri: "_evidence/webuiux-261219/sources/webdev-inp.txt"
    quote: "Good INP values are 200 milliseconds or less. Poor values are greater than 500 milliseconds."
  - atom: "b030"
    run: "webuiux-261219"
    source: "www-debugbear-com-docs-metrics-interaction-to-next-paint"
    evidence_uri: "_evidence/webuiux-261219/sources/debugbear-inp.txt"
    quote: "A good INP score is less than 200 milliseconds, while an INP over 500 milliseconds is considered poor"
link_types:
  - link_type: "supported-by"
    target_id: "web-dev-articles-vitals"
  - link_type: "supported-by"
    target_id: "web-dev-articles-inp"
  - link_type: "supported-by"
    target_id: "www-debugbear-com-docs-metrics-interaction-to-next-paint"
---

## Statement

Core Web Vitals: INP tốt khi ≤ 200 ms.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
