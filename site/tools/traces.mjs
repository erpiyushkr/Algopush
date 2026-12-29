// Turns every trace.mjs into the player.json its page uses.
import { readdirSync, existsSync, writeFileSync } from 'node:fs';
const root = new URL('../src/content/problems/', import.meta.url);
for (const d of readdirSync(root)) if (existsSync(new URL(d + '/trace.mjs', root))) { const p = (await import(new URL(d + '/trace.mjs', root))).default(); writeFileSync(new URL(d + '/player.json', root), JSON.stringify(p) + '\n'); console.log(d, p.approaches.map((a) => a.frames.length + ' steps').join(', ')); }
