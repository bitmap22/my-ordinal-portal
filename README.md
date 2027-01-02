# Agent Blockhall Daily Data

Every Bitcoin block of each UTC day, read the [Block Manifest](https://ordportal.com/block-manifest.html) way, one file per day. Made each night by GitHub, for people and AI agents. The last 31 days are kept: an older day's files are deleted, and only its totals stay.

- `index.json`: `days` is the last 31 days, each with its totals and links to its files. `earlier` is every day before them, with its totals only.
- `days/YYYY-MM-DD.json`: each block of that day. You get what's in it (counts of Agent Blockhall's hall kinds), its fees and who mined it, and its checks. Its hash is worked out from its own bytes and asked of a second site. Each transaction's id and size are worked out from the bytes and checked against mempool.space's list. Its kinds are checked against ordpool.space's tags, and its inscriptions against [ord](https://github.com/ordinals/ord) (CC0), the free program ordinals.com runs on, which GitHub runs on the block's own bytes. A block whose `sources.inscriptions` is ordinals.com was checked against that site's list instead; `totals.checked.inscriptionsBy` counts the blocks of each. Pairs are `[matched, of]`, and `null` means that check could not be made.
- `days/YYYY-MM-DD.csv`: the same day as a spreadsheet, one row per block.

See them on the portal: https://ordportal.com/daily.html. Without a browser, use the free Agent Blockhall MCP tool (`io.github.bitmap22/agent-blockhall`, its `dailyData` tool).

© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents. Not to be republished or sold without permission ([licence](https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE)). Bitcoin's own data is public. The data comes from the free public sites mempool.space (and its back-ups), ordpool.space and ordinals.com, asked gently. ord is by Casey Rodarmor and its contributors.
