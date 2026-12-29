// Compares the same pages on two hosts, taking turns so both see the same network conditions.
// Usage: node tools/bench/bench.mjs <runs> <out.json>     Analytics and ads are blocked on both sides.
import { chromium } from 'playwright-core'; import { execFileSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const runs = +(process.argv[2] || 8), out = process.argv[3] || 'bench.json';
const GH = 'https://algopush.com', CF = process.env.CF || 'https://algopush-benchmark.pages.dev';
const strip = process.env.CF_KEEP_HTML ? (p) => p : (p) => p.replace(/\.html$/, '');
const PAGES = { Home: '/', 'Set Matrix Zeroes': '/Leetcode/73-set-matrix-zeroes.html', 'Two Sum': '/Leetcode/1-two-sum.html', 'Problem list': '/Leetcode/leetcode.html', About: '/components/about.html' };
const R = {}; const add = (h, p, k, v) => ((((R[p] ??= {})[h] ??= {})[k] ??= []).push(+v));
const url = (h, p) => (h === 'github' ? GH + p : CF + strip(p));
// raw bytes are counted as sent; curl does not unpack them
if (process.env.ONLY !== 'chrome') for (let i = 0; i < runs * 2; i++) for (const [n, p] of Object.entries(PAGES)) for (const h of i % 2 ? ['github', 'cloudflare'] : ['cloudflare', 'github']) {
  let o; try { o = execFileSync('curl', ['--max-time', '20', '-s', '-H', 'Accept-Encoding: br, gzip', '-o', '/dev/null', '-w', '%{time_appconnect} %{time_starttransfer} %{time_total} %{size_download} %{http_code}', url(h, p)]).toString().split(' '); } catch (e) { add(h, n, 'curl_failures', 1); console.log('curl error', e.status, h, n); continue; }
  if (o[4].trim() !== '200') console.log('status', o[4], url(h, p)); add(h, n, 'curl_ttfb_ms', o[1] * 1000); add(h, n, 'curl_server_wait_ms', (o[1] - o[0]) * 1000); add(h, n, 'html_bytes', o[3]);
}
if (process.env.ONLY !== 'curl') {
const b = await chromium.launch({ channel: 'chrome' });
for (let i = 0; i < runs; i++) for (const [n, p] of Object.entries(PAGES)) for (const h of i % 2 ? ['github', 'cloudflare'] : ['cloudflare', 'github']) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), t = await c.newPage(), s = await c.newCDPSession(t);
  await t.route(/googletagmanager|google-analytics|infolinks/, (r) => r.abort());
  await s.send('Network.enable'); await s.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: 1.25e6, uploadThroughput: 5e5 }); await s.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  let bytes = 0; s.on('Network.loadingFinished', (e) => (bytes += e.encodedDataLength));
  await t.addInitScript(() => { window.__l = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__l = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true }); });
  try { await t.goto(url(h, p), { waitUntil: 'load', timeout: 60000 }); await t.waitForTimeout(700);
    const m = await t.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; return { ttfb: n.responseStart, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime, lcp: window.__l, load: n.loadEventEnd }; });
    for (const k in m) add(h, n, 'chrome_' + k + '_ms', m[k]); add(h, n, 'page_bytes', bytes); } catch (e) { console.log('failed', h, n, e.message.slice(0, 80)); }
  await c.close();
}
await b.close();
}
writeFileSync(out, JSON.stringify(R));
const q = (a, f) => { a = [...a].sort((x, y) => x - y); return Math.round(a[Math.min(a.length - 1, Math.floor(a.length * f))]); };
for (const p in R) for (const h in R[p]) console.log(p.padEnd(18), h.padEnd(11), Object.entries(R[p][h]).map(([k, v]) => `${k.replace(/_ms|chrome_/g, '')} ${q(v, .5)}${k.includes('ttfb') ? ` (p90 ${q(v, .9)})` : ''}`).join(' | '));
