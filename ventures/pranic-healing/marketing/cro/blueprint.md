# CRO blueprint v1 — page flow, CTA hierarchy, visuals

Owner: cro-specialist. Implemented by **ui-designer** (components, layouts, styles, assets) and **brand-copywriter** (`site/src/content/**`). Audit evidence: `marketing/cro/audit.md`. Rules: charter §1–3, voice guide. No invented reviews, numbers, urgency or scarcity anywhere in this plan.

Notation: `label → target (cta_id, cta_location)`. **[A]** = accent primary button, **[O]** = outline secondary, **[T]** = text link. Prices only as `{{PRICE:<offer-id>}}`.

---

## 1. Global patterns

### G1 Photography and imagery
Rules: real, warm, natural-light lifestyle photos (licensed free stock, e.g. Unsplash/Pexels licence, or a founder shoot). **No face is ever presented as the healer** except the founder's own photo. No hands on bodies (practice is no-touch), no hospital/clinical props, no crystals/incense clichés, no fake Zoom grids of "clients". Alt text describes the scene, never implies the person is a client.

| Image key (new keys = `ids.ts` hand-off) | Subject | Used on |
| --- | --- | --- |
| `hero-calm` (replace) | Woman 35–50 resting on a sofa, eyes closed, laptop open on coffee table, warm evening lamp light | Home hero |
| `lp-stress-hero` (new) | Person lying back on sofa under a blanket, headphones, laptop on a side table, dusk window | LP stress hero |
| `diaspora-call` (new) | South Asian adult and older parent at home, laptop on table, relaxed, tea cups | LP pranic hero (until founder portrait), LP pranic split |
| `session-setup` (new) | Overhead: laptop with video call screen (no faces readable), tea, notebook, headphones, cushion | Sessions hero, home photo split |
| `meditation-group` (replace) | Person sitting cross-legged on a cushion at home, eyes closed, laptop in front, morning light | Free meditation, membership hero |
| `programme-calm-sleep` (replace) | Bedside at dusk: lamp, book, linen, phone face down | Track hero + card |
| `programme-relationships` (replace) | Two people walking side by side, backs to camera, autumn park | Track hero + card |
| `programme-clarity` (replace) | Morning desk, open journal, pen, window light, plant | Track hero + card |
| `programme-meditation` (replace) | Meditation cushion and shawl by a sunny window | Track hero + card |
| `healer-portrait` | **Founder only**: head and shoulders, natural light, plain warm background, looking at camera. Interim = monogram card (initials token on brand tint), never stock | Home, LPs, about, book, healer blocks |
| `healer-at-work` (new, founder) | Healer seated at laptop in their real session room | About, LP pranic |

### G2 Visual hierarchy constraints (CRO requirements; designer picks the exact system)
- **One accent colour reserved for primary CTAs and the sticky bar** (warm, e.g. saffron/terracotta family) — must contrast ≥ 3:1 with every background it sits on and ≥ 4.5:1 with its label. Brand green stays for headings, bands, icons. Never two filled buttons side by side: secondary = outline or text link.
- Buttons: min height 48 px desktop / 52 px mobile, 16–17 px semibold label, visible focus ring, hover darken, pressed state, loading state with spinner and label ("Saving your place…").
- Body text 17–18 px desktop, 16–17 px mobile, line length ≤ 70 ch, body/muted text contrast ≥ 4.5:1 (current muted grey is too light).
- Alternate section backgrounds (cream → white → sage tint → deep-green band) so each section reads as a new step; max two card-grid sections in a row.
- Desktop hero ≤ 88 vh so the trust strip peeks above the fold. Mobile: eyebrow + H1 + subhead + CTA inside the first 600 px; hero photo goes **below** the CTA, 4:3 crop.
- One line-icon set (Lucide/Phosphor style). Replace the unicode glyphs (☾ ✦ ◇ 〰).

