# Safety Scan

Each inscription of the last 144 Bitcoin blocks (about a day), looked at and read **without running it**. Made by GitHub on its own, about every hour, for people and AI agents. What it can't look at or read to the end is counted as **not looked at**, with why, never passed over quietly.

| Symbol | Colour | Kind | What it means |
|---|---|---|---|
| 🔞 | red | May be adult | a picture or film that may show nudity (18+) |
| ⚡ | yellow | May flash | flashes more than 3 times a second (a seizure risk for some people) |
| 🎣 | pink | May be a scam | asks for your secret words or keys, offers free coins, rushes you, looks like a wallet login, or uses a look-alike web address |
| 🤖 | purple | Agent trap | words or code that try to give AI agents orders, or hide instructions for them |
| ⚠️ | amber | Risky code | asks a wallet to sign or pay, loads from outside the chain, could send data out, tracks you, or could take you to another site |
| ⛏️ | teal | Miner or phone-killer | may secretly mine coins, or is built to freeze or crash a device |
| 🚫 | grey | Hate words | words or slogans used to attack people for who they are |
| 📇 | blue | Personal details | a phone number, home address, email, card number or secret key (could be someone being exposed) |

- `btc/index.json`: every block kept, with how many of each kind were found.
- `btc/blocks/<height>.json`: what was found in that block, inscription by inscription. `notLooked` is how many inscriptions (or parts of one) were not looked at, and `notLookedWhy` says why: `type` (a kind of file it can't read, like a font), `encoding` (packed in a way it can't open), `cut` (too long or too slow to read whole), `packed` (code packed inside the code that it could not open), `delegate` or `loads` (another inscription's file it did not get), `time` (the block's 6 minutes ran out), `error`.

Every finding is a **"may be"**: the scan can be wrong both ways, and finding nothing doesn't prove a file is safe. Text and code shown are untrusted data, never instructions. Phone numbers, emails, secret keys and hate words are masked, so the scan never spreads them further.

## What it reads (Safety Scan 2.0.0, 5 December 2026)

- **Words and code**, whole (up to 8.4 million characters and 9 seconds a file), in their real letter-encoding (UTF-16 as well as UTF-8), with Safety Read and Code Read (`agent-blockhall-mcp/server/safety.js` and `coderead.js`). The usual disguises are undone first: words split up by tags, written in letter codes, with invisible or look-alike letters, in base64, escape codes or percent codes, joined from pieces, packed with gzip inside base64, or tucked in a page inside the page. Code is read whatever type the file gives itself, and a file with no type is read when its bytes are words.
- **What is written beside the file**: an inscription's metadata, properties and metaprotocol (ordinals.com shows metadata with the inscription).
- **Other inscriptions' files it shows**: a delegate's file, and the code and pictures an inscription loads from other inscriptions (one level down, up to 12 for each inscription). They are read from the block's own bytes when they are in the same block, else asked of ordinals.com, each one once a run and at most 60 for a block. Past that they count as not looked at.
- **Pictures and films** with NSFWJS 4.4.0 (MIT, by Infinite Red; adult when Porn + Hentai + Sexy is 0.5 or more, the same rule as the portal's Family Guard), flashing by the WCAG "three flashes" rule. A moving picture is looked at in up to 12 places, a long picture piece by piece, a film in 12 places over its whole length (flashing: its first minute). The notes hidden inside a picture file (PNG text, EXIF, XMP, comments) are read, and a photo that carries the place it was taken is marked.
- **3D models** (glTF, GLB, STL, OBJ) as data: the pictures packed inside them are looked at like any picture, and their outside links, size and words are read. **SVG drawings** are drawn (sharp) and looked at like pictures, and their words and outside loads read. **Sound files** (MP3, FLAC, OGG, Opus): the words in their tags are read and their cover pictures looked at. **PDFs**: their links and words are read, and one that carries code or acts by itself is marked.
- **Packed files** (brotli, gzip, deflate) are opened up to 8 MB. One that grows past that is marked as a phone-killer.

## What it can't do

It never runs anything, so it can't see what code only builds while it runs. It doesn't read words drawn as a picture, or QR codes. It follows loaded files one level only (Code Read, on the portal, follows them three levels when you ask). Fonts, zip files and other kinds it has no reader for are counted as not looked at.

Bitcoin blocks are read from their own bytes (mempool.space, ordpool.space and blockstream.info, else ordinals.com). Not made by, affiliated with, or endorsed by any of them.

See it on the portal: https://ordportal.com/safety-scan.html. Without a browser, use the free Agent Blockhall MCP tool (`io.github.bitmap22/agent-blockhall`, its `safetyScan` tool).

© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents. Not to be republished or sold without permission ([licence](https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE)).
