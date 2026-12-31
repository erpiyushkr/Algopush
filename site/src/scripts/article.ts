// Language buttons and "Copy" on article pages.
const root = document.documentElement, $$ = <T extends HTMLElement>(s: string, p: ParentNode = document) => [...p.querySelectorAll<T>(s)], names: Record<string, string> = { cpp: 'C++', java: 'Java', py: 'Python' };
const toast = document.querySelector<HTMLElement>('.toast')!; let tm = 0;
const say = (m: string) => { toast.textContent = m; toast.classList.add('up'); clearTimeout(tm); tm = window.setTimeout(() => toast.classList.remove('up'), 2600); };
const pick = (l: string) => { root.dataset.lang = l; $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l))); };
const has = document.querySelector<HTMLElement>('.code')!.dataset.has!.split(' ');
if (has.length > 1) pick(has.includes(root.dataset.lang!) ? root.dataset.lang! : has[0]);
$$('.langs button').forEach((b) => (b.onclick = () => { pick(b.dataset.lang!); try { localStorage.setItem('algopush:lang', b.dataset.lang!); } catch {} }));
$$('.copycode').forEach((b) => (b.onclick = async () => { const p = $$('pre', b.closest<HTMLElement>('.code')!).find((x) => getComputedStyle(x).display !== 'none')!; try { await navigator.clipboard.writeText($$('.l', p).map((l) => l.textContent!.replace(/^\n$/, '')).join('\n')); say(names[p.dataset.lang!] + ' code copied'); } catch { say('Copying was blocked by the browser'); } }));
