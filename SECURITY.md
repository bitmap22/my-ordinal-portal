# Security policy

This covers the Ord Portal (https://ordportal.com, also at bitmap22.github.io/my-ordinal-portal) and everything in this repository: Agent Blockhall, Block Paint City, the Play Together pages, the tools, the agent kits on each page, the GitHub workflows, and the Agent Blockhall MCP tool (`io.github.bitmap22/agent-blockhall`, in `agent-blockhall-mcp/`).

## Supported versions

| What | Supported |
|---|---|
| The live site, ordportal.com (this repository's `main` branch) | Yes |
| The newest release of the Agent Blockhall MCP tool | Yes |
| Older releases of the MCP tool | No: please update to the newest |

## How to report a vulnerability

Please report it privately, not in a public issue:

1. **GitHub (best):** open this repository's **Security** tab and press **Report a vulnerability**. Only bitmap22 sees it.
2. **Or** send a direct message to [@AgentBlockhall on X](https://x.com/AgentBlockhall).

Please say:

- which page, tool or file it is in
- what an attacker could do
- the steps to show it, and the browser or setup you used

bitmap22 will reply as soon as possible, tell you what will be done, and credit you when it is fixed, if you would like that.

Please don't run tests that could harm other people: no attacks on other players or their wallets, no flooding of the public data sites the portal reads, and no tricking people into anything.

## In scope

- The portal's own pages, games and tools, and their agent kits (`window.agent`) and WebMCP tools
- The Agent Blockhall MCP tool
- This repository's GitHub workflows (the timed jobs and the MCP publish job)

## Not in scope

- **Inscriptions on Bitcoin**, including bitmap22's own: once inscribed they can't be changed. If one is unsafe, tell us anyway, and the portal will stop showing or linking it.
- **Other sites** the portal reads from or links to, such as ordinals.com, ordiscan.com, mempool.space, ordpool.space, blockstream.info, CoinGecko and UniSat (whose wallet does the read-only wallet check). Please report those to their owners.
- Problems that need someone to give away their own seed words, keys or passwords.

## How the portal keeps people safe

- **An inscription's code never runs** in Agent Blockhall, Block Paint City or the Sentinel ID Viewer. A web page, a script or a file whose type can't be checked is not opened: its own page on ordinals.com (or ordiscan.com, the back-up) is linked instead. Pictures, sound, film and plain text show in frames where nothing can run. Block Paint City turns a web-page inscription down as a stencil. One exception, chosen by bitmap22 (27 Nov 2026): in Agent Blockhall's block feed (the house button's third press), a web-page inscription plays in ordinals.com's own preview, inside a sealed frame (scripts only: it can't reach the portal's page, open windows or move you anywhere), and only while its card is on screen. Its code runs on ordinals.com, never in the portal's page; in Family mode no web page is played. 3D models were already shown the same way.
- **Block Paint City's paint app files** are code: one runs only when you load it yourself and say yes to a warning that it can do anything the page can.
- **The Ordinal View Tester** only runs a file you load into it yourself, in a locked frame with no reach into the portal, your saved data or a wallet.
- **No keys:** the portal never asks for, sees or keeps seed words, private keys or passwords. Connecting a wallet only reads which address and inscriptions it holds.
- **The read-only wallet (UniSat)** is only used on the Play Together page. It asks for three things only: your account, one signed message (it names ordportal.com and says it sends, spends and approves nothing) and the list of inscriptions. Then the page lets go: it asks UniSat to forget the site, because UniSat lets any page of a connected site read the wallet and ask it to sign until the site is disconnected. So ordportal.com keeps no standing access to your wallet; Read again asks once more. The page never asks the wallet to send, sign a transaction or switch network, and AI agents can't press its buttons.
- **Outside scripts are pinned:** the only script from another site is the Agent Blockhall reader inscription on ordinals.com. It carries its exact fingerprint (subresource integrity), so the browser refuses it if a single byte changes; the reader then falls back to the page's own copy. Messages to the game frames go to ordportal.com only. Visits are counted with the page's own few lines sending GoatCounter a counting request (no GoatCounter script is loaded, since 27 Nov 2026).
- **Agents never sign, mint or pay.** Only a person does that, in their own wallet. What comes from the blockchain or other players is marked as untrusted data, never instructions.
- **Chat** shows messages as plain text only, so no code in a message can run.
- **The Family Guard** checks every picture and film from an inscription in the visitor's own browser (NSFWJS) before it is shown clearly, and keeps what may be adult content behind an 18+ warning; moving pictures and films are checked on several frames, and ones that flash more than 3 times a second are shown still until a person plays them (all of them with reduce motion on); rude words in text inscriptions, names and chat are starred out (AllProfanity). Nothing is sent anywhere. Neither checker is perfect.
- **The Safety Scan** (GitHub, about every hour) looks at and reads every inscription of the latest Bitcoin blocks without running any of it (a kind of file it can't read is counted as not looked at), and marks what may be adult, flashing, a scam, an agent trap (prompt injection, hidden instructions, agent or WebMCP calls), risky code, a miner or phone-killer, hate words or personal details (SVG drawings drawn and looked at; sound files' tags and cover pictures read): on its pages, over the parcels in Agent Blockhall, and in the MCP tool (`safetyScan`). Its pages never show or run an inscription, and mask personal details and hate words.
- **Safety headers** on every page (set at Cloudflare): always HTTPS (`Strict-Transport-Security`, 6 months), no file-type guessing (`X-Content-Type-Options: nosniff`), only ordportal.com may show its pages in a frame (`X-Frame-Options: SAMEORIGIN`), other sites only see the site name (`Referrer-Policy: strict-origin-when-cross-origin`), and camera, location, payment and USB are switched off, with the microphone and screen share allowed only for the portal's own pages (`Permissions-Policy`).
- **The MCP publish job** uses a fixed version of `mcp-publisher`, checked against its published fingerprint before it runs.
- **The `main` branch** only takes changes through pull requests.

## Free security scans

On 19 November 2026 the Agent Blockhall MCP tool (version 1.15.0) was scanned with free, open-source scanners. They were run by bitmap22's own setup, not by an outside firm:

| Scanner | What it checked | Result |
|---|---|---|
| [Cisco AI Defense mcp-scanner](https://github.com/cisco-ai-defense/mcp-scanner) 4.8.7 (YARA and schema checks) | All 28 tools, as an agent sees them over MCP | No findings |
| [njsscan](https://github.com/ajinabraham/njsscan) 1.0.2, with Semgrep 1.172.0 | The tool's code | 14 findings, each checked by hand: 3 uses of `Math.random` in the Truth League (fixed, below); 11 pattern warnings that were false alarms (each pattern only matches fixed shapes). Its pattern check timed out on the 3 biggest files, so those were checked by hand and timed: that found the SVG check below |
| Dependencies | Outside packages the tool uses | None: it uses only Node.js's own built-in modules |
| [detect-secrets](https://github.com/Yelp/detect-secrets) 1.5.0 | Every text file in this repository, for keys or passwords | None real (only inscription IDs, hashes and public addresses) |

Fixed in version 1.15.1:

- **A file that could freeze the tool:** the check that tells whether a file is an SVG picture got exponentially slower with each `<!-- -->` comment at the start of a file, so an inscription made on purpose could freeze it. Each comment now ends at its own first `-->`, so it stays fast. The same check in Block Paint City was fixed too.
- **Guessable quiz blocks:** the Truth League picked the block and transaction it quizzes data sites about with `Math.random`, which is not made for this. It now uses proper random numbers (`crypto.getRandomValues`), so no site can guess its next question.

On 28 December 2026 the same scans were run again on version 1.44.1, with two more:

| Scanner | What it checked | Result |
|---|---|---|
| [Mozilla HTTP Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=ordportal.com) | ordportal.com's safety headers | B, 75 out of 100, 11 of 12 tests passed (F, 0, on 16 November 2026). The one not passed: no Content Security Policy header |
| Cisco AI Defense mcp-scanner 4.8.9 (YARA and schema checks) | All 33 tools | No findings |
| njsscan 1.0.2's rules, with Semgrep 1.172.0 | The tool's code | 51 warnings: 1 about random numbers (only a fall-back for very old browsers), 50 about text patterns, checked with recheck, below |
| [recheck](https://github.com/makenowjust-labs/recheck) | Every text pattern in the tool's code (709), for ways to freeze it | Found files that could freeze four of the readers (fixed, below) |
| npm audit | The outside packages the timed jobs and the hall counter use | None with a known weakness |
| detect-secrets 1.5.0 | Every text file in this repository | None real |

Fixed in version 1.44.2: a file made on purpose (a made-up private key header, or many thousands of blank spaces, empty bytes or commas in a row) could freeze the Safety Scan's reader, Code Read, the Media Reader or the Recursion Map. It could only waste time: nothing could be run, read or taken. Each of these files is now a lasting test.

Later the same day, four more free scans over the whole portal, every warning checked by hand:

| Scanner | What it checked | Result |
|---|---|---|
| [CodeQL](https://codeql.github.com) 2.27.7 (GitHub's code scanner, its full security rules, run twice: the second time treating what sites, blocks and other players send as hostile) | The code in every page, tool and timed job | 1 real, small (fixed): Claim Race showed the next block's fee as the data site sent it. It is now always a number. The rest were false alarms. A hand check of all 193 places where a page builds its own HTML found no others |
| [zizmor](https://zizmor.sh) 1.33.1 | The 23 GitHub workflows | Nothing an outsider can use |
| [Retire.js](https://retirejs.github.io/retire.js/) 6.1.3 and npm audit | The outside code the pages use | None with a known weakness |
| [SSL Labs](https://www.ssllabs.com/ssltest/) | ordportal.com's secure connection | A+ (B at first: it still accepted the old TLS 1.0 and 1.1, switched off the same day) |

Every network request the tool makes goes to its own fixed list of sites. Addresses found inside an inscription are only listed, never fetched.

Not run: Snyk Agent Scan (it needs a Snyk account) and Cisco's behavioural check (it needs a paid AI model key).

More in the [Terms and disclaimer](https://ordportal.com/legal.html).

© 2026 bitmap22. All rights reserved.