### G3 Header and mobile sticky CTA bar
| Context | Header | Mobile sticky bar (≤ 768 px) |
| --- | --- | --- |
| Standard pages | Sticky, shrinks 72→56 px on scroll. Logo · Sessions · Programmes · Membership · Free meditation · About · $/£ · **[A] Book a free call → /book/ (book_discovery, header)**. FAQ moves to footer | Shows once hero CTA leaves viewport; hides when the page's booking embed/form is in view and while the cookie bar is open. 64 px + safe-area. Left: 1-line context; right: page primary CTA (`cta_location: sticky`). Optional WhatsApp icon button (`contact_click`) only if `{{WHATSAPP_NUMBER}}` is set |
| Landing pages | Logo (not linked) · $/£ · **[A] page primary → #book** (visible on mobile too, label ≤ 18 chars: "Book intro" / "Book free call" — header-only short labels) | Same bar, → `#book` |
| /book/ | Standard header | None |

Sticky bar content per page: home "Free · 15 min" + Book a free 15-min call → /book/; LP stress "30 min · {{PRICE:intro-session}}" + Book your intro session → #book; LP pranic "Free · 15 min" + Book a free 15-min call → #book; sessions "Intro · {{PRICE:intro-session}}" + Book your intro session → #book; programmes + tracks "Free · 15 min" + Book a free 15-min call → /book/; membership "{{PRICE:membership}} a month" + Join the membership → #join; free-meditation "Free · monthly" + Save my free place → #register; about → /book/; blog → Join the free meditation → /free-meditation/.

### G4 Trust strip (under every hero)
Single row of 4–5 icon + short-label items, scrolls horizontally on mobile. Facts only.
- **Default (Western):** No touch, from home · Prices in USD or GBP · Free rescheduling up to 24 hours before · Pay by card or PayPal · Alongside your medical care
- **Diaspora (LP pranic, about):** Sessions in {{LANGUAGES}} · Same healer every time · Slots shown in your time zone · Prices in USD or GBP · Alongside your medical care
- **Programme:** Same healer every week · You choose your times · Pay by card or PayPal · Alongside your medical care

### G5 Section pattern library (ui-designer builds; schema hand-off to web-developer for new block types)
| Code | Pattern | Block type (new = schema change) |
| --- | --- | --- |
| P1 | Hero split: text left, photo right; adds `risk_line` under CTA and optional `secondary_link` (text link) | `hero` + new fields `risk_line`, `secondary_link` |
| P2 | Trust strip (G4) | new `trust_strip` {variant} |
| P3 | Infographic band: tinted full-width bg, H2, SVG, 1-line caption, optional CTA | new `infographic` {key, heading, caption?, cta?} |
| P4 | Photo split: image one side, H2 + ≤ 3 bullets + optional CTA, alternating sides | new `split` {heading, body, bullets[], image, side, cta?} |
| P5 | Offer cards with optional tag ("Best first step", "Free") and compact variant | `offers` + `variant: compact`, `tag` per offer (offer frontmatter) |
| P6 | Healer feature: portrait (or monogram), name, credential chips ({{CERT_LEVEL}} · {{CERT_BODY}} · {{YEARS_PRACTICE}} years · {{LANGUAGES}} · {{BASE_CITY}}), ≤ 60-word bio, [T] link | `healer` (render change only) |
| P7 | Trust grid 4-up (icon, title, 1 sentence) | `outcomes` + `variant: grid4` |
| P8 | Event card with date tile (day/month), local time, duration, CTA | `next_event` (render change) |
| P9 | FAQ two-column: left H2 + "Still have a question?" + [O] WhatsApp / [T] Book a free call; right accordion | `faq` (render change) |
| P10 | CTA band: deep green, white heading, **accent** button | `cta` |
| P11 | Booking panel `#book`: embed with offer tabs (e.g. Intro / Free call / 60-min) + aside (what you get, policy line, healer mini) | `booking_embed` + `offer_ids[]` tabs |
| P12 | Disclaimer note | `disclaimer_note` |

### G6 FAQ placement
After the booking/offer section, before the final CTA band, always P9. Safety FAQ (`safety-medical-care`) is in every booking page's set. Max 6 items per page; full list on /faq/.

