# GitHub Pages and Cloudflare compared

Measured on 30 December 2026 from one computer in India. Cloudflare answered from Delhi, GitHub from Mumbai. Both hosts served the same old pages. Phone screen, 10 Mbps, 60 ms delay, slowed processor, analytics and ads blocked. Middle values in milliseconds, round 1 (6 loads) / round 2 (4 loads).

| Page | First byte, GitHub | First byte, Cloudflare | Main content, GitHub | Main content, Cloudflare |
| --- | --- | --- | --- | --- |
| Home | 148 / 134 | 86 / 88 | 1860 / 1596 | 1692 / 1620 |
| Set Matrix Zeroes | 147 / 135 | 93 / 84 | 2000 / 1940 | 1912 / 1908 |
| Two Sum | 144 / 147 | 85 / 93 | 1488 / 1456 | 1392 / 1408 |
| Problem list | 136 / 135 | 92 / 82 | 368 / 364 | 280 / 284 |
| About | 374 / 137 | 82 / 82 | 556 / 332 | 252 / 244 |

Lighthouse 13.9.1, mobile, middle of 3 runs: performance score, main content in seconds, size in KB. Its simulated phone is slower than the test above.

| Page | Old page, GitHub | Old page, Cloudflare | New page, Cloudflare |
| --- | --- | --- | --- |
| Home | 59, 12.1 s, 6593 | 74, 17.1 s, 6595 | 100, 0.9 s, 85 |
| Set Matrix Zeroes | 62, 11.8 s, 2203 | 62, 11.4 s, 2192 | 100, 0.9 s, 102 |
| Two Sum | 58, 8.8 s, 1601 | 58, 8.6 s, 1603 | 100, 0.9 s, 94 |
| Problem list | 96, 1.9 s, 195 | 96, 1.9 s, 194 | 100, 1.1 s, 97 |
| About | 96, 1.8 s, 178 | 96, 1.6 s, 180 | 100, 0.9 s, 85 |

Limits: one place, one network, one day. The Cloudflare copy ran on Cloudflare Pages, because the saved login may not use Workers. Workers was tested only on this computer (356 addresses, all correct), not for speed. The new pages were tested without analytics and ads. The new home page has no city yet.

## After the switch, 31 December 2026

algopush.com has been served by the Cloudflare Worker `algopush` since 11:48 IST. 356 old addresses were checked on the live domain, 0 wrong. Mail records are unchanged and both forms deliver.

The earlier speed comparison used the workers.dev address. The live domain behaves differently: from one Indian connection (Vodafone Idea) it is answered from Singapore, once from Marseille, while pages.dev is answered from Delhi.
Time to first byte of the Two Sum page, 12 requests each, taken in turn:

| Host | Median | Lowest |
| --- | --- | --- |
| Cloudflare, algopush.com | 0.693 s | 0.608 s |
| GitHub Pages, old site | 0.216 s | 0.192 s |
| Cloudflare preview, pages.dev | 0.153 s | 0.128 s |

Lighthouse mobile on the live domain: home 90 to 94 (largest paint 2.7 to 3.2 s), Set Matrix Zeroes 97 to 99. Same files on the preview: home 100. Other networks have not been measured.
Cloudflare also adds its own analytics script (static.cloudflareinsights.com) to pages. The privacy policy does not name it yet.
