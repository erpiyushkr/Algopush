# Algopush 2.0

Static site made with Astro. The old site in the folder above stays untouched and live until launch.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload |
| `npm run build` | Full build: pages, PDFs, old files, host rules |
| `npm run build:fast` | The same without PDFs |
| `npm run preview` | Serves the built site at http://localhost:4321 |
| `npm test` | Import check, links and metadata, Chrome at five widths |
| `node tools/check-seo.mjs` | Titles, descriptions, dates and structured data on the live site |
| `node tools/indexnow.mjs` | Sends all live addresses to Bing and Yandex after a deploy |
| `npm run test:browsers` | Firefox and WebKit (the engine of Safari) |
| `python3 tools/codetest/73.py` | Runs every solution of problem 73 |
| `npm run traces` | Rebuilds the step players from their algorithms |

## Where things are

- `src/content/problems/<slug>/index.md`: text and facts of one problem. `code/` holds its solutions, `player.json` its animation. The build stops when a required field is missing.
- `src/pages/Leetcode/[slug].astro`: the one template for all problems.
- `src/content/articles/<slug>/`: one explained topic, with the same parts. `src/layouts/Topic.astro` is its template. Animations: `node tools/traces/articles.mjs`. Pictures: `node tools/images.mjs articles`. Tests of the code: `tools/codetest/articles/`.
- `src/pages/feed.xml.ts`: RSS feed of the newest pages.
- `src/scripts/engines/`: drawing engines of the step player (`grid`, `table`).
- `src/styles/`: shared design (`global.css`) and problem pages (`problem.css`).
- `reports/import.md`: old page against new page, for every problem.

`tools/import_legacy.py` made the first copy of the content. Do not run it again: it would overwrite later edits.

Analytics, ads and search indexing are on only when `PUBLIC_SITE_ENV=production`.

## The city on the home page

- `src/lib/city.ts` lists the 11 buildings. The heights come from the problems, so new problems add floors. The site never shows how many problems it has (owner decision, 31 December 2026).
- `src/scripts/city/` draws and moves the city. `src/scripts/home.ts` handles search, the building card and the buttons.
- `public/img/city*.webp` is the first picture, shown until the city starts. After changing the city, build, run `node tools/city/poster.mjs`, then build again.
- `node tools/city/look.mjs <folder>` saves screenshots of the main states.
