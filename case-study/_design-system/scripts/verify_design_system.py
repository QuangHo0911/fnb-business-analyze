#!/usr/bin/env python3
"""
Design System & Visual Essay Ontology Gate Validator (DS-R01 .. DS-R18).

Evaluates case-study/<slug>/ against case-study/_design-system/ontology/rules.json
and rulings.json. Works both BEFORE migration (to record an objective baseline)
and AFTER migration (to compare before vs after and block drift).

Usage:
  python3 case-study/_design-system/scripts/verify_design_system.py --all
  python3 case-study/_design-system/scripts/verify_design_system.py --all --write-baseline case-study/_design-system/baseline-report.json
  python3 case-study/_design-system/scripts/verify_design_system.py --slug every-half-mplaza --compare case-study/_design-system/baseline-report.json
"""
import argparse
import datetime
import json
import pathlib
import re
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parents[3]
DS_DIR = REPO_ROOT / "case-study" / "_design-system"
RULES_PATH = DS_DIR / "ontology" / "rules.json"
RULINGS_PATH = DS_DIR / "ontology" / "rulings.json"

DEFAULT_ACCENT = "#000080"
FORBIDDEN_BRAND_VARS = {
    "--plum",
    "--plum-dark",
    "--plum-tint",
    "--terracotta",
    "--sage",
    "--walnut",
    "--slate",
    "--amber",
    "--teal",
    "--rose",
    "--cool-grey",
    "--c-forest",
    "--c-espresso",
    "--c-matcha",
    "--c-amber",
}
HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
LOCKED_FS_TOKENS = frozenset({
    "--fs-xs",
    "--fs-base",
    "--fs-ui",
    "--fs-lead",
    "--fs-h3",
    "--fs-h2",
    "--fs-h1",
    "--fs-display",
})
MIN_FONT_PX_EXCLUSIVE = 12.0
FS_TOKEN_USE_RE = re.compile(r"(?:var\(\s*(--fs-[a-z0-9-]+)|(--fs-[a-z0-9-]+)\s*:)", re.I)
LEN_UNIT_RE = re.compile(r"^(-?\d+(?:\.\d+)?)(px|rem|em|pt)?$", re.I)


def css_len_to_px(raw: str, allow_unitless: bool = False) -> float | None:
    s = re.sub(r"\s*!important\s*$", "", raw.strip(), flags=re.I)
    m = LEN_UNIT_RE.match(s)
    if not m:
        return None
    val = float(m.group(1))
    unit = (m.group(2) or "").lower()
    if unit == "px":
        return val
    if unit in ("rem", "em"):
        return val * 16.0
    if unit == "pt":
        return val * (4.0 / 3.0)
    if unit == "" and allow_unitless:
        return val
    return None


def resolve_fs_var(name: str, var_map: dict[str, str], depth: int = 0) -> float | None:
    if depth > 6 or name not in var_map:
        return None
    raw = var_map[name].strip()
    vm = re.match(r"^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)$", raw)
    if vm:
        resolved = resolve_fs_var(vm.group(1), var_map, depth + 1)
        if resolved is not None:
            return resolved
        if vm.group(2):
            return css_len_to_px(vm.group(2))
        return None
    return css_len_to_px(raw)


def luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))

    def channel(c: float) -> float:
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)


def contrast_ratio(a: str, b: str) -> float:
    l1, l2 = sorted([luminance(a), luminance(b)], reverse=True)
    return (l1 + 0.05) / (l2 + 0.05)


def strip_css_comments(text: str) -> str:
    return re.sub(r"/\*.*?\*/", "", text, flags=re.S)


def strip_js_comments(text: str) -> str:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?<!:)//[^\n]*", "", text)
    return text


