#!/usr/bin/env python3
"""
Stage 6 Hard Gate Validator (HG-07 through HG-11):
  - HG-07: Zero raw Unicode emojis across index.html, styles.css, app.js
  - HG-08: og:image local file exists + #method contains AI artwork disclosure
  - HG-09: Local HTTP Playwright load (1440x900) with 0 pageerror, 0 console.error, 100% loaded <img>
  - HG-10: Zero horizontal overflow (scrollWidth <= innerWidth) at Mobile 390x844 and 360x740
  - HG-11: Interactive smoke test on tabs, drawers, selects, sliders with 0 JS errors
  - Contract check: contracts/stage6-web-qa.json (contractVersion 1.0.0, mediumGateMG10Passed == true)

Optional:
  --capture-screenshots <dir>  Saves desktop_1440.png and mobile_390.png for MG-10 inspection.
  --skip-contract              Useful when capturing MG-10 screenshots BEFORE writing stage6-web-qa.json.
"""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import pathlib
import re
import sys
import threading

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
SCHEMA_PATH = SCRIPT_DIR.parent / "resources" / "stage6-web-qa-contract.json"
LIB_DIR = SCRIPT_DIR.parents[1] / "fnb-case-study-orchestrator" / "scripts" / "lib"
sys.path.insert(0, str(LIB_DIR))
from schema_check import validate_schema  # noqa: E402

EMOJI_RE = re.compile(
    "["
    "\U0001F300-\U0001FAFF"  # Misc Symbols, Pictographs, Emoticons, Transport, Extended-A
    "\U0001F1E6-\U0001F1FF"  # Regional indicator flags
    "\U00002615"             # Hot beverage (coffee)
    "\U000026A0-\U000026FA"  # Warning, zap, soccer, tent, etc.
    "\U00002705"             # White heavy check mark
    "\U00002728"             # Sparkles
    "\U0000274C\U0000274E"   # Cross mark
    "\U00002753-\U00002757"  # Red question/exclamation
    "\U00002B50\U00002B55"   # Star / circle emojis
    "\U0000FE0F"             # Emoji variation selector
    "]"
)

