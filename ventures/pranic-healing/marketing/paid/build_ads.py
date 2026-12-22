#!/usr/bin/env python3
"""Single source of truth for the Google Ads build.

Writes:
  marketing/paid/google-ads-editor.csv      (Google Ads Editor import, one entity per row)
  marketing/paid/google-ads-build.md        (replaces the block between the RSA markers)

Run from anywhere:  python3 marketing/paid/build_ads.py
Then validate:      python3 marketing/paid/check_ads.py
Edit copy HERE, never in the CSV by hand, so the sheet and the CSV cannot drift.
"""
from __future__ import annotations

import csv
from pathlib import Path

HERE = Path(__file__).resolve().parent
CSV_PATH = HERE / "google-ads-editor.csv"
MD_PATH = HERE / "google-ads-build.md"
DOMAIN = "https://{{DOMAIN}}"  # founder placeholder, replace before import
LP_STRESS = "/lp/stress-relief/"
LP_PRANIC = "/lp/pranic-healing-online/"

# ---------------------------------------------------------------- campaigns
# Daily budgets in USD. Google bills at most daily x 30.4 per month.
# Months 1-6 total: 19.70/day -> $598.88/month (plan: $600). Months 7-12 in the .md.
US_SCHEDULE = ";".join(f"({d}[03:30-09:00])" for d in ("Tuesday", "Wednesday", "Thursday", "Friday"))
UK_SCHEDULE = ";".join(
    f"({d}[16:00-23:00])" for d in ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday")
)

CAMPAIGNS = [
    dict(name="US-Pranic", market="US", budget=6.50, cpc_cap=3.00, lp=LP_PRANIC, cur="usd",
         location="United States", schedule=US_SCHEDULE, cname="us-pranic"),
    dict(name="US-Energy", market="US", budget=5.00, cpc_cap=3.00, lp=LP_STRESS, cur="usd",
         location="United States", schedule=US_SCHEDULE, cname="us-energy"),
    dict(name="UK-Pranic", market="UK", budget=3.70, cpc_cap=1.40, lp=LP_PRANIC, cur="gbp",
         location="United Kingdom", schedule=UK_SCHEDULE, cname="uk-pranic"),
    dict(name="UK-Energy", market="UK", budget=4.50, cpc_cap=1.50, lp=LP_STRESS, cur="gbp",
         location="United Kingdom", schedule=UK_SCHEDULE, cname="uk-energy"),
]

# ---------------------------------------------------------------- keywords
# (text, match) ; match in {"Exact", "Phrase"}
KW = {
    "Pranic Healing": [
        ("pranic healing", "Exact"), ("pranic healing", "Phrase"),
        ("pranic healer", "Exact"), ("pranic healer", "Phrase"),
        ("pranic healing session", "Exact"), ("pranic healing session", "Phrase"),
        ("pranic healing sessions", "Phrase"), ("book pranic healing", "Phrase"),
    ],
    "Distance Pranic": [
        ("distance pranic healing", "Exact"), ("distance pranic healing", "Phrase"),
        ("remote pranic healing", "Phrase"), ("pranic healing online", "Exact"),
        ("pranic healing online", "Phrase"), ("online pranic healer", "Phrase"),
        ("pranic healing over zoom", "Phrase"), ("pranic healing by video", "Phrase"),
    ],
    "Energy Healing": [
        ("energy healing", "Exact"), ("energy healing session", "Exact"),
        ("energy healing session", "Phrase"), ("energy healing for stress", "Phrase"),
        ("online energy healing", "Exact"), ("online energy healing", "Phrase"),
        ("energy healer online", "Phrase"), ("energy healing for calm", "Phrase"),
    ],
    "Distance Healing": [
        ("distance healing", "Exact"), ("distance healing", "Phrase"),
        ("distance healing session", "Phrase"), ("distance energy healing", "Exact"),
        ("distance energy healing", "Phrase"), ("remote energy healing", "Phrase"),
        ("remote healing session", "Phrase"), ("energy healing over zoom", "Phrase"),
    ],
}

