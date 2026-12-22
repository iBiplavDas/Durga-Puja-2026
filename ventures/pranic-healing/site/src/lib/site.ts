// Single canonical origin (pattern from the reference repo, with a launch guard in content.ts).
import { founderValue } from './tokens.ts';

const domain = founderValue('DOMAIN').trim();
export const SITE_URL = (process.env.SITE_URL || (domain ? `https://${domain}` : 'https://example.com')).replace(/\/$/, '');
export const isPlaceholderOrigin = SITE_URL === 'https://example.com';
export const absolute = (path: string) => new URL(path, SITE_URL + '/').toString();
