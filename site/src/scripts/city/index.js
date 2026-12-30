// @ts-nocheck
// Runs the city: camera, pointer, tags, day and night. Rests when the city is off screen or the tab is hidden.
import { E3 } from './engine.js'; import { makeScene } from './scene.js';
const DAY = { sunC: [1.05, 0.9, 0.74], sky: [0.6, 0.72, 0.86], ground: [0.5, 0.42, 0.38] }, NIGHT = { sunC: [0.24, 0.3, 0.46], sky: [0.26, 0.34, 0.52], ground: [0.16, 0.18, 0.3] };
export function startCity(cv, list, tags, on = {}) {
  const wide = () => matchMedia('(min-width:1101px)').matches, o = { size: 20, sun: [-0.62, 1, 0.5], shadow: wide() ? 2048 : 1024, keep: on.keep, ...DAY }, G = E3(cv, o); if (!G) return null;
  const mq = matchMedia('(prefers-reduced-motion: reduce)'), { st, draw } = makeScene(list), s = { sel: -1, hov: -1, night: 0, turn: -1, calm: false, dt: 0.016 };
  s.ease = (a, b, dt, k = 5) => (s.calm ? b : a + (b - a) * (1 - Math.exp(-k * dt)));
  let yaw = on.yaw ?? 0.62, pitch = 0.56, vy = 0, want = 0, paused = false, seen = true, dead = false, need = 3, raf = 0, last = 0, down = null, fly = false, tg = [0, 1.7, 0], ds = 62, scale = 1, slow = 0, fast = 0, W = false, ly = [];
  const size = () => { W = wide(); const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, W ? 1.75 : 2) * scale; if (w && h) { G.W = w; G.H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); } need = 3; };
  const ro = new ResizeObserver(size); ro.observe(cv); size(); const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; }); io.observe(cv);
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  // The building under the pointer: the one whose middle line is closest on the screen
  const pick = (x, y) => { let b = 1e9, k = -1; st.forEach((v, i) => { for (let f = 0; f <= v.h; f += 0.7) { const q = G.at([v.p[0], f, v.p[1]]), d = Math.hypot(q.x - x, q.y - y), lim = G.H * 2.6 / q.d; if (d < lim && d * 4 + q.d < b) { b = d * 4 + q.d; k = i; } } }); return k; };
  const L = [[cv, 'pointerdown', (e) => { down = [e.clientX, e.clientY, 0]; vy = 0; }], [window, 'pointermove', (e) => { if (!down) { if (e.pointerType === 'mouse' && e.target === cv) { const k = pick(...pos(e)); if (k !== s.hov) { s.hov = k; cv.style.cursor = k < 0 ? 'grab' : 'pointer'; need = 3; } } else if (s.hov >= 0 && !e.target.closest?.('.pin')) { s.hov = -1; need = 3; } return; }
    const dx = e.clientX - down[0], dy = e.clientY - down[1]; down[2] += Math.abs(dx) + Math.abs(dy); down[0] = e.clientX; down[1] = e.clientY; if (down[2] < 5) return; fly = false; yaw -= dx * 0.006; vy = -dx * 0.006; if (e.pointerType === 'mouse') pitch = Math.max(0.22, Math.min(1.05, pitch + dy * 0.004)); need = 3; }],
    [window, 'pointerup', (e) => { if (down && down[2] < 6 && e.target === cv) { const k = pick(...pos(e)); if (k >= 0) on.pick?.(k); } down = null; }], [window, 'pointercancel', () => { down = null; }], [cv, 'webglcontextlost', () => { dead = true; stop(); on.lost?.(); }], [mq, 'change', () => { need = 3; }]];
  for (const [t, k, f] of L) t.addEventListener(k, f);
  let drawn = 0;
  function frame(dt) { drawn++;
    s.calm = mq.matches; s.dt = dt; const run = !s.calm && !paused; if (run) { G.t += dt; if (s.sel < 0 && s.hov < 0 && !down) yaw += dt * 0.05; }
    s.turn = run && s.sel < 0 && G.t % 7 > 3.4 ? Math.floor(G.t / 7) * 4 % st.length : -1;
    if (!down) { yaw += vy; vy *= 0.94; if (Math.abs(vy) < 1e-4) vy = 0; }
    s.night = s.ease(s.night, want, dt, 2.4); for (const k in DAY) o[k] = DAY[k].map((v, i) => v + (NIGHT[k][i] - v) * s.night);
    const b = st[s.sel]; if (b && fly) { let d = Math.atan2(b.p[0], b.p[1]) + 0.3 - yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); s.turned = s.calm ? 0 : Math.abs(d); yaw += d * (s.calm ? 1 : 1 - Math.exp(-3 * dt)); pitch = s.ease(pitch, 0.46, dt, 3); }
    const goal = s.goal = b ? [b.p[0] * 0.9, b.h * 0.5 + 0.6, b.p[1] * 0.9] : [0, 1.7, 0]; tg = tg.map((v, i) => s.ease(v, goal[i], dt, 3)); ds = s.ease(ds, b ? 36 : W ? 62 : 66, dt, 2.4);
    s.move = Math.abs(ds - (b ? 36 : W ? 62 : 66)) > 0.05 || tg.some((v, i) => Math.abs(v - goal[i]) > 0.01) || (fly && s.turned > 0.004); G.begin(); G.cam([tg[0] + ds * Math.cos(pitch) * Math.sin(yaw), tg[1] + ds * Math.sin(pitch), tg[2] + ds * Math.cos(pitch) * Math.cos(yaw)], tg, 27, W && !on.keep ? 0.36 : 0, -0.02); draw(G, s); G.end(); place(dt);
  }
  // Tags move apart so that no name covers another
  function place(dt) {
    const put = [], l = st.map((v, k) => { const e = tags[k], show = s.sel >= 0 ? k === s.sel : k === s.hov || (W ? true : ['hash', 'bits', 'window', 'library'].includes(v.id)); if (e && !show) { e.style.visibility = 'hidden'; ly[k] = undefined; } return { k, e, show, q: G.at(v.top) }; }).filter((v) => v.e && v.show).sort((a, b) => b.q.y - a.q.y);
    for (const { k, e, q } of l) { const w = e.offsetWidth / 2 + 4, h = e.offsetHeight + 5, x = Math.max(w + 2, Math.min(G.W - w - 2, q.x)); let y = q.y; for (let i = 0; i < 12; i++) { const c = put.find((p) => Math.abs(p.x - x) < p.w + w && Math.abs(p.y - y) < h); if (!c) break; y = c.y - h - 0.5; } put.push({ x, y, w }); ly[k] = ly[k] === undefined ? y : s.ease(ly[k], y, dt, 9); e.style.transform = `translate(${x.toFixed(1)}px,${Math.max(26, ly[k]).toFixed(1)}px) translate(-50%,-50%)`; e.style.visibility = 'visible'; e.style.zIndex = String(k === s.hov ? 200 : 100 - Math.round(Math.min(q.d, 90))); }
  }
  const still = () => (mq.matches || paused) && !down && !vy;
  function loop(now) {
    if (dead) return; raf = requestAnimationFrame(loop); if (!seen || document.hidden) { last = now; return; }
    const gap = now - last; if (still()) { const moving = s.move || Math.abs(s.night - want) > 0.005 || s.sel !== still.sel || st.some((v, i) => v.rise < 1 || Math.abs(v.on - (i === s.sel ? 1 : 0)) > 0.01); if (!moving && need <= 0) { last = now; return; } need--; still.sel = s.sel; }
    last = now; frame(Math.min(0.05, gap / 1000 || 0.016));
    // Too slow for this device: fewer pixels first, then a calm city
    if (gap > 45 && gap < 400) slow++; else fast++; if (slow + fast > 90) { if (slow > 54) { if (scale > 0.55) { scale *= 0.72; size(); } else if (!paused) { api.pause(true); on.pause?.(true); } } slow = fast = 0; }
  }
  const stop = () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); for (const [t, k, f] of L) t.removeEventListener(k, f); };
  const api = { select(k) { s.sel = k; fly = k >= 0; vy = 0; need = 3; still.sel = -2; }, hover(k) { s.hov = k; need = 3; }, night(v) { want = v ? 1 : 0; need = 3; }, pause(v) { paused = v; need = 3; }, stop, step: frame, frames: () => drawn, state: s };
  if (!on.keep) raf = requestAnimationFrame((n) => { last = n; frame(0.016); on.ready?.(); raf = requestAnimationFrame(loop); });
  return api;
}
