#!/usr/bin/env python3
"""
Negative & Positive Regression Test Suite for F&B Case Study Hard Gates (HG-01..12).
Runs entirely in a temporary directory — never modifies case-study/ files.
Proves Gate Theater payloads FAIL loudly and a clean synthetic fixture PASSES.
"""
import copy
import hashlib
import json
import pathlib
import shutil
import struct
import subprocess
import sys
import tempfile

REPO = pathlib.Path(__file__).resolve().parents[4]
SKILLS = REPO / ".agents" / "skills"

V_S1 = ["node", str(SKILLS / "fnb-business-intelligence/scripts/verify_stage1_profile.mjs")]
V_S2 = ["node", str(SKILLS / "fnb-forensic-demand-pricing/scripts/verify_stage2_demand.mjs")]
V_S3 = ["python3", str(SKILLS / "fnb-bottom-up-financial-model/scripts/verify_financial_model.py")]
V_S4 = ["node", str(SKILLS / "fnb-brand-visual-dna-art/scripts/verify_brand_art.mjs")]
V_ORCH = ["node", str(SKILLS / "fnb-case-study-orchestrator/scripts/verify_fnb_case_study_run.mjs")]


def make_1280x720_png(path: pathlib.Path, pad_bytes: int = 12000):
    """Minimal valid 1280x720 PNG header (passes readImageDimensions + >=10 KB budget)."""
    import zlib
    width, height = 1280, 720
    def chunk(ctype: bytes, data: bytes) -> bytes:
        c = ctype + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c) & 0xFFFFFFFF)
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)
    # Valid single-line tiny payload inflated later? Build real tiny solid RGB image
    raw_row = b"\x00" + (b"\xf9\xf9\xf9" * width)
    idat = zlib.compress(raw_row * height, level=1)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat)
    # Add tEXt padding chunk so file size >= 12 KB
    pad = b"comment\x00" + (b"x" * pad_bytes)
    png += chunk(b"tEXt", pad) + chunk(b"IEND", b"")
    path.write_bytes(png)


