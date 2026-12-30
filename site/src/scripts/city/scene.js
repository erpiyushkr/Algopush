// @ts-nocheck
// What stands in Algo City. One floor is one solution; every building shows how its idea works.
const S = 5.6, NAVY = '#102b41';
// Plot of each building: column 0 to 3, row 0 to 2. The logo has the plot at column 1, row 1.
const PLOT = { greedy: [0, 0], hash: [1, 0], dp: [2, 0], bits: [3, 0], window: [0, 1], graph: [2, 1], prefix: [3, 1], binary: [0, 2], library: [1, 2], matrix: [2, 2], academy: [3, 2] };
export const spot = (id) => [(PLOT[id][0] - 1.5) * S, (PLOT[id][1] - 1) * S];
const H = 0.27;
export function makeScene(list) {
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const roomy = ['hash', 'greedy', 'window', 'dp', 'binary'];
  const small = {}; for (const id of [...Object.keys(PLOT), 'logo']) small[id] = [[-1.75, -1.75], [1.75, -1.75], [-1.75, 1.75], [1.75, 1.75]].map(([x, z], i) => [roomy.includes(id) ? x : x * 1.17, roomy.includes(id) ? z : z * 1.17, 0.5 + rnd() * rnd() * (roomy.includes(id) ? 2.4 : 0.5), roomy.includes(id) ? rnd() : i % 2 ? 0.1 : 0.2 + rnd() * 0.04]);
  const st = list.map((b) => ({ ...b, on: 0, hov: 0, rise: 1, p: spot(b.id), top: [0, 0, 0], h: 4 }));
  function draw(G, s) {
    const t = G.t, { dt, ease, night: N, sel, hov, turn } = s, mix = G.mix;
    const glow = (c, k = 1) => mix(c, '#ffd587', N * k);
    // Ground, water edge and streets
    G.box(0, -0.7, 0, 24.4, 1, 18.8, mix('#f7fbfd', '#6f93b5', N), { r: 0.5, g: 0.4 }); G.box(0, -1.9, 0, 21, 1.7, 15.6, '#8ec9ec', { r: 0.7 }); G.box(0, -3.3, 0, 15.5, 1.8, 11, '#3d8dbf', { r: 0.8 }); G.box(0, -4.7, 0, 9, 1.6, 6, '#196391', { r: 0.7 });
    G.oval(0, -3.1, 0, 20, 15, 0.1, '#ffb27a', { e: 0.7 }); G.oval(0, -4.6, 0, 13, 9.6, 0.09, '#ffb27a', { e: 0.7 });
    const road = mix('#a9c4d6', '#1f374d', N), dash = mix('#ffffff', '#ffe3a8', N);
    for (const x of [-S, 0, S]) { G.box(x, -0.2, 0, 0.8, 0.09, 18.2, road, { r: 0.02, g: 0 }); for (let i = 0; i < 9; i++) G.box(x, -0.15, i * 2 - 8, 0.06, 0.03, 0.7, dash, { r: 0, g: 0, e: N * 0.6 }); }
    for (const z of [-S / 2, S / 2]) { G.box(0, -0.2, z, 23.8, 0.088, 0.8, road, { r: 0.02, g: 0 }); for (let i = 0; i < 12; i++) G.box(i * 2 - 11, -0.15, z, 0.7, 0.03, 0.06, dash, { r: 0, g: 0, e: N * 0.6 }); }
    // Lamps at the crossings
    for (const x of [-S, 0, S]) for (const z of [-S / 2, S / 2]) { G.box(x + 0.52, 0.25, z + 0.52, 0.05, 0.9, 0.05, '#7f9bb0', { g: 0 }); G.ball(x + 0.52, 0.76, z + 0.52, 0.17, mix('#ffffff', '#ffd98a', N), { e: 0.25 + N * 0.75 }); }
    const plot = (x, z, id, c) => {
      G.box(x, -0.08, z, 4.7, 0.34, 4.7, mix('#e6f1f8', '#56779a', N), { r: 0.12, g: 0.3 });
      for (const [bx, bz, bh, br] of small[id]) { if (br < 0.25) { G.box(x + bx, 0.25, z + bz, 0.12, 0.5, 0.12, '#a98263', { g: 0 }); const w = Math.sin(t * 1.1 + bx * 3 + x) * 0.03; G.ball(x + bx + w, 0.72, z + bz, 0.78, '#7ed0a0', { g: 0.05 }); G.ball(x + bx + 0.16 + w, 0.98, z + bz + 0.08, 0.5, '#97dcb2', { g: 0.05 }); continue; }
        const w = 0.72 + br * 0.3; G.box(x + bx, 0.09 + bh / 2, z + bz, w, bh, w, mix(br > 0.55 ? '#ffffff' : '#d3e8f5', '#6d8cab', N), { r: 0.07, g: 0.35 }); if (N > 0.02) for (let q = 0.45; q < bh; q += 0.45) G.box(x + bx, 0.09 + q, z + bz, w + 0.02, 0.1, w * 0.55, '#ffd587', { e: N, a: 1, r: 0, g: 0 }); if (br > 0.6) G.box(x + bx, 0.13 + bh, z + bz, w * 0.6, 0.12, w * 0.6, c, { g: 0.3 }); }
    };
    // The logo plaza
    { const [x, z] = [-S / 2, 0], q = t * 0.4, bob = Math.sin(t * 1.2) * 0.12; plot(x, z, 'logo', '#ff9d5c'); G.disc(x, 0.2, z, 3.6, 0.3, mix('#ffffff', '#a9c1d6', N)); G.ring(x, 0.42, z, 3, 0.07, '#ffb27a', { e: 0.8 }); G.box(x, 1.1 + bob, z, 2.3, 0.55, 0.9, NAVY, { ry: q, g: 0.9 }); G.box(x, 2.0 + bob, z, 2.3, 0.55, 0.9, '#1f7ab3', { ry: q, g: 0.9, e: N * 0.5 }); G.box(x, 2.9 + bob, z, 1.5, 0.55, 0.9, '#ff9d5c', { ry: q, g: 0.9, e: N * 0.5 }); }
    for (const b of st) {
      const i = st.indexOf(b), on = i === sel, [x, z] = b.p, c = b.color, n = b.count; b.on = ease(b.on, on ? 1 : 0, dt, 4); b.hov = ease(b.hov, i === hov ? 1 : 0, dt, 9);
      if (on && !b.was && !s.calm) b.rise = 0; b.was = on; b.rise = s.calm ? 1 : Math.min(1, b.rise + dt / 1.5);
      const lit = Math.max(b.on, b.hov), h = H + b.on * 0.04, wave = on || i === turn; plot(x, z, b.id, c);
      if (lit > 0.02) G.box(x, -0.02, z, 4.7 + lit * 0.24, 0.3, 4.7 + lit * 0.24, c, { r: 0.12, e: 0.35 * lit });
      // A stack of floors. New floors drop in one after another when a building is chosen.
      const floors = (px, pz, count, w, d, base = 0, from = 0, total = count, shade = 0.08) => {
        const k = b.rise >= 1 ? 1e9 : b.rise * (total + 7), seen = Math.max(0, Math.min(count, Math.floor(k - from)));
        if (seen) G.box(px, base + 0.1 + seen * h / 2, pz, w - 0.38, seen * h, d - 0.38, glow(mix(c, NAVY, 0.3)), { g: 0.9, r: 0.1, e: N * 0.85 });
        for (let f = 0; f < count; f++) { const age = k - from - f; if (age <= 0) break; const drop = age < 6 ? Math.pow(1 - age / 6, 2) * 2.4 : 0, wv = wave && !s.calm ? Math.max(0, Math.sin(t * 3 - (f + from) * 0.35)) : 0; G.box(px, base + 0.2 + f * h + drop, pz, w + wv * 0.16, 0.17, d + wv * 0.16, mix(c, '#ffffff', (f + from) % 5 === 4 ? 0.55 : shade), { r: 0.07, g: 0.7, e: wv * 0.5 + b.hov * 0.12 }); }
        return base + 0.2 + count * h;
      };
      const roof = (px, y, pz, d = 1.3) => { G.disc(px, y + 0.05, pz, d, 0.16, mix('#ffffff', '#b9cde0', N)); G.box(px, y + 0.5, pz, 0.06, 0.8, 0.06, '#ffffff'); G.ball(px, y + 0.98, pz, 0.22, '#ff8a4c', { e: 0.8 }); };
      let top = 2;
      if (b.id === 'hash') { // Buckets: equal groups with a white band between them
        top = floors(x, z, n, 2.15, 2.15); for (let f = 5; f < n; f += 5) for (const q of [-1, 1]) if (b.rise >= 1) { G.box(x + q * 1.12, 0.2 + f * h - h * 1.5, z, 0.09, h * 2, 1.5, '#ffffff', { g: 0.4 }); } roof(x, top, z);
      } else if (b.id === 'greedy') { // Straight up, each part a little slimmer, never back down
        const a = Math.ceil(n * 0.5), m = Math.ceil(n * 0.3); top = floors(x, z, a, 2.3, 2.3, 0, 0, n); top = floors(x, z, m, 1.85, 1.85, top - 0.2, a, n); top = floors(x, z, n - a - m, 1.35, 1.35, top - 0.2, a + m, n); G.box(x, top + 0.7, z, 0.1, 1.4, 0.1, '#ffffff'); G.ball(x, top + 1.45, z, 0.26, '#ff8a4c', { e: 0.8 }); top += 0.5;
      } else if (b.id === 'window') { // A white frame slides up and down over three floors
        top = floors(x, z, n, 2.2, 2.2); const y = 0.2 + h + (Math.sin(t * 0.8) * 0.5 + 0.5) * (n - 3) * h; for (const q of [-0.3, 2.6]) { const yy = y + q * h; for (const e of [-1, 1]) { G.box(x, yy, z + e * 1.32, 2.76, 0.12, 0.12, '#ffffff', { e: 0.45 }); G.box(x + e * 1.32, yy, z, 0.12, 0.12, 2.76, '#ffffff', { e: 0.45 }); } } for (const e of [-1, 1]) for (const f of [-1, 1]) G.box(x + e * 1.32, y + 1.15 * h, z + f * 1.32, 0.12, 2.9 * h, 0.12, '#ffffff', { e: 0.45 }); roof(x, top, z);
      } else if (b.id === 'dp') { // Every block rests on the finished one below
        let done = 0, y = 0; for (let k = 0; done < n; k++) { const m = Math.min(3, n - done); y = floors(x, z, m, 2.7 - k * 0.3, 2.7 - k * 0.3, y, done, n, 0.05 + k * 0.06); G.box(x, y - 0.06, z, 2.82 - k * 0.3, 0.1, 2.82 - k * 0.3, '#ffffff', { r: 0.05, g: 0.4 }); y -= 0.1; done += m; } top = y + 0.1; roof(x, top, z, 0.9);
      } else if (b.id === 'bits') { // Twin towers with panels that are on or off
        const a = Math.ceil(n / 2), y1 = floors(x - 0.95, z - 0.55, a, 1.45, 1.6, 0, 0, a), y2 = floors(x + 0.95, z + 0.55, n - a, 1.45, 1.6, 0, 0, a); top = Math.max(y1, y2); if (b.rise >= 1) for (let k = 0; k < 6; k++) for (const [px, pz, sg] of [[x - 0.95, z - 0.55, 1], [x + 0.95, z + 0.55, 1]]) { const bit = ((Math.floor(t * 0.8) + (px > x ? 21 : 0)) >> k) & 1; G.box(px, 0.9 + k * 1.05, pz + 0.84 * sg, 0.7, 0.5, 0.07, bit ? '#ffffff' : '#1d5c66', { r: 0.05, e: bit ? 0.75 : 0 }); } roof(x - 0.95, y1, z - 0.55, 0.9); roof(x + 0.95, y2, z + 0.55, 0.9);
      } else if (b.id === 'graph') { // Towers are points, bridges are links
        const parts = [[-1.2, -1.1, 0.42], [1.25, -0.7, 0.34], [0.1, 1.25, 0.24]], hs = []; let from = 0; parts.forEach(([a, d, k], j) => { const m = j === 2 ? n - from : Math.round(n * k); hs.push([x + a, floors(x + a, z + d, m, 1.3, 1.3, 0, from, n), z + d]); from += m; });
        for (const [px, py, pz] of hs) { G.box(px, py + 0.3, pz, 0.1, 0.7, 0.1, '#ffffff'); G.ball(px, py + 0.85, pz, 0.62, mix(c, '#ffffff', 0.25), { g: 0.9, e: 0.2 + N * 0.5 }); }
        [[0, 1], [1, 2], [2, 0]].forEach(([a, d], j) => { const p = hs[a], q = hs[d], v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...v), zz = v.map((e) => e / l), xx = G.norm(G.cross([0, 1, 0], zz)), yy = G.cross(zz, xx); G.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 0.85, (p[2] + q[2]) / 2, 0.1, 0.1, l, '#ffffff', { e: 0.2, m: [xx[0], yy[0], zz[0], xx[1], yy[1], zz[1], xx[2], yy[2], zz[2]] }); const u = (t * 0.35 + j / 3) % 1; G.ball(p[0] + v[0] * u, p[1] + 0.85 + v[1] * u, p[2] + v[2] * u, 0.26, '#ff8a4c', { e: 0.9 }); });
        top = Math.max(...hs.map((q) => q[1])) + 0.6;
      } else if (b.id === 'prefix') { // Each terrace adds to the last
        let sum = 0; const parts = [1, 2, 3, 4], k = n / 10; let done = 0; parts.forEach((q, j) => { const m = j === 3 ? n - done : Math.round(q * k); done += m; sum = done; const y = floors(x - 1.42 + j * 0.95, z, sum, 0.93, 2.5, 0, 0, n); G.box(x - 1.42 + j * 0.95, y - 0.02, z, 0.8, 0.1, 2.3, '#8fdcae', { g: 0.05, r: 0.04 }); G.ball(x - 1.42 + j * 0.95, y + 0.18, z + 0.7, 0.42, '#7ed0a0', { g: 0 }); if (j === 3) top = y; });
      } else if (b.id === 'binary') { // Each part is half as wide as the last
        const w = [3.1, 2.2, 1.5, 0.95]; let y = 0; for (let f = 0; f < 4; f++) { const hh = 1.0, k = Math.min(1, Math.max(0, b.rise * 5 - f)), d = (1 - k) * 2; if (!k) break; const hot = Math.floor(t * 1.1) % 4 === f && !s.calm; G.box(x, 0.12 + y + hh / 2 + d, z, w[f], hh - 0.1, w[f], glow(mix(c, NAVY, 0.12), 0.45), { r: 0.12, g: 0.8, e: (hot ? 0.35 : 0) + N * 0.4 }); G.box(x, 0.12 + y + hh + d, z, w[f] + 0.16, 0.13, w[f] + 0.16, mix(c, '#ffffff', 0.6), { r: 0.06 }); y += hh; } top = y + 0.1; roof(x, top, z, 0.6);
      } else if (b.id === 'library') { // Low and open, with a shelf of books on the roof
        G.box(x, 0.2, z, 3.9, 0.24, 3.1, '#ffffff', { g: 0.3 }); G.box(x, 1.0, z - 0.1, 3.3, 1.5, 2.3, glow(mix(c, NAVY, 0.15)), { g: 0.9, e: N * 0.8 }); for (let k = 0; k < 6; k++) G.disc(x - 1.6 + k * 0.64, 1.0, z + 1.25, 0.22, 1.5, '#ffffff', { g: 0.3 }); G.box(x, 1.86, z, 4.0, 0.26, 3.2, mix('#ffffff', '#b9cde0', N), { r: 0.08 });
        const cs = ['#ff9d5c', '#1f7ab3', '#ffce45', '#5fcf90', '#ab95f5', '#ff8468', '#54cfcc', '#102b41', '#ff8fb0']; for (let k = 0; k < 9; k++) { const up = wave && !s.calm ? Math.max(0, Math.sin(t * 3 - k * 0.7)) * 0.35 : 0, hh = 1.05 + (k * 7 % 4) * 0.13, kk = Math.min(1, Math.max(0, b.rise * 10 - k)); if (kk) G.box(x - 1.44 + k * 0.36, 2 + hh / 2 + up + (1 - kk) * 2, z, 0.31, hh, 1.5, cs[k], { r: 0.05, g: 0.6, e: N * 0.35 }); } top = 3.2;
      } else if (b.id === 'matrix') { // Rooms in rows and columns; one row and one column light up
        const hh = n * h; G.box(x, 0.18, z, 3.7, 0.2, 3.7, '#ffffff', { g: 0.3 }); const a = Math.floor(t * 0.55) % 3, d = Math.floor(t * 0.55 / 3 + 1) % 3; for (let k = 0; k < 9; k++) { const cx = k % 3, cz = Math.floor(k / 3), hit = !s.calm && (cx === a || cz === d), px = x + (cx - 1) * 1.16, pz = z + (cz - 1) * 1.16, kk = Math.min(1, Math.max(0, b.rise * 10 - k)); if (!kk) continue; const y = 0.28 + hh / 2 + (1 - kk) * 2; G.box(px, y, pz, 1.0, hh, 1.0, glow(mix(c, hit ? '#ffffff' : NAVY, hit ? 0.3 : 0.1), hit ? 0 : 0.35), { r: 0.1, g: 0.7, e: (hit ? 0.35 : 0) + N * 0.35 }); G.box(px, y + hh / 2 + 0.03, pz, 0.8, 0.08, 0.8, hit ? '#ffce45' : mix(c, '#ffffff', 0.45), { r: 0.03, e: hit ? 0.5 : 0 }); } top = 0.3 + hh;
      } else { // Academy: classrooms around a terrace, one for each guide
        G.disc(x, 0.16, z + 0.2, 4, 0.18, '#ffffff', { g: 0.3 }); const m = Math.min(6, Math.max(3, n)); for (let k = 0; k < m; k++) { const a = Math.PI * (0.75 + 1.5 * k / (m - 1)) - Math.PI / 2, px = x + Math.sin(a) * 1.25, pz = z + 0.2 - Math.cos(a) * 1.25, hh = 1 + k * 0.45, kk = Math.min(1, Math.max(0, b.rise * 4 - k)); if (!kk) continue; const y = 0.25 + (1 - kk) * 2; G.box(px, y + hh / 2, pz, 1.2, hh, 1.2, glow(mix(c, '#ffffff', 0.25), 0.4), { r: 0.1, g: 0.6, e: N * 0.45 }); G.box(px, y + hh + 0.08, pz, 1.4, 0.16, 1.4, '#ffffff', { r: 0.07 }); top = y + hh; }
        const bob = Math.sin(t * 1.4) * 0.07; G.box(x, 1.05 + bob, z + 0.2, 0.7, 0.24, 0.7, NAVY, { g: 0.4 }); G.box(x, 1.22 + bob, z + 0.2, 1.35, 0.08, 1.35, NAVY, { ry: 0.78, g: 0.5 }); G.ball(x + 0.62, 1.02 + bob, z + 0.2, 0.18, '#ffce45', { e: 0.6 });
      }
      if (b.on > 0.02) G.ring(x, 0.3 + ((t * 0.8) % 1) * Math.max(2, top - 0.2), z, 4.1 * b.on, 0.05, c, { e: 1 });
      b.h = top; b.top = [x, top + 1.35, z];
    }
    // Cars keep to their side of each street
    for (let i = 0; i < 26; i++) { const v = i & 1, l = v ? [-S, 0, S][(i >> 1) % 3] : [-S / 2, S / 2][(i >> 1) % 2], d = i % 8 < 4 ? 1 : -1, len = v ? 18 : 23.6, u = ((t * (0.9 + (i % 5) * 0.17) + i * 3.7) % len) - len / 2, q = l + d * 0.2 * (v ? 1 : -1), cx = v ? q : u * d, cz = v ? u * d : q, k = Math.min(1, (len / 2 - Math.abs(u)) * 2); if (k < 0.1) continue; G.box(cx, -0.06, cz, (v ? 0.24 : 0.54) * k, 0.18, (v ? 0.54 : 0.24) * k, ['#ff9d5c', '#ffffff', '#1f7ab3', NAVY][i % 4], { r: 0.08, g: 0.8 }); if (N > 0.1) G.ball(cx + (v ? 0 : d * 0.3), -0.05, cz + (v ? d * 0.3 : 0), 0.12, '#fff2c4', { e: 1 }); }
    // Railway around the city
    const A = 14.3, C = 11.2; G.oval(0, 4.6, 0, A * 2, C * 2, 0.06, mix('#ffffff', '#c9dcec', N), { g: 0.8 });
    for (let i = 0; i < 9; i++) { const tr = Math.floor(i / 3), a = t * 0.17 + tr * 2.094 - (i % 3) * 0.072, px = Math.cos(a) * A, pz = Math.sin(a) * C; G.box(px, 4.74, pz, 0.36, 0.4, 0.9, ['#ff9d5c', '#1f7ab3', '#ffffff'][tr], { ry: -Math.atan2(Math.sin(a) * A, Math.cos(a) * C), r: 0.15, g: 0.9, e: N * 0.35 }); }
    if (sel < 0) for (const [cx, cy, cz, k] of [[-17, 7.4, -5, 1.1], [9, 10.5, -13, 1.3], [15.5, 0.6, 10, 0.9]]) for (const [a, b, d] of [[0, 0, 2.2], [1.3, -0.15, 1.7], [-1.3, -0.2, 1.5], [0.4, 0.5, 1.6]]) G.ball(cx + a * k + Math.sin(t * 0.15 + cx) * 1.2, cy + b * k, cz, d * k, mix('#ffffff', '#6f8fb0', N), { g: 0, e: 0.35 * (1 - N) });
  }
  return { st, draw };
}
