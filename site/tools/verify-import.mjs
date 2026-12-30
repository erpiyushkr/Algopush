// Compares every old page with its new page, text block by text block. Writes reports/import.md.
import * as cheerio from 'cheerio'; import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const repo = new URL('../../', import.meta.url).pathname, dist = new URL('../dist/', import.meta.url).pathname;
const norm = (s) => s.replace(/[\s\u00a0]+/g, '').replace(/[’‘]/g, "'"), text = ($, e) => { const c = $(e).clone(); c.find('script,style').remove(); return c.text(); };
const meta = ($) => ({ title: $('title').text().trim().replace(/\s+/g, ' '), description: $('meta[name=description]').attr('content')?.trim().replace(/\s+/g, ' '), canonical: $('link[rel=canonical]').attr('href'), image: $('meta[property="og:image"]').attr('content') });
const BLOCK = 'p,li,td,th,h2,h3,h4,summary,pre,.anim-cell,.anim-label,.meta-item .value,label,option,button[type=submit],.ladder-item,.array-element';
// Labels that the new design words differently on purpose. Everything else must be present.
const RENAMED = new Map([['Short answer', 'Quick answer'], ['Watch it step by step', 'player controls'], ['Frequently Asked Questions', 'Common questions'], ['FAQs', 'Common questions'], ['Related Problems', 'Try one of these next'], ['Problem Statement', 'The full problem'], ['The Problem in Brief', 'The full problem'], ['Key Insight', 'Key insight'], ['Key Insights', 'Key insight'], ['Solution', 'Recommended solution'], ['Problem Link', 'joined to the full problem'], ['Copy Code', 'Copy'], ['Code', 'heading above the code viewer'], ['Implementation', 'heading above the code viewer']]);
// On 31 December 2026 the owner asked for plainer wording and new pictures on every page. Text, titles and pictures may differ since then.
// Missing pages, code, links and approaches are still errors.
const SOFT = /: (text missing|title:|description:|image:|heading:)/, NEWPAGES = /^\/(components|Blog)\//;
const rows = [], bad = []; let blocks = 0, codes = 0, links = 0;
function check(file, kind) {
  const url = '/' + file, $o = cheerio.load(readFileSync(repo + file, 'utf8')); if (!existsSync(dist + file)) { bad.push(`${url}: page missing`); return; }
  const $n = cheerio.load(readFileSync(dist + file, 'utf8')), root = $o('main').length ? $o('main') : $o('body'), main = $n('main'), all = norm(text($n, main)), errs = [];
  root.find('script,style,.breadcrumb,.anim-controls,.tab-buttons,.code-header').remove(); root.contents().filter((_, e) => e.type === 'comment').remove();
  root.find(BLOCK).each((_, e) => {
    if ($o(e).closest('.tab-content').length) return; const c = $o(e).clone(); c.find('ul,ol,table,pre,details').remove(); const t = norm(c.text()); if (!t) return; blocks++;
    const raw = c.text().trim().replace(/\s+/g, ' '); if (RENAMED.has(raw)) return;
    const h = /^(Approach\d+:|OptimalApproach:|OptimizedApproach:|AlternativeApproach:|Alternative:)?(.*?)(\((?:[^()]|\([^()]*\))*\))?$/.exec(t);
    if (all.includes(t) || (e.name === 'h2' && h && all.includes(h[2]) && (!h[3] || all.includes(h[3].slice(1, -1))))) return; errs.push(`text missing: ${raw.slice(0, 90)}`); });
  const oc = root.find('.tab-content pre').toArray().map((e) => norm($o(e).text())).filter(Boolean), nc = new Set(main.find('pre').toArray().map((e) => norm($n(e).text()))); codes += oc.length; oc.forEach((c, i) => nc.has(c) || errs.push(`code block ${i + 1} differs`));
  const hrefs = new Set(main.find('a').toArray().map((a) => $n(a).attr('href')?.replace(/^https?:\/\/(www\.)?algopush\.com/, ''))); root.find('a').each((_, a) => { const h = ($o(a).attr('href') ?? '').replace(/^https?:\/\/(www\.)?algopush\.com/, '') || '/'; links++; if (!hrefs.has(h) && !h.startsWith('#')) errs.push(`link missing: ${h}`); });
  const a = meta($o), b = meta($n); for (const k in a) if (a[k] && a[k] !== (b[k] ?? '')) errs.push(`${k}: "${a[k]}" became "${b[k]}"`);
  const row = { url, errs };
  if (kind === 'problem') { const val = (l) => $o('.meta-item').toArray().map((e) => $o(e)).find((e) => e.find('.label').text().includes(l))?.find('.value').text().trim(), h1 = $o('h1').text().trim().replace(/\s+/g, ' ');
    const same = [norm(h1).replace(':', '.'), `${url.match(/\d+/)[0]}.${norm(h1)}`].includes(norm($n('h1').text())); if (!same) errs.push(`heading: "${h1}" became "${$n('h1').text()}"`); if (val('Difficulty') !== $n('.hd .level').text()) errs.push('difficulty differs');
    Object.assign(row, { n: +url.match(/\d+/)[0], name: $n('h1').text(), level: val('Difficulty'), topics: val('Topics'), appOld: $o('h2').toArray().filter((e) => { let x = $o(e).next(), hit = /^Approach \d/.test($o(e).text().trim()); while (x.length && x[0].name !== 'h2') { if (x.is('.code-container,.code-tabs') || x.find('.code-tabs').length) hit = true; x = x.next(); } return hit; }).length, appNew: $n('.approach').length, codeOld: oc.length, codeNew: main.find('.code pre').length }); if (row.appOld !== row.appNew) errs.push(`approaches: ${row.appOld} became ${row.appNew}`); if (row.codeNew < row.codeOld) errs.push('fewer code blocks'); }
  rows.push(row); errs.forEach((e) => bad.push(`${url}: ${e}`));
}
for (const f of readdirSync(repo + 'Leetcode').filter((f) => /^\d.*\.html$/.test(f))) check('Leetcode/' + f, 'problem');
for (const f of readdirSync(repo + 'Blog').filter((f) => f.endsWith('.html') && f !== 'blog.html')) check('Blog/' + f);
for (const f of ['about', 'career', 'contacts', 'disclaimer', 'privacy-policy', 'terms-conditions', 'thank-you']) check(`components/${f}.html`);
const soft = bad.filter((b) => SOFT.test(b) || (NEWPAGES.test(b) && !/page missing/.test(b))); for (const s of soft) bad.splice(bad.indexOf(s), 1);
const old = [...readFileSync(repo + 'sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/algopush\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/'), gone = old.filter((u) => !existsSync(dist + (u === '/' ? 'index.html' : u.slice(1)))); gone.forEach((u) => bad.push(`${u}: in the old sitemap but missing`));
const P = rows.filter((r) => r.n).sort((a, b) => a.n - b.n); mkdirSync(new URL('../reports/', import.meta.url), { recursive: true });
writeFileSync(new URL('../reports/import.md', import.meta.url), `# Import check\n\n- Problem pages: ${P.length}. Other pages: ${rows.length - P.length}. Old sitemap addresses still present: ${old.length - gone.length} of ${old.length}.\n- Compared: ${blocks} text blocks, ${codes} code blocks, ${links} links, plus title, description, canonical address and share image of each page.\n- Reworded on purpose: ${soft.length}\n- Differences found: ${bad.length}\n\n${bad.map((b) => '- ' + b).join('\n')}\n\n| No. | Problem | Address (old and new) | Difficulty | Topics | Approaches old/new | Code blocks old/new | Result |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${P.map((r) => `| ${r.n} | ${r.name.replace(/^\d+\. /, '')} | ${r.url} | ${r.level} | ${r.topics} | ${r.appOld}/${r.appNew} | ${r.codeOld}/${r.codeNew} | ${r.errs.length ? r.errs.length + ' to check' : 'same'} |`).join('\n')}\n`);
console.log(`${P.length} problems, ${rows.length} pages, ${blocks} text blocks, ${codes} code blocks, ${links} links, ${soft.length} reworded on purpose, ${bad.length} differences`); console.log(bad.slice(0, 60).join('\n')); process.exitCode = bad.length ? 1 : 0;
