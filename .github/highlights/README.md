# Ord Portal Highlights

`highlights.json`: one real fact for each tool on the [Ord Portal](https://ordportal.com/)'s front page, made each day by GitHub (the Highlights job, `.github/highlights/build-highlights.js` on the main branch).

Every fact comes from the tool's own code (the free Agent Blockhall MCP tool), run on yesterday's (UTC) blocks or on a real example from them, or read from the tool's own saved data. Each one says when it was found (`found`), what day or time it is about (`period`), and links to the tool (`link`), so anyone can check it there. `kept: true` means today's could not be found, so the last one is kept, with its own date. `about: true` marks the two tools that check your own files (the Ordinal View Tester and the Sentinel ID Viewer): their line says what they check, not data.

Each fact also says its answer in short, for the big line on its tool's card on the front page: `big` (a number, or a word or two) and `says` (the few words under it), made from the same real values as `text`. Where they help: `of`, `[lit, all]`, shown as dots, and `tone` (`good`, `bad` or `care`). A fact without `big` has no short form: show its `text`.

© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission ([licence](https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE)). Bitcoin's data is public and is not part of it.
