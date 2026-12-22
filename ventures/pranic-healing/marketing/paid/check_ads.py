#!/usr/bin/env python3
"""Validate marketing/paid/google-ads-editor.csv before import into Google Ads Editor.

Checks
  1. Character limits: headline <= 30, description <= 90, path <= 15,
     sitelink text <= 25, sitelink description lines <= 35, callout <= 25.
  2. Every RSA has 15 headlines and 4 descriptions, no duplicate headlines.
  3. Banned-term regex from docs/03 §0 over every ad-facing cell. Negative keywords are
     exclusions ("negation only") and are reported separately, never as failures.
  4. Final URLs only /lp/stress-relief/ or /lp/pranic-healing-online/ with ?cur=usd (US-*)
     or ?cur=gbp (UK-*); optional #anchor for sitelinks.
  5. Typed prices are charter values only, in the campaign's own currency.

Usage: python3 marketing/paid/check_ads.py [path/to/csv]   (exit 1 on any failure)
"""
from __future__ import annotations

import csv
import re
import sys
from pathlib import Path

CSV_PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent / "google-ads-editor.csv"

# docs/03 §0, verbatim (grep -iE "\b(...)\b")
BANNED = re.compile(
    r"\b(cure[sd]?|curing|treat(s|ed|ing|ment)?|diagnos\w*|disease|illness|cancer|diabetes|depression|"
    r"anxiety|ptsd|infertility|pain|guarantee\w*|clinically|proven|miracle|100 ?%|instant(ly)?)\b",
    re.IGNORECASE,
)
LIMITS = {"Headline": 30, "Description": 90, "Path": 15, "Link Text": 25,
          "Description Line": 35, "Callout text": 25}
URL_RE = re.compile(r"^https://\{\{DOMAIN\}\}/lp/(stress-relief|pranic-healing-online)/\?cur=(usd|gbp)(#[a-z-]+)?$")
ALLOWED_PRICES = {"$": {45, 85, 450, 25, 500, 750}, "£": {35, 65, 350, 20, 400, 600}}
PRICE_RE = re.compile(r"([$£€])\s?(\d[\d,]*)")


def limit_for(col: str) -> int | None:
    if col.startswith("Headline "):
        return LIMITS["Headline"]
    if col.startswith("Description Line"):
        return LIMITS["Description Line"]
    if col.startswith("Description "):
        return LIMITS["Description"]
    if col.startswith("Path "):
        return LIMITS["Path"]
    return LIMITS.get(col)


def main() -> int:
    rows = list(csv.DictReader(CSV_PATH.open(encoding="utf-8")))
    errors: list[str] = []
    stats = dict(rsa=0, headlines=0, descriptions=0, sitelinks=0, callouts=0, keywords=0, negatives=0,
                 neg_banned=[], urls=0, max_h=0, max_d=0)
    ad_cols = [c for c in rows[0] if limit_for(c)]

    for n, r in enumerate(rows, start=2):  # line 1 is the header
        camp, ctype = r["Campaign"], r.get("Criterion Type", "")
        market = camp.split("-")[0]
        is_negative = "Negative" in ctype

        if r.get("Keyword"):
            if is_negative:
                stats["negatives"] += 1
                if BANNED.search(r["Keyword"]):
                    stats["neg_banned"].append(r["Keyword"])
            else:
                stats["keywords"] += 1
                if BANNED.search(r["Keyword"]):
                    errors.append(f"line {n}: banned term in positive keyword '{r['Keyword']}'")

        for col in ad_cols:
            val = r.get(col, "")
            if not val:
                continue
            lim = limit_for(col)
            if len(val) > lim:
                errors.append(f"line {n} {camp} {col}: {len(val)} > {lim} chars: '{val}'")
            if m := BANNED.search(val):
                errors.append(f"line {n} {camp} {col}: banned term '{m.group(0)}' in '{val}'")
            for sym, amount in PRICE_RE.findall(val):
                amt = int(amount.replace(",", ""))
                want = "$" if market == "US" else "£"
                if sym != want or amt not in ALLOWED_PRICES.get(sym, set()):
                    errors.append(f"line {n} {camp} {col}: price {sym}{amt} not allowed for {market}")
            if col.startswith("Headline "):
                stats["max_h"] = max(stats["max_h"], len(val))
            elif col.startswith("Description ") and not col.startswith("Description Line"):
                stats["max_d"] = max(stats["max_d"], len(val))

        if r.get("Final URL"):
            stats["urls"] += 1
            u = URL_RE.match(r["Final URL"])
            want_cur = "usd" if market == "US" else "gbp"
            if not u:
                errors.append(f"line {n}: final URL not an allowed landing page: {r['Final URL']}")
            elif u.group(2) != want_cur:
                errors.append(f"line {n}: {camp} uses cur={u.group(2)}, expected {want_cur}")

        if r.get("Ad type") == "Responsive search ad":
            stats["rsa"] += 1
            hs = [r[f"Headline {i}"] for i in range(1, 16) if r.get(f"Headline {i}")]
            ds = [r[f"Description {i}"] for i in range(1, 5) if r.get(f"Description {i}")]
            stats["headlines"] += len(hs)
            stats["descriptions"] += len(ds)
            if len(hs) != 15 or len(ds) != 4:
                errors.append(f"line {n} {camp}/{r['Ad Group']}: {len(hs)} headlines, {len(ds)} descriptions (need 15/4)")
            if len({h.lower() for h in hs}) != len(hs):
                errors.append(f"line {n} {camp}/{r['Ad Group']}: duplicate headlines")
        if r.get("Link Text"):
            stats["sitelinks"] += 1
        if r.get("Callout text"):
            stats["callouts"] += 1

    print(f"Checked {CSV_PATH.name}: {len(rows)} rows")
    print(f"  RSAs {stats['rsa']} | headlines {stats['headlines']} (longest {stats['max_h']}/30) | "
          f"descriptions {stats['descriptions']} (longest {stats['max_d']}/90)")
    print(f"  sitelinks {stats['sitelinks']} | callouts {stats['callouts']} | final URLs {stats['urls']}")
    print(f"  positive keywords {stats['keywords']} | negative keywords {stats['negatives']}")
    uniq = sorted(set(stats["neg_banned"]))
    print(f"  banned terms inside NEGATIVE keywords (exempt, exclusions only): {len(uniq)} unique -> {', '.join(uniq)}")
    if errors:
        print(f"FAIL: {len(errors)} problem(s)")
        for e in errors:
            print("  - " + e)
        return 1
    print("PASS: limits, RSA completeness, banned-term check on ad copy and positive keywords, "
          "final URLs, prices")
    return 0


if __name__ == "__main__":
    sys.exit(main())
