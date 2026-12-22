---
# FIXTURE — sample content for build:fixtures only. Real copy lives in src/content/.
template: "standard"
seo:
  title: "Fixture: free online group meditation monthly"
  description: "Join a free monthly guided meditation online or download a short guided audio. Fixture text for layout testing only, written to the length the schema."
hero:
  h1: "Free online group meditation"
  subhead: "Next session: {{NEXT_MEDITATION}}. Or download {{AUDIO_TITLE}} today."
  image: "meditation-group"
  primary_cta:
    label: "Join the free meditation"
    href: "/free-meditation/#register"
    cta_id: "join_meditation"
  secondary_cta:
    label: "Get the free audio"
    href: "/free-meditation/#audio"
    cta_id: "get_audio"
blocks:
  - type: "next_event"
    heading: "Next session"
  - type: "lead_form"
    form_id: "meditation_signup"
    heading: "Save your place"
    body: "We will email the joining link and a reminder in your time zone."
    submit_label: "Register free"
  - type: "lead_form"
    form_id: "audio_download"
    heading: "Get the guided audio"
    submit_label: "Send me the audio"
founder_confirm:
  - "FIXTURE — replace with real copy"
---
