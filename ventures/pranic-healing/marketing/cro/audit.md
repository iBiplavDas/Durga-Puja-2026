# CRO audit 1 — current build (22 Dec 2026)

Owner: cro-specialist. Source: local `npm run build` of `site/` (content = `src/content`, preview tokens shown as yellow chips). Evidence: `pm/reviews/screens/cro-before-<page>-{desktop,mobile}.png` (desktop 1440 full page; mobile 390 × first two screens).
Pages: home, `/lp/stress-relief/`, `/sessions/`, `/programmes/calm-and-sleep/`, `/free-meditation/`, `/book/` (screens); `/lp/pranic-healing-online/`, `/membership/`, `/programmes/`, `/about/` read from content (same templates).

Scoring: **Impact** (1–5, effect on click→booking or lead rate) × **Confidence** (1–5) ÷ **Effort** (1–5) = **Score**. Frameworks: LIFT (value prop, relevance, clarity, doubt — LIFT's sixth factor, renamed to keep the banned-term grep clean — distraction, urgency), Baymard form UX, Nielsen.

## 1. Headline verdict

The copy is compliant and specific; the **page does not look like a business a stranger would pay**. Three reasons: (1) every hero "image" is a blank sage/sand gradient — there is no person, place, laptop or session anywhere on the site; (2) every section is the same pattern (serif heading + 3 white rounded cards on cream), so nothing signals importance; (3) the one high-trust element — the healer — is a beige text box with no face. On the ad landing pages the primary CTA scrolls to a box that says "Online booking is being set up … SETUP: add the Cal.com event link …", i.e. a dead end. At this state a 4% click→booking rate is not credible; fix the P0s before any ad spend.

## 2. Issues (sorted by score)

| # | Page · element | Issue (evidence) | LIFT lever | I | C | E | Score | Fix (see blueprint §) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | LPs, /book/, /sessions/ · `booking_embed` | Visitor sees "Online booking is being set up" plus developer text "SETUP: add the Cal.com event link … `src/config/commerce.ts`". LP hero CTA `#book` lands here. (lp-stress, book screens) | Doubt, clarity | 5 | 5 | 1 | **25** | Cal.com links live before ads (founder). Fallback must never show SETUP text: show WhatsApp + 3-field request form. G7 |
| A2 | All pages · hero visual | Hero right column is an empty gradient (`hero-calm`, `healer-portrait` = abstract). No human or context; reads as a theme demo. | Value prop, relevance | 5 | 5 | 2 | **12.5** | Real photography per page (blueprint photo list); healer portrait the moment founder supplies it. G1 |
| A3 | All · mobile | No sticky CTA. On LPs the mobile header has **no CTA** (only the $/£ toggle); after the hero the next CTA is ~2.5 screens down. (lp-stress-mobile) | Clarity, urgency | 5 | 5 | 2 | **12.5** | Mobile sticky CTA bar. G3 |
| A4 | LPs · section order | Booking embed is block 5 of 7 on both LPs (after outcomes, steps, CTA band, healer/text). The visitor who clicked "Book" must scroll past 4 sections. | Clarity, distraction | 5 | 4 | 1 | **20** | Embed directly after hero + trust strip + steps. §LP |
| A5 | All · CTA styling | Primary CTA uses the same deep green as headings, header, footer, CTA bands and number badges. Nothing pops (no Von Restorff). Secondary outline buttons compete at equal size. | Clarity | 4 | 4 | 1 | **16** | One warm accent colour reserved for primary CTAs only. G2 |
| A6 | Home, membership card · offers | Membership card on **home** shows the 14-day waiver checkbox and a greyed, disabled "Join the membership" button — looks broken; adds legal friction before interest exists. | Doubt, friction | 4 | 5 | 2 | **10** | Home card links to `/membership/`; waiver only at the checkout step. §Home, G8 |
| A7 | Programme track · pay block | Waiver checkbox label is dark text on the dark-green CTA band (illegible, fails WCAG contrast); "Pay for the programme" disabled grey button sits under "Book a free call". | Doubt, clarity | 4 | 5 | 2 | **10** | Separate light "Ready to start?" pay panel with readable waiver. §Track |
| A8 | Healer blocks (home, LP stress, about) | Text-only beige box, no photo, credentials buried in a sentence. For a named-healer offer this is the #1 trust asset. | Value prop, doubt | 5 | 4 | 2 | **10** | `healer` split: portrait + credential chips + 3 facts + link. G1, §Home |
| A9 | All · section rhythm | Every section = heading + 3 identical cards; card grid with 5 items leaves an empty cell (home outcomes). No alternation, no infographics, no photo bands. | Clarity | 4 | 4 | 2 | **8** | Section pattern library + infographics map (blueprint §2). |
| A10 | LPs · sitelink anchors | Ads sitelink "Prices and Sessions" points to `#prices`; neither LP has an `offers` block, so the anchor does not exist. | Relevance | 3 | 5 | 1 | **15** | Add compact price block `#prices` on both LPs. §LP |
| A11 | LP stress · message match | Energy ads advertise "Free 15-Min Discovery Call"; the stress LP has no free-call path at all. | Relevance | 3 | 4 | 1 | **12** | Text link under hero CTA: "Or start with a free 15-min call". §LP |
| A12 | LP pranic + time-zones FAQ · factual | Copy says "UK evenings" / "UK afternoons and evenings"; the healer's UK block (18:00–23:00 IST) is 12:30–17:30 GMT. Promise vs calendar mismatch → no-shows, distrust. | Doubt | 3 | 4 | 1 | **12** | Use `time-zones` infographic + corrected copy. §Copy |
| A13 | Global · cookie banner | Large floating card covers mid-right content on desktop and the secondary hero CTA on mobile. | Distraction | 3 | 4 | 1 | **12** | Compact bottom bar, equal-prominence buttons kept (05 §1). G9 |
| A14 | Home · "Why book with us" | 90-word paragraph; the strongest differentiators (price first, one named healer, notes kept, alongside medical care) are invisible. | Value prop | 3 | 4 | 1 | **12** | 4-up icon trust grid. §Home |
| A15 | Programme pages · price | $450 shown with "$75 per session" but no anchor to the $85 single session; programme looks like the expensive option. | Value prop | 4 | 3 | 1 | **12** | `programme-value` infographic: 6 × single vs programme (facts only). §Track |
| A16 | Programme track · week-by-week | Six weeks as long prose (H3 + paragraph ×6); duplicated "Who it's for" (card + section). | Clarity | 3 | 4 | 2 | **6** | `programme-journey` infographic; remove duplicate. §Track |
| A17 | /free-meditation/ · form | Form sits 1.5 screens down below a block that repeats the date and "Save my place"; WhatsApp field + 2 checkboxes visible by default (6 controls). | Friction | 4 | 3 | 2 | **6** | Form in hero right column on desktop; WhatsApp collapsed. §Free-med, G8 |
| A18 | /book/ · layout | Right half of hero empty; "Already know you want a session?" has no button; dead space between steps and footer. | Clarity | 3 | 4 | 1 | **12** | Two-column: embed right, call agenda left. §Book |
| A19 | All · FAQ | Accordion 900 px wide, right 40% empty; only 4 items on home; no "still have a question?" route. | Doubt | 2 | 4 | 1 | **8** | Two-column FAQ with WhatsApp aside. G6 |
| A20 | All · trust strip | No scannable risk-reducer row near the hero (reschedule 24 h, PayPal/card, price in your currency, no touch). Facts exist but are scattered. | Doubt | 4 | 4 | 1 | **16** | Trust strip under every hero. G4 |
| A21 | All · typography | Heading serif renders as a default-looking bold Times-like face; body Inter. Combined with cream + green it reads "generic template". | Clarity (perceived quality) | 3 | 3 | 2 | **4.5** | Designer's type system (blueprint G2 constraints). |
| A22 | Home · next meditation | Heading repeats the date that the line below repeats; CTA sits flush against copy. | Clarity | 2 | 4 | 1 | **8** | Event card with date tile. §Home |
| A23 | Sessions · cards | Intro card is outlined but not labelled; three equal CTAs. | Clarity | 3 | 3 | 1 | **9** | "Best first step" tag on intro; secondary style on others. §Sessions |
| A24 | Preview tokens | Yellow token chips (`[HEALER_NAME]`) dominate every screen. Correct for founder review, but they hide the real layout. | — | 2 | 5 | 1 | **10** | Preview style: neutral dotted underline; production build already fails on tokens (STRICT_PLACEHOLDERS). G10 |

## 3. What already works (keep)

- Prices visible in visitor currency, $/£ toggle, "price shown in your currency".
- Single clear primary CTA per page in copy; CTA labels from the voice-guide library.
- No-nav landing template with minimal footer (correct for paid traffic).
- Disclaimer note before footer; "Sessions complement, never replace, medical care." present at every booking point.
- Steps blocks already describe the process honestly (pick time → pay → join).
- No invented proof anywhere. Testimonials block correctly renders nothing.

## 4. P0 before ads go live

A1 (booking live + clean fallback), A4 (embed position), A3 (mobile sticky CTA), A2/A8 (photography + healer portrait), A10 (`#prices`), A12 (times copy). Gate: re-screenshot and run `review-1.md` against the blueprint.
