#!/usr/bin/env python3
"""
Compact Design System Ontology Lookup Tool for AI Agents.
Prevents context bloat by returning ONLY the matching tokens, slots, components,
rules, and rulings for a given keyword instead of dumping entire CSS files.

Usage:
  python3 case-study/_design-system/scripts/query_design_system.py masthead
  python3 case-study/_design-system/scripts/query_design_system.py data-pill
  python3 case-study/_design-system/scripts/query_design_system.py --summary
"""
import argparse
import json
import pathlib

ONTO_DIR = pathlib.Path(__file__).resolve().parents[1] / "ontology"


def load_json(name: str) -> dict:
    return json.loads((ONTO_DIR / name).read_text(encoding="utf-8"))


def matches(obj: dict, kw: str) -> bool:
    return kw in json.dumps(obj, ensure_ascii=False).lower()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("keyword", nargs="?", default="")
    parser.add_argument("--summary", action="store_true")
    args = parser.parse_args()

    tokens = load_json("tokens.json")["tokens"]
    typography = load_json("typography.json")["textStyles"]
    spacing_raw = load_json("spacing.json")
    spacing = spacing_raw["scale"]
    icons_raw = load_json("icons.json")
    icons = icons_raw["canonicalCatalog"]
    slots = load_json("slots.json")["slots"]
    components = load_json("components.json")["components"]
    rules = load_json("rules.json")["rules"]
    rulings = load_json("rulings.json")["rulings"]

    if args.summary or not args.keyword:
        print("=== DESIGN SYSTEM ONTOLOGY SUMMARY ===")
        print(f"tokens:     {len(tokens)}")
        print(f"typography: {len(typography)} named Text Styles (Inter only, R-011)")
        print(f"spacing:    {len(spacing)} semantic 4px roles (R-014)")
        print(f"icons:      {len(icons)} canonical Lucide icons (R-012)")
        print(f"slots:      {len(slots)} (order: {' -> '.join(s['id'] for s in slots)})")
        print(f"components: {len(components)}")
        print(f"rules:      {len(rules)}")
        print(f"rulings:    {len(rulings)} (latest: {rulings[-1]['id']})")
        return

    kw = args.keyword.lower().strip()
    m_slots = [s for s in slots if matches(s, kw)]
    m_comps = [c for c in components if matches(c, kw)]
    m_typo = [ty for ty in typography if matches(ty, kw)]
    m_space = [sp for sp in spacing if matches(sp, kw)]
    m_icons = [ic for ic in icons if matches(ic, kw)]
    m_tokens = [t for t in tokens if matches(t, kw)]

    # Follow linked rules & rulings up to 1 hop
    rule_ids = {r for x in (m_slots + m_comps) for r in x.get("rules", [])}
    ruling_ids = {x.get("ruling_id") for x in (m_slots + m_comps + m_tokens) if x.get("ruling_id")}
    if m_icons or kw in ("icon", "icons", "lucide", "svg"):
        ruling_ids.add(icons_raw.get("ruling_id"))
    if m_space or kw in ("spacing", "padding", "gap", "margin"):
        ruling_ids.add(spacing_raw.get("ruling_id"))
    m_rules = [r for r in rules if r["id"] in rule_ids or matches(r, kw)]
    ruling_ids |= {r.get("ruling_id") for r in m_rules if r.get("ruling_id")}
    m_rulings = [u for u in rulings if u["id"] in ruling_ids or matches(u, kw)]

    out = {
        "query": args.keyword,
        "slots": m_slots,
        "components": m_comps,
        "typography": m_typo,
        "spacing": m_space,
        "icons": m_icons,
        "tokens": m_tokens[:16],
        "rules": m_rules,
        "rulings": m_rulings,
    }
    print(json.dumps(out, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
