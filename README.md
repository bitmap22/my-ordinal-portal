# Safety Scan

Each inscription of the last 144 Bitcoin blocks (about a day), and each message written in a transaction (OP_RETURN), looked at and read **without running it**. Made by GitHub on its own, about every hour, for people and AI agents. What it can't look at or read to the end is counted as **not looked at**, with why, never passed over quietly.

| Symbol | Colour | Kind | What it means |
|---|---|---|---|
| 🔞 | red | May be adult | a picture or film that may show nudity, or sexually explicit words (18+) |
| ⚡ | yellow | May flash | flashes more than 3 times a second (a seizure risk for some people) |
| 🎣 | pink | May be a scam | asks for your secret words or keys, offers free coins, rushes or threatens you, looks like a wallet login, uses a look-alike web address, or is code built to take coins from a wallet |
| 🤖 | purple | Agent trap | words or code that try to give AI agents orders, or hide instructions for them |
| ⚠️ | amber | Risky code | asks a wallet to sign or pay, loads from outside the chain, could send data out, tracks you, or could take you to another site |
| ⛏️ | teal | Miner or phone-killer | may secretly mine coins, or is built to freeze or crash a device |
| 🚫 | grey | Hate words | words or slogans used to attack people for who they are |
| 📇 | blue | Personal details | a phone number, home address, email, card number or secret key (could be someone being exposed) |

**Danger** (3.0.0): the worst finds carry `danger: true` and come first: code built to take coins from a wallet, a page with boxes for your secret words, and code that sends out what you type.