def sha256(p: pathlib.Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def build_valid_fixture(root: pathlib.Path):
    (root / "contracts").mkdir(parents=True)
    (root / "data").mkdir(parents=True)
    (root / "assets").mkdir(parents=True)

    lorem = "Hồ sơ phân tích mẫu dùng cho kiểm thử tự động các cổng Hard Gate HG-01 đến HG-12. " * 6
    for name in [
        "00-business-profile.md",
        "01-demand-receipt-forensics.md",
        "01-monthly-financial-statements.md",
        "02-bottom-up-workings-and-assumptions.md",
        "03-source-register-and-evidence-audit.md",
    ]:
        (root / name).write_text(lorem, encoding="utf-8")

    (root / "brand-visual-dna.md").write_text(
        lorem + "\nVerified colors: #F9F9F9 #1A1A1A #000080\n",
        encoding="utf-8",
    )

    for role in ["hero", "mid", "outro"]:
        make_1280x720_png(root / f"assets/{role}.png")

    (root / "contracts/stage1-profile.json").write_text(json.dumps({
        "contractVersion": "1.0.0",
        "brandName": "Synthetic Coffee",
        "legalEntity": {"companyName": "CTCP Synthetic", "taxCode": "0312345678", "foundedYear": 2022},
        "storeFootprint": {
            "totalStores": 4,
            "companyOwnedStores": 4,
            "franchisedStores": 0,
            "asOfDate": "2026-12-25",
            "sourceUrl": "https://example.com/locations",
        },
        "storeVariants": [
            {"id": "V1", "name": "Office", "estimatedStoreCount": 2, "cashFlowRole": "Weekday cash cow"},
            {"id": "V2", "name": "Street", "estimatedStoreCount": 2, "cashFlowRole": "All-day visibility"},
        ],
        "coreThesis": "Synthetic coffee chain validating accounting identities and schema checks.",
        "publicAnchors": [
            {"metric": "Stores", "value": "4", "source": "https://example.com/locations"},
            {"metric": "VAT", "value": "8%", "source": "NQ 204/2025/QH15"},
        ],
        "correctionsLog": [],
        "mediumGateMG01Passed": True,
    }), encoding="utf-8")

    (root / "contracts/stage2-demand.json").write_text(json.dumps({
        "contractVersion": "1.0.0",
        "posSystem": "iPOS.vn",
        "eInvoiceSystem": "M-Invoice",
        "vatRate": 0.08,
        "estimatedDiscountRate": 0.04,
        "verifiedReceipts": [
            {
                "id": "R1",
                "type": "e_invoice",
                "branch": "District 1",
                "sourceUrl": "https://www.scribd.com/document/123456789/sample-invoice",
                "evidenceTier": "T1",
            }
        ],
        "variantDemand": [
            {"variantId": "V1", "netAovVnd": 100000, "ordersPerActiveDay": 100, "activeDaysPerMonth": 25, "monthlyNetSalesMVnd": 250.0},
            {"variantId": "V2", "netAovVnd": 100000, "ordersPerActiveDay": 100, "activeDaysPerMonth": 25, "monthlyNetSalesMVnd": 250.0},
        ],
        "mediumGateMG02Passed": True,
    }), encoding="utf-8")

    # Retail 1a = 4 * 0.25B = 1.00B/mo; Non-retail 1b = 0.00B; Base labor = 0.15B; Loaded 4a = -0.20B (1.333x)
    (root / "data/pnl.csv").write_text(
        "Line_Code,Line_Item_VI,Monthly_VND_Billion,Annualized_VND_Billion,Evidence_Tier\n"
        "1,Tong DT thuan,1.00,12.00,Derived\n"
        "1a,Ban le,1.00,12.00,T1+T2\n"
        "1b,Khac,0.00,0.00,T3\n"
        "2,Gia von,-0.30,-3.60,T2\n"
        "2a,COGS ban le,-0.30,-3.60,T2\n"
        "2b,COGS khac,0.00,0.00,T3\n"
        "3,Loi nhuan gop,0.70,8.40,Derived\n"
        "4,Store OpEx,-0.45,-5.40,T2\n"
        "4a,Nhan su,-0.20,-2.40,T1+T2\n"
        "4b,Thue mat bang,-0.15,-1.80,T2\n"
        "4c,OpEx kiem soat,-0.10,-1.20,T2+T3\n"
        "5,Khac,0.00,0.00,T3\n"
        "5_SUB,Contribution EBITDA,0.25,3.00,Derived\n"
        "6,D&A,-0.08,-0.96,T2\n"
        "6a,DA cua hang,-0.06,-0.72,T2\n"
        "6b,DA HQ,-0.02,-0.24,T2\n"
        "7,HQ G&A,-0.05,-0.60,T3\n"
        "8,EBIT,0.12,1.44,Derived\n"
        "8_MEMO,Company EBITDA,0.20,2.40,Derived\n"
        "9,Lai vay rong,0.00,0.00,T3\n"
        "10,EBT,0.12,1.44,Derived\n"
        "11,Thue TNDN,-0.024,-0.288,T1\n"
        "12,Loi nhuan rong,0.096,1.152,Derived\n",
        encoding="utf-8",
    )
    (root / "data/ue.csv").write_text(
        "Variant_ID,Store_Count,Net_Sales_M_VND,COGS_M_VND,Gross_Profit_M_VND,Labor_M_VND,Controllable_OpEx_M_VND,Occupancy_Rent_M_VND,Store_EBITDA_M_VND,Depreciation_M_VND,Store_EBIT_M_VND\n"
        "V1,2,250,-75,175,-50,-25,-37.5,62.5,-15,47.5\n"
        "V2,2,250,-75,175,-50,-25,-37.5,62.5,-15,47.5\n"
        "PORTFOLIO_TOTAL,4,1000,-300,700,-200,-100,-150,250,-60,190\n",
        encoding="utf-8",
    )
    (root / "data/bs.csv").write_text(
        "Section,Line_Item_VI,Amount_VND_Billion\n"
        "Current Assets,Cash,5.0\n"
        "Non-Current Assets,PP&E,5.0\n"
        "Liabilities,AP,2.0\n"
        "Equity,Capital,8.0\n"
        "Operating (OCF),EBITDA,0.20\n"
        "Operating (OCF),Tax,-0.024\n"
        "Operating (OCF),TỔNG OCF,0.176\n"
        "Investing (CFI),CapEx,-0.10\n"
        "Investing (CFI),TỔNG CFI,-0.10\n"
        "Free Cash Flow,FCF,0.076\n",
        encoding="utf-8",
    )
    (root / "contracts/stage3-finance.json").write_text(json.dumps({
        "contractVersion": "1.0.0",
        "modelScope": "chain",
        "unitEconomicsMode": "store_variants",
        "baseLaborMonthlyB": 0.15,
        "loadedLaborMultiplier": 1.33,
        "csvFiles": {
            "consolidatedPnl": "data/pnl.csv",
            "unitEconomics": "data/ue.csv",
            "balanceSheetCashFlow": "data/bs.csv",
        },
        "nonObviousLevers": [
            "Office variant saves one shift per day via early closing.",
            "Direct bean sourcing locks retail COGS below 30 percent.",
        ],
        "mediumGatesPassed": {"MG-03": True, "MG-04": True, "MG-05": True},
    }), encoding="utf-8")

    (root / "contracts/stage4-art.json").write_text(json.dumps({
        "contractVersion": "1.0.0",
        "houseStyle": "japanese-ink-warm-watercolor",
        "brandDnaPath": "brand-visual-dna.md",
        "auditedUrls": ["https://example.com"],
        "brandHexColors": ["#F9F9F9", "#1A1A1A", "#000080"],
        "illustrations": [
            {"role": r, "relativePath": f"assets/{r}.png", "inspectedViaReadFile": True, "zeroTextVerified": True}
            for r in ["hero", "mid", "outro"]
        ],
        "generatorDisclosure": "Synthetic test PNGs generated deterministically for automated tests.",
        "mediumGatesPassed": {"MG-06": True, "MG-07": True},
    }), encoding="utf-8")

    manifest = {
        "contractVersion": "1.0.0",
        "slug": "synthetic",
        "brandName": "Synthetic Coffee",
        "projectDir": ".",
        "createdAt": "2026-12-25T10:00:00Z",
        "pipelineConfig": {
            "mode": "analysis_only",
            "approvalMode": "human_gate",
            "illustrationStyle": "japanese-ink-warm-watercolor",
        },
        "humanGates": {
            "HUM-01": {
                "status": "approved", "approvedBy": "tester", "approvedAt": "2026-12-25T10:05:00Z",
                "artifactHashes": {"contracts/stage1-profile.json": sha256(root / "contracts/stage1-profile.json")},
            },
            "HUM-02": {
                "status": "approved", "approvedBy": "tester", "approvedAt": "2026-12-25T10:10:00Z",
                "artifactHashes": {"contracts/stage2-demand.json": sha256(root / "contracts/stage2-demand.json")},
            },
            "HUM-03": {
                "status": "approved", "approvedBy": "tester", "approvedAt": "2026-12-25T10:15:00Z",
                "artifactHashes": {"data/pnl.csv": sha256(root / "data/pnl.csv")},
            },
            "HUM-04": {"status": "skipped_by_mode"},
            "HUM-05": {"status": "skipped_by_mode"},
            "HUM-06": {"status": "skipped_by_mode"},
        },
        "stages": {
            "stage1": {"status": "completed", "contractPath": "contracts/stage1-profile.json"},
            "stage2": {"status": "completed", "contractPath": "contracts/stage2-demand.json"},
            "stage3": {"status": "completed", "contractPath": "contracts/stage3-finance.json"},
            "stage4": {"status": "skipped_by_mode", "contractPath": "contracts/stage4-art.json"},
            "stage5": {"status": "skipped_by_mode", "contractPath": "contracts/stage5-copy.json"},
            "stage6": {"status": "skipped_by_mode", "contractPath": "contracts/stage6-web-qa.json"},
        },
        "handoffReadiness": {"readyToPublish": True, "blockingReasons": []},
    }
    (root / "synthetic.pipeline-run.json").write_text(json.dumps(manifest), encoding="utf-8")


def run_case(name: str, cmd: list[str], expect_fail: bool, expected_substr: str = "") -> bool:
    r = subprocess.run(cmd, capture_output=True, text=True)
    out = (r.stdout or "") + "\n" + (r.stderr or "")
    failed = r.returncode != 0
    if expect_fail:
        ok = failed and (expected_substr in out if expected_substr else True)
    else:
        ok = not failed
    status = "OK" if ok else "FAIL"
    print(f"[{status}] {name} (exit={r.returncode}, expect_fail={expect_fail})")
    if not ok:
        print("  OUTPUT:", out.strip()[:600])
    return ok


def main():
    passed = 0
    total = 0
    with tempfile.TemporaryDirectory(prefix="fnb-gate-tests-") as td:
        base = pathlib.Path(td) / "valid"
        build_valid_fixture(base)

        def case(name, fn, cmd, expect_fail=True, substr=""):
            nonlocal passed, total
            total += 1
            work = pathlib.Path(td) / f"case_{total}"
            shutil.copytree(base, work)
            fn(work)
            resolved_cmd = [str(work) if c == "__WORK__" else str(work / "synthetic.pipeline-run.json") if c == "__MANIFEST__" else c for c in cmd]
            if run_case(name, resolved_cmd, expect_fail, substr):
                passed += 1

        # 0. Positive baselines
        case("POS: Stage 1 valid", lambda w: None, V_S1 + ["--project-dir", "__WORK__"], False)
        case("POS: Stage 2 valid", lambda w: None, V_S2 + ["--project-dir", "__WORK__"], False)
        case("POS: Stage 3 valid", lambda w: None, V_S3 + ["--project-dir", "__WORK__"], False)
        case("POS: Stage 4 valid (cross-platform PNG)", lambda w: None, V_S4 + ["--project-dir", "__WORK__", "--check-files"], False)
        case("POS: Orchestrator valid (strict human_gate + SHA-256)", lambda w: None, V_ORCH + ["--run-manifest", "__MANIFEST__"], False)

        # 1. Empty 0-byte markdown
        case("NEG: Stage 1 0-byte markdown", lambda w: (w / "00-business-profile.md").write_bytes(b""), V_S1 + ["--project-dir", "__WORK__"], True, "too short")
        # 2. Stage 1 missing correctionsLog / negative stores
        def s1_bad(w):
            p = w / "contracts/stage1-profile.json"
            d = json.loads(p.read_text()); d.pop("correctionsLog"); d["storeFootprint"]["totalStores"] = -99
            p.write_text(json.dumps(d))
        case("NEG: Stage 1 missing correctionsLog & -99 stores", s1_bad, V_S1 + ["--project-dir", "__WORK__"], True, "Schema")

        # 3. Stage 2 BOGUS tier & homepage T1 URL
        def s2_bogus(w):
            p = w / "contracts/stage2-demand.json"
            d = json.loads(p.read_text()); d["verifiedReceipts"][0]["evidenceTier"] = "BOGUS"
            p.write_text(json.dumps(d))
        case("NEG: Stage 2 BOGUS evidenceTier", s2_bogus, V_S2 + ["--project-dir", "__WORK__"], True, "BOGUS")

        def s2_home(w):
            p = w / "contracts/stage2-demand.json"
            d = json.loads(p.read_text()); d["verifiedReceipts"][0]["sourceUrl"] = "https://www.highlandscoffee.com.vn"
            p.write_text(json.dumps(d))
        case("NEG: Stage 2 bare homepage tagged T1", s2_home, V_S2 + ["--project-dir", "__WORK__"], True, "homepage")

        # 4. Stage 3 positive COGS (+0.30 instead of -0.30)
        def s3_pos_cogs(w):
            p = w / "data/pnl.csv"
            t = p.read_text().replace("2,Gia von,-0.30,-3.60", "2,Gia von,0.30,3.60").replace("2a,COGS ban le,-0.30,-3.60", "2a,COGS ban le,0.30,3.60").replace("3,Loi nhuan gop,0.70,8.40", "3,Loi nhuan gop,1.30,15.60")
            p.write_text(t)
        case("NEG: Stage 3 positive COGS", s3_pos_cogs, V_S3 + ["--project-dir", "__WORK__"], True, "must be <= 0")

        # 5. Stage 3 bogus Evidence_Tier
        case("NEG: Stage 3 BOGUS Evidence_Tier", lambda w: (w / "data/pnl.csv").write_text((w / "data/pnl.csv").read_text().replace("Derived", "BOGUS", 1)), V_S3 + ["--project-dir", "__WORK__"], True, "BOGUS")

        # 6. Stage 3 wrong Annualized
        case("NEG: Stage 3 Annualized=9999", lambda w: (w / "data/pnl.csv").write_text((w / "data/pnl.csv").read_text().replace("12.00", "9999.00", 1)), V_S3 + ["--project-dir", "__WORK__"], True, "Annualized")

        # 7. Stage 3 missing Cash Flow TONG row
        case("NEG: Stage 3 missing Cash Flow rows", lambda w: (w / "data/bs.csv").write_text("\n".join((w / "data/bs.csv").read_text().splitlines()[:5]) + "\n"), V_S3 + ["--project-dir", "__WORK__"], True, "Cash Flow missing")

        # 8. Stage 3 negative Store_Count (-99) & 999 vs 1 mismatch
        def s3_neg_store(w):
            p = w / "data/ue.csv"
            p.write_text(p.read_text().replace("V1,2,", "V1,103,").replace("V2,2,", "V2,-99,"))
        case("NEG: Stage 3 -99 Store_Count", s3_neg_store, V_S3 + ["--project-dir", "__WORK__"], True, ">= 1")

        # 9. Stage 3 UE <-> P&L Labor mismatch while 1a matches
        case("NEG: Stage 3 UE<->PNL Labor mismatch", lambda w: (w / "data/ue.csv").write_text((w / "data/ue.csv").read_text().replace("-200,-100,-150,250", "-260,-100,-150,190")), V_S3 + ["--project-dir", "__WORK__"], True, "Labor_M_VND")

        # 10. Stage 3 baseLaborMonthlyB multiplier < 1.25
        def s3_low_labor(w):
            p = w / "contracts/stage3-finance.json"
            d = json.loads(p.read_text()); d["baseLaborMonthlyB"] = 0.19
            p.write_text(json.dumps(d))
        case("NEG: Stage 3 actual labor mult < 1.25", s3_low_labor, V_S3 + ["--project-dir", "__WORK__"], True, "< 1.25")

        # 11. Stage 4 0-byte image
        case("NEG: Stage 4 0-byte image", lambda w: (w / "assets/hero.png").write_bytes(b""), V_S4 + ["--project-dir", "__WORK__", "--check-files"], True, "< 10 KB")

        # 12. Orchestrator pending stage
        def o_pending(w):
            p = w / "synthetic.pipeline-run.json"
            d = json.loads(p.read_text()); d["stages"]["stage2"]["status"] = "pending"
            p.write_text(json.dumps(d))
        case("NEG: Orchestrator pending stage", o_pending, V_ORCH + ["--run-manifest", "__MANIFEST__"], True, "pending")

        # 13. Orchestrator auto_approved + readyToPublish
        def o_auto(w):
            p = w / "synthetic.pipeline-run.json"
            d = json.loads(p.read_text()); d["pipelineConfig"]["approvalMode"] = "auto_approved"; d["humanGates"]["HUM-02"]["status"] = "auto_approved"
            p.write_text(json.dumps(d))
        case("NEG: Orchestrator auto_approved publish blocked", o_auto, V_ORCH + ["--run-manifest", "__MANIFEST__"], True, "draft-only")

        # 14. Orchestrator hardcoded /Users/apple path
        def o_abs(w):
            p = w / "synthetic.pipeline-run.json"
            d = json.loads(p.read_text()); d["projectDir"] = "/Users/apple/fake"
            p.write_text(json.dumps(d))
        case("NEG: Orchestrator rejects /Users/apple path", o_abs, V_ORCH + ["--run-manifest", "__MANIFEST__"], True, "relative")

        # 15. Orchestrator approvedAt < createdAt
        def o_time(w):
            p = w / "synthetic.pipeline-run.json"
            d = json.loads(p.read_text()); d["humanGates"]["HUM-01"]["approvedAt"] = "2026-12-25T09:00:00Z"
            p.write_text(json.dumps(d))
        case("NEG: Orchestrator approvedAt < createdAt", o_time, V_ORCH + ["--run-manifest", "__MANIFEST__"], True, "earlier than createdAt")

        # 16. Orchestrator SHA-256 tamper detection
        case("NEG: Orchestrator tampered artifact SHA-256", lambda w: (w / "data/pnl.csv").write_text((w / "data/pnl.csv").read_text() + "\n"), V_ORCH + ["--run-manifest", "__MANIFEST__"], True, "SHA-256 mismatch")

    print(f"\nSUMMARY: {passed}/{total} regression tests passed.")
    sys.exit(0 if passed == total else 1)


if __name__ == "__main__":
    main()
