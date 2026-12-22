// Maps every IMAGE_KEYS entry to a file in src/assets/ (docs/04 §6).
// Placeholders are abstract images only — never a stock face presented as the healer.
import type { ImageMetadata } from 'astro';
import type { ImageKey } from './ids';
import healerPortrait from '../assets/images/healer-portrait.jpg';
import heroCalm from '../assets/images/hero-calm.jpg';
import meditationGroup from '../assets/images/meditation-group.jpg';
import workshopTeam from '../assets/images/workshop-team.jpg';
import calmSleep from '../assets/images/programme-calm-sleep.jpg';
import relationships from '../assets/images/programme-relationships.jpg';
import clarity from '../assets/images/programme-clarity.jpg';
import meditation from '../assets/images/programme-meditation.jpg';
import ogDefault from '../assets/images/og-default.jpg';

export const IMAGES: Record<ImageKey, { src: ImageMetadata; alt: string }> = {
  'healer-portrait': { src: healerPortrait, alt: 'Portrait placeholder in soft neutral tones' },
  'hero-calm': { src: heroCalm, alt: 'Soft abstract background in sage and sand tones' },
  'meditation-group': { src: meditationGroup, alt: 'Calm abstract background in pale blue and green' },
  'workshop-team': { src: workshopTeam, alt: 'Warm abstract background in sand and sage' },
  'programme-calm-sleep': { src: calmSleep, alt: 'Abstract dusk tones in soft blue and lilac' },
  'programme-relationships': { src: relationships, alt: 'Abstract warm tones in rose and cream' },
  'programme-clarity': { src: clarity, alt: 'Abstract morning tones in pale gold and green' },
  'programme-meditation': { src: meditation, alt: 'Abstract quiet tones in lavender and sage' },
  'og-default': { src: ogDefault, alt: 'Deep green and sand abstract background' },
  // design-02: new keys are served by src/assets/photos (photoForKey); these placeholders are a type-safe fallback only.
  'lp-stress-hero': { src: heroCalm, alt: 'Soft abstract background' },
  'diaspora-call': { src: heroCalm, alt: 'Soft abstract background' },
  'session-setup': { src: heroCalm, alt: 'Soft abstract background' },
};