# Shared negatives, added to every campaign as campaign-level negatives.
# These are EXCLUSIONS (negation only) and are exempt from the banned-term check.
NEG_PHRASE = [
    "course", "courses", "training", "certification", "certificate", "class", "classes",
    "workshop", "level 1", "level 2", "instructor", "teacher", "attunement", "diploma",
    "jobs", "job", "career", "salary", "free", "pdf", "ebook", "book pdf", "amazon",
    "wikipedia", "meaning", "definition", "youtube", "music", "mp3", "frequency", "hz",
    "reddit", "quora", "scam", "fake", "side effects", "dangerous", "research", "study",
    "pseudoscience", "cure", "cures", "cancer", "diabetes", "disease", "illness",
    "treatment", "depression", "anxiety", "pain", "infertility", "covid", "hospital",
    "nhs", "insurance", "medicare", "crystal", "arhatic", "choa kok sui", "mcks",
    "institute for inner studies", "twin hearts", "pet", "dog", "cat", "horse", "tarot",
    "psychic", "astrology", "spell", "reiki",
]
# Query sculpting: keep pranic searches on the pranic landing page.
NEG_ENERGY_ONLY = ["pranic"]

# ---------------------------------------------------------------- RSA copy
def rsa_pranic(m: str) -> dict:
    us = m == "US"
    intro, sess, prog, memb = ("$45", "$85", "$450", "$25") if us else ("£35", "£65", "£350", "£20")
    progs = "Programs" if us else "Programmes"
    pay = "Pay in USD by Card or PayPal" if us else "Pay in GBP by Card or PayPal"
    when = "Times for US Evenings" if us else "Times for UK Afternoons"
    return {
        "Pranic Healing": dict(
            path=("pranic-healing", "online"),
            h=["Pranic Healing Online", "Book a Pranic Healing Session", "Free 15-Min Discovery Call",
               f"Intro Session {intro}, 30 Min", "Sessions by Video, From Home", "Book in Your Time Zone",
               "For Calm & Emotional Wellbeing", "Same Healer Every Session", f"6-Week {progs} from {prog}",
               "No-Touch, Distance Sessions", "Support Alongside Medical Care", pay,
               "Gentle Pranic Healing Sessions", "Healer Based in India", "Make Space for Calm"],
            d=[f"Online pranic healing for stress, calm and emotional wellbeing. Book a free call.",
               f"Try a 30-min intro session for {intro} or a 60-min session for {sess}, by video.",
               "A gentle, no-touch practice that supports wellbeing alongside medical care.",
               f"Six-week {progs.lower()} for calm, relationships, clarity and spiritual practice."],
        ),
        "Distance Pranic": dict(
            path=("distance", "sessions"),
            h=["Distance Pranic Healing", "Remote Sessions by Video", "Pranic Healer, Online",
               "Free 15-Min Discovery Call", f"Intro Session {intro}, 30 Min", "Book Online in Minutes",
               when, "Same Healer Every Session", f"6-Week {progs} from {prog}",
               "Calm & Emotional Wellbeing", "Support Alongside Medical Care", pay,
               "Healer Based in India", f"Group Healing {memb} a Month", "Sessions From Your Own Home"],
            d=["Distance pranic healing by video, booked in your time zone. Start with a free call.",
               f"Begin with a 30-min intro session for {intro}. No travel, just a quiet room and a call.",
               "The same healer every time, with notes kept between sessions. Wellbeing focus only.",
               "A supportive practice that sits alongside medical care, never instead of it."],
        ),
    }


