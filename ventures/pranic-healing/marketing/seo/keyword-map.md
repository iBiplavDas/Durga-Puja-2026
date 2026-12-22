# Keyword map, page metadata and internal linking

Owner: seo-specialist · Inputs: `docs/00` (demand, competitors), `docs/01` §4 (sitemap), `docs/04` §3–5.

## Data sources and labels

| Label | Meaning |
| --- | --- |
| **P** | Figure stated in the business plan (`docs/00`, Semrush 12-month averages, pulled 17–18 Dec 2026) |
| **S** | Semrush `phrase_these`, Google US and UK databases, 12-month average monthly volume, pulled 22 Dec 2026 by seo-specialist (4 report calls). "–" = Semrush returned 0 / no row (< 10 searches or not tracked) |
| **est.** | No volume from either source. Volume assumed < 10/month; target chosen for intent fit, not volume. Recheck after 3 months in Search Console |

The plan's figure for "pranic healing" (US CPC $2.27, UK $0.91, competition 0.05–0.07) matches the S pull. Plan context (P): category searches US 116,600 and UK 19,100 a month (reiki + energy healing); "reiki" US 110,000; pranic is 3.3% of reiki searches in the US and 4.9% in the UK. The UK top 10 for "pranic healing" has no strong commercial healer (P) — that is why 3 of the 4 launch articles are `market: uk`.

## 1. Indexable URLs — one unique primary keyword each

Every indexable URL in `01` §4 (plus the 4 launch articles) has exactly one primary keyword, and no keyword is used twice. Market: **both** = US + UK. KD = Semrush keyword difficulty (0–100).

| # | URL | Primary keyword | Intent | Market | Vol US / UK | KD US / UK | Src | Secondary keywords |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `/` | pranic healing | Navigational / commercial | both (UK priority) | 3,600 / 880 | 25 / 29 | S (P CPC) | pranic healing online (20/20 S), pranic healing near me (170/30 S) |
| 2 | `/what-is-pranic-healing/` | what is pranic healing | Informational | both | 720 / 210 | 18 / 20 | S | pranic healing chakras (40/20 S), how does pranic healing work (est.) |
| 3 | `/sessions/` | distance healing | Commercial | both | 480 / 170 | 5 / 10 | S | distance energy healing (140/30 S), remote energy healing (110/30 S), energy healing session (170/20 S) |
| 4 | `/programmes/` | energy healing programme | Commercial | both | – / – (US "energy healing program" 0) | – | est. | 6-week energy healing programme |
| 5 | `/programmes/calm-and-sleep/` | energy healing for stress and sleep | Commercial | both | – / – | – | est. | energy healing for stress (10/– S), reiki for sleep (90/30 S) |
| 6 | `/programmes/relationships-and-forgiveness/` | forgiveness healing | Commercial | both | 20 / – | – | S | forgiveness meditation (390/30 S), energy healing for relationships (20/– S) |
| 7 | `/programmes/clarity-and-prosperity/` | energy healing for clarity | Commercial | both | – / – | – | est. | clarity meditation (est.) |
| 8 | `/programmes/meditation-and-spiritual-practice/` | guided meditation programme | Commercial | both | US "…program" 90 / – | 67 / – | S + est. | online meditation course (50/30 S) |
| 9 | `/membership/` | online group healing | Commercial | both | – / – | – | est. | group healing (50/10 S), group meditation online (10/10 S) |
| 10 | `/workshops/` | stress management workshop | Commercial (B2B) | both | 210 / 110 | 14 / 10 | S | corporate meditation (110/20 S), workplace stress workshop (0/0 S) |
| 11 | `/about/` | pranic healer | Navigational | both | 210 / 110 | 7 / 25 | S | `{{HEALER_NAME}}` pranic healer (brand, est.) |
| 12 | `/free-meditation/` | free online group meditation | Lead / informational | both | – / – (free group meditation 20/–) | – | est. | twin hearts meditation (320/70 S) — **only via `{{TWIN_HEARTS_NAME}}`, IIS confirm** |
| 13 | `/book/` | book pranic healing session | Transactional | both | – / – | – | est. | book energy healing session (10/– S) |
| 14 | `/faq/` | pranic healing faq | Informational | both | – / – | – | S (0) | pranic healing questions (est.) |
| 15 | `/blog/` | pranic healing articles | Informational | both | – / – | – | est. | energy healing blog (est.) |
| 16 | `/contact/` | contact pranic healer | Navigational | both | – / – | – | est. | — |
| 17 | `/privacy/` | `{{PRACTICE_NAME}}` privacy policy | Navigational (brand) | both | – | – | est. | cookie policy |
| 18 | `/terms/` | `{{PRACTICE_NAME}}` terms | Navigational (brand) | both | – | – | est. | cancellation policy |
| 19 | `/disclaimer/` | energy healing disclaimer | Navigational | both | – | – | est. | — |
| 20 | `/blog/pranic-healing-vs-reiki/` | pranic healing vs reiki | Informational (comparison) | uk | 210 / 40 | 0 / 0 | S | energy healing vs reiki (140/20 S), distance reiki (320/170 S) |
| 21 | `/blog/pranic-healing-uk-online-sessions/` | pranic healing uk | Commercial investigation | uk | – / 320 | – / 30 | S | pranic healing london (–/40 S), pranic healer (shared as secondary only), distance healing uk (–/20 S) |
| 22 | `/blog/how-does-distance-healing-work/` | how does distance healing work | Informational | us | 20 / – | 0 / – | S | what is distance healing (20/20 S), remote energy healing, distance reiki |
| 23 | `/blog/how-to-calm-your-mind-before-sleep/` | how to calm your mind | Informational | uk | 480 / 170 | 65 / 29 | S | sleep meditation (18,100/8,100 S), meditation for stress (4,400/260 S), breathing exercises for stress (1,900/210 S), energy cleansing (880/140 S) |

