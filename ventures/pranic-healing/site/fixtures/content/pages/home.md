---
# FIXTURE — sample content for build:fixtures only. Real copy lives in src/content/.
template: "standard"
seo:
  title: "Fixture: pranic healing online for calm and sleep"
  description: "Distance energy-healing sessions with {{HEALER_NAME}}, booked in your time zone. Fixture text for layout testing only, written to the length the schema."
  og_image: "og-default"
hero:
  eyebrow: "Online · US and UK"
  h1: "Calm, clarity and better sleep — from wherever you are"
  subhead: "Online pranic healing sessions with {{HEALER_NAME}}, {{CERT_LEVEL}}. Start with a free 15-minute call."
  image: "hero-calm"
  primary_cta:
    label: "Book a free call"
    href: "/book/"
    cta_id: "book_discovery"
    offer_id: "discovery-call"
  secondary_cta:
    label: "Join the free meditation"
    href: "/free-meditation/#register"
    cta_id: "join_meditation"
  trust_line: "{{YEARS_PRACTICE}} years of practice · Sessions in {{LANGUAGES}}"
blocks:
  - type: "outcomes"
    heading: "What clients come for"
    items:
      - title: "Feel calmer"
        body: "Unwind from a busy week with a quiet, guided session."
        icon: "calm"
      - title: "Rest more easily"
        body: "Support for winding down at the end of the day."
        icon: "sleep"
      - title: "Lighter relationships"
        body: "Space to let go of old hurts and reconnect."
        icon: "heart"
  - type: "steps"
    heading: "How it works"
    items:
      - title: "Free call"
        body: "A 15-minute chat about what you would like support with."
      - title: "Your session"
        body: "Rest at home on video or by distance while {{HEALER_FIRST_NAME}} works."
      - title: "Simple practice"
        body: "A short daily practice to keep the calm going."
  - type: "offers"
    heading: "Ways to work together"
    intro: "Prices shown in your currency. Intro session {{PRICE:intro-session}}."
    offer_ids:
      - "intro-session"
      - "programme-calm-sleep"
      - "membership"
  - type: "next_event"
    heading: "Next free group meditation: {{NEXT_MEDITATION}}"
    body: "Join live on Google Meet. Cameras optional."
  - type: "testimonials"
    heading: "Kind words"
  - type: "faq"
    heading: "Common questions"
    faq_ids:
      - "what-happens-in-a-session"
      - "is-it-safe"
  - type: "cta"
    heading: "Ready for a calmer week?"
    body: "Book a free 15-minute call — no pressure, no obligation."
    cta:
      label: "Book a free call"
      href: "/book/"
      cta_id: "book_discovery"
      offer_id: "discovery-call"
  - type: "disclaimer_note"
body: "## A note from the fixture\n\nThis paragraph checks that the markdown body renders after the blocks, with a [link to sessions](/sessions/) and a price: {{PRICE:standard-session}}.\n"
founder_confirm:
  - "FIXTURE — replace with real copy"
---
## A note from the fixture

This paragraph checks that the markdown body renders after the blocks, with a [link to sessions](/sessions/) and a price: {{PRICE:standard-session}}.