def rsa_energy(m: str) -> dict:
    us = m == "US"
    intro, prog, memb = ("$45", "$450", "$25") if us else ("£35", "£350", "£20")
    progs = "Programs" if us else "Programmes"
    pay = "Pay in USD by Card or PayPal" if us else "Pay in GBP by Card or PayPal"
    evening = "evening" if us else "afternoon"
    return {
        "Energy Healing": dict(
            path=("energy-healing", "stress"),
            h=["Energy Healing for Stress", "Online Energy Healing Session", "Gentle, No-Touch Energy Work",
               f"Book a {intro} Intro Session", "Free 15-Min Discovery Call", "Make Space for Calm",
               "Sessions by Video, From Home", "Rest, Calm & Emotional Ease",
               f"6-Week Calm & Sleep {progs[:-1]}", "Same Healer Every Session",
               "Support Alongside Medical Care", "Book in Your Time Zone", pay,
               "A Calm, Guided Experience", f"Sessions From {intro}"],
            d=["Gentle energy healing by video for stress, calm and emotional wellbeing. Book a call.",
               f"Try a 30-min intro session for {intro}. Pick a time that suits your {evening}.",
               "A supportive practice that works alongside medical care, never instead of it.",
               f"Choose a 6-week {progs[:-1].lower()} for calm and sleep, relationships, clarity or meditation."],
        ),
        "Distance Healing": dict(
            path=("distance", "healing"),
            h=["Distance Healing Sessions", "Remote Energy Healing", "Distance Energy Healing",
               f"Book a {intro} Intro Session", "Free 15-Min Discovery Call", "No Travel, Just a Video Call",
               "Sessions From Your Own Home", "For Calm & Emotional Wellbeing", "Same Healer Every Session",
               "Book in Your Time Zone", f"6-Week {progs} from {prog}", "Support Alongside Medical Care",
               pay, f"Group Healing {memb} a Month", "Make Space for Calm"],
            d=["Distance energy healing by video for stress and calm. Start with a free 15-min call.",
               f"A 30-min intro session costs {intro}. Book online at a time that suits you.",
               "Gentle and no-touch, focused on rest and emotional wellbeing alongside medical care.",
               "The same healer each time, with weekly group healing if you want ongoing support."],
        ),
    }


def sitelinks(cur: str, lp: str) -> list[tuple[str, str, str, str]]:
    price = "Intro $45, session $85" if cur == "usd" else "Intro £35, session £65"
    base = f"{DOMAIN}{lp}?cur={cur}"
    return [
        ("Book a Discovery Call", "Free 15-minute video call", "Find the right fit for you", f"{base}#book"),
        ("Prices and Sessions", price, "Pay by card or PayPal", f"{base}#prices"),
        ("How a Session Works", "Gentle, no-touch, by video", "Sessions from your own home", f"{base}#how-it-works"),
        ("Questions Answered", "Safety, timing and payment", "Read before you book", f"{base}#faq"),
    ]


CALLOUTS = ["Free Discovery Call", "Sessions by Video", "Same Healer Each Time",
            "Book in Your Time Zone", "Card or PayPal", "No-Touch Practice", "Wellbeing Focus"]

COLUMNS = (["Campaign", "Campaign Type", "Networks", "Budget", "Budget type", "Bid Strategy Type",
            "Maximum CPC bid limit", "Languages", "Targeting method", "Exclusion method", "Ad Schedule",
            "Campaign Status", "Location", "Ad Group", "Ad Group Status", "Keyword", "Criterion Type",
            "Ad type", "Final URL", "Path 1", "Path 2"]
           + [f"Headline {i}" for i in range(1, 16)] + [f"Description {i}" for i in range(1, 5)]
           + ["Link Text", "Description Line 1", "Description Line 2", "Callout text", "Status"])


def ad_groups_for(c: dict) -> dict:
    return rsa_pranic(c["market"]) if "Pranic" in c["name"] else rsa_energy(c["market"])


