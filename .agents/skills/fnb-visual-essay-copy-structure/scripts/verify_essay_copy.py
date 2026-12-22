#!/usr/bin/env python3
"""
Stage 5 Hard Gate Validator (HG-06) + Analytic Rubric v1.1 Structure Advisory:
Runs design-os-vietnamese validate_copy.py --strict on either 04-essay-script.md
or extracted prose from index.html, enforcing 0 errors, 0 PLAIN006, 0 PLAIN007.
Also prints non-blocking structural advisories grounded in
knowledge/business-case-study-writing/ and essay-structure-analytic-rubric.md (v1.1).
"""
import argparse
from collections import Counter
from html.parser import HTMLParser
import json
import pathlib
import re
import subprocess
import sys
import tempfile

VALIDATOR = "/Users/apple/.gemini/config/plugins/design-os-vietnamese/shared/scripts/validate_copy.py"


class ProseExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip_tags = {"script", "style", "svg", "select", "table", "nav", "footer"}
        self.skip_depth = 0
        self.in_block = False
        self.cur = []
        self.blocks = []
        self.h1_text = ""
        self.in_h1 = False

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip_depth += 1
        if self.skip_depth == 0 and tag == "h1":
            self.in_h1 = True
            self.h1_text = ""
        if self.skip_depth == 0 and tag in ("p", "h1", "h2", "h3", "li", "figcaption"):
            self.in_block = True
            self.cur = []

    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip_depth > 0:
            self.skip_depth -= 1
        if self.skip_depth == 0 and tag == "h1":
            self.in_h1 = False
            self.h1_text = re.sub(r"\s+", " ", self.h1_text).strip()
        if self.skip_depth == 0 and tag in ("p", "h1", "h2", "h3", "li", "figcaption") and self.in_block:
            line = re.sub(r"\s+", " ", "".join(self.cur)).strip()
            if line:
                self.blocks.append(line)
            self.in_block = False
            self.cur = []

    def handle_data(self, data):
        if self.skip_depth == 0 and self.in_h1:
            self.h1_text += data
        if self.skip_depth == 0 and self.in_block:
            self.cur.append(data)


def run_structure_advisory(pdir: pathlib.Path, contract: dict, h1_text: str, prose: str):
    advisories = []
    if h1_text.endswith("?"):
        advisories.append("C1: H1 ends with '?' (prefer Answer-First declarative thesis)")
    if not (pdir / "04-essay-script.md").exists() and (pdir / "index.html").exists():
        advisories.append("C2: missing 04-essay-script.md (recommended 1-1 parity with index.html)")
    handoffs = len(re.findall(r"Chốt Hồi\s*\d+", prose))
    if handoffs == 0:
        advisories.append("C3/C5: no 'Chốt Hồi X' ABT/Given-New handoff markers detected")
    if "Phụ lục" not in prose and "method" not in prose.lower():
        advisories.append("C2: no 'Phụ lục' appendix separation label detected")
    score = contract.get("rubricWeightedScore")
    if score is None:
        advisories.append("Rubric v1.1: optional rubricWeightedScore not recorded in stage5-copy.json")
    elif score < 3.0:
        advisories.append(f"Rubric v1.1: rubricWeightedScore={score} < 3.00 publish threshold")

    status = (
        f"Structure advisory (non-blocking): handoffs={handoffs}, "
        f"script_md={(pdir / '04-essay-script.md').exists()}, "
        f"rubric_score={score if score is not None else 'unset'}"
    )
    print(status)
    for a in advisories:
        print(f"  - [ADV] {a}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project-dir", required=True)
    args = parser.parse_args()

    pdir = pathlib.Path(args.project_dir).resolve()
    errors = []

    def check(cond, msg):
        if not cond:
            errors.append(f"[HG-06/Stage5] {msg}")

    contract_path = pdir / "contracts/stage5-copy.json"
    script_md = pdir / "04-essay-script.md"
    index_html = pdir / "index.html"

    check(contract_path.exists(), "Missing contracts/stage5-copy.json")
    check(script_md.exists() or index_html.exists(), "Missing both 04-essay-script.md and index.html.")

    c = {}
    if contract_path.exists():
        c = json.loads(contract_path.read_text(encoding="utf-8"))
        check(c.get("contractVersion") == "1.0.0", "contractVersion must be 1.0.0.")
        check(c.get("aiArtworkDisclosureIncluded") is True, "aiArtworkDisclosureIncluded must be true.")
        mg = c.get("mediumGatesPassed", {})
        check(mg.get("MG-08") is True and mg.get("MG-09") is True, "Medium Gates MG-08 and MG-09 must be true.")

    # Choose source to lint (prefer index.html prose if already rendered, else 04-essay-script.md)
    target_file = None
    tmp_file = None
    h1_text = c.get("headline", "")
    prose_text = ""
    if index_html.exists():
        ex = ProseExtractor()
        ex.feed(index_html.read_text(encoding="utf-8"))
        prose_text = "\n\n".join(ex.blocks)
        if ex.h1_text:
            h1_text = ex.h1_text
        tf = tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8")
        tf.write(prose_text)
        tf.close()
        target_file = pathlib.Path(tf.name)
        tmp_file = target_file
    elif script_md.exists():
        target_file = script_md
        prose_text = script_md.read_text(encoding="utf-8")

    if target_file and pathlib.Path(VALIDATOR).exists():
        res = subprocess.run(["python3", VALIDATOR, str(target_file), "--strict"], capture_output=True, text=True)
        out = res.stdout or ""
        err_match = re.search(r"(\d+)\s+error\(s\)", out)
        err_count = int(err_match.group(1)) if err_match else (0 if res.returncode == 0 else 1)
        rule_counts = Counter(re.findall(r"\b([A-Z]+[0-9]{3})\b", out))
        check(err_count == 0, f"validate_copy.py reported {err_count} error(s).")
        check(rule_counts.get("PLAIN006", 0) == 0, f"Found {rule_counts.get('PLAIN006', 0)} PLAIN006 (dash aside) warnings.")
        check(rule_counts.get("PLAIN007", 0) == 0, f"Found {rule_counts.get('PLAIN007', 0)} PLAIN007 (>2 parentheses/sentence) warnings.")
        plain001 = rule_counts.get("PLAIN001", 0)
        print(f"Linter summary: errors={err_count}, PLAIN006={rule_counts.get('PLAIN006', 0)}, PLAIN007={rule_counts.get('PLAIN007', 0)}, PLAIN001(Medium Gate advisory)={plain001}")
        run_structure_advisory(pdir, c, h1_text, prose_text)
    elif not pathlib.Path(VALIDATOR).exists():
        check(False, f"design-os-vietnamese validator not found at {VALIDATOR}")

    if tmp_file and tmp_file.exists():
        tmp_file.unlink()

    if errors:
        print("STAGE 5 HARD GATE FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    print("STAGE 5 HARD GATE PASS (HG-06 Vietnamese Copy Linter · MG-08 & MG-09 verified).")


if __name__ == "__main__":
    main()
