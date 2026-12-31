// Last build step: keeps every old file at its old address and writes robots.txt.
import { execFileSync } from 'node:child_process'; import { existsSync, mkdirSync, copyFileSync, writeFileSync, readdirSync, statSync, rmSync } from 'node:fs'; import { dirname } from 'node:path';
const repo = new URL('../../', import.meta.url).pathname, dist = new URL('../dist/', import.meta.url).pathname, live = process.env.PUBLIC_SITE_ENV === 'production';
const old = execFileSync('git', ['ls-files', '-z', 'Blog', 'Leetcode', 'components', 'index.html', 'ads.txt', 'script.js', 'styles.css'], { cwd: repo }).toString().split('\0').filter((f) => f && !f.endsWith('.DS_Store'));
let kept = 0; for (const f of old) if (!existsSync(dist + f)) { mkdirSync(dirname(dist + f), { recursive: true }); copyFileSync(repo + f, dist + f); kept++; }
writeFileSync(dist + 'robots.txt', live ? 'User-agent: *\nAllow: /\nDisallow: /pdf/\n\nSitemap: https://algopush.com/sitemap.xml\n' : 'User-agent: *\nAllow: /\n');
if (existsSync(dist + '.prerender')) rmSync(dist + '.prerender', { recursive: true });
const all = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? all(d + e.name + '/') : [statSync(d + e.name).size])), s = all(dist);
console.log(`${kept} old files kept as they were. ${s.length} files, ${(s.reduce((a, b) => a + b, 0) / 1e6).toFixed(0)} MB, largest ${(Math.max(...s) / 1e6).toFixed(1)} MB`);
if (s.reduce((a, b) => a + b, 0) > 900e6 || Math.max(...s) > 95e6) throw new Error('Close to the GitHub Pages limit: 1 GB in total, 100 MB for one file');
