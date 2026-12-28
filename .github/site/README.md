# The published copy of ordportal.com

`.github/workflows/site.yml` publishes the site. It takes `main` as it is and, in the published copy only, writes in the data the portal's GitHub jobs find. `main` is never changed by it.

- **Data sections.** Each tool page with a GitHub job of its own (Daily Data, Blockspace Share, Safety Scan, Source Health, Truth League, Hall Visits) gets a Data section between its `<!-- data: start -->` and `<!-- data: end -->` lines: the main fact in one sentence, four numbers, charts with their numbers under them, and every past report by date. The other tool pages that have a fact of the day get it there, with the earlier ones.
- **Report pages.** `reports/<tool>/<day>.html` for every day kept, `reports/<tool>/` listing every day, and `reports/` with the newest of each.
- **For AI agents.** `reports/latest.json` (every tool's newest fact and numbers, with the time its data is from), `reports/<tool>/index.json` (every day), a line in `llms.txt`, the report pages in `sitemap.xml`, and schema.org Dataset data on each section.
- **The front page.** Each tool card that has a fact of the day gets it written in (the page's own script shows the same), and a Reports card.

Every chart is drawn on GitHub as SVG and written into the page: nothing to load, no code to run, and each part has its own words. Every size is honest: wedges (`charts.js` `rose`, Florence Nightingale's kind) and boxes (`boxes`) are sized by area, bars start at nought, and each chart has one scale. The landscape (`ridges`) is Luigi Perozzo's kind (1880). The data comes from the jobs' branches: `reports` (kept by `.github/reports/keep.js`), `daily-data`, `hall-visits`, `highlights`, `safety-scan`, `source-health` and `truth-league`. Nothing is guessed: what can't be read is left out and said in the run's log (`reports/made.txt`).

Files: `build.js` (the build), `tools.js` (what each tool's section shows), `charts.js` (the charts), `look.js` (the look). To try it: `node .github/site/build.js <copy of the site> <folder with the branches>`.

It only publishes once Settings > Pages > Build and deployment > Source is **GitHub Actions**. Until then each run builds the copy to check it and stops.

© 2026 bitmap22. All rights reserved.
