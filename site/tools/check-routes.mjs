// Asks a running host for every old address. node tools/check-routes.mjs http://localhost:8799
import { readFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const base = process.argv[2], repo = new URL('../../', import.meta.url).pathname; let bad = 0, n = 0;
const urls = [...new Set(['/', ...[...readFileSync(repo + 'sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/algopush\.com([^<]*)/g)].map((m) => m[1] || '/'), ...execFileSync('git', ['ls-files', '-z', 'Blog', 'Leetcode', 'components', 'index.html', 'ads.txt', 'robots.txt', 'sitemap.xml', 'script.js', 'styles.css'], { cwd: repo }).toString().split('\0').filter((f) => f && !f.includes('.DS_Store')).map((f) => '/' + encodeURI(f))])];
const get = async (u, want, to) => { n++; const r = await fetch(base + u, { redirect: 'manual' }); await r.arrayBuffer(); if (r.status !== want || (to && !r.headers.get('location')?.endsWith(to))) { bad++; console.log(u, r.status, r.headers.get('location') ?? ''); } };
const jobs = [...urls.map((u) => [u, 200]), ...urls.filter((u) => /^\/(Leetcode|Blog|components)\/.*\.html$/.test(u)).map((u) => [u.slice(0, -5), 301, u]), ['/no-such-page', 404]];
await Promise.all(Array.from({ length: 6 }, async () => { for (let j; (j = jobs.shift()); ) await get(...j); })); console.log(`${n} addresses, ${bad} wrong`); process.exitCode = bad ? 1 : 0;
