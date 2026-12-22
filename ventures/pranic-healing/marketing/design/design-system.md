# Design system — "First light"

Owner: ui-designer · Implemented in `site/src/styles/tokens.css` (tokens) and `site/src/styles/global.css` (base + components), components in `site/src/components/ui/` and `site/src/components/infographics/`.

## Brand direction

**First light: the calm of night giving way to a warm sunrise.** The practice joins two worlds — a healer in India and clients waking up or winding down in London, New York and California — and its promise is rest, then renewal. So the palette moves from **Midnight indigo** (rest, sleep, trust, the quiet hours sessions often happen in) to **Ember** and **Marigold** (prana, life force, morning light, and the marigold that is everywhere in Indian ritual, used here without religious iconography). It deliberately leaves the generic wellness look behind (sage on cream, serif headings, pill buttons) for a confident, modern lead-gen system: a characterful grotesk display face, a white page with cool and warm tinted bands, squared-off 10 px buttons, real photography of real-looking people at home, and hand-built infographics that explain the process. Warm enough for a nervous first-timer, crisp enough to feel like a professional, accountable service.

## Typography

| Role | Family | Settings |
|---|---|---|
| Display (h1–h4, prices, logo word) | **Bricolage Grotesque Variable** (`@fontsource-variable/bricolage-grotesque`) | 600 weight, tracking −0.022em (h1 −0.03em), `text-wrap: balance` |
| Text (body, UI, labels) | **Figtree Variable** (`@fontsource-variable/figtree`) | 400 body, 550–650 UI, 700 eyebrows/badges |

Self-hosted woff2 via Fontsource, `font-display: swap`, Latin subset loaded through `unicode-range`. Two families only.

| Token | Value | Use |
|---|---|---|
| `--text-h1` | clamp(2.375rem, 5.2vw, 4rem), lh 1.04 | Page title |
| `--text-h2` | clamp(1.875rem, 3.4vw, 2.75rem), lh 1.1 | Section title |
| `--text-h3` | 1.3125rem, lh 1.25 | Card title |
| `--text-lead` | clamp(1.125rem, 1.4vw, 1.25rem), lh 1.55 | Subheads, intros |
| `--text-body` | 1.0625rem (17px), lh 1.65 | Body |
| `--text-xs` | .8125rem, uppercase, +0.14em | Eyebrows (with 24px rule) |
| Numerals | `tabular-nums lining-nums` on `.price`, `.tnum` | Prices, times |

Line length: prose max 44rem (~70 characters); section intros 42rem.

