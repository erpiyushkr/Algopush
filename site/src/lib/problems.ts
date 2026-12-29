import { getCollection, type CollectionEntry } from 'astro:content';
import { toHtml } from './markdown';
import { highlight } from './highlight';
import { slugify } from './site';
export const LANGS = [['c', 'C'], ['cpp', 'C++'], ['java', 'Java'], ['py', 'Python'], ['js', 'JavaScript']] as const;
export type Lang = (typeof LANGS)[number][0];
export const PDF_NAME: Record<Lang, string> = { c: 'c', cpp: 'cpp', java: 'java', py: 'python', js: 'javascript' };
const code = import.meta.glob('../content/problems/*/code/*', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const players = import.meta.glob('../content/problems/*/player.json', { import: 'default', eager: true }) as Record<string, any>;
export type Problem = CollectionEntry<'problems'>;
export const pathOf = (p: Problem) => `/Leetcode/${p.id}.html`;
let cache: Problem[];
export const allProblems = async () => (cache ??= (await getCollection('problems')).sort((a, b) => a.data.number - b.data.number));

export interface Block { key: string; files: { lang: Lang; name: string; raw: string; lines: string[] }[] }
export interface Panel { id: string; name: string; note?: string; time: string; space: string; best: boolean; code?: Block; intro: string; text: string; player?: any }
function codeBlock(id: string, key: string): Block {
  const files = LANGS.flatMap(([lang, name]) => { const raw = code[`../content/problems/${id}/code/${key}.${lang}`]; return raw ? [{ lang, name, raw: raw.trimEnd(), lines: highlight(raw, lang) }] : []; });
  if (!files.length) throw new Error(`${id}: no code files for "${key}"`);
  return { key, files };
}
/** Splits the Markdown at its "##" headings and gives each part a place in the page. */
export function build(p: Problem) {
  const d = p.data, fail = (m: string) => { throw new Error(`${p.id}: ${m}`); };
  const secs: { h: string; body: string[] }[] = [{ h: '', body: [] }]; let fence = '';
  for (const l of p.body!.split('\n')) { const f = /^\s*(`{3,})/.exec(l)?.[1]; if (f) fence = fence ? (f.length >= fence.length ? '' : fence) : f; const h = !fence && /^## (.*)/.exec(l); h ? secs.push({ h: h[1], body: [] }) : secs.at(-1)!.body.push(l); }
  const used = new Set<string>(['main', 'quick', 'lesson', 'problem', 'faq', 'related']), out = { intro: '', statement: '', insight: '', rest: [] as { id: string; h: string; html: string }[], faq: '', related: '', panels: [] as Panel[] };
  // Some old pages jump from h2 to h4. Close that gap so the outline is correct.
  const html = (s: string) => toHtml(/^### /m.test(s) ? s : s.replace(/^#### /gm, '### '), used);
  const swap = (s: string) => s.replace(/<!-- code: (\S+) -->/g, (_, k) => `<!--CODE:${k}-->`);
  const heads = new Map(d.approaches.map((a, i) => [a.heading, i]));
  const un = (h: string) => h.replace(/\\(.)/g, '$1').replace(/&amp;/g, '&');
  for (const s of secs) {
    const body = swap(s.body.join('\n').trim()), at = heads.get(un(s.h));
    if (!s.h) out.intro = html(body);
    else if (at !== undefined) {
      const a = d.approaches[at]; heads.delete(un(s.h)); let first: string | undefined;
      const t = body.replace(/<!--CODE:(\S+)-->\n*/, (_, k) => { first = k; return '<span class="codehere"></span>\n\n'; }).replace(/^#{3,4} (Code|Solution Code|Implementation|Code Implementation)\n+(?=<span class="codehere">)/m, '');
      const pl = players[`../content/problems/${p.id}/player.json`], best = at + 1 === d.recommended;
      out.panels[at] = { id: `approach-${at + 1}`, name: a.name, note: a.note, time: a.time, space: a.space, best, code: first ? codeBlock(p.id, first) : undefined, intro: '', text: html(t), player: d.player === 'table' ? (best ? pl : undefined) : d.player ? { engine: pl.engine, ...pl.approaches[at] } : undefined };
    } else if (/^(Problem Statement|The Problem in Brief)/.test(s.h)) out.statement = html(body);
    else if (/^Problem Link/.test(s.h)) out.statement += html(body);
    else if (/^Key Insights?$/.test(s.h) && !out.insight) out.insight = html(body);
    else if (/^(FAQs?|Frequently Asked)/.test(s.h)) out.faq = html(body);
    else if (/^Related Problems/.test(s.h)) out.related = html(body);
    else { let id = slugify(s.h); while (used.has(id)) id += '-2'; used.add(id); out.rest.push({ id, h: s.h, html: html(body) }); }
  }
  if (heads.size) fail(`no section for: ${[...heads.keys()].join(', ')}`);
  if (!out.statement) fail('no problem statement'); if (!out.related) fail('no related problems');
  if (d.player && !out.panels[d.recommended - 1].player) fail('player data is missing');
  for (const q of out.panels) if (q.player?.lines) for (const [k, m] of Object.entries<any>(q.player.lines)) for (const f of q.code!.files) for (const n of m[f.lang] ?? fail(`step "${k}" has no ${f.lang} lines`)) if (!f.lines[n - 1]?.trim()) fail(`step "${k}" points at an empty ${f.lang} line`);
  const langs = LANGS.filter(([l]) => out.panels.some((q) => q.code?.files.some((f) => f.lang === l)));
  return { ...out, langs, block: (k: string) => codeBlock(p.id, k) };
}
