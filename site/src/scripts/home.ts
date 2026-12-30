// Home page: search suggestions, the list of all problems and the city
type P = { n: number; name: string; level: string; topics: string[]; url: string };
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!, LIST = '/Leetcode/leetcode.html';
const all: P[] = [...document.querySelectorAll<HTMLElement>('#all li')].map((l) => { const a = l.querySelector('a')!; return { n: +l.dataset.n!, name: a.lastChild!.textContent!, level: l.dataset.l!, topics: l.dataset.t!.split('|'), url: a.getAttribute('href')! }; });
const tcount = new Map<string, number>(); all.forEach((p) => p.topics.forEach((t) => tcount.set(t, (tcount.get(t) ?? 0) + 1)));
const cap = (s: string) => s[0].toUpperCase() + s.slice(1), el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };

/* Search */
const q = $<HTMLInputElement>('#q'), hits = $('#hits'), status = $('#hn'), RK = 'algopush:recent'; let at = -1;
const recent = (): string[] => { try { const r = JSON.parse(localStorage.getItem(RK) || '[]'); return Array.isArray(r) ? r.filter((x) => typeof x === 'string').slice(0, 4) : []; } catch { return []; } };
const remember = (s: string) => { s = s.trim(); if (s) try { localStorage.setItem(RK, JSON.stringify([s, ...recent().filter((x) => x !== s)].slice(0, 4))); } catch {} };
function find(s: string) {
  const w = s.toLowerCase().trim().split(/\s+/).filter(Boolean); if (!w.length) return [];
  return all.map((p) => { const t = p.name.toLowerCase(), k = `${p.n} ${t} ${p.topics.join(' ').toLowerCase()} ${p.level}`; if (w.length === 1 && /^\d+$/.test(w[0])) return { p, s: p.n === +w[0] ? 9 : String(p.n).startsWith(w[0]) ? 5 : 0 }; if (!w.every((x) => k.includes(x))) return { p, s: 0 }; const j = w.join(' '); return { p, s: t === j ? 9 : t.startsWith(j) ? 7 : t.includes(j) ? 5 : w.every((x) => t.includes(x)) ? 4 : 2 }; }).filter((x) => x.s).sort((a, b) => b.s - a.s || a.p.n - b.p.n).map((x) => x.p);
}
function close() { hits.hidden = true; at = -1; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); }
function suggest() {
  const s = q.value.trim(), rows: [string, string, string][] = []; let note = '';
  if (!s) recent().forEach((r) => rows.push([r, 'Recent search', `${LIST}?q=${encodeURIComponent(r)}`]));
  else { const f = find(s); [...tcount].filter(([t]) => t.toLowerCase().startsWith(s.toLowerCase())).slice(0, 2).forEach(([t, n]) => rows.push([t, `Topic, ${n} ${n === 1 ? 'problem' : 'problems'}`, `${LIST}?topic=${encodeURIComponent(t)}`])); f.slice(0, 6).forEach((p) => rows.push([`${p.n}. ${p.name}`, cap(p.level), p.url])); note = f.length ? `${f.length} ${f.length === 1 ? 'problem' : 'problems'} found` : 'No problem found. Try a number, a shorter word or a topic such as arrays.'; }
  status.textContent = note; if (!rows.length && !note) return close();
  hits.replaceChildren(...rows.map(([a, b, u], i) => { const l = el('li'); l.id = 'hit' + i; l.setAttribute('role', 'option'); l.setAttribute('aria-selected', 'false'); l.dataset.u = u; l.append(el('b', a), el('span', b)); l.onmousedown = (e) => { e.preventDefault(); remember(q.value); location.href = u; }; return l; }));
  if (note && !rows.length) { const l = el('li', note, 'nohit'); l.setAttribute('role', 'option'); l.setAttribute('aria-disabled', 'true'); hits.append(l); }
  hits.hidden = false; at = -1; q.removeAttribute('aria-activedescendant'); q.setAttribute('aria-expanded', 'true');
}
q.addEventListener('input', suggest); q.addEventListener('focus', suggest); q.addEventListener('blur', close);
q.addEventListener('keydown', (e) => { const l = [...hits.querySelectorAll<HTMLElement>('li[data-u]')]; if (e.key === 'Escape') return close(); if (e.key === 'Enter' && at >= 0 && l[at]) { e.preventDefault(); remember(q.value); location.href = l[at].dataset.u!; return; } if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !l.length) return; e.preventDefault(); if (hits.hidden) return suggest(); at = (at + (e.key === 'ArrowDown' ? 1 : at < 0 ? 0 : -1) + l.length) % l.length; l.forEach((x, i) => x.setAttribute('aria-selected', String(i === at))); q.setAttribute('aria-activedescendant', l[at].id); });
$('.h-find').addEventListener('submit', () => remember(q.value));
addEventListener('keydown', (e) => { if (e.key === '/' && !(e.target as HTMLElement).closest('input,textarea,select')) { e.preventDefault(); q.focus(); } });