**Noindex URLs (no organic target; listed so QA can confirm they are excluded).** Paid themes are for `marketing/paid/` only.

| URL | Why noindex | Paid theme (not an organic target) |
| --- | --- | --- |
| `/lp/stress-relief/` | `template: landing` (forced noindex) | energy healing (6,600/1,000 S; CPC $2.08 US / $1.01 UK P) |
| `/lp/pranic-healing-online/` | `template: landing` | pranic healing (head term, P) |
| `/thank-you/*` (5) | `template: thank-you` | — |
| `/404` | error page | — |

Avoided on purpose: every condition-led query (e.g. "energy healing for [condition]", 40/20 S for the largest one checked) — banned under charter rule 1 and the §0 list. "chakra healing" (2,400/390 S, KD 50/47) and "reiki" (UK 18,100, KD 78) are too hard for a new domain; use only as secondaries.

### Changes from `01` §4 starting keywords (plan wins; data-led)

| URL | `01` §4 | Now | Why |
| --- | --- | --- | --- |
| `/` | pranic healing online | pranic healing | "pranic healing online" is 20/20; head term is 3,600/880 with KD ≤ 29 and the UK SERP is weak (P). LP is noindex, so no cannibalisation |
| `/sessions/` | distance energy healing session | distance healing | 480/170 vs 140/30 (S); KD 5/10 |
| `/workshops/` | workplace stress workshop | stress management workshop | 0/0 vs 210/110 (S) |
| `/about/` | `{{HEALER_NAME}}` pranic healer | pranic healer | 210/110 (S); brand version kept as secondary |
| `/faq/` | pranic healing faq | unchanged | "is pranic healing safe" kept for a future article (calendar #12) |

## 2. Title, meta description and H1 per page

Rules: title 20–60 chars, description 70–155 chars (`04` §3 schema). Where a `{{TOKEN}}` appears, raw length stays ≥ 10 chars under the max. Lengths below were checked by script (raw string, tokens included). Copywriter owns page files — these are recommendations (hand-off via PM).

| URL | `seo.title` | Len | `seo.description` | Len | H1 |
| --- | --- | --- | --- | --- | --- |
| `/` | Pranic healing online with {{HEALER_NAME}} | 42 | Online pranic healing sessions for calm, rest and emotional wellbeing. Book a free 15-minute call, paid in USD or GBP, in your time zone. | 137 | Calm, clarity and better sleep — from wherever you are |
| `/what-is-pranic-healing/` | What is pranic healing? A clear, no-hype guide | 46 | What pranic healing is, how a no-touch session works, what it can feel like and how it sits alongside medical care. Plain English, no hype. | 139 | What is pranic healing? |
| `/sessions/` | Distance healing sessions online, in your time zone | 51 | Free discovery call, 30-minute intro and 60-minute distance healing sessions on video, priced in USD or GBP and booked in your time zone. | 137 | Distance healing sessions, online |
| `/programmes/` | 6-week energy healing programmes for calm and clarity | 53 | Four 6-week online energy healing programmes (calm and sleep, relationships, clarity, meditation) with weekly sessions and a daily practice. | 140 | Six-week programmes, not one-off sessions |
| `/programmes/calm-and-sleep/` | Energy healing for stress and sleep: 6-week reset | 49 | A 6-week online pranic healing programme to help you unwind and rest: six weekly sessions plus a ten-minute evening practice. | 125 | Calm and sleep reset |
| `/programmes/relationships-and-forgiveness/` | Forgiveness healing: 6-week relationships programme | 51 | Six online pranic healing sessions and a gentle forgiveness practice to help you feel lighter and steadier in your relationships. | 129 | Relationships and forgiveness |
| `/programmes/clarity-and-prosperity/` | Energy healing for clarity: 6-week online programme | 51 | Six weekly online sessions and a simple daily practice to support focus, clearer decisions and a calmer relationship with work. | 127 | Clarity and prosperity |
| `/programmes/meditation-and-spiritual-practice/` | Guided meditation programme online: 6 weeks | 43 | A 6-week online programme of guided meditation and pranic healing sessions to help you build a steady daily practice, at your own pace. | 135 | Meditation and spiritual practice |
| `/membership/` | Online group healing membership, every week | 43 | Weekly group distance healing and a monthly guided meditation, with the same healer every week. Join from home, in your time zone. | 130 | Group healing membership |
| `/workshops/` | Online stress management workshop for teams | 43 | A 60–90 minute online, meditation-led stress management workshop for teams and communities. Non-clinical, practical and easy to run. | 132 | Stress workshops for teams |
| `/about/` | About {{HEALER_NAME}}, pranic healer | 36 | {{HEALER_NAME}} is a {{CERT_LEVEL}} offering online sessions from {{BASE_CITY}}. Training, approach and what to expect. | 119 | About {{HEALER_NAME}} |
| `/free-meditation/` | Free online group meditation, every month | 41 | Join a free guided group meditation online each month, cameras optional, or download a free guided audio. Times shown in your time zone. | 136 | Free online group meditation |
| `/book/` | Book a free pranic healing discovery call | 41 | Choose a time for a free 15-minute discovery call. Times are shown in your own time zone, and no payment is needed to book. | 123 | Book your free discovery call |
| `/faq/` | Pranic healing FAQ: sessions, safety and booking | 48 | Answers to common questions about pranic healing sessions: what to expect, safety alongside medical care, time zones, payment and booking. | 138 | Frequently asked questions |
| `/blog/` | Articles on calm, sleep and pranic healing | 42 | Plain-English articles on pranic healing, distance sessions, calm and rest, written by {{HEALER_NAME}} to help you choose with confidence. | 138 | Articles |
| `/contact/` | Contact {{PRACTICE_NAME}} | 25 | Questions before you book? Send a message by form, email or WhatsApp to {{PRACTICE_NAME}} and get a personal reply. | 115 | Get in touch |
| `/privacy/` | Privacy and cookie policy, {{PRACTICE_NAME}} | 44 | How {{PRACTICE_NAME}} collects, stores and protects your personal data, including cookies and consent, under UK GDPR and GDPR. | 126 | Privacy and cookie policy |
| `/terms/` | Terms of service, {{PRACTICE_NAME}} | 35 | Booking, payment, rescheduling and cancellation terms for sessions, programmes and membership with {{PRACTICE_NAME}}. | 117 | Terms of service |
| `/disclaimer/` | Wellbeing disclaimer, {{PRACTICE_NAME}} | 39 | Sessions support calm and emotional wellbeing alongside medical care. They do not replace medical advice. Read the full disclaimer here. | 136 | Wellbeing disclaimer |

Blog article titles/descriptions are in each file's frontmatter (validated by script, see report).

## 3. Internal-linking plan

| From | Must link to (descriptive anchors) | Purpose |
| --- | --- | --- |
| Header nav (all S pages) | `/sessions/`, `/programmes/`, `/membership/`, `/free-meditation/`, `/about/`, `/blog/`, `/book/` (button) | Crawl depth ≤ 2 for every money page |
| Footer (all S + G pages) | `/what-is-pranic-healing/`, `/faq/`, `/workshops/`, `/contact/`, `/privacy/`, `/terms/`, `/disclaimer/` | Legal + support pages reachable everywhere |
| `/` | `/what-is-pranic-healing/`, `/sessions/`, `/programmes/calm-and-sleep/`, `/free-meditation/`, `/blog/pranic-healing-vs-reiki/` | Spread home authority to the explainer and top track |
| `/what-is-pranic-healing/` | `/blog/how-does-distance-healing-work/`, `/blog/pranic-healing-vs-reiki/`, `/free-meditation/`, `/disclaimer/` | Hub for informational cluster |
| `/sessions/` | `/blog/how-does-distance-healing-work/` (anchor "how distance healing works"), `/programmes/`, `/book/`, `/disclaimer/` | Answer the "how can it work remotely?" objection |
| Each `/programmes/<track>/` | `/book/`, `/sessions/`, one matching article (calm-and-sleep → `/blog/how-to-calm-your-mind-before-sleep/`) | Topical support for track pages |
| `/membership/` | `/free-meditation/`, `/programmes/` | Upsell path from free → paid |
| `/faq/` | `/what-is-pranic-healing/`, `/disclaimer/`, `/blog/pranic-healing-uk-online-sessions/` | Safety + UK buyer questions |
| Each article (done) | ≥ 3 of `/sessions/`, `/programmes/…`, `/free-meditation/`, `/book/`; plus `/disclaimer/`; 1–2 sibling articles | Pass topical relevance to money pages |
| `/lp/*` | **None** except booking (landing rule) | Keep paid pages focused; they are noindex |

Rules: anchors describe the target ("calm and sleep reset", not "click here"); every new calendar article links to its listed target page and one sibling; no orphan pages (QA check 10); exact-match anchor for a page's primary keyword at most once per linking page.
