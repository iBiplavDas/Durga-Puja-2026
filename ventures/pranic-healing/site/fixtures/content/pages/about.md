---
# FIXTURE — sample content for build:fixtures only. Real copy lives in src/content/.
template: "standard"
seo:
  title: "Fixture: about {{HEALER_NAME}}, pranic healer"
  description: "Meet {{HEALER_NAME}}, {{CERT_LEVEL}} based in {{BASE_CITY}}. Fixture text for layout testing only, written to the length the schema."
hero:
  h1: "About {{HEALER_NAME}}"
  subhead: "{{CERT_LEVEL}}, certified by {{CERT_BODY}}, based in {{BASE_CITY}}."
  image: "healer-portrait"
  primary_cta:
    label: "Book a free call"
    href: "/book/"
    cta_id: "book_discovery"
    offer_id: "discovery-call"
blocks:
  - type: "healer"
    heading: "Hello, I am {{HEALER_FIRST_NAME}}"
    body: "I have practised for {{YEARS_PRACTICE}} years and offer sessions in {{LANGUAGES}}.\n\nFixture paragraph two."
  - type: "disclaimer_note"
founder_confirm:
  - "FIXTURE — replace with real copy"
---
