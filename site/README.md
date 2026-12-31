# Algopush 2.0

Static site made with Astro. The files of the old site in the folder above are still needed: the build copies the old pictures and scripts from there.

Pushing to `main` builds, tests and publishes the site on GitHub Pages (`.github/workflows/deploy.yml`). The two forms run on Cloudflare at forms.algopush.com (`worker/`, `npx wrangler deploy`).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload |
| `npm run build` | Full build: pages, PDFs, old files, robots.txt |
| `npm run build:fast` | The same without PDFs |
| `npm run preview` | Serves the built site at http://localhost:4321 |
| `npm test` | Import check, links and metadata, Chrome at five widths |
| `npm run test:browsers` | Firefox and WebKit (the engine of Safari) |
| `python3 tools/codetest/73.py` | Runs every solution of problem 73 |
| `npm run traces` | Rebuilds the step players from their algorithms |

## Where things are

- `src/content/problems/<slug>/index.md`: text and facts of one problem. `code/` holds its solutions, `player.json` its animation. The build stops when a required field is missing.
- `src/pages/Leetcode/[slug].astro`: the one template for all problems.
- `src/scripts/engines/`: drawing engines of the step player (`grid`, `table`).
- `src/styles/`: shared design (`global.css`) and problem pages (`problem.css`).
- `reports/import.md`: old page against new page, for every problem.

`tools/import_legacy.py` made the first copy of the content. Do not run it again: it would overwrite later edits.

Analytics, ads and search indexing are on only when `PUBLIC_SITE_ENV=production`.

## The city on the home page

- `src/lib/city.ts` lists the 11 buildings. Counts come from the problems, so new problems add floors.
- `src/scripts/city/` draws and moves the city. `src/scripts/home.ts` handles search, the building card and the buttons.
- `public/img/city*.webp` is the first picture, shown until the city starts. After changing the city, build, run `node tools/city/poster.mjs`, then build again.
- `node tools/city/look.mjs <folder>` saves screenshots of the main states.
