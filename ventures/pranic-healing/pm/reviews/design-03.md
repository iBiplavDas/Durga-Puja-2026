# design-03 — fix pass (compliance-02 + CRO review-1), ui-designer

Temporary grant as in design-02. Files touched outside the ui-designer area:

| File | Change | Review item |
|---|---|---|
| `site/src/lib/analytics.ts` | Lead forms: client-side required/email check, accessible error summary (`[data-error-summary]`, role=alert, links to fields, `aria-invalid`), 422 errors use the same summary + inline messages, submit spinner (`.is-loading`, `aria-busy`, "Sending…" status) and disable-on-submit | web items (G8) |
| `site/src/config/commerce.ts` | GBP programme `per_session` 58 → 58.33 | compliance-02 N-4 |
| `site/src/config/ids.ts`, `pm/tools/validate_content.py` | `TRUST_VARIANTS` += `membership`, `workshop` | N-3 |
| `marketing/seo/seo-check.py` | T15 skips text inside `<details data-faq-category="safety">` (nesting-aware) | N-11 |
| `site/src/content/pages/home.md` | Removed the `offer-ladder` block (structural) | CRO #4 |

In-area changes: healer badge never on stock photos (`PageView` passes `healerCard={false}`; `Hero` guards: founder `HEALER_PHOTO` set + `healer-portrait` image only) · trust sets `membership` / `workshop` (exact compliance text) · LP pranic hero → `session-setup`, split → `family-grandmother`, `diaspora-care.jpg` removed · membership hero → `sofa-meditation`, about hero → `journaling-hands`, /book/ hero photo removed (compact hero) · consent "pseudonymous cookie IDs" · two lead-form lines per compliance · time-zones note "Example times in winter (GMT / EST), confirmed when you book…", legend "Evening in India / Morning in India", table in `<details>` (fixes sideways scroll) · four-outcomes centre label removed · session-steps duration as a plain caption · "Tick the box above to continue." hint under gated pay buttons · £ toggle hidden in mobile LP header · markdown body renders before the final CTA band · single offer card without badge · about eyebrow "My approach" · booking tab preselect (`?offer=`, `#book-<offer>`, `#book` links with `data-offer-id`; JS off → first tab) · `FaqList` `data-faq-category` · prose tables scroll inside their container (privacy page overflow at 390) · licence-proof section in `image-credits.md`.

Not done: licence screenshots (Unsplash pages block automated fetch — founder/PM to save from a browser; instructions in `image-credits.md`). `founder_confirm` note for time zones: the time-zone pages already carry confirmation notes in copy; PM may add a frontmatter line.
