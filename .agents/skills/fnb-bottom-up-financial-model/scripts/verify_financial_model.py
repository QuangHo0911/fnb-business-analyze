#!/usr/bin/env python3
"""
Stage 3 Hard Gate Validator (HG-03 & HG-04):
- Validates JSON contract against canonical resources/stage3-finance-contract.json.
- Rejects empty/stub markdown files (< 200 chars).
- Enforces P&L required lines, sign conventions, Annualized == Monthly * 12,
  and strict Evidence_Tier grammar (blocking "BOGUS").
- Enforces Unit Economics Store_Count >= 1, total store count match, and
  6-column UE <-> Consolidated P&L reconciliation.
- Fails closed on missing Balance Sheet or Cash Flow "TỔNG" rows.
- Cross-checks Stage 1 -> Stage 2 -> Stage 3 consistency when upstream contracts exist.
- Links loadedLaborMultiplier >= 1.25 to P&L line 4a when baseLaborMonthlyB is declared.
"""
import argparse
import csv
import json
import pathlib
import re
import sys

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
SCHEMA_PATH = SCRIPT_DIR.parent / "resources" / "stage3-finance-contract.json"
LIB_DIR = SCRIPT_DIR.parents[1] / "fnb-case-study-orchestrator" / "scripts" / "lib"
sys.path.insert(0, str(LIB_DIR))
from schema_check import validate_schema  # noqa: E402