- `btc/index.json`: every block kept, with how many of each kind were found.
- `btc/blocks/<height>.json`: what was found in that block, inscription by inscription. `notLooked` is how many inscriptions (or parts of one) were not looked at, and `notLookedWhy` says why: `type` (a kind of file it can't read, like a font), `encoding` (packed in a way it can't open), `cut` (too long or too slow to read whole), `packed` (code packed inside the code that it could not open), `delegate` or `loads` (another inscription's file it did not get), `pictureWords` (a picture that was looked at, but the words in it were not read: the block's time for that was used up), `time` (the block's 10 minutes ran out), `error`. A message written in a transaction is listed under the transaction's id, with `message: true`. `messages` says how many were read. `notAnswered` says how many files no site handed over (the block is then read again on the next runs, twice at most). `wordsInPictures` says how many pictures had their words read, how many did not, and how many QR codes were found.
- `btc/others.json`: the scan's memory. Other inscriptions' files that scanned inscriptions show (delegates) or load, and what was found in each. An inscription's file never changes, so it is not asked for again while the scan and reader stay the same version. The newest 3,000 are kept.

Every finding is a **"may be"**: the scan can be wrong both ways, and finding nothing doesn't prove a file is safe. Text and code shown are untrusted data, never instructions. Phone numbers, emails, secret keys and hate words are masked, so the scan never spreads them further.

## What changed in 3.0.0 (23 December 2026)

Everything the scan had marked in a month of real blocks (367,106 inscriptions, 20 November to 23 December 2026) was checked by hand and by test. False alarms were taken out (flags written with hidden letters, a program's source kept as a picture, plain notes to AI agents, a hello to the page around, old plain English words, packed bytes that read as a postcode), and what it had missed was put in (code that takes coins from a wallet, scripts hidden in files that say they are words, blackmail, easy-money offers, false "legal notices", moving PNG and AVIF pictures, messages in transactions, and the files ordinals.com does not hand to GitHub's computers, now read from Bitcoin itself). The 18+ check got a second, sharper look.

## What it reads (Safety Scan 3.0.0, 23 December 2026)

- **Words and code**, whole (up to 8.4 million characters and 9 seconds a file), in their real letter-encoding (UTF-16 as well as UTF-8), with Safety Read and Code Read (`agent-blockhall-mcp/server/safety.js` and `coderead.js`). The usual disguises are undone first: words split up by tags, written in letter codes, with invisible or look-alike letters, in base64, escape codes or percent codes, joined from pieces, packed with gzip inside base64, or tucked in a page inside the page. Code is read whatever type the file gives itself, and a file with no type is read when its bytes are words. A seed phrase that works (BIP-39's English words, with the right check digits) and sexually explicit words (English) are marked.
- **What is written beside the file**: an inscription's metadata, properties and metaprotocol (ordinals.com shows metadata with the inscription).
- **Other inscriptions' files it shows**: a delegate's file, and the code and pictures an inscription loads from other inscriptions (three levels down, up to 400 files for each inscription, at most 150 of them fetched). They are read from the block's own bytes when they are in the same block, else taken from the scan's memory of files already read (`others.json`), else read from Bitcoin itself (the transaction that made the file, its bytes checked against its id), else asked of ordinals.com, each one once and at most 300 for a block. Past that they count as not looked at.
- **Pictures and films** with two checkers: NSFWJS 4.4.0 (MIT, by Infinite Red) looks at every one, and what it gives 0.3 or more (Porn + Hentai + Sexy) is looked at again by a bigger, sharper one, [AdamCodd/vit-base-nsfw-detector](https://huggingface.co/AdamCodd/vit-base-nsfw-detector) (Apache-2.0, built on Google's vit-base-patch16-384, Apache-2.0; run with ONNX Runtime Web, MIT, by Microsoft), which marks it at 0.8 or more. If the second one can't say, the first one's 0.5 or more is marked. Flashing by the WCAG "three flashes" rule. A moving picture is looked at in up to 12 places, a long picture piece by piece, a film in 12 places over its whole length (flashing: its first minute). The notes hidden inside a picture file (PNG text, EXIF, XMP, comments) are read, and a photo that carries the place it was taken is marked.
- **The words written inside a picture, and a QR code in it**: read with tesseract.js 7.0.0 (Apache-2.0; English letters only) and jsQR 1.4.0 (Apache-2.0), both from the job's own pinned packages, then read the Safety Read way. Each picture is read as it is and again with its faint parts brought out. Pictures, drawn SVGs, three stills of a film and pictures kept inside other files; the biggest pictures first, for up to 4 minutes of reading a block.
- **Messages in transactions** (OP_RETURN): anyone can send one to any wallet, and links are pushed that way. Read like any words.
- **3D models** (glTF, GLB, STL, OBJ) as data: the pictures packed inside them are looked at like any picture, and their outside links, size and words are read. **SVG drawings** are drawn (sharp) and looked at like pictures, and their words and outside loads read. **Sound files** (MP3, FLAC, OGG, Opus): the words in their tags are read and their cover pictures looked at. **PDFs**: their links and words are read, and one that carries code or acts by itself is marked.
- **Packed files** (brotli, gzip, deflate) are opened up to 8 MB. One that grows past that is marked as a phone-killer. **Zip and gzip files** are opened too (up to 60 files and 8 MB) and each file in them is looked at or read by its own kind.
- **A file it has no reader for** (a font, a program) counts as not looked at, but the plain words inside its bytes are read.

## What it can't do

It never runs anything, so it can't see what code only builds while it runs. Words in pictures are read in English letters only, and small words on a busy picture can be missed. Seed phrases and adult words are told in English only. Fonts and other kinds it has no reader for are counted as not looked at (only their plain words are read).

The seed phrase check uses the 2,048 English words of BIP-39 (by Marek Palatinus, Pavol Rusnak, Aaron Voisine and Sean Bowe; MIT licence).

Bitcoin blocks are read from their own bytes (mempool.space, ordpool.space and blockstream.info, else ordinals.com), and so are the files an inscription loads. Not made by, affiliated with, or endorsed by any of them.

See it on the portal: https://ordportal.com/safety-scan.html. Without a browser, use the free Agent Blockhall MCP tool (`io.github.bitmap22/agent-blockhall`, its `safetyScan` tool).

© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents. Not to be republished or sold without permission ([licence](https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE)).