## Colour

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--action-primary` (ember-500) | #B8461B | Primary CTA fill, eyebrows, accent icons | white label **5.34:1** (AA) |
| `--action-primary-hover` (ember-600) | #9A3412 | CTA hover | white 7.31:1 |
| `--action-secondary` (midnight-900) | #141B34 | Secondary buttons, dark bands, logo | white 16.99:1 |
| marigold-400 | #F4B23E | CTA on dark/photo bands, badges, highlights | midnight label 9.13:1 |
| `--text-strong` | #1A2138 | Headings, labels | 15.93:1 on white |
| `--text-body` | #343B52 | Body copy | ~11:1 on white |
| `--text-muted` | #545C74 | Secondary text | 6.65:1 white, 5.84:1 mist, 5.90:1 dawn |
| `--text-link` (indigo-600) | #3442A0 | Links, info icons, focus border on inputs | 8.63:1 |
| `--text-on-dark` (midnight-200) | #C9CEDF | Body on midnight | 10.82:1 |
| `--surface-page` / `--surface-card` | #FFFFFF | Page, cards | — |
| `--surface-tint` (mist-100) | #EEF0F7 | Cool band (prices, time zones), badges | — |
| `--surface-dawn` (dawn-50) | #FDF6EE | Warm band (healer, four tracks) | — |
| `--border-subtle` / `--border-strong` / `--border-input` | #E3E5EC / #C3C8D6 / #A3A9BB | Dividers / ghost buttons / inputs (3:1 non-text) | — |
| `--focus-ring` (marigold-500) | #E39A1E | 3px focus outline, 3px offset | — |
| `--success` / `--danger` | #1F7A4D / #B42318 | Checks / errors (6.57:1) | — |

Rule: one ember CTA per view; on midnight or photo bands the CTA flips to marigold with midnight text.

## Space, radius, elevation, motion

- Container 76rem; gutter clamp(1.25rem, 3vw, 2rem); section padding `--section-y` clamp(4rem, 8vw, 6.5rem); card padding 1.75rem; grid gap 1.25rem.
- Radius: xs 6 · sm 8 · md 12 · lg 18 (cards) · xl 26 (hero photo, panels) · buttons and inputs 10.
- Shadows (midnight-tinted): `sm` resting cards, `md` hover/chips, `lg` hero photo and featured price card, `xl` consent dialog.
- Motion: `--ease-out` cubic-bezier(.2,.7,.2,1); 150 ms (buttons), 250 ms (cards, accordion), 500 ms (image zoom). Hover lift ≤ 2px. Scroll reveal is CSS-only (`animation-timeline: view()`, transform only, no JS) and everything is disabled under `prefers-reduced-motion`.

## Components

| Component | File | Spec |
|---|---|---|
| Button | `ui/Button.astro`, classes `.btn` | Variants primary (ember) · secondary (midnight) · ghost (1.5px outline) · link · inverse (marigold). Sizes sm 44px · md 48px · lg 56px. `btn-arrow` trailing arrow (moves 3px on hover), leading icon slot, `btn-block`. States: hover darken + 1px lift + ember glow; active press; focus 3px marigold ring; disabled/aria-disabled 45% opacity, no lift. `CtaLink`/`CheckoutLink` render the same classes. |
| Field | `ui/Field.astro` | Label (650) above control, "(optional)" suffix, 50px controls, 1.5px border, indigo focus border + 4px halo, `aria-invalid` red border, helper text, live error slot `[data-error-for]` wired via `aria-describedby`. Custom select chevron. Checkbox 20px, ember accent. |
| Card | `ui/Card.astro`, `.card` | default · interactive (lift + image zoom, optional 16:10 media) · tinted. |
| Offer / price card | `OfferCard.astro` | Name, duration + format badges, display-face price with unit, summary, divider, green check list, full-width CTA (+ "Secure checkout" note on paid sessions). One featured card per grid: midnight 2px frame, raised, marigold "Recommended start" badge (never a popularity claim). |
| Badge | `ui/Badge.astro` | neutral · accent · dark · success · outline; 6px radius, 12px bold. |
| Section | `ui/Section.astro`, `.section--*` | plain · tint · dawn · dark · photo (cover image + midnight gradient); standard head = eyebrow + h2 + intro. |
| Split hero | `Hero.astro` | Copy left (eyebrow, h1 ≤ 18ch, lead, lg CTAs, trust line with check), photo right (4:3.4, radius 26, marigold glow) with a white fact chip; stacks on mobile with full-width CTAs. Per-page photo map `PAGE_HERO` in `assets/photos/index.ts`. |
| Trust strip | `ui/TrustStrip.astro` | 4 process facts with icons: Google Meet · your time zone · USD/GBP · alongside medical care. No ratings, counts or outcomes. |
| Steps | `ui/Steps.astro` | Numbered midnight discs (first in ember), dashed connector on desktop, vertical on mobile. |
| Pricing table | `ui/PricingTable.astro` | Option / length / format / price; featured row tinted; stacks under 720px. Built, not yet placed (step 2). |
| FAQ accordion | `FaqList.astro` + `.faq` | Native `<details>`, 1.0625rem 650 question, round plus button rotating to ×, used in an editorial two-column layout. |
| Sticky mobile CTA | `ui/StickyCta.astro` | < 800px only; free-call CTA on content pages (landing pages keep their own); hidden on book, contact, legal and thank-you pages; consent banner sits above it. |
| Header | `layouts/Layout.astro` | White, blurred, 72px; sunrise logo mark; nav with ember underline for current page; currency toggle (segmented); ember "Book a free call" with arrow; mobile icon menu with full-width CTA. |
| Footer | `layouts/Layout.astro` | Midnight-950, logo, uppercase column heads, bottom bar with legal name and medical-care line. |
| Icons | `ui/Icon.astro` | 30 line icons, 24 grid, 1.75 stroke; decorative by default. |

## Infographics (`site/src/components/infographics/`)

All are HTML lists/tables (the text equivalent is the content itself) with decorative SVG/CSS art marked `aria-hidden`; responsive (horizontal on desktop, vertical on mobile); no chart libraries; no JS.

| Component | Shows | Placed (step 1) | Copy source |
|---|---|---|---|
| `SessionSteps` | How a session works: check-in → rest → no-touch healing → close + practice | Sessions, after prices | Paraphrase of FAQ "What happens in a session?" (default props) |
| `ProgrammeJourney` | Free call → sign up → weeks 1–6 band with daily-practice line → plan for after | Programmes, replaces the steps list | Programmes page steps block |
| `FourOutcomes` | Four tracks wheel + cards with photos | Programmes, after intro text | Offer names and summaries |
| `TimeZones` | 24-hour ribbons for India / UK / US Eastern / US Pacific + table | Home (after healer), Sessions (after booking) | **Example windows** (see hand-offs) |
| `AfterYouBook` | You book → confirmation → reminder → your call | Book, replaces the steps list | Book page steps block |

## Photography direction

Warm natural light, real homes, people at rest or in quiet ritual; South Asian and Western adults; no clinical imagery, no crystals/chakra clip-art, no eyes-closed-with-glowing-hands clichés. Treat as illustrative only (see `image-credits.md`).

## Hand-offs / open items

- **Founder:** confirm the real session windows; `TimeZones.astro` shows example UTC windows (13:00–18:00 and 00:00–03:00, UK winter time) consistent with the FAQ ("UK afternoons and evenings, US mornings and evenings").
- **Copywriter (new UI microcopy I added, please approve or replace):** section eyebrows (Why people come, How it works, Prices, FAQ, Your healer, Free · online, Next step, Why us, Good to know, After you book, Inside a session, Your time zone, Four tracks); infographic section headings "What happens in a session", "Sessions that fit UK and US days" (+ its 1-sentence intro), "Choose the area you want support with"; FAQ aside "Something else on your mind? Send us a message."; trust-strip facts; hero chip "Google Meet · times in your time zone"; offer-card note "Secure checkout · price in your currency"; sticky note "Free 15-minute call"; healer block button "About your healer"; `SessionSteps` default step text; footer line "Sessions support wellbeing alongside medical care, never instead of it."
- **Web-developer:** `src/pages/blog/[slug].astro` still reads `IMAGES` directly — switch to `photoForKey()` from `src/assets/photos` so blog heroes get photos. `src/config/images.ts` alt text for keys now served by photos is unused for those keys (photos carry their own alt).
- **Compliance:** review hero/programme photo pairing (sleep photo on the calm-and-sleep track, couple on relationships) for implied-outcome risk; the photos are illustrative, with no captions.

## Step 2 (design-02): CRO blueprint patterns

- New content blocks (see `docs/04` change log): `trust_strip` (default · diaspora · programme sets, auto-inserted under heroes by `PageView`), `infographic` (7 keys), `split` (P4 photo split, alternating sides), offers `compact` (→ `ui/PricingTable`) with per-offer `offer_ctas` and offer `tag` badges, outcomes `grid4` (P7) and `four` (home four-outcomes), booking `offer_ids` tabs (CSS-only radios) + aside.
- New infographics: `OfferLadder` (free call → intro → programme → membership, rising rungs) and `ProgrammeValue` (6 × standard vs programme, computed from `config/commerce`, no savings badge).
- Hero P1: `risk_line` (check icon), `secondary_link` (text link, so never two filled buttons), floating healer chip on home (monogram + name + level), 2×2 photo mosaic on /programmes/, form variant on /free-meditation/, compact hero on /book/.
- Healer: interim `ui/Monogram` tile (never a stock face) + credential chips.
- Sticky bar (G3): per-page note + CTA, shows after the hero CTA scrolls away, hides over the booking panel/forms and while the cookie banner is open; none on /book/, contact, legal, thank-you.
- Cookie banner (G9): full-width bottom bar, ≤ 30vh on mobile. Header shrinks 72→56px on scroll (CSS scroll timeline). Preview builds show token chips as dotted underlines.
- Booking fallback (G7): "Request a time" + 3-field form; no developer text in output.