/* All problems */
const show = $('.h-show'); show.onclick = () => { const o = $('.h-all').classList.toggle('open'); show.setAttribute('aria-expanded', String(o)); show.textContent = o ? 'Show fewer' : `Show all ${all.length} problems`; };

/* The city */
const hero = $('.hero'), card = $('#card'), pins = [...document.querySelectorAll<HTMLElement>('.pin')], data = JSON.parse($('#citydata').textContent!); let city: any = null, sel = -1, off = 0, tour = 0, tried = false;
const inside = (b: any): P[] => (b.id === 'library' ? all : b.id === 'academy' ? [] : all.filter((p) => b.topics.some((t: string) => p.topics.includes(t))));
function choose(k: number, focus = false) {
  sel = k; off = 0; city?.select(k); pins.forEach((p, i) => p.setAttribute('aria-pressed', String(i === k))); hero.classList.toggle('picked', k >= 0); card.hidden = k < 0; if (k >= 0) fill(); if (k < 0 && focus) $('.h-tour').focus();
}
function fill() {
  const b = data[sel], l = inside(b); card.style.setProperty('--c', b.color); card.querySelector('h2')!.textContent = b.name; card.querySelector('.h-n')!.textContent = `${b.topics.join(' and ') || (b.id === 'academy' ? 'Beginner guides' : 'Every topic')}, ${b.count} ${b.unit}`; card.querySelector('.h-about')!.textContent = b.about;
  const rows: [string, string, string][] = l.length ? Array.from({ length: Math.min(4, l.length) }, (_, i) => l[(off + i) % l.length]).map((p) => [`${p.n}. ${p.name}`, cap(p.level), p.url]) : [...document.querySelectorAll<HTMLAnchorElement>('.guides a')].map((a) => [a.textContent!, '', a.getAttribute('href')!]);
  card.querySelector('ul')!.replaceChildren(...rows.map(([t, r, u]) => { const li = el('li'), a = el('a') as HTMLAnchorElement; a.href = u; a.append(el('b', t), el('span', r)); li.append(a); return li; }));
  const go = el('a', b.links.length > 1 ? b.links[0][0] : `Explore all ${b.count}`, 'h-go') as HTMLAnchorElement; go.href = b.url; const m: HTMLElement[] = [go]; if (b.links[1]) { const g2 = el('a', b.links[1][0], 'h-go') as HTMLAnchorElement; g2.href = b.links[1][1]; m.push(g2); } if (l.length > 4) { const n = el('button', 'Other floors') as HTMLButtonElement; n.type = 'button'; n.onclick = () => { off += 4; fill(); (card.querySelector('.h-more button') as HTMLElement)?.focus(); }; m.push(n); } card.querySelector('.h-more')!.replaceChildren(...m);
}
pins.forEach((p, i) => { p.onclick = () => choose(i === sel ? -1 : i); p.onpointerenter = () => city?.hover(i); p.onpointerleave = () => city?.hover(-1); });
$('.h-x').onclick = () => choose(-1, true); $('.h-tour').onclick = () => { load(); choose([1, 4, 5, 9, 0, 2, 6, 3, 7, 8, 10][tour++ % 11]); if (matchMedia('(max-width:1100px)').matches) $('.h-stage').scrollIntoView({ block: 'start' }); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && sel >= 0) choose(-1, card.contains(document.activeElement)); });
document.querySelectorAll<HTMLElement>('[data-visit]').forEach((b) => (b.onclick = () => { load(); choose(+b.dataset.visit!); hero.scrollIntoView(); card.querySelector<HTMLElement>('.h-x')!.focus({ preventScroll: true }); if (matchMedia('(max-width:1100px)').matches) $('.h-stage').scrollIntoView({ block: 'start' }); }));
const night = $('.h-night'), pause = $('.h-pause'), paused = (v: boolean) => { pause.setAttribute('aria-pressed', String(v)); pause.textContent = v ? 'Move' : 'Pause'; };
night.onclick = () => { const v = !hero.classList.contains('dark'); hero.classList.toggle('dark', v); night.setAttribute('aria-pressed', String(v)); night.textContent = v ? 'Day' : 'Night'; city?.night(v); };
pause.onclick = () => { const v = pause.getAttribute('aria-pressed') !== 'true'; paused(v); city?.pause(v); };
async function load() {
  if (tried) return; tried = true;
  try { const m = await import('./city/index.js'); city = m.startCity($('.h-stage canvas'), data, pins, { pick: (k: number) => choose(k === sel ? -1 : k), ready: () => hero.classList.add('live'), pause: paused, lost: () => { hero.classList.remove('live'); city = null; } }); if (city) { (hero as any).city = city; if (sel >= 0) city.select(sel); if (hero.classList.contains('dark')) city.night(true); } } catch {}
}
// The picture shows first. The moving city starts when the page is ready and the browser has time.
const later = () => { const c = (navigator as any).connection; if (c?.saveData) return; ('requestIdleCallback' in window ? requestIdleCallback : (f: () => void) => setTimeout(f, 200))(() => load(), { timeout: 2500 } as any); };
document.readyState === 'complete' ? later() : addEventListener('load', later);
