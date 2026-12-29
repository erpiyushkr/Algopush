// Prints every problem page to a PDF, one for each language that page has. Unchanged pages come from .cache/pdf.
import { chromium } from 'playwright-core'; import { createHash } from 'node:crypto'; import { readFileSync, readdirSync, mkdirSync, existsSync, copyFileSync, writeFileSync, statSync } from 'node:fs'; import { serve } from './serve.mjs';
const root = new URL('../', import.meta.url).pathname, dist = root + 'dist/', cache = root + '.cache/pdf/', only = process.argv[2]; mkdirSync(cache, { recursive: true }); mkdirSync(dist + 'pdf', { recursive: true });
// Fixed-weight fonts make the files much smaller than the variable fonts of the site
const font = (n, f, w) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(root + `node_modules/@fontsource/${f}-latin-${w}-normal.woff2`).toString('base64')}) format('woff2')}`;
const fonts = [400, 700].map((w) => font('PdfSans', 'onest/files/onest', w)).join('') + [500, 700].map((w) => font('PdfMono', 'jetbrains-mono/files/jetbrains-mono', w)).join('') + ':root{--sans:PdfSans,Arial,sans-serif;--mono:PdfMono,Menlo,monospace}';
const css = readFileSync(root + 'src/styles/problem.css') + readFileSync(root + 'src/styles/global.css') + readFileSync(new URL(import.meta.url)), jobs = [];
for (const f of readdirSync(dist + 'Leetcode').filter((f) => /^\d.*\.html$/.test(f) && (!only || f.startsWith(only + '-')))) { const h = readFileSync(dist + 'Leetcode/' + f, 'utf8'), m = /data-files="([^"]+)"/.exec(h); for (const [lang, url] of Object.entries(JSON.parse(m[1].replace(/&quot;|&#34;/g, '"')))) jobs.push({ f, lang, url, name: /<h1[^>]*>(.*?)<\/h1>/.exec(h)[1], key: createHash('sha1').update(css + h.replace(/\/assets\/[^"]+/g, '') + lang).digest('hex') }); }
const todo = jobs.filter((j) => !existsSync(cache + j.key + '.pdf')), t0 = Date.now();
if (todo.length) {
  const s = await serve(), b = await chromium.launch({ channel: 'chrome' }), q = [...todo];
  await Promise.all(Array.from({ length: Math.min(+(process.env.JOBS ?? 5), q.length) }, async () => { const p = await b.newPage(); await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    for (let j; (j = q.shift()); ) { await p.goto(`${s.url}/Leetcode/${j.f}?lang=${j.lang}`, { waitUntil: 'load' }); await p.addStyleTag({ content: fonts }); await p.evaluate(async () => { document.querySelector('#quick').after(document.querySelector('#problem')); document.querySelectorAll('.approach').forEach((a) => { const c = a.querySelector('.stage .code'); const here = a.querySelector('.codehere'); if (c && here) (here.closest('.text > *') ?? here).after(c); }); document.querySelectorAll('details').forEach((d) => (d.open = true)); await document.fonts.ready; });
      const pdf = await p.pdf({ format: 'A4', printBackground: true, tagged: true, outline: true, margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="width:100%;padding:0 16mm;font:8px Arial,sans-serif;color:#48606f;display:flex;justify-content:space-between"><span>${j.name} | algopush.com</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>` });
      writeFileSync(cache + j.key + '.pdf', pdf); }
    await p.close(); }));
  await b.close(); s.close();
}
let size = 0; for (const j of jobs) { copyFileSync(cache + j.key + '.pdf', dist + j.url.slice(1)); size += statSync(dist + j.url.slice(1)).size; }
console.log(`${jobs.length} PDFs (${todo.length} new), ${(size / 1e6).toFixed(1)} MB, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