def build_rows() -> list[dict]:
    rows: list[dict] = []
    for c in CAMPAIGNS:
        rows.append({"Campaign": c["name"], "Campaign Type": "Search", "Networks": "Google search",
                     "Budget": f"{c['budget']:.2f}", "Budget type": "Daily",
                     "Bid Strategy Type": "Maximize clicks", "Maximum CPC bid limit": f"{c['cpc_cap']:.2f}",
                     "Languages": "en", "Targeting method": "Location of presence",
                     "Exclusion method": "Location of presence", "Ad Schedule": c["schedule"],
                     "Campaign Status": "Paused"})
        rows.append({"Campaign": c["name"], "Location": c["location"]})
        for neg in NEG_PHRASE + (NEG_ENERGY_ONLY if "Energy" in c["name"] else []):
            rows.append({"Campaign": c["name"], "Keyword": neg, "Criterion Type": "Campaign Negative Phrase"})
        for ag, ad in ad_groups_for(c).items():
            rows.append({"Campaign": c["name"], "Ad Group": ag, "Ad Group Status": "Enabled"})
            for text, match in KW[ag]:
                rows.append({"Campaign": c["name"], "Ad Group": ag, "Keyword": text,
                             "Criterion Type": match, "Status": "Enabled"})
            r = {"Campaign": c["name"], "Ad Group": ag, "Ad type": "Responsive search ad",
                 "Final URL": f"{DOMAIN}{c['lp']}?cur={c['cur']}", "Path 1": ad["path"][0],
                 "Path 2": ad["path"][1], "Status": "Enabled"}
            r.update({f"Headline {i + 1}": h for i, h in enumerate(ad["h"])})
            r.update({f"Description {i + 1}": d for i, d in enumerate(ad["d"])})
            rows.append(r)
        for text, d1, d2, url in sitelinks(c["cur"], c["lp"]):
            rows.append({"Campaign": c["name"], "Link Text": text, "Description Line 1": d1,
                         "Description Line 2": d2, "Final URL": url, "Status": "Enabled"})
        for co in CALLOUTS:
            rows.append({"Campaign": c["name"], "Callout text": co, "Status": "Enabled"})
    return rows


def write_csv(rows: list[dict]) -> None:
    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=COLUMNS, extrasaction="raise")
        w.writeheader()
        for r in rows:
            w.writerow({k: r.get(k, "") for k in COLUMNS})


def md_tables() -> str:
    out = ["", "_Generated by `build_ads.py` — edit copy there, then re-run. Counts are characters "
           "(Google limit: headline 30, description 90, path 15)._", ""]
    for c in CAMPAIGNS:
        for ag, ad in ad_groups_for(c).items():
            out.append(f"#### {c['name']} › {ag}  →  `{c['lp']}?cur={c['cur']}`  (paths `/{ad['path'][0]}/{ad['path'][1]}`)")
            out.append("")
            out.append("| # | Headline | Chars | | # | Description | Chars |")
            out.append("| --- | --- | --- | --- | --- | --- | --- |")
            for i, h in enumerate(ad["h"]):
                d = ad["d"][i] if i < len(ad["d"]) else ""
                dcell = f"| D{i + 1} | {d} | {len(d)} |" if d else "| | | |"
                out.append(f"| H{i + 1} | {h} | {len(h)} | {dcell}")
            out.append("")
            kws = ", ".join(f"[{t}]" if m == "Exact" else f'"{t}"' for t, m in KW[ag])
            out.append(f"Keywords: {kws}")
            out.append("")
    return "\n".join(out)


def write_md() -> None:
    start, end = "<!-- RSA:START -->", "<!-- RSA:END -->"
    text = MD_PATH.read_text(encoding="utf-8")
    a, b = text.index(start) + len(start), text.index(end)
    MD_PATH.write_text(text[:a] + "\n" + md_tables() + "\n" + text[b:], encoding="utf-8")


if __name__ == "__main__":
    rows = build_rows()
    write_csv(rows)
    write_md()
    total = sum(c["budget"] for c in CAMPAIGNS)
    print(f"wrote {CSV_PATH.name}: {len(rows)} rows; daily total ${total:.2f} -> ${total * 30.4:.2f}/month")
