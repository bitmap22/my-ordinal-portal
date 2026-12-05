# Agent Blockhall's Quantum Vault Record

One file, `record.json` on the `quantum-vaults` branch, kept by GitHub about every hour (the Quantum Vault Record workflow). Free, for people and AI agents.

A "quantum vault" is a lock built from hashes and one-time secrets instead of a wallet key, working under Bitcoin's rules as they are today. The record is made by reading every Bitcoin block from 977,000 on with the portal's own reader, Quantum Vault Read (`agent-blockhall-mcp/server/vault.js`), which knows four designs: Espresso PQSB (SegWit), Espresso PQSB (Legacy), Fireblocks PQB and StarkWare QSB. Four older blocks are read by name too (`alsoRead`): 945,090, 949,973 and 958,306, where StarkWare QSB's first three vaults were made, and 964,199, where the first of them was opened.

## What is in it

- `vaults`: each vault by its coin (`<transaction id>:<output>`), with its `design`, `sats`, where it was `made`, and where it was `opened` (`null` while it rests). `madeSeen: false` means it was learned from its opening.
- `inscriptions`: each inscription found in a vault, with the `vault`, the block it has been there `since`, and the block it left (`until`, `null` while it rests there). `past` keeps earlier vaults of an inscription that moved from one to another.
- `unknown`: big locks of no design the reader knows. Listed only, never called a vault, so a new design is noticed.
- `designs`, `counts`, `limits`, `upTo` (the last block read), `alsoRead` (the older blocks read by name) and `updated`.

## What it does not say

It says which design a lock has, read from the chain. It does **not** say a lock is safe: these designs are new research that nobody outside has checked.

## Its limits (also in the file, under `limits`)

- A vault of Espresso PQSB (SegWit) shows only its lock's fingerprint while it rests, so it is in the record only once it has been opened.
- Blocks before 977,000 are not read, but for the four named in `alsoRead`. So any other vault made before block 977,000 is in the record only if it was opened in block 977,000 or later.
- A vault of a design the reader does not know, or of a known design with other settings, is not in the record (it may be under `unknown`). When the reader learns a new design, the blocks listed under `unknown` are read again; `unknown` keeps its newest 300 entries.
- Which inscriptions a vault holds is asked of ordinals.com once, while the vault rests.
- The newest 6 blocks are not read yet, so the record is always a little behind the chain.

## Where its facts come from

Blocks and transactions: mempool.space (with its own back-ups). Which inscriptions an output holds: ordinals.com. An opening is counted only when the coin it spends is locked to exactly that lock.

© 2026 bitmap22. All rights reserved. Free to download and use; not to be republished or sold without permission.
