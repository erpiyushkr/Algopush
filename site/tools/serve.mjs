// Serves dist/ the way the live host does: exact addresses, compressed text, 404 page.
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { existsSync } from 'node:fs'; import { brotliCompressSync, constants } from 'node:zlib'; import { extname, normalize } from 'node:path'; import { pathToFileURL } from 'node:url';
const root = new URL('../dist/', import.meta.url).pathname, T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', svg: 'image/svg+xml', xml: 'application/xml', txt: 'text/plain', webp: 'image/webp', avif: 'image/avif', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', pdf: 'application/pdf' };
export const serve = (port = 0) => new Promise((ok) => { const memo = new Map(); const s = createServer(async (q, r) => {
  let p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'; let code = 200, b; if (!extname(p) && existsSync(root + p + '.html')) p += '.html';
  try { b = await readFile(root + p); } catch { code = 404; p = '/404.html'; b = await readFile(root + p).catch(() => Buffer.from('Not found')); }
  const e = extname(p).slice(1), h = { 'Content-Type': T[e] ?? 'application/octet-stream', 'Cache-Control': p.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' };
  if (/^(html|css|js|json|svg|xml|txt)$/.test(e) && /br/.test(q.headers['accept-encoding'] ?? '')) { const k = p + b.length; if (!memo.has(k)) memo.set(k, brotliCompressSync(b, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })); b = memo.get(k); h['Content-Encoding'] = 'br'; }
  r.writeHead(code, h); r.end(b); }); s.listen(port, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() })); });
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log('Preview on', (await serve(+(process.env.PORT ?? 4321))).url);