### G7 Booking fallback (when a Cal.com link is missing)
Never render the "SETUP:" developer line publicly (HTML comment/console only). Public fallback inside P11: heading "Request a time" · copy (below) · [A] Message on WhatsApp (if number) · 3-field form (first name, email, preferred times textarea) → `contact_submit`. Copy: "Online booking opens soon. Send your details and {{HEALER_FIRST_NAME}} will offer you a time in your time zone, usually within a day." (Drop "usually within a day" unless founder confirms.)

### G8 Form UX (Baymard)
Labels above fields, 48 px inputs, correct `autocomplete` (`given-name`, `email`, `country`), country pre-selected from time zone, inline validation on blur, error summary on submit with focus to first error, values kept on 422, no placeholder-as-label. WhatsApp field collapsed behind "+ Add a WhatsApp reminder (optional)"; marketing opt-in unticked. Submit full-width on mobile, accent. Privacy line directly under the button. The 14-day waiver checkbox appears **only** on the final pay step (membership `#join`, track `#start`), with readable dark-on-light text.

### G9 Cookie banner
Bottom bar, full width, max 30% of mobile viewport, three equal buttons (Accept all / Reject all / Settings) as required by `05` §1. Never overlaps the hero CTA; sticky bar waits until it is dismissed.

### G10 Footer
Standard: brand line + disclaimer sentence · Explore · Start here (adds FAQ) · Legal · contact row (email, WhatsApp if set) · "Pay by card or PayPal · Prices in USD or GBP". Landing: logo, legal links, disclaimer only (no nav). Preview build: token chips styled as neutral dotted underline, not yellow fill (layout review), production unchanged (STRICT_PLACEHOLDERS).

---

## 2. Infographic map

| Key | Content spec (facts only) | Placed on |
| --- | --- | --- |
| `session-steps` | 4 steps: Short video check-in (5 min) → Rest on video or offline while {{HEALER_FIRST_NAME}} works at a distance → Gentle close and how you feel → Simple practice to take home. Intro = 30 min, standard = 60 min label toggle | LP stress `#how-it-works`, LP pranic `#how-it-works`, sessions, what-is-pranic-healing, track pages (compact) |
| `programme-journey` | 6-node path, week labels from the track's week titles (calm-and-sleep: Settle in · Release the build-up · A quieter mind · Rest and renewal · Steadier days · Keep it going); under the path: "Daily 10-min practice" bar + "Email check-in between sessions" | Track template, programmes index (generic labels) |
| `four-outcomes` | 4 quadrants, voice-guide §6 wording + icon, each links to its track | Home (replaces 5 outcome cards), programmes index (track chooser) |
| `time-zones` | 4 rows UK / US Eastern / US Pacific / IST with session windows: UK 12:30–17:30 GMT (13:30–18:30 BST); US Eastern 7:30 am–12:30 pm and 7–10 pm EST (evening block Mon–Thu; 8–11 pm in EDT); US Pacific 4:30–9:30 am and 4–7 pm PST; IST 18:00–23:00 and 05:30–08:30. Caption: "Exact slots show in your own time zone when you book." **founder_confirm against Cal.com availability** | LP pranic, LP stress (compact), sessions, book (mini), /faq/ time-zones answer |
| `after-you-book` | Confirmation email with Meet link → Short intake form (how you feel, current medical care) → Reminder before the session → Join from home. Programme variant: Pay → choose your 6 times → week 1 | Book, sessions (after embed), track `#start`, thank-you/booking |
| `offer-ladder` (**new request 1**) | Horizontal ladder: Free 15-min call → Intro 30 min {{PRICE:intro-session}} → 6-week programme {{PRICE:programme-calm-sleep}} → Membership {{PRICE:membership}}/month, one line each on "who it suits" | Home "Ways to work together", sessions hero-to-cards transition |
| `programme-value` (**new request 2**) | Two bars: "6 single sessions = 6 × {{PRICE:standard-session}}" vs "6-week programme = {{PRICE:programme-*}} ({{per-session}} a session) + daily practice + email check-ins". Computed from offer data, no "save X%" badge, no countdown | Track template, programmes index, sessions "Want regular sessions?" |