def evaluate_slug(slug: str) -> dict:
    pdir = REPO_ROOT / "case-study" / slug
    index_path = pdir / "index.html"
    styles_path = pdir / "styles.css"
    local_css_path = pdir / "local.css"
    app_path = pdir / "app.js"

    html = index_path.read_text(encoding="utf-8") if index_path.exists() else ""
    css_parts = []
    if styles_path.exists():
        css_parts.append(strip_css_comments(styles_path.read_text(encoding="utf-8")))
    if local_css_path.exists():
        css_parts.append(strip_css_comments(local_css_path.read_text(encoding="utf-8")))
    css = "\n".join(css_parts)
    js = strip_js_comments(app_path.read_text(encoding="utf-8")) if app_path.exists() else ""

    shared_tokens_css = DS_DIR / "tokens.css"
    shared_essay_css = DS_DIR / "essay.css"
    shared_essay_text = (
        strip_css_comments(shared_essay_css.read_text(encoding="utf-8"))
        if shared_essay_css.exists()
        else ""
    )

    # Extract :root declarations inside article-local CSS
    root_blocks = re.findall(r":root\s*\{([^}]*)\}", css, flags=re.S)
    local_vars = {}
    for rb in root_blocks:
        for m in re.finditer(r"(--[\w-]+)\s*:\s*([^;]+);", rb):
            local_vars[m.group(1)] = m.group(2).strip()

    # DS-R01: linked shared library stylesheets
    has_tokens_link = bool(
        re.search(r'<link[^>]+href=["\']\.\./_design-system/tokens\.css["\']', html)
    )
    has_essay_link = bool(
        re.search(r'<link[^>]+href=["\']\.\./_design-system/essay\.css["\']', html)
    )
    ds_r01_pass = has_tokens_link and has_essay_link

    # DS-R02: no brand color override in essay-local CSS
    brand_overrides = []
    if "--c-brand-accent" in local_vars and local_vars["--c-brand-accent"].lower() != DEFAULT_ACCENT:
        brand_overrides.append(f"--c-brand-accent={local_vars['--c-brand-accent']}")
    for vname in sorted(local_vars):
        if vname in FORBIDDEN_BRAND_VARS:
            brand_overrides.append(vname)
    ds_r02_pass = len(brand_overrides) == 0

    # DS-R03: hardcoded hex colors in essay-local CSS (outside comments)
    local_css_no_root = re.sub(r":root\s*\{[^}]*\}", "", css, flags=re.S)
    all_css_hexes = HEX_RE.findall(css)
    outside_root_hexes = HEX_RE.findall(local_css_no_root)
    ds_r03_pass = len(all_css_hexes) == 0

    # DS-R04: standard progress bar
    has_std_progress = bool(
        re.search(r'<div[^>]*class=["\'][^"\']*\bprogress-bar\b[^"\']*["\'][^>]*id=["\']progress-bar["\']', html)
        or re.search(r'<div[^>]*id=["\']progress-bar["\'][^>]*class=["\'][^"\']*\bprogress-bar\b[^"\']*["\']', html)
    )
    ds_r04_pass = has_std_progress

    # DS-R05: sticky masthead with chapter-nav nested INSIDE header.masthead
    masthead_match = re.search(
        r'<header[^>]*class=["\'][^"\']*\bmasthead\b[^"\']*["\'][^>]*>(.*?)</header>',
        html,
        flags=re.S | re.I,
    )
    masthead_inner = masthead_match.group(1) if masthead_match else ""
    nav_in_masthead_match = re.search(
        r'<nav[^>]*class=["\'][^"\']*\bchapter-nav\b[^"\']*["\'][^>]*>(.*?)</nav>',
        masthead_inner,
        flags=re.S | re.I,
    )
    anchor_links = (
        re.findall(r'href=["\']#[\w-]+["\']', nav_in_masthead_match.group(1))
        if nav_in_masthead_match
        else []
    )
    chapter_nav_inside = bool(nav_in_masthead_match) and len(anchor_links) >= 2
    masthead_css_blocks = re.findall(r"\.masthead\s*\{([^}]*)\}", css + "\n" + shared_essay_text, flags=re.S)
    masthead_sticky = any(
        re.search(r"position\s*:\s*sticky", blk) for blk in masthead_css_blocks
    ) and (has_essay_link or any(re.search(r"position\s*:\s*sticky", blk) for blk in re.findall(r"\.masthead\s*\{([^}]*)\}", css, flags=re.S)))
    ds_r05_pass = chapter_nav_inside and masthead_sticky

    # DS-R06: #tldr and #disclaimer before main acts and before #method
    pos_tldr = html.find('id="tldr"')
    pos_disc = html.find('id="disclaimer"')
    pos_method = html.find('id="method"')
    pos_first_act = -1
    act_match = re.search(r'<section[^>]+(?:id=["\']act-|class=["\'][^"\']*scrolly)', html)
    if act_match:
        pos_first_act = act_match.start()
    both_present = pos_tldr != -1 and pos_disc != -1
    before_method = both_present and (pos_method == -1 or (pos_tldr < pos_method and pos_disc < pos_method))
    before_first_act = both_present and (pos_first_act == -1 or (pos_tldr < pos_first_act and pos_disc < pos_first_act))
    ds_r06_pass = both_present and before_method and before_first_act

    # DS-R07: #method at bottom half before footer.site-footer
    pos_footer = html.find('class="site-footer"')
    method_at_bottom = (
        pos_method != -1
        and pos_footer != -1
        and pos_method > len(html) * 0.55
        and pos_method < pos_footer
    )
    ds_r07_pass = method_at_bottom

    # DS-R08: no non-standard px @media queries in essay-local CSS
    media_px = re.findall(r"@media[^{]*\b\d+(?:\.\d+)?px\b[^{]*", css)
    ds_r08_pass = len(media_px) == 0

    # DS-R09: font-size declarations in essay-local CSS not using var(--fs-*)
    raw_fs = []
    for m in re.finditer(r"font-size\s*:\s*([^;]+);", css):
        val = m.group(1).strip()
        if not val.startswith("var(--fs-") and val not in ("inherit", "1em"):
            raw_fs.append(val)
    ds_r09_pass = len(raw_fs) == 0

    # DS-R10: inline style="" in HTML
    inline_styles = re.findall(r'\sstyle=["\'][^"\']*["\']', html)
    ds_r10_pass = len(inline_styles) == 0

    # DS-R11: hardcoded hex colors in app.js
    js_hexes = HEX_RE.findall(js)
    ds_r11_pass = len(js_hexes) == 0

    # DS-R12: Navy #000080 contrast >= 7.0:1 across key surfaces
    accent = DEFAULT_ACCENT
    bg_color = "#faf7f2"
    if shared_tokens_css.exists():
        ttext = strip_css_comments(shared_tokens_css.read_text(encoding="utf-8"))
        m = re.search(r"--c-brand-accent\s*:\s*(#[0-9a-fA-F]{3,6})", ttext)
        if m:
            accent = m.group(1).lower()
        mb = re.search(r"--bg\s*:\s*(#[0-9a-fA-F]{3,6})", ttext)
        if mb:
            bg_color = mb.group(1).lower()
    ratios = {
        "accent_on_bg": round(contrast_ratio(accent, bg_color), 2),
        "accent_on_surface": round(contrast_ratio(accent, "#ffffff"), 2),
        "accent_on_paper": round(contrast_ratio(accent, "#fffcee"), 2),
        "white_on_accent": round(contrast_ratio("#ffffff", accent), 2),
    }
    min_ratio = min(ratios.values())
    ds_r12_pass = min_ratio >= 7.0

    # DS-R13: No single-side thick colored accent stripe (>= 2px border-top/right/bottom/left)
    single_side_re = re.compile(
        r"border-(?:top|right|bottom|left)\s*:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px\s+solid\b",
        re.IGNORECASE,
    )
    stripe_hits = []
    for label, text_src in [("essay.css", shared_essay_text), ("local", css)]:
        for m in single_side_re.finditer(text_src):
            stripe_hits.append(f"{label}:{m.group(0)}")
    # Also forbid ::before / ::after full-edge stripe bars (height/width <= 6px anchored top/left/right/bottom)
    for label, text_src in [("essay.css", shared_essay_text), ("local", css)]:
        for m in re.finditer(r"::(?:before|after)\s*\{([^}]*)\}", text_src, flags=re.S):
            blk = m.group(1)
            is_edge_bar = (
                ("position: absolute" in re.sub(r"\s+", " ", blk))
                and ("left: 0" in re.sub(r"\s+", " ", blk) and "right: 0" in re.sub(r"\s+", " ", blk) or "top: 0" in re.sub(r"\s+", " ", blk) and "bottom: 0" in re.sub(r"\s+", " ", blk))
                and bool(re.search(r"(?:height|width)\s*:\s*[1-6]px", blk))
            )
            if is_edge_bar:
                stripe_hits.append(f"{label}::pseudo-edge-bar")
    ds_r13_pass = len(stripe_hits) == 0

    # DS-R14: Inter only (R-011) — forbid JetBrains Mono, Be Vietnam Pro, Lora
    forbidden_font_re = re.compile(r"(JetBrains[\s+_-]*Mono|Be[\s+_-]*Vietnam[\s+_-]*Pro|\bLora\b)", re.I)
    font_hits = []
    for label, text_src in [("index.html", html), ("local_css", css)]:
        for m in sorted(set(x.group(0) for x in forbidden_font_re.finditer(text_src))):
            font_hits.append(f"{label}:{m}")
    loads_inter = bool(re.search(r"fonts\.googleapis\.com[^\s\"']*family=Inter", html))
    ds_r14_pass = len(font_hits) == 0 and loads_inter

    # DS-R15: Defined CSS vars across tokens + shared DS + local.css, and no duplicate core classes (R-015/R-016)
    comp_css_path = DS_DIR / "components.css"
    comp_css_text = strip_css_comments(comp_css_path.read_text(encoding="utf-8")) if comp_css_path.exists() else ""
    tokens_text = strip_css_comments(shared_tokens_css.read_text(encoding="utf-8")) if shared_tokens_css.exists() else ""
    all_css_for_vars = "\n".join([tokens_text, shared_essay_text, comp_css_text, css])
    declared_vars = set(re.findall(r"(--[\w-]+)\s*:", all_css_for_vars))
    undefined_vars = []
    for label, text_src in [("tokens.css", tokens_text), ("essay.css", shared_essay_text), ("components.css", comp_css_text), ("local", css)]:
        for m in re.finditer(r"var\(\s*(--[\w-]+)\s*(,)?", text_src):
            vname, has_fallback = m.group(1), bool(m.group(2))
            if not has_fallback and vname not in declared_vars:
                undefined_vars.append(f"{label}:{vname}")
    undefined_vars = sorted(set(undefined_vars))
    dup_class_patterns = [
        r'\bclass=["\'][^"\']*(?:\b(?:intro-wrapper|intro-title|intro-kicker|intro-deck|intro-byline|tldr-kpis|tldr-kpi|tldr-list|method-box|bp-tab|bp-tabs|tbl-nav-btn)\b|(?<![\w-])pill--[a-z]+)[^"\']*["\']',
        r'<aside[^>]*class=["\'][^"\']*\bmethod\b(?!-section)[^"\']*["\']',
    ]
    dup_hits = []
    for pat in dup_class_patterns:
        for m in re.finditer(pat, html):
            dup_hits.append(f"html:{m.group(0)[:48]}")
    dup_css_re = re.compile(
        r"(?:\.(?:intro-wrapper|intro-title|intro-kicker|intro-deck|intro-byline|tldr-kpis|tldr-kpi|tldr-list|method-box|bp-tab|bp-tabs|tbl-nav-btn)\b|(?<![\w-])\.pill--[a-z]+)"
    )
    for m in dup_css_re.finditer(css):
        dup_hits.append(f"local.css:{m.group(0)}")
    ds_r15_pass = len(undefined_vars) == 0 and len(dup_hits) == 0

    # DS-R16: Lucide chevron-only arrows & aria-hidden on inline 24x24 UI SVGs (R-012/R-016)
    dep_arrow_re = re.compile(r"\b(?:arrow-down|arrow-left|arrow-right)\b")
    raw_tri_re = re.compile(r"[▼▾▲▸▶]")
    arrow_hits = []
    for label, src in [("index.html", html), ("local.css", css), ("app.js", js)]:
        for m in dep_arrow_re.finditer(src):
            arrow_hits.append(f"{label}:{m.group(0)}")
        for m in raw_tri_re.finditer(src):
            arrow_hits.append(f"{label}:glyph({m.group(0)})")
    unhidden_svgs = []
    for m in re.finditer(r"<svg\b[^>]*>", html, flags=re.S | re.I):
        tag = m.group(0)
        if 'viewBox="0 0 24 24"' in tag or "viewBox='0 0 24 24'" in tag or "ui-icon" in tag:
            if not re.search(r'aria-hidden=["\']true["\']', tag):
                unhidden_svgs.append(tag[:48])
    ds_r16_pass = len(arrow_hits) == 0 and len(unhidden_svgs) == 0

    # DS-R17: Locked typography token set (no new --fs-* tokens) & strict font-size > 12px (R-018)
    html_no_comments = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    tokens_vars = {}
    for m in re.finditer(r"(--[\w-]+)\s*:\s*([^;}]+);", tokens_text):
        tokens_vars[m.group(1).strip()] = m.group(2).strip()
    all_vars_map = dict(tokens_vars)
    all_vars_map.update(local_vars)

    unauthorized_fs_tokens = []
    for label, src in [
        ("tokens.css", tokens_text),
        ("essay.css", shared_essay_text),
        ("components.css", comp_css_text),
        ("local", css),
        ("app.js", js),
    ]:
        for m in FS_TOKEN_USE_RE.finditer(src):
            tok = (m.group(1) or m.group(2)).lower()
            if tok not in LOCKED_FS_TOKENS:
                unauthorized_fs_tokens.append(f"{label}:{tok}")
    for m in FS_TOKEN_USE_RE.finditer(html_no_comments):
        tok = (m.group(1) or m.group(2)).lower()
        if tok not in LOCKED_FS_TOKENS:
            unauthorized_fs_tokens.append(f"index.html:{tok}")
    unauthorized_fs_tokens = sorted(set(unauthorized_fs_tokens))

    small_fs_hits = []
    # Check resolved --fs-* declarations in tokens.css & local :root
    for vname, raw in sorted(all_vars_map.items()):
        if vname.lower().startswith("--fs-"):
            px = resolve_fs_var(vname, all_vars_map)
            if px is not None and px <= MIN_FONT_PX_EXCLUSIVE:
                small_fs_hits.append(f"{vname}={raw}({px:g}px)")

    def scan_css_font_sizes(label: str, src: str) -> None:
        for m in re.finditer(r"font-size\s*:\s*([^;}]+)", src, flags=re.I):
            val = m.group(1).strip()
            vm = re.match(r"^var\(\s*(--[\w-]+)", val)
            if vm:
                px = resolve_fs_var(vm.group(1), all_vars_map)
            elif val.lower().startswith("clamp("):
                cm = re.match(r"^clamp\(\s*([^,]+),", val, flags=re.I)
                px = css_len_to_px(cm.group(1)) if cm else None
            else:
                px = css_len_to_px(val)
            if px is not None and px <= MIN_FONT_PX_EXCLUSIVE:
                small_fs_hits.append(f"{label}:{val}({px:g}px)")

    for label, src in [
        ("essay.css", shared_essay_text),
        ("components.css", comp_css_text),
        ("local", css),
    ]:
        scan_css_font_sizes(label, src)

    for m in re.finditer(r"<style\b[^>]*>(.*?)</style>", html_no_comments, flags=re.S | re.I):
        scan_css_font_sizes("index.html:<style>", strip_css_comments(m.group(1)))
    for m in re.finditer(r'\bstyle=["\']([^"\']*)["\']', html_no_comments, flags=re.I):
        scan_css_font_sizes("index.html:inline", m.group(1))
    for m in re.finditer(r'\bfont-size\s*=\s*["\']?([0-9.]+(?:px|rem|em|pt)?)["\']?', html_no_comments, flags=re.I):
        val = m.group(1).strip()
        px = css_len_to_px(val, allow_unitless=True)
        if px is not None and px <= MIN_FONT_PX_EXCLUSIVE:
            small_fs_hits.append(f"index.html:svg({val}={px:g}px)")

    # JS fontSize assignments / setAttribute / CSS text
    js_fs_patterns = [
        re.compile(r"\.fontSize\s*=\s*[\"']([^\"']+)[\"']", re.I),
        re.compile(r"set(?:Attribute|Property)\(\s*[\"']font-size[\"']\s*,\s*[\"']?([0-9.]+(?:px|rem|em|pt)?)[\"']?", re.I),
        re.compile(r"[\"']font-size[\"']\s*:\s*[\"']?([0-9.]+(?:px|rem|em|pt)?)[\"']?", re.I),
        re.compile(r"font-size\s*:\s*([0-9.]+(?:px|rem|em|pt))", re.I),
    ]
    for pat in js_fs_patterns:
        for m in pat.finditer(js):
            val = m.group(1).strip()
            px = css_len_to_px(val, allow_unitless=True)
            if px is not None and px <= MIN_FONT_PX_EXCLUSIVE:
                small_fs_hits.append(f"app.js:{val}({px:g}px)")

    small_fs_hits = sorted(set(small_fs_hits))
    ds_r17_pass = len(unauthorized_fs_tokens) == 0 and len(small_fs_hits) == 0

    # DS-R18: No meaningless UI noise, internal IDs, or dead menu icons (R-019)
    ui_noise_hits = []
    noise_patterns = [
        ("internal_id_literal", re.compile(r"\banon_[0-9a-f]{6,}\b", re.I)),
        ("internal_id_render", re.compile(r"""textContent\s*=\s*[\w.]*\.id\b|el\([^)]*,\s*[\w.]*\.id\s*\)""")),
        ("empty_photo_text", re.compile(r"(không đính kèm ảnh|ảnh đính kèm đã ẩn|no photo attached|image(?:s)? hidden)", re.I)),
        ("dead_menu_icon", re.compile(r"\b(?:g-menu-icon|ellipsis-vertical)\b")),
    ]
    for label, src in [("index.html", html_no_comments), ("local.css", css), ("app.js", js)]:
        for kind, pat in noise_patterns:
            for m in pat.finditer(src):
                ui_noise_hits.append(f"{label}:{kind}({m.group(0)[:36]})")
    ds_r18_pass = len(ui_noise_hits) == 0

    results = {
        "DS-R01": {"pass": ds_r01_pass, "value": f"tokens={has_tokens_link}, essay={has_essay_link}"},
        "DS-R02": {"pass": ds_r02_pass, "value": len(brand_overrides), "detail": brand_overrides[:8]},
        "DS-R03": {"pass": ds_r03_pass, "value": len(all_css_hexes), "detail": f"{len(outside_root_hexes)} outside :root, {len(set(h.lower() for h in all_css_hexes))} unique"},
        "DS-R04": {"pass": ds_r04_pass, "value": has_std_progress},
        "DS-R05": {"pass": ds_r05_pass, "value": f"nav_in_header={chapter_nav_inside} ({len(anchor_links)} links), sticky={masthead_sticky}"},
        "DS-R06": {"pass": ds_r06_pass, "value": f"tldr={pos_tldr != -1}, disclaimer={pos_disc != -1}, before_act={before_first_act}"},
        "DS-R07": {"pass": ds_r07_pass, "value": f"method_bottom={method_at_bottom}, footer={pos_footer != -1}"},
        "DS-R08": {"pass": ds_r08_pass, "value": len(media_px), "detail": [m.strip() for m in media_px]},
        "DS-R09": {"pass": ds_r09_pass, "value": len(raw_fs), "detail": f"{len(set(raw_fs))} unique"},
        "DS-R10": {"pass": ds_r10_pass, "value": len(inline_styles)},
        "DS-R11": {"pass": ds_r11_pass, "value": len(js_hexes), "detail": f"{len(set(h.lower() for h in js_hexes))} unique"},
        "DS-R12": {"pass": ds_r12_pass, "value": min_ratio, "detail": ratios},
        "DS-R13": {"pass": ds_r13_pass, "value": len(stripe_hits), "detail": stripe_hits[:6]},
        "DS-R14": {"pass": ds_r14_pass, "value": f"inter={loads_inter}, forbidden={len(font_hits)}", "detail": font_hits},
        "DS-R15": {"pass": ds_r15_pass, "value": f"undef_vars={len(undefined_vars)}, dup_core={len(dup_hits)}", "detail": (undefined_vars + dup_hits)[:8]},
        "DS-R16": {"pass": ds_r16_pass, "value": f"arrows={len(arrow_hits)}, unhidden_svg={len(unhidden_svgs)}", "detail": (arrow_hits + unhidden_svgs)[:8]},
        "DS-R17": {"pass": ds_r17_pass, "value": f"new_fs_tokens={len(unauthorized_fs_tokens)}, fs_le_12px={len(small_fs_hits)}", "detail": (unauthorized_fs_tokens + small_fs_hits)[:8]},
        "DS-R18": {"pass": ds_r18_pass, "value": len(ui_noise_hits), "detail": ui_noise_hits[:8]},
    }

    passed = sum(1 for r in results.values() if r["pass"])
    total = len(results)
    return {
        "slug": slug,
        "passed": passed,
        "total": total,
        "scorePct": round(passed * 100.0 / total, 1),
        "metrics": {
            "cssLines": len(css.splitlines()),
            "localRootVars": len(local_vars),
            "cssHardcodedHex": len(all_css_hexes),
            "cssHardcodedHexOutsideRoot": len(outside_root_hexes),
            "brandOverrides": len(brand_overrides),
            "nonStandardMediaPx": len(media_px),
            "rawFontSizeDecls": len(raw_fs),
            "rawFontSizeUnique": len(set(raw_fs)),
            "inlineStyleAttrs": len(inline_styles),
            "jsHardcodedHex": len(js_hexes),
            "jsHardcodedHexUnique": len(set(h.lower() for h in js_hexes)),
            "minContrastRatio": min_ratio,
        },
        "rules": results,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", default="")
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--write-baseline", default="")
    parser.add_argument("--compare", default="")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    rulings = json.loads(RULINGS_PATH.read_text(encoding="utf-8"))
    rules = json.loads(RULES_PATH.read_text(encoding="utf-8"))
    rule_names = {r["id"]: r["name"] for r in rules["rules"]}

    if args.all:
        # Auto-discover all visual essay directories under case-study/<slug>/index.html (skip _* folders)
        case_root = REPO_ROOT / "case-study"
        scope_slugs = sorted(
            d.name for d in case_root.iterdir()
            if d.is_dir() and not d.name.startswith("_") and (d / "index.html").exists()
        )
    elif args.slug:
        scope_slugs = [args.slug]
    else:
        print("Pass --all or --slug <slug>", file=sys.stderr)
        sys.exit(2)

    reports = [evaluate_slug(s) for s in scope_slugs]
    payload = {
        "measuredAt": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
        "rulesVersion": rules["contractVersion"],
        "accentColor": DEFAULT_ACCENT,
        "essays": {r["slug"]: r for r in reports},
    }

    if args.write_baseline:
        out_path = pathlib.Path(args.write_baseline)
        if not out_path.is_absolute():
            out_path = REPO_ROOT / out_path
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    compare_data = None
    if args.compare:
        cpath = pathlib.Path(args.compare)
        if not cpath.is_absolute():
            cpath = REPO_ROOT / cpath
        if cpath.exists():
            compare_data = json.loads(cpath.read_text(encoding="utf-8"))

    if args.json:
        print(json.dumps(payload, indent=2, ensure_ascii=False))
    else:
        print("=== DESIGN SYSTEM SCORECARD (DS-R01..DS-R18) ===")
        for rep in reports:
            prev = compare_data["essays"].get(rep["slug"]) if compare_data else None
            delta = f" (was {prev['passed']}/{prev['total']})" if prev else ""
            print(f"\n[{rep['slug']}]  {rep['passed']}/{rep['total']} PASS ({rep['scorePct']}%){delta}")
            for rid, rres in rep["rules"].items():
                status = "PASS" if rres["pass"] else "FAIL"
                extra = f" | {rres['detail']}" if "detail" in rres and rres["detail"] else ""
                print(f"  {status}  {rid}  {rule_names[rid]}: {rres['value']}{extra}")
        if args.write_baseline:
            print(f"\nSaved baseline report -> {args.write_baseline}")

    all_passed = all(rep["passed"] == rep["total"] for rep in reports)
    sys.exit(0 if all_passed else 1)


if __name__ == "__main__":
    main()
