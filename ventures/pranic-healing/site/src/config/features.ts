// Feature flags (docs/04 §6). Courses stay off until an IIS teaching licence is confirmed (charter rule 2).
export const FEATURES = { courses: false, testimonials: false, metaPixel: false, clarity: false,
  currencies: { CAD: false, AUD: false } } as const;