---

## 3. Page blueprints

### Home `/` — primary `book_discovery`
| # | Section | Content / microcopy | CTA | Visual |
| --- | --- | --- | --- | --- |
| 1 | P1 hero | Keep eyebrow, H1, subhead. `risk_line`: "Free · 15 minutes · Google Meet · No obligation" | [A] Book a free 15-min call → /book/ (book_discovery, hero); [T] Or join the free monthly meditation → /free-meditation/ (join_meditation, hero) | `hero-calm`; desktop: small floating healer card (portrait/monogram, name, {{CERT_LEVEL}}) bottom-left of photo |
| 2 | P2 trust strip | Default | — | icons |
| 3 | P3 `four-outcomes` | H2 "What people come to us for" | tiles → track pages (read_more, block) | infographic |
| 4 | P3 `offer-ladder` | H2 "Ways to work together"; caption "Start small, then choose the support that suits you." | — | infographic |
| 5 | P5 offers | Intro (tag "Best first step") · Calm and sleep reset · Membership. **No waiver, no disabled button** | Intro [O] Book your intro session → /sessions/#book (book_intro); programme [O] Compare programmes → /programmes/ (read_more); membership [O] See the membership → /membership/ (read_more) | — |
| 6 | P6 healer | H2 "Meet {{HEALER_NAME}}" + chips + ≤ 60 words | [T] More about {{HEALER_FIRST_NAME}} → /about/ | `healer-portrait` |
| 7 | P7 trust grid | H2 "Why people choose {{PRACTICE_NAME}}" — items in §4 copy | — | icons |
| 8 | P4 split | H2 "What a session is like" · 3 bullets from `session-steps` | [T] How a session works → /what-is-pranic-healing/ | `session-setup` |
| 9 | P8 event | H2 "Free monthly group meditation" | [O] Save my free place → /free-meditation/ (join_meditation, block) | date tile |
| 10 | P9 FAQ | 6: safety-medical-care, what-is-pranic-healing, time-zones, does-distance-work, what-will-i-feel, is-it-religious | aside [T] Book a free call | — |
| 11 | P10 CTA band | Keep "Not sure where to start?" + body | [A] Book a free 15-min call → /book/ | — |
| 12 | P12 disclaimer + footer | | | |
Remove: testimonials heading stays (renders nothing). Exit points allowed: nav, offer cards, FAQ.

