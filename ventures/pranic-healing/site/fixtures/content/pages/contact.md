---
# FIXTURE — sample content for build:fixtures only. Real copy lives in src/content/.
template: "standard"
seo:
  title: "Fixture: contact {{PRACTICE_NAME}} by form or email"
  description: "Send a message, or reach us on WhatsApp or email. Fixture text for layout testing only, written to the length the schema."
hero:
  h1: "Contact"
  subhead: "Write to {{CONTACT_EMAIL}} or use the form below."
  secondary_cta:
    label: "Message on WhatsApp"
    href: "https://wa.me/{{WHATSAPP_NUMBER}}"
    cta_id: "whatsapp"
blocks:
  - type: "lead_form"
    form_id: "contact"
    heading: "Send a message"
    submit_label: "Send message"
founder_confirm:
  - "FIXTURE — replace with real copy"
---
