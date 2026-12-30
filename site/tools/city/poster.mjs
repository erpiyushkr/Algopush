// Draws the first picture of the city (public/img/city*.webp) with the same code that moves it.
import { chromium } from 'playwright-core'; import { build } from 'vite'; import sharp from 'sharp'; import { readFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname, html = readFileSync(root + 'dist/index.html', 'utf8'), data = /id="citydata">(.*?)<\/script>/s.exec(html)[1];
const r = await build({ root, configFile: false, logLevel: 'error', publicDir: false, build: { write: false, lib: { entry: root + 'src/scripts/city/index.js', name: 'City', formats: ['iife'] } } }), code = r[0].output[0].code;
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, w, h, vw, max] of [['city', 1500, 1000, 1500, 1500], ['city-phone', 620, 620, 620, 900]]) { const p = await b.newPage({ viewport: { width: vw, height: h }, deviceScaleFactor: 1.5 }); await p.setContent(`<style>*{margin:0}body{background:transparent}canvas{width:${w}px;height:${h}px;display:block}</style><canvas></canvas>`); await p.addScriptTag({ content: code });
  await p.evaluate((d) => { const c = City.startCity(document.querySelector('canvas'), d, [], { keep: true }); for (let i = 0; i < 3; i++) c.step(0.001); }, JSON.parse(data)); const o = await sharp(await p.locator('canvas').screenshot({ omitBackground: true })).resize(max).webp({ quality: 72, alphaQuality: 80 }).toFile(`${root}public/img/${name}.webp`); console.log(name, o.width, o.height, (o.size / 1024).toFixed(0) + ' KB'); await p.close(); }
await b.close();
