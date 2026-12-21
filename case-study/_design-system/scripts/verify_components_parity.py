#!/usr/bin/env python3
"""
Component Parity & Ontology Integrity Validator (rubric-components-v1.md).

Verifies:
  1. Zero-build constraint (no package.json / node_modules inside case-study/_design-system/).
  2. components.css has 0 hardcoded hex colors and 0 R-010 single-side thick borders / pseudo edge bars.
  3. Ontology integrity: tokens.css <-> tokens.json 1-to-1 parity, 0 broken refs, 0 unexplained orphans.
  4. Playwright getComputedStyle parity against shadcn/ui new-york-v4 specs (CP1) + mobile >=44px &
     <select> >=16px & 0 horizontal overflow at 390x844 and 360x740 (CP3).

Usage:
  python3 case-study/_design-system/scripts/verify_components_parity.py
  python3 case-study/_design-system/scripts/verify_components_parity.py --capture-screenshots <scratch-dir>
"""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import pathlib
import re
import sys
import threading

DS_DIR = pathlib.Path(__file__).resolve().parents[1]
ONTO_DIR = DS_DIR / "ontology"
HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")


def strip_comments(text: str) -> str:
    return re.sub(r"/\*.*?\*/", "", text, flags=re.S)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--capture-screenshots", default="")
    args = parser.parse_args()

    errors = []

    def check(cond, code, msg):
        if not cond:
            errors.append(f"[{code}] {msg}")

    # 1. Zero-build check
    check(not (DS_DIR / "package.json").exists(), "CP4", "package.json found inside _design-system/ (breaks zero-build rule).")
    check(not (DS_DIR / "node_modules").exists(), "CP4", "node_modules found inside _design-system/.")

    # 2. components.css / components.js / storybook.css raw hex & R-010 single-side stripe check
    comp_css_raw = (DS_DIR / "components.css").read_text(encoding="utf-8")
    comp_css = strip_comments(comp_css_raw)
    hex_hits = HEX_RE.findall(comp_css)
    check(len(hex_hits) == 0, "CP2", f"components.css contains {len(hex_hits)} raw hex color(s): {hex_hits[:6]}")
    stripe_hits = re.findall(r"border-(?:top|right|bottom|left)\s*:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px\s+solid\b", comp_css, re.I)
    check(len(stripe_hits) == 0, "CP2/R-010", f"components.css contains single-side thick border(s): {stripe_hits}")
    check("new-york-v4/ui/" in comp_css_raw, "CP4", "components.css missing new-york-v4 source provenance comments.")
    comp_js_raw = (DS_DIR / "components.js").read_text(encoding="utf-8") if (DS_DIR / "components.js").exists() else ""
    js_hex_hits = HEX_RE.findall(re.sub(r"/\*.*?\*/", "", comp_js_raw, flags=re.S))
    check(len(js_hex_hits) == 0, "CP2", f"components.js contains {len(js_hex_hits)} raw hex color(s): {js_hex_hits[:6]}")
    sb_css = strip_comments((DS_DIR / "storybook.css").read_text(encoding="utf-8"))
    check(len(HEX_RE.findall(sb_css)) == 0, "CP2", "storybook.css contains raw hex color(s).")
    check(len(re.findall(r"border-(?:top|right|bottom|left)\s*:\s*(?:[2-9]|\d{2,})(?:\.\d+)?px\s+solid\b", sb_css, re.I)) == 0, "CP2/R-010", "storybook.css contains single-side thick border(s).")
    # Inline style & raw emoji check in components.html
    comp_html = (DS_DIR / "components.html").read_text(encoding="utf-8")
    inline_hits = re.findall(r'\sstyle=["\'][^"\']*["\']', comp_html)
    check(len(inline_hits) == 0, "CP2", f"components.html contains {len(inline_hits)} inline style attribute(s).")
    emoji_re = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u26FF\u2700-\u27BF]")
    for fname in ("components.html", "components.css", "components.js", "storybook.html"):
        fpath = DS_DIR / fname
        if fpath.exists():
            eh = emoji_re.findall(fpath.read_text(encoding="utf-8"))
            check(len(eh) == 0, "CP2/R-012", f"{fname} contains raw emoji(s): {eh[:5]}")
    check("ui-badge--mono" not in comp_html and "ui-badge--mono" not in comp_css_raw, "CP2/R-011", "Found deprecated ui-badge--mono.")
    check("JetBrains Mono" not in comp_html and "JetBrains Mono" not in comp_css_raw, "CP2/R-011", "Found forbidden JetBrains Mono.")
    check(":active" in comp_css, "CP2", "components.css missing :active state rules.")

    # 3. Ontology Integrity check
    tokens_css = strip_comments((DS_DIR / "tokens.css").read_text(encoding="utf-8"))
    css_vars = set(re.findall(r"(--[\w-]+)\s*:", tokens_css))
    tokens_j = json.loads((ONTO_DIR / "tokens.json").read_text(encoding="utf-8"))["tokens"]
    typo_j = json.loads((ONTO_DIR / "typography.json").read_text(encoding="utf-8"))["textStyles"]
    spacing_raw = json.loads((ONTO_DIR / "spacing.json").read_text(encoding="utf-8"))
    spacing_j = spacing_raw["scale"]
    icons_raw = json.loads((ONTO_DIR / "icons.json").read_text(encoding="utf-8"))
    icons_j = icons_raw["canonicalCatalog"]
    slots_j = json.loads((ONTO_DIR / "slots.json").read_text(encoding="utf-8"))["slots"]
    comps_raw = json.loads((ONTO_DIR / "components.json").read_text(encoding="utf-8"))
    comps_j = comps_raw["components"]
    rules_j = json.loads((ONTO_DIR / "rules.json").read_text(encoding="utf-8"))["rules"]
    rulings_j = json.loads((ONTO_DIR / "rulings.json").read_text(encoding="utf-8"))["rulings"]
    essays_j = json.loads((ONTO_DIR / "essays.json").read_text(encoding="utf-8"))

    json_vars = {t["name"] for t in tokens_j}
    rule_ids = {r["id"] for r in rules_j}
    ruling_ids = {u["id"] for u in rulings_j}
    comp_ids = {c["id"] for c in comps_j}
    slot_ids = {s["id"] for s in slots_j}

    missing_in_json = sorted(css_vars - json_vars)
    extra_in_json = sorted(json_vars - css_vars)
    check(not missing_in_json, "CP4/ONTO", f"{len(missing_in_json)} token(s) in tokens.css missing from tokens.json: {missing_in_json[:8]}")
    check(not extra_in_json, "CP4/ONTO", f"{len(extra_in_json)} token(s) in tokens.json missing from tokens.css: {extra_in_json[:8]}")

    for ty in typo_j:
        for t in ty.get("tokens", {}).values():
            check(t in css_vars, "CP4/ONTO", f"typography {ty['id']} refs unknown token {t}")

    check(icons_raw.get("library") == "Lucide", "CP4/ICON", "icons.json library must be Lucide (R-012).")
    check(icons_raw.get("ruling_id") in ruling_ids, "CP4/ICON", f"icons.json refs unknown ruling {icons_raw.get('ruling_id')}")
    check(icons_raw.get("svgDefaults", {}).get("stroke") == "currentColor", "CP4/ICON", "icons.json svgDefaults.stroke must be currentColor.")
    icon_names = [i["name"] for i in icons_j]
    check(len(icon_names) == len(set(icon_names)), "CP4/ICON", "Duplicate icon names in icons.json canonicalCatalog.")
    for ic in icons_j:
        check(bool(ic.get("svgInner")) and "#" not in ic.get("svgInner", ""), "CP4/ICON", f"Icon {ic['name']} missing clean svgInner.")
    for t in icons_raw.get("colorRules", {}).get("allowedTokens", []):
        check(t in css_vars, "CP4/ICON", f"icons.json colorRules refs unknown token {t}")
    check(spacing_raw.get("ruling_id") in ruling_ids, "CP4/SPACE", f"spacing.json refs unknown ruling {spacing_raw.get('ruling_id')}")
    for sp in spacing_j:
        check(sp["token"] in css_vars, "CP4/SPACE", f"spacing.json refs unknown token {sp['token']}")
    check(comps_raw.get("ruling_id") in ruling_ids, "CP4/ONTO", f"components.json refs unknown ruling {comps_raw.get('ruling_id')}")

    for c in comps_j:
        for t in c.get("tokens", []):
            check(t in css_vars, "CP4/ONTO", f"component {c['id']} refs unknown token {t}")
        for r in c.get("rules", []):
            check(r in rule_ids, "CP4/ONTO", f"component {c['id']} refs unknown rule {r}")
        for s in c.get("slot", "").split("|"):
            if s and s != "any":
                check(s in slot_ids, "CP4/ONTO", f"component {c['id']} refs unknown slot {s}")
    for s in slots_j:
        for c in s.get("allowed_components", []):
            check(c in comp_ids, "CP4/ONTO", f"slot {s['id']} refs unknown component {c}")
        for r in s.get("rules", []):
            check(r in rule_ids, "CP4/ONTO", f"slot {s['id']} refs unknown rule {r}")
        check(s.get("ruling_id") in ruling_ids, "CP4/ONTO", f"slot {s['id']} refs unknown ruling {s.get('ruling_id')}")

    used_rules = {r for c in comps_j for r in c.get("rules", [])} | {r for s in slots_j for r in s.get("rules", [])}
    unexplained_orphan_rules = [r["id"] for r in rules_j if r["id"] not in used_rules and r.get("scope") != "system"]
    check(not unexplained_orphan_rules, "CP4/ONTO", f"Orphan rules without scope='system': {unexplained_orphan_rules}")

    used_rulings = (
        {r.get("ruling_id") for r in rules_j}
        | {t.get("ruling_id") for t in tokens_j}
        | {s.get("ruling_id") for s in slots_j}
        | {icons_raw.get("ruling_id")}
        | {spacing_raw.get("ruling_id")}
        | {comps_raw.get("ruling_id")}
        | {essays_j.get("ruling_id")}
        | {e.get("ruling_id") for e in essays_j.get("essays", [])}
    )
    orphan_rulings = sorted(ruling_ids - used_rulings)
    check(not orphan_rulings, "CP4/ONTO", f"Orphan rulings: {orphan_rulings}")

    required_ui_ids = {
        "ui-button", "ui-badge", "ui-card", "ui-alert", "ui-tabs", "ui-select", "ui-slider", "ui-table", "ui-separator",
        "ui-accordion", "ui-aspect-ratio", "ui-attachment", "ui-avatar", "ui-breadcrumb", "ui-bubble", "ui-button-group",
        "ui-checkbox", "ui-collapsible", "ui-empty", "ui-field", "ui-input", "ui-input-group", "ui-item", "ui-kbd",
        "ui-label", "ui-marker", "ui-message", "ui-native-select", "ui-pagination", "ui-progress", "ui-radio-group",
        "ui-scroll-area", "ui-skeleton", "ui-spinner", "ui-switch", "ui-textarea", "ui-toggle", "ui-toggle-group",
        "ui-dropdown-menu", "ui-popover", "ui-tooltip", "ui-hover-card", "ui-dialog", "ui-alert-dialog", "ui-sheet",
        "ui-drawer", "ui-context-menu", "ui-menubar", "ui-navigation-menu", "ui-sidebar", "ui-input-otp", "ui-combobox",
        "ui-command", "ui-sonner", "ui-calendar", "ui-carousel", "ui-chart", "ui-message-scroller", "ui-resizable",
    }
    missing_ui = sorted(required_ui_ids - comp_ids)
    check(not missing_ui, "CP4/ONTO", f"Missing shadcn ui components in components.json: {missing_ui}")
    native_names = {n["name"] for n in comps_raw.get("nativeReplacements", [])}
    check({"direction", "form"}.issubset(native_names), "CP4/ONTO", "Missing direction/form in nativeReplacements (61/61).")

    # 4. Playwright getComputedStyle parity check (Desktop 1440x900 + Mobile 390/360)
    from playwright.sync_api import sync_playwright

    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(DS_DIR)))
    port = server.server_address[1]
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{port}/components.html"
    shot_dir = pathlib.Path(args.capture_screenshots).resolve() if args.capture_screenshots else None
    if shot_dir:
        shot_dir.mkdir(parents=True, exist_ok=True)

    parity_rows = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            page_errors, console_errors = [], []
            page.on("pageerror", lambda e: page_errors.append(str(e)))
            page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
            page.goto(url, wait_until="networkidle")
            page.wait_for_timeout(300)

            stats = page.evaluate("""() => {
                const cs = (sel) => {
                    const el = document.querySelector(sel);
                    if (!el) return null;
                    const s = getComputedStyle(el);
                    const r = el.getBoundingClientRect();
                    return {
                        h: Math.round(r.height),
                        w: Math.round(r.width),
                        pt: parseFloat(s.paddingTop),
                        pr: parseFloat(s.paddingRight),
                        pb: parseFloat(s.paddingBottom),
                        pl: parseFloat(s.paddingLeft),
                        br: parseFloat(s.borderTopLeftRadius),
                        bw: parseFloat(s.borderTopWidth),
                        bb: parseFloat(s.borderBottomWidth),
                        fs: parseFloat(s.fontSize),
                        fw: parseInt(s.fontWeight, 10),
                        lh: s.lineHeight === 'normal' ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize),
                        gap: parseFloat(s.columnGap || s.gap) || 0,
                        rgap: parseFloat(s.rowGap) || 0,
                        op: parseFloat(s.opacity),
                        bg: s.backgroundColor,
                        color: s.color,
                        shadow: s.boxShadow
                    };
                };
                return {
                    btn_default: cs('.ui-btn:not(.ui-btn--sm):not(.ui-btn--lg):not(.ui-btn--icon):not([disabled])'),
                    btn_sm: cs('.ui-btn--sm'),
                    btn_lg: cs('.ui-btn--lg'),
                    btn_icon: cs('.ui-btn--icon'),
                    btn_disabled: cs('.ui-btn[disabled]'),
                    badge: cs('.ui-badge'),
                    card: cs('.ui-card'),
                    card_title: cs('.ui-card__title'),
                    card_content: cs('.ui-card__content'),
                    alert: cs('.ui-alert'),
                    alert_title: cs('.ui-alert__title'),
                    tabs_list: cs('.ui-tabs__list'),
                    tabs_trigger: cs('.ui-tabs__trigger'),
                    select: cs('.ui-select'),
                    slider: cs('.ui-slider'),
                    table_th: cs('.ui-table th'),
                    table_td: cs('.ui-table td'),
                    table_mid_tr: cs('.ui-table tbody tr:first-child'),
                    table_last_tr: cs('.ui-table tbody tr:last-child'),
                    sep_h: cs('.ui-separator--horizontal'),
                    sep_v: cs('.ui-separator--vertical'),
                    input: cs('.ui-input'),
                    textarea: cs('.ui-textarea'),
                    checkbox: cs('.ui-checkbox'),
                    radio: cs('.ui-radio'),
                    sw: document.documentElement.scrollWidth,
                    sw_ctrl: cs('.ui-switch'),
                    kbd: cs('.ui-kbd'),
                    avatar: cs('.ui-avatar:not(.ui-avatar--sm):not(.ui-avatar--lg)'),
                    progress: cs('.ui-progress'),
                    iw: window.innerWidth
                };
            }""")

            def expect(comp, prop, actual, expected, tol=1.0):
                ok = abs(actual - expected) <= tol
                parity_rows.append((comp, prop, expected, round(actual, 2), "PASS" if ok else "FAIL"))
                check(ok, "CP1", f"{comp}.{prop}: expected {expected} (±{tol}), got {actual:.2f}")

            def expect_min(comp, prop, actual, minimum):
                ok = actual >= minimum - 0.01
                parity_rows.append((comp, prop, f">={minimum}", round(actual, 2), "PASS" if ok else "FAIL"))
                check(ok, "CP1", f"{comp}.{prop}: expected >={minimum}, got {actual:.2f}")

            expect("Button(default)", "height", stats["btn_default"]["h"], 36)
            expect("Button(default)", "paddingX", stats["btn_default"]["pl"], 16)
            expect("Button(default)", "radius", stats["btn_default"]["br"], 6)
            expect("Button(default)", "fontWeight", stats["btn_default"]["fw"], 500, 0)
            expect("Button(default)", "gap", stats["btn_default"]["gap"], 8)
            expect("Button(sm)", "height", stats["btn_sm"]["h"], 32)
            expect("Button(lg)", "height", stats["btn_lg"]["h"], 40)
            expect("Button(icon)", "width", stats["btn_icon"]["w"], 36)
            expect("Button(disabled)", "opacity", stats["btn_disabled"]["op"], 0.5, 0.01)

            expect("Badge", "radius", stats["badge"]["br"], 999)
            expect("Badge", "paddingX", stats["badge"]["pl"], 8)
            expect("Badge", "paddingY", stats["badge"]["pt"], 2)
            expect("Badge", "fontSize", stats["badge"]["fs"], 12, 0)
            expect("Badge", "fontWeight", stats["badge"]["fw"], 500, 0)
            expect("Badge", "borderWidth", stats["badge"]["bw"], 1, 0)

            expect("Card", "radius", stats["card"]["br"], 12)
            expect("Card", "borderWidth", stats["card"]["bw"], 1, 0)
            expect("Card", "paddingY", stats["card"]["pt"], 24)
            expect("Card", "gap", stats["card"]["rgap"], 24)
            expect("CardContent", "paddingX", stats["card_content"]["pl"], 24)
            expect("CardTitle", "fontWeight", stats["card_title"]["fw"], 600, 0)
            expect_min("CardTitle", "lineHeight", stats["card_title"]["lh"], 1.25)

            expect("Alert", "radius", stats["alert"]["br"], 8)
            expect("Alert", "borderWidth", stats["alert"]["bw"], 1, 0)
            expect("Alert", "paddingX", stats["alert"]["pl"], 16)
            expect("Alert", "paddingY", stats["alert"]["pt"], 12)
            expect("Alert", "columnGap", stats["alert"]["gap"], 12)
            expect("AlertTitle", "fontWeight", stats["alert_title"]["fw"], 500, 0)

            expect("TabsList", "height", stats["tabs_list"]["h"], 36)
            expect("TabsList", "radius", stats["tabs_list"]["br"], 8)
            expect("TabsList", "padding", stats["tabs_list"]["pt"], 3)
            expect("TabsTrigger", "radius", stats["tabs_trigger"]["br"], 6)
            expect("TabsTrigger", "fontWeight", stats["tabs_trigger"]["fw"], 500, 0)

            expect("Select", "height", stats["select"]["h"], 36)
            expect("Select", "radius", stats["select"]["br"], 6)
            expect("Select", "borderWidth", stats["select"]["bw"], 1, 0)
            expect_min("Select", "fontSize", stats["select"]["fs"], 16)

            expect_min("TableHead", "height", stats["table_th"]["h"], 40)
            expect("TableHead", "paddingX", stats["table_th"]["pl"], 8)
            expect("TableCell", "padding", stats["table_td"]["pt"], 8)
            expect("TableRow(mid)", "borderBottom", stats["table_mid_tr"]["bb"], 1, 0)
            expect("TableRow(last)", "borderBottom", stats["table_last_tr"]["bb"], 0, 0)
            expect("Separator(h)", "height", stats["sep_h"]["h"], 1, 0)
            expect("Separator(v)", "width", stats["sep_v"]["w"], 1, 0)
            expect("Input", "height", stats["input"]["h"], 36)
            expect_min("Input", "fontSize", stats["input"]["fs"], 16)
            expect_min("Textarea", "height", stats["textarea"]["h"], 64)
            expect_min("Textarea", "fontSize", stats["textarea"]["fs"], 16)
            expect("Checkbox", "width", stats["checkbox"]["w"], 16)
            expect("Checkbox", "radius", stats["checkbox"]["br"], 4)
            expect("Radio", "width", stats["radio"]["w"], 16)
            expect("Switch", "width", stats["sw_ctrl"]["w"], 32)
            expect("Kbd", "height", stats["kbd"]["h"], 20)
            expect("Avatar(default)", "width", stats["avatar"]["w"], 32)
            expect("Progress", "height", stats["progress"]["h"], 8)

            check(stats["sw"] <= stats["iw"], "CP3", f"Desktop overflow: {stats['sw']} > {stats['iw']}")
            check(len(page_errors) == 0, "CP3", f"pageerror(s): {page_errors}")
            check(len(console_errors) == 0, "CP3", f"console.error(s): {console_errors}")

            # CP2 blind-spot guards: Inter-only <code> & WCAG contrast on .ui-alert--destructive
            code_ff = page.evaluate("getComputedStyle(document.querySelector('code')).fontFamily")
            check("Inter" in code_ff, "CP2/R-011", f"<code> font-family must use Inter, got: {code_ff}")
            alert_cr = page.evaluate("""() => {
                const el = document.querySelector('.ui-alert--destructive');
                const parseRgb = (s) => s.match(/\\d+/g).slice(0, 3).map(Number);
                const lum = ([r, g, b]) => {
                    const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
                    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
                };
                const l1 = lum(parseRgb(getComputedStyle(el).color));
                const l2 = lum(parseRgb(getComputedStyle(el).backgroundColor));
                return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
            }""")
            parity_rows.append(("Alert(destructive)", "contrast", ">=4.5", round(alert_cr, 2), "PASS" if alert_cr >= 4.5 else "FAIL"))
            check(alert_cr >= 4.5, "CP2", f".ui-alert--destructive contrast {alert_cr:.2f}:1 < 4.50:1")

            # Exercise T1 + T3 interactive components
            page.locator("[data-tab-target='panel-b']").click()
            page.wait_for_timeout(80)
            check(not page.locator("#panel-b").is_hidden(), "CP3", "Tabs click did not reveal panel-b.")
            page.locator("#sim-slider").evaluate("(el) => { el.value = 80; el.dispatchEvent(new Event('input', {bubbles:true})); }")
            check(page.locator("#sim-val").inner_text().strip() == "80", "CP3", "Slider input did not update value.")

            # Custom Select Menu (shadcn popover) open & Escape
            sel_trig = page.locator(".ui-select-menu__trigger").first
            if sel_trig.count() > 0:
                sel_trig.click()
                page.wait_for_timeout(80)
                sel_panel = page.locator(".ui-select-menu__content:not([hidden])").first
                check(sel_panel.is_visible(), "CP3/T3", "Custom Select Menu did not open.")
                sm_r = sel_panel.evaluate("el => parseFloat(getComputedStyle(el).borderTopLeftRadius)")
                expect("SelectMenu", "radius", sm_r, 6)
                page.keyboard.press("Escape")
                check(page.locator(".ui-select-menu__content:not([hidden])").count() == 0, "CP3/T3", "Custom Select Menu did not close on Escape.")

            # DropdownMenu open & geometry
            page.locator("[data-slot='dropdown-menu'] [data-dropdown-trigger]").click()
            page.wait_for_timeout(80)
            dd_panel = page.locator("[data-slot='dropdown-menu'] [data-dropdown-panel]")
            check(not dd_panel.is_hidden(), "CP3/T3", "DropdownMenu did not open.")
            dd_r = dd_panel.evaluate("el => parseFloat(getComputedStyle(el).borderTopLeftRadius)")
            expect("DropdownMenu", "radius", dd_r, 6)
            if shot_dir:
                page.locator("#t3-menus").evaluate("el => el.scrollIntoView({behavior:'instant', block:'start'})")
                page.wait_for_timeout(120)
                page.screenshot(path=str(shot_dir / "components_desktop_dropdown.png"), full_page=False)
            page.keyboard.press("Escape")
            check(dd_panel.is_hidden(), "CP3/T3", "DropdownMenu did not close on Escape.")

            # Combobox Vietnamese diacritic-insensitive filter
            page.fill("#demo-combo", "ha noi")
            page.wait_for_timeout(80)
            shown_combo = page.locator("[data-slot='combobox-item']:not([hidden])").count()
            check(shown_combo == 1, "CP3/T3", f"Combobox filter 'ha noi' expected 1 item, got {shown_combo}")

            # Dialog open & close
            page.locator("[data-dialog-open='demo-dialog']").click()
            page.wait_for_timeout(80)
            check(page.locator("#demo-dialog").evaluate("el => el.open"), "CP3/T3", "Dialog did not open via showModal().")
            page.locator("#demo-dialog [data-dialog-close]").first.click()
            check(not page.locator("#demo-dialog").evaluate("el => el.open"), "CP3/T3", "Dialog did not close.")

            # Toast trigger
            page.locator("[data-toast-demo]").click()
            page.wait_for_timeout(80)
            check(page.locator("#ui-toaster .ui-toast").count() >= 1, "CP3/T3", "Toast (Sonner) did not render.")

            if shot_dir:
                page.locator("[data-tab-target='panel-a']").click()
                page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
                page.wait_for_timeout(150)
                page.screenshot(path=str(shot_dir / "components_desktop_top.png"), full_page=False)
                page.locator("#c-card").evaluate("el => el.scrollIntoView({behavior:'instant', block:'start'})")
                page.wait_for_timeout(120)
                page.screenshot(path=str(shot_dir / "components_desktop_mid.png"), full_page=False)
                page.locator("#c-tabs").evaluate("el => el.scrollIntoView({behavior:'instant', block:'start'})")
                page.wait_for_timeout(120)
                page.screenshot(path=str(shot_dir / "components_desktop_bot.png"), full_page=False)
            page.close()

            # Mobile 390x844 & 360x740 checks
            for vw, vh in [(390, 844), (360, 740)]:
                mp = browser.new_page(viewport={"width": vw, "height": vh})
                mp.goto(url, wait_until="networkidle")
                mp.wait_for_timeout(200)
                ms = mp.evaluate("""() => ({
                    sw: document.documentElement.scrollWidth,
                    iw: window.innerWidth,
                    btnH: Math.round(document.querySelector('.ui-btn').getBoundingClientRect().height),
                    selH: Math.round(document.querySelector('.ui-select').getBoundingClientRect().height),
                    selFs: parseFloat(getComputedStyle(document.querySelector('.ui-select')).fontSize),
                    tocBtnH: Math.round(document.querySelector('.toc-menu__trigger').getBoundingClientRect().height),
                    tabH: Math.round(document.querySelector('.ui-tabs__trigger').getBoundingClientRect().height),
                    grpInputH: Math.round(document.querySelector('.ui-input-group .ui-input').getBoundingClientRect().height)
                })""")
                check(ms["sw"] <= ms["iw"], "CP3", f"Mobile {vw}x{vh} overflow: {ms['sw']} > {ms['iw']}")
                check(ms["btnH"] >= 44, "CP3", f"Mobile {vw} Button height {ms['btnH']}px < 44px")
                check(ms["selH"] >= 44, "CP3", f"Mobile {vw} Select height {ms['selH']}px < 44px")
                check(ms["selFs"] >= 16, "CP3", f"Mobile {vw} Select font-size {ms['selFs']}px < 16px")
                check(ms["tocBtnH"] >= 44, "CP3", f"Mobile {vw} Toc trigger height {ms['tocBtnH']}px < 44px")
                check(ms["tabH"] >= 44, "CP3", f"Mobile {vw} TabsTrigger height {ms['tabH']}px < 44px")
                check(ms["grpInputH"] >= 44, "CP3", f"Mobile {vw} InputGroup input height {ms['grpInputH']}px < 44px")
                if shot_dir and vw == 390:
                    mp.screenshot(path=str(shot_dir / "components_mobile_top.png"), full_page=False)
                mp.close()

            browser.close()
    finally:
        server.shutdown()

    print("=== SHADCN NEW-YORK-V4 COMPUTED STYLE PARITY TABLE ===")
    print(f"{'Component':18s} {'Property':14s} {'Expected':>10s} {'Actual':>10s}  Result")
    for comp, prop, exp, act, res in parity_rows:
        print(f"{comp:18s} {prop:14s} {str(exp):>10s} {str(act):>10s}  {res}")

    print(f"\nOntology summary: {len(tokens_j)} tokens | {len(typo_j)} textStyles | {len(spacing_j)} spacing | {len(icons_j)} icons | {len(slots_j)} slots | {len(comps_j)} components (+{len(comps_raw.get('nativeReplacements', []))} native) | {len(rules_j)} rules | {len(rulings_j)} rulings")
    if errors:
        print("\nPARITY VALIDATOR FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)
    print(f"\nPARITY VALIDATOR PASS ({len(parity_rows)} geometry checks · 0 hex · 0 R-010 stripes · 0 ontology errors · 0 mobile overflow).")


if __name__ == "__main__":
    main()
