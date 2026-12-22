// Closed id lists from docs/04-content-contract.md §2. The build rejects anything else.
// Plain TS only (no imports) so the lead handler and Node tests can import it directly.
export const PAGE_IDS = ['home','what-is-pranic-healing','sessions','programmes','membership','workshops','about',
  'free-meditation','book','faq','contact','privacy','terms','disclaimer','blog','lp-stress-relief',
  'lp-pranic-healing-online','thank-you-meditation','thank-you-download','thank-you-booking',
  'thank-you-purchase','thank-you-contact','not-found'] as const;            // all 23 required
export const OFFER_IDS = ['discovery-call','intro-session','standard-session','programme-calm-sleep',
  'programme-relationships','programme-clarity','programme-meditation','membership','workshop'] as const; // all 9 required
export const CTA_IDS = ['book_discovery','book_intro','book_standard','join_meditation','get_audio',
  'join_membership','buy_programme','workshop_enquiry','contact_submit','whatsapp','read_more'] as const;
export const FORM_IDS = ['meditation_signup','audio_download','contact','workshop_enquiry'] as const;
export const IMAGE_KEYS = ['healer-portrait','hero-calm','meditation-group','workshop-team','programme-calm-sleep',
  'programme-relationships','programme-clarity','programme-meditation','og-default',
  'lp-stress-hero','diaspora-call','session-setup'] as const;   // design-02: last three added (CRO blueprint G1)
// design-02: infographic block keys (CRO blueprint §2)
export const INFOGRAPHIC_KEYS = ['session-steps','programme-journey','four-outcomes','time-zones','after-you-book','offer-ladder','programme-value'] as const;
export const TRUST_VARIANTS = ['default','diaspora','programme','membership','workshop'] as const;
export const FAQ_CATEGORIES = ['general','sessions','booking-payment','programmes','membership','safety','workshops'] as const;

export type PageId = (typeof PAGE_IDS)[number];
export type OfferId = (typeof OFFER_IDS)[number];
export type CtaId = (typeof CTA_IDS)[number];
export type FormId = (typeof FORM_IDS)[number];
export type ImageKey = (typeof IMAGE_KEYS)[number];
export type InfographicKey = (typeof INFOGRAPHIC_KEYS)[number];
export type FaqCategory = (typeof FAQ_CATEGORIES)[number];
