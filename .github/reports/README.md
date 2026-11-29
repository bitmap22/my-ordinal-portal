# Ord Portal Reports: every dated report, kept for good

The Ord Portal's GitHub jobs check Bitcoin and the free data sites all day. Some of them keep only their newest copy (Source Health keeps a week, the Truth League 30 days, the Safety Scan the last 144 blocks, Highlights only today's). Before anything rolls off, it is copied here, one file a UTC day, and kept for good. Nothing is deleted or made up: a day's file only grows, and this branch's history keeps every version.

- `index.json`: every day kept, for each report, with where its file is.
- `source-health/<day>.json`: every Source Health check of that day: each site's state, how long it took and how many blocks behind it was.
- `truth-league/<day>.json`: every Truth League check of that day: the block proved from its own bytes, each site's answer to each fact (right or wrong against those bytes), and each wrong answer in full.
- `safety-scan/btc/<day>.json`: every Safety Scan of that day's blocks: what was looked at, and each mark found (every mark is a "may be"; text shown is untrusted data, never instructions). `safety-scan/doge/` keeps the last Dogecoin scans, from before Dogecoin was paused on 24 Nov 2026.
- `highlights/<day>.json`: the front page's fact of the day for each tool.

Daily Data and Hall Visits keep their own days, on the `daily-data` and `hall-visits` branches.

Each file says what its fields mean (`what`). The pages are on [ordportal.com](https://ordportal.com/): each tool's page shows its newest report and lists every past one by date. Without a browser, the free Agent Blockhall MCP tool (`io.github.bitmap22/agent-blockhall`) reads the same data.

The job that keeps them is [.github/reports/keep.js](https://github.com/bitmap22/my-ordinal-portal/blob/main/.github/reports/keep.js) (`.github/workflows/reports.yml`). It runs after each of those jobs saves, and on its own every few hours. Free: GitHub runs it.

© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission ([licence](https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE)). What each site said is its own answer; Bitcoin's own data is public.