### LP stress `/lp/stress-relief/` — US/UK-Energy ad groups — primary `book_intro`
Message match: ad H1 "Energy Healing for Stress", "Book a $45 Intro Session", "Free 15-Min Discovery Call", "Same Healer Every Session", "Book in Your Time Zone". Sitelink anchors required: `#book`, `#prices`, `#how-it-works`, `#faq`.
| # | Section | Content / microcopy | CTA | Visual |
| --- | --- | --- | --- | --- |
| 1 | P1 hero | Keep eyebrow, H1 "Energy healing for stress, from your own sofa", subhead. `risk_line`: "{{PRICE:intro-session}} · 30 minutes · Free rescheduling up to 24 hours before" | [A] Book your intro session → #book (book_intro, hero); [T] Not sure yet? Start with a free 15-min call → #book, selects Free-call tab (book_discovery) | `lp-stress-hero` |
| 2 | P2 trust strip | Default | — | — |
| 3 | P3 `session-steps` `#how-it-works` | H2 "How your 30 minutes work" | — | infographic |
| 4 | P11 booking `#book` | Tabs: Intro session (default) / Free 15-min call. Aside: 4 intro bullets, "Free rescheduling up to 24 hours before", "Pay by card or PayPal", healer mini | embed (booking_start) | portrait mini |
| 5 | P5 compact `#prices` | Intro · 60-min session · 6-week programme (prices only, 1 line each) | [T] Book your intro session → #book | — |
| 6 | P6 healer | Keep "Your healer: {{HEALER_NAME}}" | — | `healer-portrait` |
| 7 | P4 split | H2 "30 minutes that are just for you" + the 3 outcomes as bullets | — | `session-setup` |
| 8 | P3 `time-zones` (compact) | H2 "Sessions at times that suit the US and UK" | — | infographic |
| 9 | P9 FAQ `#faq` | Current 5 + safety-medical-care | aside [T] Book a free call → #book | — |
| 10 | P10 CTA band | Keep "Give yourself 30 calm minutes" | [A] Book your intro session → #book | — |
| 11 | P12 + landing footer | | | |
Remove mid-page CTA band "Ready for a calmer week?" (embed now at #4). No nav, no outbound links except legal.

### LP pranic `/lp/pranic-healing-online/` — US/UK-Pranic ad groups — primary `book_discovery`
| # | Section | Content / microcopy | CTA | Visual |
| --- | --- | --- | --- | --- |
| 1 | P1 hero | Keep eyebrow, H1, subhead, trust line. `risk_line`: "Free · 15 minutes · Google Meet · Sessions in {{LANGUAGES}}" | [A] Book a free 15-min call → #book (book_discovery, hero); [T] Or book a 30-min intro for {{PRICE:intro-session}} → #book Intro tab (book_intro) | `healer-portrait` (founder) — interim `diaspora-call` |
| 2 | P2 trust strip | Diaspora | — | — |
| 3 | P7 trust grid | Keep "Why people book with {{HEALER_FIRST_NAME}}" 4 items (fix time-zone copy, §4) | — | icons |
| 4 | P11 booking `#book` | Tabs: Free 15-min call (default) / Intro session | embed | — |
| 5 | P3 `time-zones` | H2 "Your time zone, not ours" | — | infographic |
| 6 | P3 `session-steps` `#how-it-works` | H2 "How a session works" | — | infographic |
| 7 | P5 compact `#prices` | Intro · 60-min · programme | [T] Book a free 15-min call → #book | — |
| 8 | P4 split | Keep "Prana, chakras and a familiar practice, run professionally" + bullets (§4) | — | `diaspora-call` / `healer-at-work` |
| 9 | P9 FAQ `#faq` | Current 5 + safety-medical-care | — | — |
| 10 | P10 CTA band | Keep "Book your free call today" | [A] → #book | — |
Remove mid-page CTA band "Talk to {{HEALER_FIRST_NAME}} first, free".

### Sessions `/sessions/` — primary `book_intro`
1 P1 hero (keep copy; [A] Book your intro session → #book; [T] Or start with a free 15-min call → /book/; `session-setup`) · 2 P2 default · 3 P5 offers `#prices` (Discovery tag "Free" [O] → /book/; Intro tag "Best first step" **[A]** → #book Intro tab; Standard [O] Book a 60-min session → #book 60-min tab) · 4 P3 `session-steps` `#how-it-works` · 5 P11 `#book` tabs Intro / 60-min / Free call · 6 P3 `after-you-book` (replaces "How booking works" steps) · 7 P3 `programme-value` H2 "Want regular sessions?" [T] Compare programmes → /programmes/ · 8 P3 `time-zones` compact · 9 P9 FAQ · 10 P10 CTA band (new): "Your first 30 minutes" / [A] Book your intro session → #book · 11 P12.

### Programmes index `/programmes/` — primary `book_discovery`
1 P1 hero (keep copy; [A] Book a free 15-min call → /book/; [T] Compare the four tracks → #tracks; photo = 2×2 crop of the four programme photos) · 2 P2 programme · 3 P3 `four-outcomes` `#tracks` as chooser, H2 "Which track fits you?" · 4 P5 offers 4 tracks with image top, price, [O] See the programme → track · 5 P3 `programme-journey` (generic) H2 "How a programme works" (replaces steps) · 6 P3 `programme-value` · 7 P4 split "Programmes, not one-off sessions" (`programme-clarity`) · 8 P9 FAQ (which-programme first) · 9 P10 "Find your track in 15 minutes" [A] → /book/ · 10 P12.

### Programme track template (e.g. `/programmes/calm-and-sleep/`) — primary `book_discovery`, ready-buyer path `buy_programme`
| # | Section | Content | CTA | Visual |
| --- | --- | --- | --- | --- |
| 1 | P1 hero | Keep eyebrow, H1, subhead; price line stays under CTA | [A] Book a free 15-min call → /book/ (book_discovery, offer_id track); [T] Ready to start? Go to booking → #start | track photo |
| 2 | P2 programme | | | |
| 3 | 2-col cards | What's included (check icons) · Who it's for (one paragraph + "What people hope for" bullets). Delete the duplicate long "Who this programme is for" section | — | — |
| 4 | P3 `programme-journey` | H2 "Your six weeks"; week prose moves into a "Read the week-by-week detail" disclosure under the graphic (keeps SEO text) | — | infographic |
| 5 | P3 `session-steps` compact | H2 "How each session works" (replaces prose) | — | infographic |
| 6 | P3 `programme-value` | H2 "What the programme costs" | — | infographic |
| 7 | Start panel `#start` (light card, 2-col) | Left: price, includes list, readable waiver checkbox, [A] Start your programme (buy_programme → begin_checkout). Right: "Prefer to talk first?" [O] Book a free 15-min call → /book/. Under: `after-you-book` programme variant | | |
| 8 | P9 FAQ | Programme questions | | |
| 9 | P12 | Keep "Important" text as the disclaimer note (dedupe) | | |
Remove: green CTA band containing the waiver + disabled pay button.

### Membership `/membership/` — primary `join_membership`
1 P1 hero: keep copy; `risk_line` "{{PRICE:membership}} a month · Cancel any time"; [A] Join the membership → #join; [T] Try the free monthly meditation first → /free-meditation/; `meditation-group` · 2 P2 default · 3 P7 "What membership gives you" · 4 P4 split "A typical month" bullets: weekly 30-min group distance session · monthly {{TWIN_HEARTS_NAME}} meditation · recordings of the guided parts · same healer every week (`programme-meditation` photo) · 5 P5 single wide card `#join` with waiver (G8) and [A] Join the membership · 6 P9 FAQ (membership-cancel first) · 7 P10 "Start your weekly practice" [A] → #join · 8 P12.

### Free meditation `/free-meditation/` — primary `join_meditation`
| # | Section | Content | CTA | Visual |
| --- | --- | --- | --- | --- |
| 1 | P1 hero, form variant | Left: eyebrow, H1, subhead, P8 date tile (local time, 45 min, Google Meet), "Free · No experience needed · Cameras optional". Right (desktop) / directly below (mobile): form card `#register` "Save your free place": first name, email, country (prefilled), "+ Add a WhatsApp reminder", marketing opt-in | [A] Save my free place (submit) | — |
| 2 | P4 split | "What to expect" 3 steps as bullets | — | `meditation-group` |
| 3 | Upcoming dates | Next 3 events as small date tiles (from events collection) | [T] Save my free place → #register | — |
| 4 | Audio card (secondary, outline style) | H2 "Can't make it? Get the free guided audio": first name, email, country | [O] Send me the audio (get_audio) | — |
| 5 | P6 healer mini | | [T] About {{HEALER_FIRST_NAME}} → /about/ | portrait |
| 6 | P9 FAQ + P12 | | | |
Remove the standalone `next_event` block (merged into hero). Do not add an "intro session" upsell here; that is the thank-you page's job.

### Book `/book/` — embed page
1 Compact hero (no photo): keep eyebrow, H1, subhead · 2 Two-column: left "Your free call" — 3 bullets (what you'd like support with · how sessions and programmes work · a clear suggestion for your next step), "15 min · Google Meet · Free", healer mini card, `time-zones` mini; right: Cal.com embed (sticky on desktop), fallback G7 · 3 P3 `after-you-book` (replaces "What happens next" cards) · 4 Text "Already know you want a session?" + [O] See sessions and prices → /sessions/ (read_more) · 5 P9 FAQ (3: what-happens-in-a-session, time-zones, safety-medical-care) · 6 P12. Delete the duplicate bottom line "Prefer to book a paid session…".

### About `/about/` — primary `book_discovery`
1 P1 hero with `healer-portrait` (founder photo mandatory before launch), H1 "Hello, I'm {{HEALER_FIRST_NAME}}", [A] Book a free 15-min call → /book/ · 2 P2 diaspora · 3 P4 split story (≤ 150 words) + `healer-at-work` · 4 P7 "How I work" · 5 Promise box (bordered card, check icons): "What I won't do" items as a list · 6 P3 `time-zones` compact, H2 "When I'm available" · 7 P10 "Let's talk" [A] → /book/ · 8 P12.

---

## 4. Copy hand-off (brand-copywriter) — exact replacements

| File · field | Change to |
| --- | --- |
| `pages/home.md` hero | Add `risk_line: "Free · 15 minutes · Google Meet · No obligation"`; `secondary_cta` → text link label "Or join the free monthly meditation"; move current `trust_line` facts into healer chips (keep field empty) |
| `pages/home.md` outcomes | 4 items, voice-guide §6: "Calm and sleep" / "Feel calmer day to day and wind down more easily at night." · "Relationships" / "Let go of old hurts and bring more ease to the relationships that matter." · "Clarity and focus" / "Clear the mental clutter so you can focus and make decisions with confidence." · "Meditation practice" / "Build a steady meditation habit and a quieter, more connected inner life." |
| `pages/home.md` "Why book with us" → trust grid | H2 "Why people choose {{PRACTICE_NAME}}": "See the price first" / "Prices show in USD or GBP before you book." · "One named healer" / "{{HEALER_FIRST_NAME}} leads every session, and notes are kept so each one builds on the last." · "Structure, not one-offs" / "Programmes give you six weeks of support and a short daily practice." · "Alongside medical care" / "Sessions complement, never replace, medical care." |
| `pages/home.md` next_event heading | "Free monthly group meditation" (date shows in the tile) |
| `pages/home.md` offers CTAs | per §3 Home #5; FAQ ids per §3 Home #10 |
| `pages/lp-stress-relief.md` | Add `risk_line` + secondary link (§3); steps heading "How your 30 minutes work"; delete CTA block "Ready for a calmer week?"; add `safety-medical-care` to FAQ; add compact offers `#prices` |
| `pages/lp-pranic-healing-online.md` | outcome "Your time zone" body → "UK afternoons, and US mornings and evenings. Every slot shows in your local time."; add `risk_line`; delete CTA block "Talk to {{HEALER_FIRST_NAME}} first, free"; text block gets bullets: "Explained in plain English if you're new" · "Book for yourself or for your parents" · "Clear prices in dollars or pounds"; add `safety-medical-care` to FAQ; add compact offers |
| `faqs/time-zones.md` body sentence 1 | "Sessions run at times that suit the US and UK: UK afternoons, US East Coast mornings and evenings, and US West Coast mornings and late afternoons." |
| `pages/sessions.md` | "How booking works" steps → replaced by `after-you-book`; "Want regular sessions?" body → caption: "A six-week programme works out cheaper per session than booking single sessions, and adds a daily practice and email check-ins."; new CTA band "Your first 30 minutes" |
| `offers/intro-session.md`, `discovery-call.md` | `tag: "Best first step"` / `tag: "Free"` (new optional field) |
| Track offers (`programme-*.md`) | Remove duplicate "Who this programme is for" heading content into the card; wrap "Week by week" in disclosure; CTA band body: drop "Ready already? You can pay for the programme below." |
| `pages/book.md` | Steps → `after-you-book`; add call agenda bullets (§3 Book); add CTA to "Already know you want a session?"; delete bottom "Prefer to book a paid session…" |
| `pages/free-meditation.md` | Remove `next_event` block; form intro → "We'll email your Google Meet link and a reminder." |
| `pages/membership.md` | `risk_line: "{{PRICE:membership}} a month · Cancel any time"`; add split "A typical month" bullets (§3) |
| Booking fallback (component copy, ui-designer) | G7 text; remove public SETUP line |
