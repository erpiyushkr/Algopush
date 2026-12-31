import { getCollection, type CollectionEntry } from 'astro:content'; import { toHtml } from './markdown'; import { highlight } from './highlight'; import { LANGS, type Block } from './problems';
const code = import.meta.glob('../content/articles/*/code/*', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const players = import.meta.glob('../content/articles/*/player.json', { import: 'default', eager: true }) as Record<string, any>;
export type Article = CollectionEntry<'articles'>;
export const GROUPS = ['Graphs and networks', 'Machine learning', 'AI and language', 'Operating systems', 'Security', 'Databases', 'Coding basics'];
export const urlOf = (a: Article) => `/Blog/${a.id}.html`;
let cache: Article[];
export const allArticles = async () => (cache ??= (await getCollection('articles')).sort((a, b) => GROUPS.indexOf(a.data.group) - GROUPS.indexOf(b.data.group) || a.data.heading.localeCompare(b.data.heading)));
/** The text above "<!-- lesson -->" stands before the animation, the rest after it. */
export function buildArticle(a: Article) {
  const parts = a.body!.split('<!-- lesson -->'); if (parts.length !== 2) throw new Error(`${a.id}: needs exactly one lesson mark`);
  const used = new Set(['main', 'quick', 'lesson', 'explained', 'faq', 'related', 'sources']), [top, rest] = parts.map((p) => toHtml(p.trim(), used));
  const files = LANGS.flatMap(([lang, name]) => { const raw = code[`../content/articles/${a.id}/code/main.${lang}`]; return raw ? [{ lang, name, raw: raw.trimEnd(), lines: highlight(raw, lang) }] : []; });
  const player = players[`../content/articles/${a.id}/player.json`]; if (!files.length || !player) throw new Error(`${a.id}: code or animation is missing`);
  return { top, rest, player, block: { key: 'main', files } as Block, langs: LANGS.filter(([l]) => files.some((f) => f.lang === l)), words: a.body!.replace(/```[\s\S]*?```/g, '').split(/\s+/).length };
}
