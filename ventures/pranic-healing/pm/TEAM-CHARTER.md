# Team charter: pranic healing practice — website and lead-generation systems

Every agent on this project reads this file first. The project manager (PM) enforces it.

## The brief

`ventures/pranic-healing/docs/00-business-plan.md` is the business plan. Everything we build serves it:
an India-based, certified pranic healer selling online sessions, six-week programmes, a group-healing
membership and workshops to the US and UK first (Canada and Australia in months 7–12). The diaspora is
the first wedge; Western stress and wellbeing seekers are the growth engine.

Lead-generation goal: about 17 new paying clients a month at base case, from a first booking costing
about $55 (US) and $25 (UK). The site must convert ad clicks at 4% or better to an intro booking.

## Non-negotiable rules

1. **Wellbeing only, never medical.** No disease names, no "cure", "treat", "heal [condition]",
   no speed-of-healing claims, no testimonials that imply them. Allowed territory: stress relief, calm,
   sleep, emotional wellbeing, relationships, clarity, spiritual practice, "support alongside medical care".
   UK ASA, US state disclosure laws, Google and Meta health-ad policies all apply.
2. **Trademarks.** The Institute for Inner Studies (IIS) owns "Pranic Healing" marks. Brand the practice
   under the healer's own name. Describe the method as "pranic healing, as taught by Master Choa Kok Sui"
   only where IIS rules allow; mark every such phrase for founder confirmation. No courses are sold
   (no IIS teaching licence confirmed yet) — build them hidden behind a feature flag at most.
3. **Founder facts are placeholders.** The healer's name, photo, certification level, years of practice,
   languages and testimonials are unknown. Use the tokens in `site` config (e.g. `{{HEALER_NAME}}`)
   and list every placeholder in your report. Never invent credentials, reviews, client counts or press.
4. **Prices come from the plan.** Discovery call free; intro $45 / £35; session $85 / £65;
   6-week programme $450 / £350; membership $25 / £20 a month; workshop $500–750 / £400–600.
5. **Budget.** Running tools ≤ $150/month total at launch; prefer free tiers. One-time setup ≤ $3,500.
   Every paid tool you specify needs its monthly cost stated.
6. **Privacy.** UK GDPR / GDPR: consent banner before non-essential tracking, intake data stored
   compliantly, privacy policy and disclaimer pages.

## File ownership (write only inside your own area)

| Agent | Owns |
| --- | --- |
| scope-architect | `docs/01-*` to `docs/09-*` (`site/fixtures/**` belongs to web-developer) |
| web-developer | `site/**` except `site/src/content/**` |
| brand-copywriter | `site/src/content/{pages,offers,faqs,events,testimonials}/**`, `marketing/brand/**` |
| seo-specialist | `site/src/content/blog/**`, `marketing/seo/**` |
| paid-growth-analyst | `marketing/paid/**`, `marketing/analytics/**` |
| crm-automation-specialist | `marketing/crm/**`, `marketing/email/**`, `marketing/whatsapp/**`, `marketing/referral/**` |
| ui-designer | `site/src/{styles,components,layouts,assets}/**`, `site/public/fonts/**`, `site/package.json` (font deps only), `marketing/design/**` |
| cro-specialist | `marketing/cro/**` (recommends; implementation by ui-designer and copywriter) |
| compliance-reviewer | `pm/reviews/compliance-*.md` (reads everything, edits nothing else) |
| qa-integrator | may fix any file to make the build pass; logs every cross-area edit in `pm/reviews/qa-*.md` |
| project-manager | `pm/**` |

All paths are relative to `ventures/pranic-healing/`. Need something in another agent's area?
Write the request in your report under "Hand-offs"; the PM routes it.

## Working rules

- **Do not run git commit, push or branch commands.** The PM commits.
- Work from the scope documents in `docs/`; if they conflict with the business plan, the plan wins
  and you say so in your report.
- Prefer finishing a smaller scope well over a larger scope half-done. Stop when your acceptance
  criteria are met.
- Do not install global packages. `npm install` inside `site/` only.

## Report format (your final message, ≤ 300 words)

```
STATUS: done | partial | blocked
DELIVERED: files created/changed (paths)
ACCEPTANCE: each criterion → met / not met (why)
PLACEHOLDERS: founder inputs still needed
HAND-OFFS: requests for other agents
RISKS: anything the PM must know
```

## How the PM measures efficiency

For every agent run the PM logs wall time, tokens, tool calls, acceptance criteria met, and rework
needed in `pm/EFFICIENCY-LOG.md`. Score = criteria met ÷ criteria set, adjusted down for rework
and rule violations. Agents that miss criteria get a targeted follow-up, not a full rerun.
