// Writes player.json for the older problems: node tools/traces/write.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'; import a from './older-a.mjs'; import b from './older-b.mjs'; import c from './contest-dec.mjs'; import d from './contest-dec-2.mjs'; import e from './contest-jan.mjs';
const root = new URL('../../src/content/problems/', import.meta.url).pathname, all = { ...a, ...b, ...c, ...d, ...e }; let n = 0, bad = 0;
for (const d of readdirSync(root)) { const id = d.split('-')[0]; if (!all[id]) continue;
  try { const p = all[id](), f = root + d + '/index.md', t = readFileSync(f, 'utf8'), name = /^name: "?(.*?)"?$/m.exec(t)[1];
    for (const s of p.steps) if (/undefined|NaN|null/.test(s)) throw new Error(s);
    writeFileSync(root + d + '/player.json', JSON.stringify({ engine: 'table', label: `Worked example for ${name}. ` + p.rows.map((r) => `${r.label.trim()}: ${r.cells.map((c) => c.v).join(', ')}`).join('; '), ...p }) + '\n'); if (!/^player:/m.test(t)) writeFileSync(f, t.replace(/^recommended: .*$/m, (m) => m + '\nplayer: "table"')); n++; } catch (e) { bad++; console.log(id, e.message ?? e); } }
console.log(n, 'lessons written,', bad, 'wrong,', Object.keys(all).length, 'known');
