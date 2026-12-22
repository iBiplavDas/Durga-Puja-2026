---
# FIXTURE — sample content for build:fixtures only. Real copy lives in src/content/.
template: "standard"
seo:
  title: "Fixture: online group healing membership"
  description: "Weekly group healing and a monthly meditation for {{PRICE:membership}}. Fixture text for layout testing only, written to the length the schema."
hero:
  h1: "Membership"
  subhead: "Weekly group healing plus the monthly {{TWIN_HEARTS_NAME}} for {{PRICE:membership}}."
  primary_cta:
    label: "Join the membership"
    href: "/membership/"
    cta_id: "join_membership"
    offer_id: "membership"
blocks:
  - type: "offers"
    heading: "What members get"
    offer_ids:
      - "membership"
  - type: "faq"
    heading: "Membership questions"
    category: "membership"
  - type: "disclaimer_note"
founder_confirm:
  - "Uses {{TWIN_HEARTS_NAME}} — confirm with IIS"
---
