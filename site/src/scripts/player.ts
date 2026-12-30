// One player for every problem. It loads only the drawing engine the page asks for.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
/** Changes only what differs, so colours can fade and focus is never lost. */
function morph(a: Element, b: Element) {
  if (a.childElementCount !== b.childElementCount || a.tagName !== b.tagName) { a.replaceWith(b); return; }
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (!a.childElementCount) { if (a.textContent !== b.textContent) a.textContent = b.textContent; return; }
  const kids = [...b.children]; [...a.children].forEach((k, i) => morph(k, kids[i]));
}
async function start(box: HTMLElement) {
  const data = JSON.parse(box.querySelector('script')!.textContent!), $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const draw: (i: number) => string = data.engine === 'grid' ? await import('./engines/grid').then((m) => (i: number) => m.draw(data.frames[i])) : await import('./engines/table').then((m) => (i: number) => m.draw(data, i + 1));
  const total = data.engine === 'grid' ? data.frames.length : data.steps.length, say = (i: number) => (data.engine === 'grid' ? data.frames[i].say : data.says[i]);
  const board = $('.board'), cap = $('.cap'), back = $<HTMLButtonElement>('.back'), next = $<HTMLButtonElement>('.next'), play = $('.play'), reset = $<HTMLButtonElement>('.reset'), bar = $<HTMLInputElement>('.bar'), count = $('.count'), now = box.querySelector<HTMLElement>('.now'), fig = (box.closest('.approach') ?? box.closest('section')!).querySelector<HTMLElement>('.code');
  let at = 0, timer = 0;
  function show() {
    const t = document.createElement('template'); t.innerHTML = `<div class="board">${draw(at)}</div>`; morph(board, t.content.firstElementChild!);
    cap.innerHTML = say(at); cap.setAttribute('aria-live', timer ? 'off' : 'polite');
    count.textContent = `Step ${at + 1} of ${total}`; bar.value = String(at); bar.setAttribute('aria-valuetext', count.textContent);
    back.disabled = reset.disabled = at === 0; next.disabled = at === total - 1;
    play.dataset.on = timer ? '1' : ''; play.querySelector('span')!.textContent = timer ? 'Pause' : at === total - 1 ? 'Play again' : 'Play';
    light();
  }
  const lang = () => { const l = document.documentElement.dataset.lang!, has = fig!.dataset.has!.split(' '); return has.includes(l) ? l : has[0]; };
  function light() {
    if (!fig || !data.lines) return;
    const f = data.frames[at], pre = fig.querySelector<HTMLElement>(`pre[data-lang="${lang()}"]`), on: number[] = data.lines[f.code]?.[lang()] ?? []; if (!pre) return;
    const ls = pre.querySelectorAll<HTMLElement>('.l'); ls.forEach((l, i) => l.classList.toggle('on', on.includes(i + 1)));
    if (now) now.textContent = on.map((n) => ls[n - 1].textContent!.trim()).join('  ');
    if (on.length && pre.offsetParent) { const y = ls[on[0] - 1].offsetTop, z = ls[on.at(-1)! - 1].offsetTop + 40; if (y < pre.scrollTop + 12 || z > pre.scrollTop + pre.clientHeight) pre.scrollTo({ top: Math.max(0, y - pre.clientHeight / 3), behavior: calm.matches ? 'auto' : 'smooth' }); }
  }
  const stop = () => { clearTimeout(timer); timer = 0; };
  const go = (i: number) => { stop(); at = Math.max(0, Math.min(total - 1, i)); show(); };
  const tick = () => { timer = window.setTimeout(() => { at++; if (at >= total - 1) { at = total - 1; timer = 0; } else tick(); show(); }, 1100 + cap.textContent!.length * 22); };
  back.onclick = () => go(at - 1); next.onclick = () => go(at + 1); reset.onclick = () => go(0); bar.oninput = () => go(+bar.value);
  play.onclick = () => { if (timer) { stop(); show(); return; } if (at === total - 1) at = 0; tick(); show(); };
  board.onclick = (e) => { const c = (e.target as HTMLElement).closest<HTMLElement>('[data-at]'), f = data.frames?.[at]; if (!c || !f?.ask) return; stop(); const yes = f.ask.some((x: number[]) => x.join() === c.dataset.at); cap.innerHTML = yes ? 'Yes, that is one of the two. Go on to see both.' : 'Not that one. Look at the first row and the first column.'; cap.setAttribute('aria-live', 'polite'); };
  box.addEventListener('keydown', (e) => { if ((e.target as HTMLElement).matches('input') || e.altKey || e.metaKey || e.ctrlKey) return; if (e.key === 'ArrowRight') { go(at + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(at - 1); e.preventDefault(); } });
  addEventListener('algopush:lang', light); addEventListener('algopush:approach', () => { if (timer) { stop(); show(); } });
  box.classList.add('ready'); show();
}
// Wait until the player is close to the screen. If the engine cannot load, show the steps as text instead of dead buttons.
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); const box = e.target as HTMLElement; start(box).catch(() => { box.classList.add('failed'); box.querySelector('details')!.open = true; }); } }), { rootMargin: '400px' });
document.querySelectorAll<HTMLElement>('.player').forEach((b) => io.observe(b));
