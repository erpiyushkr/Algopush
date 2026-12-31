// Last build step: keeps every old file at its old address and writes the host's header and redirect rules.
import { execFileSync } from 'node:child_process'; import { existsSync, mkdirSync, copyFileSync, writeFileSync, readdirSync, statSync, rmSync } from 'node:fs'; import { dirname } from 'node:path';
const repo = new URL('../../', import.meta.url).pathname, dist = new URL('../dist/', import.meta.url).pathname, live = process.env.PUBLIC_SITE_ENV === 'production';
const old = execFileSync('git', ['ls-files', '-z', 'Blog', 'Leetcode', 'components', 'index.html', 'ads.txt', 'script.js', 'styles.css'], { cwd: repo }).toString().split('\0').filter((f) => f && !f.endsWith('.DS_Store'));
let kept = 0; for (const f of old) if (!existsSync(dist + f)) { mkdirSync(dirname(dist + f), { recursive: true }); copyFileSync(repo + f, dist + f); kept++; }
writeFileSync(dist + 'robots.txt', live ? 'User-agent: *\nAllow: /\n\nSitemap: https://algopush.com/sitemap.xml\n' : 'User-agent: *\nAllow: /\n');
writeFileSync(dist + '_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n${live ? '' : '  X-Robots-Tag: noindex\n'}/assets/*\n  ! Cache-Control\n  Cache-Control: public, max-age=31536000, immutable\n/img/*\n  ! Cache-Control\n  Cache-Control: public, max-age=604800\n/pdf/*\n  X-Robots-Tag: noindex\n`);
// GitHub Pages also answers addresses without ".html". Workers would not, so they are sent to the real address.
const pages = ['Leetcode', 'Blog', 'components'].flatMap((d) => readdirSync(dist + d).filter((f) => f.endsWith('.html')).map((f) => `/${d}/${f}`));
writeFileSync(dist + '_redirects', '/ /index.html 200\n' + pages.map((p) => `${p.slice(0, -5)} ${p} 301`).join('\n') + '\n');
if (existsSync(dist + '.prerender')) rmSync(dist + '.prerender', { recursive: true });
const all = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? all(d + e.name + '/') : [statSync(d + e.name).size])), s = all(dist);
console.log(`${kept} old files kept as they were. ${s.length} files, ${(s.reduce((a, b) => a + b, 0) / 1e6).toFixed(0)} MB, largest ${(Math.max(...s) / 1e6).toFixed(1)} MB`);
if (s.length > 20000 || Math.max(...s) > 25 * 1024 * 1024) throw new Error('Over the free limits: 20,000 files, 25 MiB each');