EVIDENCE_TIER_RE = re.compile(r"^(Derived|T[123]([+/]T[123])*)$")
REQUIRED_PNL_CODES = [
    "1", "1a", "1b",
    "2", "2a", "2b",
    "3",
    "4", "4a", "4b", "4c",
    "5", "5_SUB",
    "6", "6a", "6b",
    "7", "8", "8_MEMO",
    "9", "10", "11", "12",
]
POSITIVE_CODES = ["1", "1a", "1b"]
NEGATIVE_OR_ZERO_CODES = ["2", "2a", "2b", "4", "4a", "4b", "4c", "5", "6", "6a", "6b", "7", "11"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project-dir", required=True)
    args = parser.parse_args()

    pdir = pathlib.Path(args.project_dir).resolve()
    errors = []

    def check(cond, code, msg):
        if not cond:
            errors.append(f"[{code}] {msg}")

    required_md = [
        "01-monthly-financial-statements.md",
        "02-bottom-up-workings-and-assumptions.md",
        "03-source-register-and-evidence-audit.md",
    ]
    for f in required_md:
        fp = pdir / f
        check(fp.exists(), "HG-03", f"Missing required markdown file: {f}")
        if fp.exists():
            txt = fp.read_text(encoding="utf-8").strip()
            check(len(txt) >= 200, "HG-03", f"{f} is too short or empty ({len(txt)} chars < 200 min).")

    contract_path = pdir / "contracts/stage3-finance.json"
    check(contract_path.exists(), "HG-03", "Missing contracts/stage3-finance.json")
    if not contract_path.exists():
        print("STAGE 3 HARD GATE FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
    for s_err in validate_schema(contract, schema):
        check(False, "HG-03", f"Schema: {s_err}")

    model_scope = contract.get("modelScope", "chain")
    ue_mode = contract.get("unitEconomicsMode", "store_variants")
    llm = contract.get("loadedLaborMultiplier", 0)

    csv_cfg = contract.get("csvFiles", {})
    pnl_csv = pdir / csv_cfg.get("consolidatedPnl", "")
    ue_csv = pdir / csv_cfg.get("unitEconomics", "")
    bs_csv = pdir / csv_cfg.get("balanceSheetCashFlow", "")

    for label, fp in [("consolidatedPnl", pnl_csv), ("unitEconomics", ue_csv), ("balanceSheetCashFlow", bs_csv)]:
        check(fp.exists() and fp.is_file() and fp.stat().st_size > 0, "HG-03", f"Missing or empty CSV file ({label}): {fp}")

    pnl = {}
    tot_row = None
    if pnl_csv.exists() and pnl_csv.is_file() and pnl_csv.stat().st_size > 0:
        with pnl_csv.open(encoding="utf-8") as f:
            pnl_rows = list(csv.DictReader(f))
        check(len(pnl_rows) > 0, "HG-03", "Consolidated P&L CSV has 0 data rows.")
        pnl = {r["Line_Code"]: float(r["Monthly_VND_Billion"]) for r in pnl_rows if r.get("Line_Code")}

        # Strict Evidence_Tier grammar
        bad_tiers = [
            (r.get("Line_Code"), r.get("Evidence_Tier", ""))
            for r in pnl_rows
            if not EVIDENCE_TIER_RE.match(r.get("Evidence_Tier", "").strip())
        ]
        check(len(bad_tiers) == 0, "HG-04", f"Invalid or empty Evidence_Tier rows in consolidated P&L: {bad_tiers}")

        # Required line codes
        missing_codes = [c for c in REQUIRED_PNL_CODES if c not in pnl]
        check(len(missing_codes) == 0, "HG-03", f"Missing required P&L Line_Code(s): {missing_codes}")

        # Sign conventions
        for c in POSITIVE_CODES:
            if c in pnl:
                check(pnl[c] >= 0, "HG-03", f"P&L revenue line {c} ({pnl[c]}) must be >= 0.")
        for c in NEGATIVE_OR_ZERO_CODES:
            if c in pnl:
                check(pnl[c] <= 0, "HG-03", f"P&L cost/expense line {c} ({pnl[c]}) must be <= 0.")

        # Annualized == Monthly * 12
        if pnl_rows and "Annualized_VND_Billion" in pnl_rows[0]:
            for r in pnl_rows:
                lc = r.get("Line_Code", "?")
                mon = float(r["Monthly_VND_Billion"])
                ann = float(r["Annualized_VND_Billion"])
                tol = max(0.05, abs(mon) * 0.005)
                check(
                    abs(ann - mon * 12.0) <= tol,
                    "HG-03",
                    f"P&L line {lc}: Annualized ({ann:.4f}) != Monthly*12 ({mon*12:.4f}).",
                )

        # Accounting identities
        if not missing_codes:
            check(abs(pnl["1"] - (pnl["1a"] + pnl["1b"])) < 1e-4, "HG-03", "P&L Net Revenue != 1a + 1b.")
            check(abs(pnl["2"] - (pnl["2a"] + pnl["2b"])) < 1e-4, "HG-03", "P&L COGS != 2a + 2b.")
            check(abs(pnl["3"] - (pnl["1"] + pnl["2"])) < 1e-4, "HG-03", "P&L Gross Profit != Net Revenue + COGS.")
            check(abs(pnl["4"] - (pnl["4a"] + pnl["4b"] + pnl["4c"])) < 1e-4, "HG-03", "P&L Store OpEx != 4a + 4b + 4c.")
            check(abs(pnl["5_SUB"] - (pnl["3"] + pnl["4"] + pnl["5"])) < 1e-4, "HG-03", "P&L Contribution EBITDA mismatch.")
            check(abs(pnl["6"] - (pnl["6a"] + pnl["6b"])) < 1e-4, "HG-03", "P&L D&A != 6a + 6b.")
            check(abs(pnl["8"] - (pnl["5_SUB"] + pnl["6"] + pnl["7"])) < 1e-4, "HG-03", "P&L EBIT != Contribution EBITDA + D&A + G&A.")
            check(abs(pnl["8_MEMO"] - (pnl["8"] - pnl["6"])) < 1e-4, "HG-03", "P&L Company EBITDA != EBIT - D&A (negative D&A).")
            check(abs(pnl["10"] - (pnl["8"] + pnl["9"])) < 1e-4, "HG-03", "P&L EBT != EBIT + Net Interest.")
            check(abs(pnl["12"] - (pnl["10"] + pnl["11"])) < 1e-4, "HG-03", "P&L Net Income != EBT + Tax.")

        # Loaded labor linkage to P&L line 4a
        if "baseLaborMonthlyB" in contract and "4a" in pnl:
            base_labor = float(contract["baseLaborMonthlyB"])
            actual_mult = abs(pnl["4a"]) / base_labor
            check(actual_mult >= 1.25, "HG-04", f"Actual labor multiplier |4a|/baseLaborMonthlyB ({actual_mult:.3f}) < 1.25.")
            if isinstance(llm, (int, float)):
                check(
                    abs(actual_mult - llm) <= 0.05,
                    "HG-04",
                    f"Actual labor multiplier ({actual_mult:.3f}) diverges >0.05 from declared loadedLaborMultiplier ({llm}).",
                )

        # Reconcile Unit Economics against Consolidated P&L (all 6 overlapping lines)
        if ue_csv.exists() and ue_csv.is_file() and ue_csv.stat().st_size > 0:
            with ue_csv.open(encoding="utf-8") as f:
                ue_rows = list(csv.DictReader(f))
            variants = [r for r in ue_rows if r["Variant_ID"].startswith("V")]
            tot_row = next((r for r in ue_rows if r["Variant_ID"] == "PORTFOLIO_TOTAL"), None)
            check(len(variants) >= 2 and tot_row is not None, "HG-03", "Unit economics CSV must have >=2 V* rows and PORTFOLIO_TOTAL.")
            if tot_row:
                tot_stores = int(tot_row["Store_Count"])
                check(tot_stores >= 1, "HG-03", f"PORTFOLIO_TOTAL Store_Count ({tot_stores}) must be >= 1.")
                for r in variants:
                    sc = int(r["Store_Count"])
                    check(sc >= 1, "HG-03", f"Variant {r['Variant_ID']} Store_Count ({sc}) must be >= 1.")
                    if ue_mode == "channel_split":
                        check(sc == 1, "HG-03", f"channel_split row {r['Variant_ID']} must have Store_Count == 1 (got {sc}).")
                if ue_mode == "store_variants":
                    sum_stores = sum(int(r["Store_Count"]) for r in variants)
                    check(
                        sum_stores == tot_stores,
                        "HG-03",
                        f"Unit Economics Store_Count sum ({sum_stores}) != PORTFOLIO_TOTAL ({tot_stores}).",
                    )
                else:
                    check(tot_stores == 1, "HG-03", f"channel_split PORTFOLIO_TOTAL Store_Count ({tot_stores}) must be 1.")

                for col in [
                    "Net_Sales_M_VND", "COGS_M_VND", "Gross_Profit_M_VND",
                    "Labor_M_VND", "Controllable_OpEx_M_VND", "Occupancy_Rent_M_VND",
                    "Store_EBITDA_M_VND", "Depreciation_M_VND", "Store_EBIT_M_VND",
                ]:
                    if ue_mode == "channel_split":
                        calc = sum(float(r[col]) for r in variants)
                    else:
                        calc = sum(int(r["Store_Count"]) * float(r[col]) for r in variants)
                    rec = float(tot_row[col])
                    check(abs(calc - rec) < 0.2, "HG-03", f"Unit Economics {col} sum ({calc:.2f}) != PORTFOLIO_TOTAL ({rec:.2f}).")

                ue_pnl_pairs = [
                    ("Net_Sales_M_VND", "1a"),
                    ("COGS_M_VND", "2a"),
                    ("Labor_M_VND", "4a"),
                    ("Occupancy_Rent_M_VND", "4b"),
                    ("Controllable_OpEx_M_VND", "4c"),
                    ("Depreciation_M_VND", "6a"),
                ]
                for col, lc in ue_pnl_pairs:
                    if lc in pnl:
                        ue_b = float(tot_row[col]) / 1000.0
                        pnl_b = pnl[lc]
                        tol = max(0.02, abs(pnl_b) * 0.005)
                        check(
                            abs(ue_b - pnl_b) <= tol,
                            "HG-03",
                            f"UE {col} ({ue_b:.4f}B) != Consolidated P&L {lc} ({pnl_b:.4f}B).",
                        )

    if bs_csv.exists() and bs_csv.is_file() and bs_csv.stat().st_size > 0:
        with bs_csv.open(encoding="utf-8") as f:
            bs_rows = list(csv.DictReader(f))
        asset_rows = [r for r in bs_rows if r["Section"] in ("Current Assets", "Non-Current Assets")]
        liab_rows = [r for r in bs_rows if r["Section"] == "Liabilities"]
        eq_rows = [r for r in bs_rows if r["Section"] == "Equity"]
        check(len(asset_rows) >= 1 and len(liab_rows) >= 1 and len(eq_rows) >= 1, "HG-03", "Balance Sheet must include Assets, Liabilities, and Equity rows.")
        assets = sum(float(r["Amount_VND_Billion"]) for r in asset_rows)
        liab = sum(float(r["Amount_VND_Billion"]) for r in liab_rows)
        eq = sum(float(r["Amount_VND_Billion"]) for r in eq_rows)
        check(abs(assets - (liab + eq)) < 0.001, "HG-03", f"Balance Sheet does not balance: Assets={assets:.3f} != L+E={liab + eq:.3f}.")

        # Fail-closed Cash Flow check
        ocf_items = [float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Operating (OCF)" and "TỔNG" not in r["Line_Item_VI"]]
        ocf_tot = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Operating (OCF)" and "TỔNG" in r["Line_Item_VI"]), None)
        cfi_items = [float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Investing (CFI)" and "TỔNG" not in r["Line_Item_VI"]]
        cfi_tot = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Investing (CFI)" and "TỔNG" in r["Line_Item_VI"]), None)
        fcf = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Free Cash Flow"), None)
        check(ocf_tot is not None and len(ocf_items) >= 1, "HG-03", "Cash Flow missing Operating (OCF) line items or TỔNG row.")
        check(cfi_tot is not None and len(cfi_items) >= 1, "HG-03", "Cash Flow missing Investing (CFI) line items or TỔNG row.")
        check(fcf is not None, "HG-03", "Cash Flow missing Free Cash Flow row.")
        if ocf_tot is not None and cfi_tot is not None and fcf is not None:
            check(abs(sum(ocf_items) - ocf_tot) < 0.01, "HG-03", f"OCF items sum ({sum(ocf_items):.2f}) != OCF total ({ocf_tot:.2f}).")
            check(abs(sum(cfi_items) - cfi_tot) < 0.01, "HG-03", f"CFI items sum ({sum(cfi_items):.2f}) != CFI total ({cfi_tot:.2f}).")
            check(abs((ocf_tot + cfi_tot) - fcf) < 0.01, "HG-03", f"FCF ({fcf:.2f}) != OCF + CFI ({ocf_tot + cfi_tot:.2f}).")

    # Cross-stage reconciliation: Stage 1 & Stage 2 -> Stage 3
    s1_path = pdir / "contracts/stage1-profile.json"
    if s1_path.exists() and tot_row is not None:
        s1 = json.loads(s1_path.read_text(encoding="utf-8"))
        fp = s1.get("storeFootprint", {})
        ue_tot_stores = int(tot_row["Store_Count"])
        if model_scope == "single_store":
            check(ue_tot_stores == 1, "HG-03", f"single_store model must have PORTFOLIO_TOTAL Store_Count == 1 (got {ue_tot_stores}).")
            if "parentBrandStores" in contract and "totalStores" in fp:
                check(
                    contract["parentBrandStores"] == fp["totalStores"],
                    "HG-03",
                    f"parentBrandStores ({contract['parentBrandStores']}) != Stage 1 totalStores ({fp['totalStores']}).",
                )
        else:
            expected_owned = fp.get("companyOwnedStores", fp.get("totalStores"))
            if isinstance(expected_owned, int):
                check(
                    ue_tot_stores == expected_owned,
                    "HG-03",
                    f"Stage 3 UE Store_Count ({ue_tot_stores}) != Stage 1 expected owned stores ({expected_owned}).",
                )

    s2_path = pdir / "contracts/stage2-demand.json"
    if s2_path.exists() and "1a" in pnl:
        s2 = json.loads(s2_path.read_text(encoding="utf-8"))
        vdem = s2.get("variantDemand", [])
        if model_scope == "single_store":
            matched = any(abs((float(v["monthlyNetSalesMVnd"]) / 1000.0) - pnl["1a"]) <= max(0.01, pnl["1a"] * 0.02) for v in vdem)
            check(matched, "HG-03", f"Stage 3 single_store 1a ({pnl['1a']:.4f}B) matches no Stage 2 variantDemand scenario.")
        elif s1_path.exists():
            s1 = json.loads(s1_path.read_text(encoding="utf-8"))
            variant_counts = {}
            for sv in s1.get("storeVariants", []):
                if sv.get("ownershipType") == "franchised":
                    continue
                vid = sv.get("id") or sv.get("variantId")
                if vid:
                    variant_counts[vid] = int(sv["estimatedStoreCount"])
            if variant_counts and all(v.get("variantId") in variant_counts or any(sv.get("id") == v.get("variantId") and sv.get("ownershipType") == "franchised" for sv in s1.get("storeVariants", [])) for v in vdem):
                s2_retail_b = sum(
                    variant_counts[v["variantId"]] * float(v["monthlyNetSalesMVnd"])
                    for v in vdem
                    if v.get("variantId") in variant_counts
                ) / 1000.0
                rel = abs(s2_retail_b - pnl["1a"]) / max(0.001, pnl["1a"])
                check(rel <= 0.02, "HG-03", f"Stage 2 implied retail sales ({s2_retail_b:.3f}B) diverges >2% from Stage 3 P&L 1a ({pnl['1a']:.3f}B).")

    if errors:
        print(f"STAGE 3 HARD GATE FAILED ({len(errors)} error(s)):\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    print("STAGE 3 HARD GATE PASS (HG-03 Accounting/Cross-Stage/CashFlow + HG-04 Evidence/Labor verified).")


if __name__ == "__main__":
    main()
