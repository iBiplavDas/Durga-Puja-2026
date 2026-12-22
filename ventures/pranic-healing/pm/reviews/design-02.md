# design-02 — CRO blueprint implementation (ui-designer, step 2)

Temporary ownership grant from PM. Every file touched **outside** the ui-designer area (`site/src/{styles,components,layouts,assets}/**`, `marketing/design/**`):

| File | Change | Why |
|---|---|---|
| `site/src/content.config.ts` | Hero `risk_line`, `secondary_link`; blocks `trust_strip`, `infographic`, `split`; `offers.variant` (compact) + `offer_ctas` + `link`; `outcomes.variant` (cards/grid4/four); `text.bullets` + `text.cta`; `booking_embed.offer_ids` (tabs) + `aside_heading/aside_bullets/aside_meta`; offer `tag`; `link` schema (text links, label ≤ 60). Removed unused `PAGE_IDS` import. | Blueprint P1–P12 |
| `site/src/config/ids.ts` | `IMAGE_KEYS` += `lp-stress-hero`, `diaspora-call`, `session-setup`; new `INFOGRAPHIC_KEYS`, `TRUST_VARIANTS`, `InfographicKey` | Blueprint G1, §2 |
| `site/src/config/images.ts` | Type-safe fallbacks for the 3 new keys (served by `assets/photos`) | Needed for the `Record<ImageKey>` type (web-developer file; not in grant — minimal, logged) |
| `pm/tools/validate_content.py` | Knows the new keys/blocks/fields; text links allow 60-char labels | Keep validator at 0 errors (not in grant — minimal, logged) |
| `site/src/pages/blog/[slug].astro` | `IMAGES[...]` → `photoForKey(...)` | Blog posts get photos |
| `site/src/content/pages/{home,lp-stress-relief,lp-pranic-healing-online,sessions,programmes,membership,free-meditation,book}.md` | Structural only: blocks added/reordered/converted (steps→infographic, text→split, outcomes variants, compact prices, booking tabs/aside), blueprint text pasted verbatim (risk lines, secondary links, offer CTAs, "A typical month" bullets, home session bullets, LP H2s). Frontmatter re-serialised by script (same strings). | Blueprint §3/§4 |
| `site/src/content/offers/{intro-session,discovery-call}.md` | `tag: "Best first step"` / `tag: "Free"` | Blueprint P5 |
| `site/fixtures/content/pages/{home,sessions}.md`, `fixtures/content/offers/intro-session.md` | Fixtures for every new block type/field | `build:fixtures` coverage |
| `docs/04-content-contract.md` | Change-log row | Contract record |

## Copy written by ui-designer (copywriter please approve / replace)
Offers heading on home "Start with one of these"; compact price tables "Session prices"; free-meditation healer block "Your guide: {{HEALER_NAME}}" + one-sentence body (recombined from home healer copy); book FAQ heading "Questions about the call"; programmes value heading "What a programme costs"; `ProgrammeValue` caption; track start panel "Prefer to talk first? A relaxed 15-minute call to check this track suits you."; `AfterYouBook` default step texts (from blueprint §2); `SessionSteps` defaults (blueprint §2); FAQ aside "Still have a question?" (blueprint P9); time-zone legend "Session block 1/2".

## Compliance notes
- A-2 kept: home track title stays "Clarity and focus".
- `TimeZones` windows are the blueprint §2 values — still **founder_confirm** against Cal.com.
- No public `SETUP:` text (G7): missing Cal.com links render "Request a time" + 3-field contact form; the missing offers are recorded in a `data-setup-missing` attribute only.
