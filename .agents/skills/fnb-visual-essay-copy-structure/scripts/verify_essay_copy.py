#!/usr/bin/env python3
"""
Stage 5 Hard Gate Validator (HG-06) + Analytic Rubric v1.1 Structure Advisory:
- Validates contracts/stage5-copy.json against resources/stage5-copy-contract.json.
- Resolves design-os-vietnamese validate_copy.py portably (env var or ~/.gemini/...).
- Extracts prose across body, h1-h4, li, figcaption, table prose cells, footer,
  and direct text nodes inside div/span blocks (skipping pure numeric cells).
- Lints BOTH 04-essay-script.md AND index.html whenever both exist.
"""
import argparse
from collections import Counter
from html.parser import HTMLParser
import json
import os
import pathlib
import re
import subprocess
import sys
import tempfile

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
SCHEMA_PATH = SCRIPT_DIR.parent / "resources" / "stage5-copy-contract.json"
LIB_DIR = SCRIPT_DIR.parents[1] / "fnb-case-study-orchestrator" / "scripts" / "lib"
sys.path.insert(0, str(LIB_DIR))
from schema_check import validate_schema  # noqa: E402

PURE_DATA_CELL_RE = re.compile(r"^[\s0-9.,+\-–—%×x₫đVNDUSDtr tỷ/()<>≈~≤≥:|·]+$", re.IGNORECASE)
HAS_ALPHA_WORD_RE = re.compile(r"[^\W\d_]{2,}", re.UNICODE)


def resolve_validator(explicit: str = "") -> pathlib.Path | None:
    candidates = []
    if explicit:
        candidates.append(pathlib.Path(explicit))
    env_val = os.environ.get("DESIGN_OS_VN_VALIDATOR")
    if env_val:
        candidates.append(pathlib.Path(env_val))
    home = pathlib.Path.home()
    candidates.extend([
        home / ".gemini/config/plugins/design-os-vietnamese/shared/scripts/validate_copy.py",
        home / ".claude/plugins/design-os-vietnamese/shared/scripts/validate_copy.py",
    ])
    for c in candidates:
        if c.exists() and c.is_file():
            return c.resolve()
    return None


class ProseExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip_tags = {"script", "style", "svg", "select", "nav"}
        self.block_tags = {"p", "h1", "h2", "h3", "h4", "li", "figcaption", "th", "td", "caption", "blockquote"}
        self.skip_depth = 0
        self.block_stack = []
        self.blocks = []
        self.h1_text = ""
        self.in_h1 = False

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip_depth += 1
        if self.skip_depth == 0 and tag == "h1":
            self.in_h1 = True
            self.h1_text = ""
        if self.skip_depth == 0 and tag in self.block_tags:
            self.block_stack.append([tag, []])

    def handle_endtag(self, tag):
        if tag in self.skip_tags and self.skip_depth > 0:
            self.skip_depth -= 1
        if self.skip_depth == 0 and tag == "h1":
            self.in_h1 = False
            self.h1_text = re.sub(r"\s+", " ", self.h1_text).strip()
        if self.skip_depth == 0 and self.block_stack and self.block_stack[-1][0] == tag:
            cur_tag, parts = self.block_stack.pop()
            line = re.sub(r"\s+", " ", "".join(parts)).strip()
            if line and not (cur_tag in ("th", "td") and PURE_DATA_CELL_RE.match(line)):
                self.blocks.append(line)

    def handle_data(self, data):
        if self.skip_depth != 0:
            return
        if self.in_h1:
            self.h1_text += data
        if self.block_stack:
            self.block_stack[-1][1].append(data)
        else:
            # Capture standalone prose placed directly inside div/span outside block tags
            txt = re.sub(r"\s+", " ", data).strip()
            if txt and len(txt.split()) >= 3 and HAS_ALPHA_WORD_RE.search(txt) and not PURE_DATA_CELL_RE.match(txt):
                self.blocks.append(txt)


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

    print(
        f"Structure advisory (non-blocking): handoffs={handoffs}, "
        f"script_md={(pdir / '04-essay-script.md').exists()}, "
        f"rubric_score={score if score is not None else 'unset'}"
    )
    for a in advisories:
        print(f"  - [ADV] {a}")


def lint_file(validator: pathlib.Path, target_file: pathlib.Path, label: str):
    res = subprocess.run(["python3", str(validator), str(target_file), "--strict"], capture_output=True, text=True)
    out = res.stdout or ""
    err_match = re.search(r"(\d+)\s+error\(s\)", out)
    err_count = int(err_match.group(1)) if err_match else (0 if res.returncode == 0 else 1)
    rule_counts = Counter(re.findall(r"\b([A-Z]+[0-9]{3})\b", out))
    p6 = rule_counts.get("PLAIN006", 0)
    p7 = rule_counts.get("PLAIN007", 0)
    p1 = rule_counts.get("PLAIN001", 0)
    print(f"Linter [{label}]: errors={err_count}, PLAIN006={p6}, PLAIN007={p7}, PLAIN001(advisory)={p1}")
    return err_count, p6, p7, out


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project-dir", required=True)
    parser.add_argument("--validator-path", default="")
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
        schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
        for s_err in validate_schema(c, schema):
            check(False, f"Schema: {s_err}")

    validator = resolve_validator(args.validator_path)
    if validator is None:
        check(
            False,
            "design-os-vietnamese validate_copy.py not found. Install https://github.com/jangtrinh/design-os-vietnamese "
            "or set DESIGN_OS_VN_VALIDATOR.",
        )
    else:
        targets = []
        tmp_files = []
        h1_text = c.get("headline", "")
        advisory_prose = ""

        if script_md.exists():
            txt = script_md.read_text(encoding="utf-8").strip()
            check(len(txt) >= 200, f"04-essay-script.md is too short or empty ({len(txt)} chars < 200 min).")
            if len(txt) >= 200:
                targets.append(("04-essay-script.md", script_md))
                advisory_prose = txt

        if index_html.exists():
            ex = ProseExtractor()
            ex.feed(index_html.read_text(encoding="utf-8"))
            prose_text = "\n\n".join(ex.blocks)
            if ex.h1_text:
                h1_text = ex.h1_text
            if prose_text.strip():
                tf = tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8")
                tf.write(prose_text)
                tf.close()
                tp = pathlib.Path(tf.name)
                tmp_files.append(tp)
                targets.append(("index.html", tp))
                advisory_prose = prose_text

        try:
            for label, tfp in targets:
                err_count, p6, p7, _out = lint_file(validator, tfp, label)
                check(err_count == 0, f"[{label}] validate_copy.py reported {err_count} error(s).")
                check(p6 == 0, f"[{label}] Found {p6} PLAIN006 (dash aside) warnings.")
                check(p7 == 0, f"[{label}] Found {p7} PLAIN007 (>2 parentheses/sentence) warnings.")
            if targets:
                run_structure_advisory(pdir, c, h1_text, advisory_prose)
        finally:
            for tp in tmp_files:
                if tp.exists():
                    tp.unlink()

    if errors:
        print("STAGE 5 HARD GATE FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    print("STAGE 5 HARD GATE PASS (HG-06 Vietnamese Copy Linter · dual-file & schema verified).")


if __name__ == "__main__":
    main()
