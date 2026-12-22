---
template: standard
seo:
  title: "Contact {{PRACTICE_NAME}}"
  description: "Questions before you book? Send a message by form, email or WhatsApp to {{PRACTICE_NAME}} and get a personal reply."
hero:
  eyebrow: "Contact"
  h1: "Get in touch"
  subhead: "Questions about sessions, programmes, the membership or workshops? Send a message and we'll usually reply within one working day."
blocks:
  - type: lead_form
    form_id: contact
    heading: "Send us a message"
    body: "Please don't include medical details here. If your question is about your health, speak to your doctor first."
    submit_label: "Send message"
  - type: cta
    heading: "Prefer WhatsApp?"
    body: "Message us on WhatsApp at {{WHATSAPP_NUMBER}}. We can't give medical advice by message."
    cta: { label: "Message on WhatsApp", href: "https://wa.me/{{WHATSAPP_NUMBER}}", cta_id: whatsapp }
  - type: text
    heading: "Email"
    body: "You can also email {{CONTACT_EMAIL}}. {{PRACTICE_NAME}} is run by {{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}."
founder_confirm:
  - "Confirm one-working-day reply promise"
  - "WhatsApp link uses {{WHATSAPP_NUMBER}} — wa.me needs digits without the leading +; web-developer to strip it"
---
