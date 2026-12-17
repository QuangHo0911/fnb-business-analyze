---
id: "category-matched-sales-cogs-split"
title: "A restaurant chart of accounts must split revenue and COGS into matching food, beverage, a"
object_type: "claim"
status: "active"
statement: "A restaurant chart of accounts must split revenue and COGS into matching food, beverage, and other categories so each cost percentage divides cleanly by its matching sales line."
claim_type: "FACT"
confidence: "HIGH"
atom_ids: ["a13", "a14"]
evidence:
  - atom: "a13"
    run: "fnb-finance-261217"
    source: "www-paperchase-ac-accounting-restaurant-chart-of-accounts"
    evidence_uri: "_evidence/fnb-finance-261217/sources/paperchase-chart-of-accounts.txt"
    quote: "Split revenue by food, beverage and other income, and split cost of goods sold the same way, so every cost percentage has a matching sales figure."
  - atom: "a14"
    run: "fnb-finance-261217"
    source: "www-paperchase-ac-accounting-restaurant-financial-statements"
    evidence_uri: "_evidence/fnb-finance-261217/sources/paperchase-financial-statements.txt"
    quote: "Split sales and cost of sales by category, because food and beverage carry very different margins, and show every line as a percentage of net sales so you can see whether costs moved relative to volume."
link_types:
  - link_type: "supported-by"
    target_id: "www-paperchase-ac-accounting-restaurant-chart-of-accounts"
  - link_type: "supported-by"
    target_id: "www-paperchase-ac-accounting-restaurant-financial-statements"
---

## Statement

A restaurant chart of accounts must split revenue and COGS into matching food, beverage, and other categories so each cost percentage divides cleanly by its matching sales line.

## Evidence

Quotes and captures are recorded in the evidence list of the frontmatter, one entry per ledger atom.
