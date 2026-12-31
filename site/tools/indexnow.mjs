// Tells Bing, Yandex and the other IndexNow search engines about every address in the live sitemap. Run it after a deploy.
// The key is public by design: it only proves that whoever sends the list can also put files on algopush.com.
import { readdirSync } from 'node:fs';
const key = readdirSync(new URL('../public/', import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32), site = 'https://algopush.com';
const live = await (await fetch(`${site}/${key}.txt`)).text(); if (live.trim() !== key) throw new Error('the key file is not live yet');
const urlList = [...(await (await fetch(site + '/sitemap.xml')).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const host of ['www.bing.com', 'yandex.com']) { const r = await fetch(`https://${host}/indexnow`, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'algopush.com', key, keyLocation: `${site}/${key}.txt`, urlList }) }); console.log(host, r.status, (await r.text()).slice(0, 200), urlList.length, 'addresses'); }
