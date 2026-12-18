#!/usr/bin/env python3
"""
Stage 3 Hard Gate Validator (HG-03 & HG-04):
- Verifies accounting identities across Consolidated P&L, 5-Variant Unit Economics,
  Balance Sheet (Assets == Liabilities + Equity), and Cash Flow (FCF == OCF + CFI).
- Verifies Loaded Labor multiplier >= 1.25 and 3-tier evidence tagging coverage.
"""
import argparse
import csv
import json
import pathlib
import sys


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
        check((pdir / f).exists(), "HG-03", f"Missing required markdown file: {f}")

    contract_path = pdir / "contracts/stage3-finance.json"
    check(contract_path.exists(), "HG-03", "Missing contracts/stage3-finance.json")
    if not contract_path.exists():
        print("STAGE 3 HARD GATE FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    contract = json.loads(contract_path.read_text(encoding="utf-8"))
    check(contract.get("contractVersion") == "1.0.0", "HG-03", "contractVersion must be 1.0.0.")

    # HG-04: Loaded labor & non-obvious levers
    llm = contract.get("loadedLaborMultiplier", 0)
    check(isinstance(llm, (int, float)) and llm >= 1.25, "HG-04", f"loadedLaborMultiplier ({llm}) must be >= 1.25 (BHXH + 13th month).")
    levers = contract.get("nonObviousLevers", [])
    check(isinstance(levers, list) and len(levers) >= 2, "HG-04", "At least 2 nonObviousLevers (MG-04) must be documented.")
    mg = contract.get("mediumGatesPassed", {})
    for k in ("MG-03", "MG-04", "MG-05"):
        check(mg.get(k) is True, "HG-04", f"Medium Gate {k} must be true.")

    csv_cfg = contract.get("csvFiles", {})
    pnl_csv = pdir / csv_cfg.get("consolidatedPnl", "")
    ue_csv = pdir / csv_cfg.get("unitEconomics", "")
    bs_csv = pdir / csv_cfg.get("balanceSheetCashFlow", "")

    for label, fp in [("consolidatedPnl", pnl_csv), ("unitEconomics", ue_csv), ("balanceSheetCashFlow", bs_csv)]:
        check(fp.exists() and fp.is_file(), "HG-03", f"Missing CSV file ({label}): {fp}")

    if pnl_csv.exists():
        with pnl_csv.open(encoding="utf-8") as f:
            pnl_rows = list(csv.DictReader(f))
        pnl = {r["Line_Code"]: float(r["Monthly_VND_Billion"]) for r in pnl_rows}
        # Evidence tagging check
        untagged = [r["Line_Code"] for r in pnl_rows if not r.get("Evidence_Tier", "").strip()]
        check(len(untagged) == 0, "HG-04", f"Untagged Evidence_Tier rows in consolidated P&L: {untagged}")

        # Accounting identities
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

        # Reconcile Unit Economics portfolio sum against Consolidated Retail (1a)
        if ue_csv.exists():
            with ue_csv.open(encoding="utf-8") as f:
                ue_rows = list(csv.DictReader(f))
            variants = [r for r in ue_rows if r["Variant_ID"].startswith("V")]
            tot_row = next((r for r in ue_rows if r["Variant_ID"] == "PORTFOLIO_TOTAL"), None)
            check(len(variants) >= 2 and tot_row is not None, "HG-03", "Unit economics CSV must have >=2 V* variants and PORTFOLIO_TOTAL.")
            if tot_row:
                for col in [
                    "Net_Sales_M_VND", "COGS_M_VND", "Gross_Profit_M_VND",
                    "Labor_M_VND", "Controllable_OpEx_M_VND", "Occupancy_Rent_M_VND",
                    "Store_EBITDA_M_VND", "Depreciation_M_VND", "Store_EBIT_M_VND"
                ]:
                    calc = sum(int(r["Store_Count"]) * float(r[col]) for r in variants)
                    rec = float(tot_row[col])
                    check(abs(calc - rec) < 0.2, "HG-03", f"Unit Economics {col} sum ({calc:.2f}) != PORTFOLIO_TOTAL ({rec:.2f}).")
                retail_b = float(tot_row["Net_Sales_M_VND"]) / 1000.0
                rel_err = abs(retail_b - pnl["1a"]) / max(0.001, pnl["1a"])
                check(rel_err < 0.002, "HG-03", f"Unit Economics total retail ({retail_b:.3f}B) != Consolidated 1a ({pnl['1a']:.3f}B).")

    if bs_csv.exists():
        with bs_csv.open(encoding="utf-8") as f:
            bs_rows = list(csv.DictReader(f))
        assets = sum(float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] in ("Current Assets", "Non-Current Assets"))
        liab = sum(float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Liabilities")
        eq = sum(float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Equity")
        check(abs(assets - (liab + eq)) < 0.001, "HG-03", f"Balance Sheet does not balance: Assets={assets:.3f} != L+E={liab + eq:.3f}.")

        ocf_items = [float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Operating (OCF)" and "TỔNG" not in r["Line_Item_VI"]]
        ocf_tot = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Operating (OCF)" and "TỔNG" in r["Line_Item_VI"]), None)
        cfi_items = [float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Investing (CFI)" and "TỔNG" not in r["Line_Item_VI"]]
        cfi_tot = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Investing (CFI)" and "TỔNG" in r["Line_Item_VI"]), None)
        fcf = next((float(r["Amount_VND_Billion"]) for r in bs_rows if r["Section"] == "Free Cash Flow"), None)
        if ocf_tot is not None and cfi_tot is not None and fcf is not None:
            check(abs(sum(ocf_items) - ocf_tot) < 0.01, "HG-03", f"OCF items sum ({sum(ocf_items):.2f}) != OCF total ({ocf_tot:.2f}).")
            check(abs(sum(cfi_items) - cfi_tot) < 0.01, "HG-03", f"CFI items sum ({sum(cfi_items):.2f}) != CFI total ({cfi_tot:.2f}).")
            check(abs((ocf_tot + cfi_tot) - fcf) < 0.01, "HG-03", f"FCF ({fcf:.2f}) != OCF + CFI ({ocf_tot + cfi_tot:.2f}).")

    if errors:
        print(f"STAGE 3 HARD GATE FAILED ({len(errors)} error(s)):\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    print("STAGE 3 HARD GATE PASS (HG-03 Accounting Identity + HG-04 Loaded Labor & 3-Tier Tagging verified).")


if __name__ == "__main__":
    main()
