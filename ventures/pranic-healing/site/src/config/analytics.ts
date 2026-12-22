// Analytics + consent configuration (docs/05 §1). Leave an id empty to emit nothing for that tool.
export const ANALYTICS = {
  /** SETUP: Google Tag Manager container id, e.g. "GTM-XXXXXXX". Empty → no GTM script is emitted. */
  GTM_ID: '',
  /** SETUP: Microsoft Clarity project id. Loads only if FEATURES.clarity and analytics consent. */
  CLARITY_ID: '',
  /** SETUP: Meta Pixel id. Loads only if FEATURES.metaPixel and marketing consent. */
  META_PIXEL_ID: '',
  /** Bump to re-ask everyone for consent. */
  CONSENT_VERSION: 1,
  CONSENT_MAX_AGE_DAYS: 365,
  /** Regions where ad/analytics storage defaults to denied: GB, EEA (30), CH. */
  CONSENT_DENIED_REGIONS: ['GB','CH','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT',
    'LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO'],
} as const;
