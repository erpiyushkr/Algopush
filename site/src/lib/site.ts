export const SITE = 'https://algopush.com';
export const LIST = '/Leetcode/leetcode.html';
/** Only the real site is indexed, measured and shows ads. Previews never are. */
export const LIVE = import.meta.env.PUBLIC_SITE_ENV === 'production';
export const abs = (p: string) => (/^https?:/.test(p) ? p : SITE + p);
export const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const slugify = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&\w+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
