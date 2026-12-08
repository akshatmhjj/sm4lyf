#!/usr/bin/env python3
"""
Refresh the merch page from MAAL, seedhe maut's official store.

    npm run merch            # show what changed on the store, write nothing
    npm run merch -- --write # save it to content/merch.json

Reads the store's public product list (maal.seedhemaut.com/products.json), keeps the
drop every known piece is filed under, and guesses one for anything new (check those:
they are listed as NEW). Prices, stock and photos always come from the store.
"""
import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "content" / "merch.json"
STORE = "https://maal.seedhemaut.com"

# First match wins. Anything that matches nothing goes to "core".
GUESS = [
    ("wax", r"vinyl|picture disk"),
    ("smfc", r"smfc|jersey|football|sipper|duffle|gaming pad"),
    ("lunch-break", r"lunch ?break|lunch box|tote"),
    ("prints", r"print|poster"),
    ("smx", r"smx|tour|invert|best in the business"),
]


def get_json(url, tries=4):
    """GET with a polite back-off: the store answers 429 when asked too quickly."""
    req = urllib.request.Request(url, headers={"User-Agent": "seedhe-made-merch-sync/1.0", "Accept": "application/json"})
    for attempt in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == tries - 1:
                raise
            wait = int(e.headers.get("Retry-After") or 0) or 5 * (attempt + 1)
            print(f"  The store says slow down; trying again in {wait}s…")
            time.sleep(wait)


def fetch_products(limit=250):
    products, page = [], 1
    while True:
        batch = get_json(f"{STORE}/products.json?limit={limit}&page={page}").get("products", [])
        products += batch
        if len(batch) < limit:
            return products
        page += 1


def sku_of(p):
    for v in p.get("variants", []):
        m = re.match(r"^([A-Z]{4}-\d{3})", v.get("sku") or "")
        if m:
            return m.group(1)
    return None


def guess_drop(name):
    for drop, pattern in GUESS:
        if re.search(pattern, name, re.I):
            return drop
    return "core"


def main():
    write = "--write" in sys.argv
    old = json.loads(OUT.read_text()) if OUT.exists() else {"items": []}
    known = {m["handle"]: m for m in old["items"]}

    items, new = [], []
    for p in fetch_products():
        variants = p.get("variants", [])
        images = p.get("images", [])
        if not variants or not images:
            continue
        prev = known.get(p["handle"])
        item = {
            "handle": p["handle"],
            "name": prev["name"] if prev else p["title"].strip(),
            "sku": sku_of(p) or (prev or {}).get("sku"),
            "drop": prev["drop"] if prev else guess_drop(p["title"]),
            "price": round(min(float(v["price"]) for v in variants)),
            "soldOut": not any(v.get("available") for v in variants),
            "image": images[0]["src"].split("?")[0],
        }
        if not prev:
            new.append(item)
        items.append(item)

    gone = sorted(set(known) - {m["handle"] for m in items})
    changed = [
        (m["handle"], {k: (known[m["handle"]][k], m[k]) for k in ("price", "soldOut") if known[m["handle"]][k] != m[k]})
        for m in items
        if m["handle"] in known
    ]
    changed = [(h, d) for h, d in changed if d]

    print(f"{len(items)} pieces on the store.")
    for m in new:
        print(f"  NEW   {m['name']}  →  filed under '{m['drop']}' (check this)")
    for h in gone:
        print(f"  GONE  {known[h]['name']}")
    for h, d in changed:
        print(f"  EDIT  {known[h]['name']}: " + ", ".join(f"{k} {a} → {b}" for k, (a, b) in d.items()))
    if not (new or gone or changed):
        print("  Nothing has changed.")

    if write:
        today = date.today()
        OUT.write_text(
            json.dumps({"listedOn": f"{today.day} {today:%B %Y}", "items": items}, ensure_ascii=False, indent=1) + "\n"
        )
        print(f"Saved {OUT.relative_to(ROOT)}.")
    else:
        print("Nothing saved. Run with --write to save.")


if __name__ == "__main__":
    main()
