// Licensed stock photography (Unsplash Licence). Credits: marketing/design/image-credits.md
// Rule: these are illustrative lifestyle photos. Never present one as the healer, a client or a testimonial.
// The healer portrait stays the placeholder in src/config/images.ts until the founder supplies one.
import type { ImageMetadata } from 'astro';
import type { ImageKey } from '../../config/ids';
import { IMAGES } from '../../config/images';
import sofaMeditation from './sofa-meditation.jpg';
import sofaRest from './sofa-rest.jpg';
import sessionSetup from './session-setup.jpg';
import diasporaCare from './diaspora-care.jpg';
import teamStanding from './team-standing.jpg';
import meditationLightRoom from './meditation-light-room.jpg';
import meditationMarigold from './meditation-marigold.jpg';
import sleepRest from './sleep-rest.jpg';
import sleepMorning from './sleep-morning.jpg';
import coupleWarmth from './couple-warmth.jpg';
import coupleWalk from './couple-walk.jpg';
import familyGrandmother from './family-grandmother.jpg';
import journalingHands from './journaling-hands.jpg';
import journalingWindow from './journaling-window.jpg';
import handsOpen from './hands-open.jpg';
import windowLight from './window-light.jpg';
import morningMug from './morning-mug.jpg';

export type Photo = { src: ImageMetadata; alt: string; position?: string };

export const PHOTOS = {
  'sofa-meditation': { src: sofaMeditation, alt: 'A woman sitting cross-legged on her sofa at home, eyes closed, wearing headphones', position: '50% 35%' },
  'sofa-rest': { src: sofaRest, alt: 'A person lying back on a sofa with headphones on and a knitted blanket', position: '60% 50%' },
  'session-setup': { src: sessionSetup, alt: 'A laptop, phone, pen and open notebook on a wooden desk, seen from above', position: '40% 50%' },
  'diaspora-care': { src: diasporaCare, alt: 'An older woman laughing as she gently brushes a younger woman\'s hair', position: '70% 40%' },
  'team-standing': { src: teamStanding, alt: 'Four colleagues standing together and smiling in a bright office', position: '50% 35%' },
  'meditation-light-room': { src: meditationLightRoom, alt: 'A woman sitting in quiet meditation in a bright, airy room', position: '40% 50%' },
  'meditation-marigold': { src: meditationMarigold, alt: 'A young woman meditating outdoors on a carpet of yellow blossom', position: '50% 45%' },
  'sleep-rest': { src: sleepRest, alt: 'A woman sleeping peacefully on soft white pillows', position: '40% 50%' },
  'sleep-morning': { src: sleepMorning, alt: 'A woman resting in bed under a navy blanket in morning light', position: '40% 50%' },
  'couple-warmth': { src: coupleWarmth, alt: 'A smiling couple touching hands playfully beside a brick wall', position: '50% 35%' },
  'couple-walk': { src: coupleWalk, alt: 'A couple in bright traditional clothes walking hand in hand along a leafy path', position: '50% 40%' },
  'family-grandmother': { src: familyGrandmother, alt: 'A grandmother smiling down at a baby lying on a bed', position: '50% 50%' },
  'journaling-hands': { src: journalingHands, alt: 'Hands writing in an open notebook', position: '50% 50%' },
  'journaling-window': { src: journalingWindow, alt: 'A woman writing in a notebook at a table beside a sunny window', position: '50% 55%' },
  'hands-open': { src: handsOpen, alt: 'Two open hands resting palms up in warm light', position: '50% 50%' },
  'window-light': { src: windowLight, alt: 'Warm evening sunlight through a window beside a houseplant', position: '50% 50%' },
  'morning-mug': { src: morningMug, alt: 'A steaming mug on a wooden table in front of a sunlit window', position: '50% 60%' },
} satisfies Record<string, Photo>;
export type PhotoKey = keyof typeof PHOTOS;

/** Content image keys → photo. healer-portrait and og-default keep the config placeholder. */
const KEY_TO_PHOTO: Partial<Record<ImageKey, PhotoKey>> = {
  'hero-calm': 'sofa-meditation',
  'meditation-group': 'meditation-light-room',
  'workshop-team': 'team-standing',
  'lp-stress-hero': 'sofa-rest',
  'diaspora-call': 'diaspora-care',
  'session-setup': 'session-setup',
  'programme-calm-sleep': 'sleep-rest',
  'programme-relationships': 'couple-warmth',
  'programme-clarity': 'journaling-window',
  'programme-meditation': 'meditation-marigold',
};
export const photoForKey = (key: ImageKey): Photo => {
  const p = KEY_TO_PHOTO[key];
  return p ? PHOTOS[p] : IMAGES[key];
};

/** Hero photo per page id (overrides the content image key so each page has its own picture). */
/** Programmes index hero: 2×2 mosaic of the four track photos (blueprint §3). */
export const PROGRAMME_MOSAIC: PhotoKey[] = ['sleep-rest', 'couple-warmth', 'journaling-window', 'meditation-marigold'];

export const PAGE_HERO: Partial<Record<string, PhotoKey>> = {
  home: 'sofa-meditation',
  sessions: 'session-setup',
  membership: 'meditation-light-room',
  workshops: 'team-standing',
  'what-is-pranic-healing': 'hands-open',
  about: 'window-light',
  book: 'morning-mug',
  contact: 'morning-mug',
  'lp-pranic-healing-online': 'diaspora-care',
  'lp-stress-relief': 'sofa-rest',
};
