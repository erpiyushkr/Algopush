import { getCollection } from 'astro:content'; import { allProblems, pathOf } from '../lib/problems'; import { SITE, LIST } from '../lib/site';
export async function GET() {
  const p = await allProblems(), newest = p.map((x) => x.data.updated).sort().at(-1)!;
  const rows: [string, string?][] = [['/', newest], [LIST, newest], ['/Blog/blog.html', '2026-12-31'], ...(await getCollection('guides')).map((g) => [`/Blog/${g.id}.html`, g.data.updated] as [string, string?]), ...p.map((x) => [pathOf(x), x.data.updated] as [string, string]), ...['about', 'contacts', 'career'].map((i) => [`/components/${i}.html`, '2026-12-31'] as [string, string]), ...(await getCollection('info')).filter((i) => !/noindex/.test(i.data.robots ?? '')).map((i) => [`/components/${i.id}.html`, i.data.updated] as [string, string?])];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.map(([u, d]) => `<url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