AI_DISCLOSURE_RE = re.compile(
    r"(minh\s+họa.{0,120}\bAI\b|\bAI\b.{0,120}minh\s+họa|illustrations?.{0,120}\bAI\b|\bAI\b.{0,120}illustrations?)",
    re.IGNORECASE | re.DOTALL,
)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_local_server(directory: pathlib.Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project-dir", required=True)
    parser.add_argument("--capture-screenshots", default="")
    parser.add_argument("--skip-contract", action="store_true")
    args = parser.parse_args()

    pdir = pathlib.Path(args.project_dir).resolve()
    errors = []

    def check(cond, code, msg):
        if not cond:
            errors.append(f"[{code}/Stage6] {msg}")

    index_path = pdir / "index.html"
    local_css_path = pdir / "local.css"
    styles_path = local_css_path if local_css_path.exists() else (pdir / "styles.css")
    app_path = pdir / "app.js"
    contract_path = pdir / "contracts/stage6-web-qa.json"

    check(index_path.exists(), "HG-07", f"Missing {index_path}")
    check(styles_path.exists(), "HG-07", f"Missing local.css or styles.css in {pdir}")
    check(app_path.exists(), "HG-07", f"Missing {app_path}")

    # Contract check
    if not args.skip_contract:
        check(contract_path.exists(), "HG-11", f"Missing {contract_path}")
        if contract_path.exists():
            c = json.loads(contract_path.read_text(encoding="utf-8"))
            schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
            for s_err in validate_schema(c, schema):
                check(False, "HG-11", f"Schema: {s_err}")

    # HG-07: Zero raw Unicode emojis
    for fp in (index_path, pdir / "local.css", pdir / "styles.css", app_path):
        if fp.exists():
            text = fp.read_text(encoding="utf-8")
            matches = EMOJI_RE.findall(text)
            check(
                len(matches) == 0,
                "HG-07",
                f"Found {len(matches)} raw Unicode emoji(s) in {fp.name}: {''.join(matches[:10])}",
            )

    # HG-08: og:image exists + AI illustration disclosure in methodology
    if index_path.exists():
        html = index_path.read_text(encoding="utf-8")
        og_match = re.search(
            r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)["\']|'
            r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']',
            html,
            re.IGNORECASE,
        )
        og_val = (og_match.group(1) or og_match.group(2)) if og_match else ""
        check(bool(og_val), "HG-08", "Missing <meta property='og:image' content='...'> in index.html.")
        if og_val and not og_val.startswith(("http://", "https://")):
            og_file = (pdir / og_val).resolve()
            check(og_file.exists(), "HG-08", f"og:image local file not found: {og_val}")

        # Check AI disclosure in #method block (aside, section, or div)
        method_match = re.search(
            r'<(section|aside|div)[^>]+id=["\']method["\'][^>]*>(.*?)</\1>',
            html,
            re.IGNORECASE | re.DOTALL,
        )
        method_text = method_match.group(2) if method_match else html
        check(bool(AI_DISCLOSURE_RE.search(method_text)), "HG-08", "Missing transparent AI illustration disclosure inside #method / Methodology section.")

    # HG-09, HG-10, HG-11: Playwright live browser QA
    if index_path.exists():
        try:
            from playwright.sync_api import sync_playwright
        except Exception as exc:
            check(False, "HG-09", f"Playwright is required for Stage 6 QA: {exc}")
            sync_playwright = None

        if sync_playwright is not None:
            uses_shared_ds = "../_design-system/" in index_path.read_text(encoding="utf-8")
            serve_root = pdir.parent if uses_shared_ds else pdir
            server, port = start_local_server(serve_root)
            base_url = f"http://127.0.0.1:{port}/{pdir.name}/index.html" if uses_shared_ds else f"http://127.0.0.1:{port}/index.html"
            shot_dir = pathlib.Path(args.capture_screenshots).resolve() if args.capture_screenshots else None
            if shot_dir:
                shot_dir.mkdir(parents=True, exist_ok=True)

            try:
                with sync_playwright() as pw:
                    browser = pw.chromium.launch()

                    # --- Desktop 1440x900 (HG-09 + HG-11) ---
                    page = browser.new_page(viewport={"width": 1440, "height": 900})
                    page_errors = []
                    console_errors = []
                    page.on("pageerror", lambda err: page_errors.append(str(err)))
                    page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)

                    page.goto(base_url, wait_until="networkidle")
                    page.wait_for_timeout(400)

                    # Force lazy-loaded images into viewport instantaneously (bypassing CSS scroll-behavior: smooth)
                    page.evaluate("""async () => {
                        const imgs = Array.from(document.querySelectorAll('img'));
                        for (const img of imgs) {
                            img.scrollIntoView({ behavior: 'instant', block: 'center' });
                            if (!img.complete) {
                                await new Promise((resolve) => {
                                    const t = setTimeout(resolve, 3000);
                                    img.addEventListener('load', () => { clearTimeout(t); resolve(); }, { once: true });
                                    img.addEventListener('error', () => { clearTimeout(t); resolve(); }, { once: true });
                                });
                            }
                        }
                        window.scrollTo({ top: 0, behavior: 'instant' });
                    }""")
                    page.wait_for_timeout(150)

                    img_stats = page.evaluate("""() => {
                        const imgs = Array.from(document.querySelectorAll('img'));
                        return imgs.map(i => ({
                            src: i.getAttribute('src'),
                            complete: i.complete,
                            naturalWidth: i.naturalWidth
                        }));
                    }""")
                    check(len(img_stats) >= 1, "HG-09", "Expected at least 1 <img> element in index.html.")
                    broken_imgs = [i for i in img_stats if not i["complete"] or i["naturalWidth"] == 0]
                    check(len(broken_imgs) == 0, "HG-09", f"Broken images detected: {broken_imgs}")

                    if shot_dir:
                        page.screenshot(path=str(shot_dir / "desktop_1440_top.png"), full_page=False)

                    # HG-11: Interactive smoke test (scroll through scrollytelling steps so panels activate naturally)
                    interactions_tested = 0
                    tested_keys = set()

                    def exercise_visible_controls():
                        nonlocal interactions_tested
                        for idx, tab in enumerate(page.locator(".receipt-tab").all()[:4]):
                            key = f"receipt-tab-{idx}"
                            if key not in tested_keys and tab.is_visible():
                                tab.click(timeout=3000)
                                tested_keys.add(key)
                                interactions_tested += 1
                        for idx, btn in enumerate(page.locator(".annot-btn").all()[:3]):
                            key = f"annot-btn-{idx}"
                            if key not in tested_keys and btn.is_visible():
                                btn.click(timeout=3000)
                                tested_keys.add(key)
                                interactions_tested += 1
                        for idx, trig in enumerate(page.locator(".ui-select-menu__trigger").all()[:4]):
                            key = f"ui-select-menu-{idx}"
                            if key not in tested_keys and trig.is_visible():
                                trig.click(timeout=3000)
                                page.wait_for_timeout(80)
                                open_list = page.locator(".ui-select-menu__content:not([hidden])").first
                                if open_list.is_visible():
                                    items = open_list.locator(".ui-select-menu__item:not([disabled])").all()
                                    if len(items) > 1:
                                        items[1].click(timeout=3000)
                                        page.wait_for_timeout(80)
                                    else:
                                        page.keyboard.press("Escape")
                                tested_keys.add(key)
                                interactions_tested += 1
                        for idx, sel in enumerate(page.locator(".madlib-select").all()[:2]):
                            key = f"madlib-select-{idx}"
                            if key not in tested_keys and sel.is_visible():
                                opts = sel.locator("option").all()
                                if len(opts) > 1:
                                    val = opts[1].get_attribute("value")
                                    if val is not None:
                                        sel.select_option(val, timeout=3000)
                                        tested_keys.add(key)
                                        interactions_tested += 1
                        for idx, sel in enumerate(page.locator(".control-select").all()[:3]):
                            key = f"control-select-{idx}"
                            if key not in tested_keys and sel.is_visible():
                                opts = sel.locator("option").all()
                                if len(opts) > 1:
                                    val = opts[1].get_attribute("value")
                                    if val is not None:
                                        sel.select_option(val, timeout=3000)
                                        tested_keys.add(key)
                                        interactions_tested += 1
                        for idx, rng in enumerate(page.locator(".ui-slider, .scale-range").all()[:2]):
                            key = f"scale-range-{idx}"
                            if key not in tested_keys and rng.is_visible():
                                rng.evaluate("(el) => { el.value = el.max; el.dispatchEvent(new Event('input', {bubbles:true})); }")
                                tested_keys.add(key)
                                interactions_tested += 1

                    # Sweep every scrollytelling step so IntersectionObserver reveals each viz panel
                    steps = page.locator(".step").all()
                    if steps:
                        for st in steps:
                            st.scroll_into_view_if_needed()
                            page.wait_for_timeout(120)
                            exercise_visible_controls()
                    else:
                        exercise_visible_controls()

                    page.wait_for_timeout(200)
                    # Runtime font-size floor check (R-018 / DS-R17: strictly > 12px)
                    small_text = page.evaluate("""() => {
                        const bad = [];
                        const skipTags = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'TITLE', 'OPTION']);
                        const all = document.querySelectorAll('*');
                        for (const el of all) {
                            if (skipTags.has(el.tagName)) continue;
                            let hasDirectText = false;
                            for (const n of el.childNodes) {
                                if (n.nodeType === 3 && n.textContent.trim().length > 0) {
                                    hasDirectText = true;
                                    break;
                                }
                            }
                            if (!hasDirectText) continue;
                            const cs = getComputedStyle(el);
                            if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
                            const r = el.getBoundingClientRect();
                            if (r.width === 0 || r.height === 0) continue;
                            const fs = parseFloat(cs.fontSize);
                            if (Number.isFinite(fs) && fs <= 12.0) {
                                bad.push(`${el.tagName.toLowerCase()}.${(el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : '')} (${fs.toFixed(1)}px): "${el.textContent.trim().slice(0, 28)}"`);
                                if (bad.length >= 8) break;
                            }
                        }
                        return bad;
                    }""")
                    check(
                        len(small_text) == 0,
                        "HG-09",
                        f"Rendered font-size <= 12px detected (violates R-018 / DS-R17): {'; '.join(small_text)}",
                    )
                    check(len(page_errors) == 0, "HG-09", f"Desktop/interactive pageerror(s): {page_errors}")
                    check(len(console_errors) == 0, "HG-09", f"Desktop/interactive console.error(s): {console_errors}")
                    check(interactions_tested >= 1, "HG-11", "No interactive controls (.receipt-tab, .annot-btn, .ui-select-menu__trigger, .madlib-select, .control-select, .ui-slider, .scale-range) found to smoke-test.")
                    page.close()

                    # --- Laptop 1280x720 Vertical Clipping Gate (HG-09) ---
                    lpage = browser.new_page(viewport={"width": 1280, "height": 720})
                    lpage.goto(base_url, wait_until="networkidle")
                    lpage.wait_for_timeout(300)
                    clipped_steps = []
                    for st in lpage.locator(".tile-wrapper .step[data-step]").all():
                        step_id = st.get_attribute("data-step")
                        st.evaluate("e => e.scrollIntoView({ behavior: 'instant', block: 'center' })")
                        lpage.wait_for_timeout(120)
                        clip = lpage.evaluate("""(sid) => {
                            const el = document.querySelector(`.step[data-step="${sid}"]`);
                            const tile = el && el.closest('.tile-wrapper')?.querySelector('.viz-tile');
                            const stage = tile && tile.firstElementChild;
                            if (!tile || !stage) return null;
                            const tr = tile.getBoundingClientRect();
                            const sr = stage.getBoundingClientRect();
                            return {
                                stage: stage.className,
                                topClip: Math.round(tr.top - sr.top),
                                botClip: Math.round(sr.bottom - tr.bottom),
                                innerClip: Math.round(stage.scrollHeight - stage.clientHeight),
                                scrollH: Math.round(stage.scrollHeight),
                                clientH: Math.round(stage.clientHeight),
                                stageH: Math.round(sr.height),
                                tileH: Math.round(tr.height)
                            };
                        }""", step_id)
                        if clip and (clip["topClip"] > 2 or clip["botClip"] > 2 or clip["innerClip"] > 2):
                            clipped_steps.append(
                                f"step {step_id} ({clip['stage']}: {clip['stageH']}px/{clip['tileH']}px, inner={clip['scrollH']}/{clip['clientH']}, topClip={clip['topClip']}px, botClip={clip['botClip']}px, innerClip={clip['innerClip']}px)"
                            )
                    check(
                        len(clipped_steps) == 0,
                        "HG-09",
                        f"Sticky .viz-tile vertical clipping at Laptop 1280x720: {'; '.join(clipped_steps)}",
                    )
                    lpage.close()

                    # --- Header-Occlusion Anchor Jump Gate at Desktop 1440x900 & Mobile 390x844 (HG-09/10) ---
                    for jw, jh, jlabel in [(1440, 900, "1440x900"), (390, 844, "390x844")]:
                        jpage = browser.new_page(viewport={"width": jw, "height": jh})
                        jpage.goto(base_url, wait_until="networkidle")
                        jpage.wait_for_timeout(200)
                        j_occluded = []
                        nav_count = jpage.locator("header.masthead nav.chapter-nav a[href^='#']").count()
                        for idx in range(nav_count):
                            if jw < 1024:
                                toc = jpage.locator("header.masthead details.toc-menu")
                                if toc.count() > 0:
                                    toc.evaluate("d => d.setAttribute('open', '')")
                            link = jpage.locator("header.masthead nav.chapter-nav a[href^='#']").nth(idx)
                            href = link.get_attribute("href")
                            if not href or href == "#":
                                continue
                            jpage.evaluate("""(sel) => {
                                const el = document.querySelector(sel);
                                if (!el) return;
                                el.scrollIntoView({ behavior: 'instant', block: 'start' });
                            }""", href)
                            jpage.wait_for_timeout(80)
                            occ = jpage.evaluate("""(sel) => {
                                const hdr = document.querySelector('header.masthead');
                                const el = document.querySelector(sel);
                                if (!hdr || !el) return null;
                                const hdrB = Math.round(hdr.getBoundingClientRect().bottom);
                                const er = el.getBoundingClientRect();
                                const hEl = el.querySelector('h1, h2, h3');
                                const hTop = hEl ? Math.round(hEl.getBoundingClientRect().top) : Math.round(er.top);
                                return { elTop: Math.round(er.top), hTop, hdrB, smt: parseFloat(getComputedStyle(el).scrollMarginTop) || 0 };
                            }""", href)
                            if occ and (occ["elTop"] < occ["hdrB"] - 2 or occ["hTop"] < occ["hdrB"] - 2):
                                j_occluded.append(f"{href} (elTop={occ['elTop']}, hTop={occ['hTop']}, hdrB={occ['hdrB']}, smt={occ['smt']})")
                        check(
                            len(j_occluded) == 0,
                            "HG-09" if jw >= 1024 else "HG-10",
                            f"Header occludes chapter anchor target at {jlabel}: {'; '.join(j_occluded)}",
                        )
                        jpage.close()

                    # --- Mobile 390x844 & 360x740 (HG-10) ---
                    for vw, vh, label in [(390, 844, "390x844"), (360, 740, "360x740")]:
                        mpage = browser.new_page(viewport={"width": vw, "height": vh})
                        m_errors = []
                        mpage.on("pageerror", lambda err: m_errors.append(str(err)))
                        mpage.goto(base_url, wait_until="networkidle")
                        mpage.wait_for_timeout(300)
                        dims = mpage.evaluate("() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })")
                        check(
                            dims["scrollWidth"] <= dims["innerWidth"],
                            "HG-10",
                            f"Mobile horizontal overflow at {label}: scrollWidth={dims['scrollWidth']} > innerWidth={dims['innerWidth']}",
                        )
                        # Also verify mobile collapsible "Mục lục" menu (R-003) does not overflow when opened
                        toc_trigger = mpage.locator("details.toc-menu > summary")
                        if toc_trigger.count() > 0 and toc_trigger.first.is_visible():
                            toc_trigger.first.click(timeout=3000)
                            mpage.wait_for_timeout(120)
                            dims_open = mpage.evaluate("() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })")
                            check(
                                dims_open["scrollWidth"] <= dims_open["innerWidth"],
                                "HG-10",
                                f"Mobile open 'Mục lục' horizontal overflow at {label}: scrollWidth={dims_open['scrollWidth']} > innerWidth={dims_open['innerWidth']}",
                            )
                            toc_trigger.first.click(timeout=3000)
                            mpage.wait_for_timeout(80)
                        check(len(m_errors) == 0, "HG-09", f"Mobile {label} pageerror(s): {m_errors}")
                        if shot_dir and vw == 390:
                            mpage.screenshot(path=str(shot_dir / "mobile_390_top.png"), full_page=False)
                        mpage.close()

                    browser.close()
            finally:
                server.shutdown()

    if errors:
        print("STAGE 6 HARD GATE FAILED:\n" + "\n".join("  - " + e for e in errors), file=sys.stderr)
        sys.exit(1)

    print(f"STAGE 6 HARD GATE PASS (HG-07..HG-11 · 0 emojis · 0 JS/img errors · 0 mobile overflow · {interactions_tested} interactive checks).")


if __name__ == "__main__":
    main()
