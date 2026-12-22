# CRO review 1 — blueprint v1 against the built site (22 Dec 2026)

Reviewer: cro-specialist. Build: `site/` `npm run build` (src content, preview tokens on), served locally, Playwright at 1440 × 900 and 390 × 844, deviceScaleFactor 1. Evidence: `pm/reviews/screens/cro-review1-<page>-{1440,390}.png` (10 pages). Designer log: `pm/reviews/design-02.md`. Checks were run against the live pages in the browser: anchors, header and sticky CTAs (consent already given and not given), overflow, image loading, disabled controls.

**Verdict:** a big step up. The site now looks like a professionally built service site: real photography, a separate terracotta CTA colour, a modern type pair (Bricolage Grotesque + Figtree at 17 px), varied section bands, and working infographics and sticky bar. **2 launch blockers** remain (sideways scroll on 3 pages; the /book/ form sits below the fold) plus a set of polish issues that make the site look repetitive. Pass 27 · Partial 10 · Fail 2 · Deferred 2 (of 41 items).

## 1. Global patterns

| ID | Item | Result | Evidence / note |
| --- | --- | --- | --- |
| G1 | Real lifestyle photography, no stock face shown as the healer | **Pass** | Every hero has a photo; healer slot uses a monogram card. Problems: photos repeat (LP pranic uses the same mother/daughter photo twice; the woman-in-white meditation photo appears on both membership and free meditation); the membership photos look like a fitness studio or park yoga, not "at home with a laptop" |
| G1 | Healer portrait | **Partial** | Monogram placeholder, correct until the founder supplies a photo. It sits on the home page, both LPs, free meditation and about (twice on about) — a large dark empty tile repeated 5 times |
| G2 | Accent colour only on primary CTAs | **Pass** | Terracotta `rgb(184,70,27)` on light backgrounds; on dark bands the CTA switches to gold. Two accent colours is acceptable, but keep gold to dark bands only |
| G2 | Never two filled buttons side by side | **Pass** | Secondary actions are now text links or outline buttons |
| G2 | Button sizes and states | **Pass** | 48–52 px, arrow icon, hover states |
| G2 | Body text 17 px, readable contrast | **Pass** | |
| G2 | Alternating section bands, max 2 card grids in a row | **Partial** | Bands alternate well. The home page still stacks offer-ladder → offer cards → healer → 4-card grid, and the ladder and the cards show the **same prices twice** |
| G2 | Mobile: CTA in first 600 px, photo below the CTA | **Pass** | LP stress CTA at about 470 px |
| G2 | One line-icon set | **Pass** | |
| G3 | Sticky header, FAQ moved to footer | **Pass** | |
| G3 | LP header CTA visible on mobile | **Partial** | "Book intro" / "Book free call" show, but the £ button is clipped at 390 px (logo, currency toggle and CTA don't fit) |
| G3 | Mobile sticky bar with context text | **Pass** | Shows after the hero, hides over `#book`/`#register`, hidden on /book/, waits for the cookie bar. Labels match the blueprint |
| G4 | Trust strip under every hero, with variants | **Pass** | Default and diaspora variants are correct; scrolls sideways on mobile as intended |
| G5 | P1–P12 pattern library | **Pass** | All 12 patterns are built |
| G6 | FAQ two-column + safety FAQ on booking pages | **Pass** | The "Still have a question?" aside only offers "Book a free call"; add WhatsApp once a number exists |
| G7 | No public SETUP text; "Request a time" fallback | **Pass** | 3-field form, privacy line, "Please do not share medical details here" (good) |
| G8 | Labels above fields, country prefilled, WhatsApp collapsed, waiver only on the pay step | **Pass** | Waiver is gone from the home page; readable on the track and membership pages |
| G8 | Blur validation, error summary, submit spinner | **Deferred** | See §4 |
| G9 | Cookie banner as a bottom bar | **Pass** | 116 px desktop; 245 px mobile (29% of the screen, inside the 30% cap) |
| G10 | Footer contact row and payment line | **Pass** | |
| — | **No sideways scrolling** | **Fail** | `/lp/stress-relief/`, `/sessions/` and `/book/` scroll sideways at every width (page width 2191 px at 1440; 471–492 px at 390). Cause: `TABLE.tz-table.sr-only` inside the `time-zones` infographic is not taken out of the layout. On a phone the whole ad landing page wobbles sideways |

## 2. Infographics

| Key | Result | Note |
| --- | --- | --- |
| `session-steps` | **Partial** | Clear 4-step graphic. The "Intro session · 30 min" and "Standard session · 60 min" pills are static `<span>`s that look like tabs: make them a working toggle or a single caption |
| `programme-journey` | **Pass** | Track and programmes index |
| `four-outcomes` | **Partial** | The four track cards with photos are strong. The donut beside them is labelled "6 WEEKS", which means nothing next to outcomes (it reads as a programme length). Drop the label or the donut on home |
| `time-zones` | **Partial** | Data matches blueprint §2 (still founder_confirm). The legend "Session block 1 / 2" is jargon. The sr-only table causes the overflow bug above |
| `after-you-book` | **Pass** | Book, sessions, track |
| `offer-ladder` | **Partial** | Good on sessions. On home it repeats the offer cards below it; remove it from home (my blueprint error) |
| `programme-value` | **Pass** | $510 vs $450, factual, no badge |

## 3. Pages

| Page | Item | Result | Note |
| --- | --- | --- | --- |
| Home | Hero, risk line, text-link secondary, floating healer card | **Pass** | |
| Home | Section order §3 #1–12 | **Partial** | All present. Ladder + offer cards duplicate each other; a large empty gap sits above "Ways to work together" |
| Home | No waiver or disabled button in offer cards | **Pass** | |
| LP stress | Order: hero → trust → steps → `#book` → `#prices` → healer → split → time-zones → FAQ → CTA | **Pass** | Booking panel at about 1,900 px on mobile (was about 4,000 px) |
| LP stress | Anchors `#book #prices #how-it-works #faq` | **Pass** | Sitelinks now resolve |
| LP stress | Free-call path (message match) | **Partial** | The link exists, but in fallback mode there are no tabs, so "Start with a free 15-min call" lands on a generic "Request a time" form |
| LP pranic | Order, anchors, diaspora trust strip, time-zone copy fixed | **Pass** | Same hero photo reused in the split section |
| Sessions | Offer tags, `#prices`, steps, booking, after-you-book, value, time zones, FAQ, CTA | **Pass** | Markdown body "Video or distance: which is right for you?" renders **after the final CTA band** — an orphaned prose block |
| Programmes | Chooser `#tracks`, journey, value, split, FAQ, CTA | **Pass** | |
| Track | Hero, 2-col cards, journey, steps, value, `#start` panel, after-you-book | **Pass** | "Start your programme" stays faded until the waiver box is ticked, with no hint why. Add helper text: "Tick the box above to continue". The right "Prefer to talk first?" column is two-thirds empty |
| Membership | Hero, risk line, grid, "A typical month", `#join`, FAQ | **Partial** | Risk line reads **"$25 a month a month · Cancel any time"** (the price token already says "a month"). The only card is tagged "Recommended start" (meaningless with one option). Prose "Who it's for" renders after the final CTA band |
| Free meditation | Form in hero, WhatsApp collapsed, audio card, healer mini | **Pass** | The date appears in the subhead **and** in the date tile. "Who it's for" prose renders after the last section |
| Book | Two-column agenda + form, time-zones mini, after-you-book, CTA to sessions | **Fail** | Blueprint said a compact hero with no photo. The coffee-mug photo pushes the form to about y = 1,100 at 1440 × 900, **below the fold** on the page whose only job is booking. Remove the photo or put the embed/form in the hero's right column |
| About | — | **Deferred** | Hero image card renders almost blank (washed-out photo) next to a second monogram tile. The eyebrow "Why people come" sits above "How I work" (wrong label) |

## 4. Known deferrals — must they happen before launch?

| Deferral | Before launch? | Why |
| --- | --- | --- |
| Booking-tab preselect | **Yes, together with the Cal.com links** | Without it the LP stress "Start with a free 15-min call" link and the sessions card CTAs land on the wrong offer: a message mismatch on paid traffic |
| G8 submit spinner / disable on submit | **Yes (cheap)** | Prevents double submits, duplicate Brevo contacts and "did it work?" doubt on slow mobile connections |
| G8 blur validation + error summary | No (soon after) | Native `required`/`type=email` cover the basics. Verify that 422 errors from `/api/lead` render inline before launch — not testable on the static server |
| Meditation "next 3 dates" | No | Low impact; the next date is clear |
| About-page redesign | No, but **replace the blank hero image** | LPs have no nav, so about gets little paid traffic. The founder portrait is the real fix |

## 5. Fix list (ranked by impact)

**ui-designer**
1. Fix the sideways scroll: make `.tz-table.sr-only` truly visually hidden (`position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap`). Affects LP stress, sessions, book. **Blocker.**
2. /book/: remove the hero photo or move the booking form into the hero's right column so it sits above the fold at 1440 × 900 and within the first 2 mobile screens. **Blocker.**
3. Render page markdown body *before* the final CTA band (or as a P4 split). Affects sessions, membership, free meditation.
4. Home: remove `offer-ladder` (keep it on sessions); close the gap above it; remove the "6 WEEKS" label or the donut in `four-outcomes`.
5. `session-steps`: turn the duration pills into a real toggle, or a single caption ("Intro 30 min · Standard 60 min").
6. Track `#start`: helper text under the disabled pay button; tighten or fill the right column.
7. Mobile LP header: keep logo, currency toggle and CTA inside 390 px (hide the currency toggle there; it is already in `#prices`).
8. De-duplicate photos (LP pranic split, membership vs free meditation); swap the membership photos for at-home / laptop scenes per G1. Use one monogram tile per page at most; on about, replace the blank hero image.
9. Submit spinner and disable-on-submit on all lead forms (before launch).
10. `time-zones` legend: rename "Session block 1 / 2" (wording from copywriter, below).

**brand-copywriter**
1. `pages/membership.md` `risk_line` → "Cancel any time · No minimum term" (the price already shows "a month"), or drop the word "a month" after the token.
2. Membership offer: remove the "Recommended start" tag (single option).
3. `pages/free-meditation.md` subhead: drop "Next session: …" (the date tile shows it) → "A relaxed 45-minute guided meditation for calm and kindness, led by {{HEALER_NAME}} on Google Meet."
4. Time-zone legend labels: "Evening in India" / "Morning in India" (or "UK-friendly hours" / "US-evening hours").
5. About: eyebrow above "How I work" → "My approach". Approve the ui-designer's interim copy listed in `design-02.md`.

**web-developer**
1. Cal.com links and booking-tab preselect from `data-offer-id` / `#book?offer=` (launch-gating with A1).
2. Check that `/api/lead` 422 responses render inline field errors on the live Pages deploy.

## 6. Unprofessional / trust notes (beyond the blueprint)
- Placeholder load is heavy: 16–24 visible token chips on home, LPs, free meditation and about. These are fine for founder review, but the founder should know the pages will look about 30% emptier of "proof" until the name, credentials, portrait and languages arrive. The portrait has the largest single trust effect.
- Eyebrow labels are generic and sometimes wrong ("Why us" on 4 pages, "Why people come" on about). Give each section its own or drop them.
- Gold CTA on navy bands next to terracotta elsewhere: acceptable, but don't introduce a third button colour.
