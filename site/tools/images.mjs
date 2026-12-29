// Makes small WebP copies of the old summary pictures. The originals keep their addresses.
import sharp from 'sharp'; import { readdirSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
const from = new URL('../../Leetcode/Images/', import.meta.url).pathname, to = new URL('../public/img/problems/', import.meta.url).pathname; mkdirSync(to, { recursive: true });
let a = 0, b = 0; const size = {};
await Promise.all(readdirSync(from).filter((f) => /^\d+\.png$/.test(f)).map(async (f) => { const o = await sharp(from + f).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 78 }).toFile(to + f.replace('.png', '.webp')); size[f.replace('.png', '')] = [o.width, o.height]; a += statSync(from + f).size; b += o.size; }));
writeFileSync(new URL('../src/content/pictures.json', import.meta.url), JSON.stringify(size) + '\n'); console.log(Object.keys(size).length, 'pictures', (a / 1e6).toFixed(1), 'MB to', (b / 1e6).toFixed(1), 'MB');
