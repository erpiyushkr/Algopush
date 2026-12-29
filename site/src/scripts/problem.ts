import { read, toggle } from './store';
const root = document.documentElement, $$ = <T extends HTMLElement>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)];
const toast = document.querySelector<HTMLElement>('.toast')!; let tm = 0;
const say = (m: string) => { toast.textContent = m; toast.classList.add('up'); clearTimeout(tm); tm = window.setTimeout(() => toast.classList.remove('up'), 2600); };
async function copy(text: string, done: string) {
  try { await navigator.clipboard.writeText(text); } catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); if (!ok) return say('Copying was blocked by the browser'); }
  say(done);
}
// Language: one choice for every approach, remembered for the next page
const names: Record<string, string> = { c: 'C', cpp: 'C++', java: 'Java', py: 'Python', js: 'JavaScript' };
const pdf = document.querySelector<HTMLAnchorElement>('.pdf')!, pdfs: Record<string, string> = JSON.parse(pdf.dataset.files!);
function language(l: string, keep = true) {
  root.dataset.lang = l; if (keep) try { localStorage.setItem('algopush:lang', l); } catch {}
  $$<HTMLButtonElement>('.langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  const k = pdfs[l] ? l : Object.keys(pdfs)[0]; pdf.href = pdfs[k]; pdf.querySelector('small')!.textContent = names[k];
  dispatchEvent(new Event('algopush:lang'));
}
$$('.langs button').forEach((b) => (b.onclick = () => { const y = b.getBoundingClientRect().top; language(b.dataset.lang!); scrollBy(0, b.getBoundingClientRect().top - y); }));
const wanted = root.dataset.lang!; language(pdfs[wanted] ? wanted : pdfs.cpp ? 'cpp' : Object.keys(pdfs)[0], false);
// Approaches: plain links without JavaScript, tabs with it
const tabs = $$<HTMLAnchorElement>('.tabs a'), panels = $$('.approach'), list = document.querySelector('.tabs');
const open = (i: number, focus = false) => { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); panels.forEach((p, k) => p.classList.toggle('open', k === i)); if (focus) tabs[i].focus(); dispatchEvent(new Event('algopush:approach')); };
if (tabs.length > 1) {
  list!.setAttribute('role', 'tablist');
  tabs.forEach((t, i) => { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', panels[i].id); panels[i].setAttribute('role', 'tabpanel');
    t.onclick = (e) => { e.preventDefault(); open(i); history.replaceState(null, '', t.hash); };
    t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); open((i + d + tabs.length) % tabs.length, true); } }; });
  const jump = () => { const e = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))), i = e ? panels.findIndex((p) => p.contains(e)) : -1; if (i >= 0) { open(i); e!.scrollIntoView(); } };
  open(panels.findIndex((p) => p.classList.contains('open'))); jump(); addEventListener('hashchange', jump);
}
// Copy, save, print
const shown = (f: HTMLElement) => $$('pre', f).find((p) => getComputedStyle(p).display !== 'none')!;
const codeOf = (f: HTMLElement) => { const p = shown(f); return copy($$('.l', p).map((l) => l.textContent!.replace(/^\n$/, '')).join('\n'), names[p.dataset.lang!] + ' code copied'); };
$$('.copycode').forEach((b) => (b.onclick = () => codeOf(b.closest<HTMLElement>('.code')!)));
const active = () => document.querySelector<HTMLElement>('.approach.open')!;
document.querySelector<HTMLElement>('.copytext')!.onclick = () => { const p = active(), t = p.querySelector<HTMLElement>('.text')!; copy(`${p.querySelector('h2')!.textContent}\n\n${t.innerText.trim()}\n\n${p.querySelector<HTMLElement>('.cost')!.innerText.replace(/\n+/g, ' ')}\n\n${location.origin}${location.pathname}`, 'Explanation copied'); };
const save = document.querySelector<HTMLButtonElement>('.save')!, me = save.dataset as unknown as { id: string; title: string; url: string; level: string };
const mark = (on: boolean) => { save.setAttribute('aria-pressed', String(on)); save.querySelector('span')!.textContent = on ? 'Saved' : 'Save'; };
mark(read().some((s) => s.id === me.id));
save.onclick = () => { const r = toggle({ id: me.id, title: me.title, url: me.url, level: me.level }); if (!r.ok) return say('This browser does not allow saving'); mark(r.saved); say(r.saved ? 'Saved in this browser' : 'Removed from saved problems'); };
document.querySelector<HTMLElement>('.print')!.onclick = () => print();
