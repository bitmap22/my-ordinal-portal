/* The front page corridor's shelves, by bitmap22. Always free.
   Run by GitHub about every half hour (the Corridor shelves workflow): it reads each of the newest Bitcoin blocks the Block
   Manifest way (agent-blockhall-mcp/server/manifest.js, the same reading as Agent Blockhall's halls and Daily Data) and keeps,
   for the last 144 blocks, how many of each block's transactions go on each kind of shelf in its hall. A transaction goes on
   one shelf, the first of its kinds in the halls' own order (BRC-20 first, inscriptions last; one with none is a regular
   payment), so the counts add up to the block's transactions. The front page colours each frame's boxes with them.
   From the same reading, each block's fees to the decimal (btc/fees.json, 23 Dec 2026: fees.js says how), for the big screen in
   Agent Blockhall's common room: mempool.space's own list gives older blocks' fees in whole numbers only.
   Usage: node build-shelves.js <data folder>. It asks the free public sites gently, as Daily Data does.
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const {readBlock, rawBlockOf, summaryOf, mpJson, sleep} = require(path.join(__dirname, '..', 'daily-data', 'build-day.js'));
const BM = require(path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'manifest.js')), {feesOf} = require(path.join(__dirname, 'fees.js'));
const VERSION = '1.0.0', KEEP = 144, MAX_READ = 150, TIME_BOX = 14 * 60 * 1000;   // (a block takes about 2 seconds to read: one run can fill the day; the time box keeps it short)
const PORTAL = 'https://ordportal.com/';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE).';
// the halls' shelf kinds, in the halls' own order and colours (block-cube.html, KINDS); the Block Manifest's names where they differ
const SHELVES = [['BRC-20', '#4aa8ff'], ['CBRC-20', '#ffb15c'], ['TAP', '#36f1ff'], ['CRC-20 · LEAF', '#7cff6b'], ['BRC-420', '#ff4ff0'], ['SRC-20', '#2fe0c0'], ['Stamps', '#d9d9d9'],
  ['Counterparty', '#b08cff'], ['Omni', '#6c8cff'], ['Tacit', '#8fa9c9'], ['CAT-21', '#ff6fb1'], ['Atomicals', '#9be15d'], ['Labitbu', '#ffe066'], ['OpenTimestamps', '#e8c9a0'], ['Alkanes', '#ff7a45'],
  ['bitmaps', '#ff3b5c'], ['runes', '#c86bff'], ['inscriptions', '#ffa53a'], ['regular', '#7d8cab']];
const shelfOf = kinds => { for (const [k] of SHELVES) if (k !== 'regular' && kinds.includes(k)) return k; return 'regular'; };
// (30 Nov 2026, bitmap22: "start at the latest image/model and just scroll along back through the blocks and ignore those without
// images/models") the art view's list (btc/art.json), from the same reading: each block's pictures and 3D models, so Agent Blockhall's
// art view knows at once which of the last day's blocks have art, without every phone reading every block. A delegate counts when
// the inscription it names is a picture or a 3D model (ord's own record says what that is, asked once for each one named). A block
// with an inscription ord's list does not name yet is kept as not known (art: null): the art view then reads that block itself.
const ART_RE = /^(image\/|model\/(gltf(-binary|\+json)|stl|obj)\b)/;
async function ordType(id) {   // (ord's own record of an inscription: its type; undefined when not answered, so it is asked again next run)
  try { const r = await fetch('https://ordinals.com/r/inscription/' + id, {headers: {Accept: 'application/json'}, signal: AbortSignal.timeout(20000)}); if (!r.ok) return undefined; const j = await r.json(); return String(j.content_type || '').split(';')[0].trim().toLowerCase() || null; } catch (e) { return undefined; }
}
async function artOf(M, dgType) {
  const art = [];
  for (const it of M.items) {
    const L = it.inscriptions || [];
    for (let j = 0; j < L.length; j++) {
      const x = L[j], ty = String(x.contentType || '').split(';')[0].trim().toLowerCase();
      if (!x.id) { if (ART_RE.test(ty) || x.delegate) return null; continue; }   // (not named by ord's list yet: this block is not known)
      let t = ty, d = null;
      if (x.delegate && x.delegateOf) {
        d = x.delegateOf;
        if (!dgType.has(d)) { const k = await ordType(d); if (k === undefined) return null; dgType.set(d, k); await sleep(250); }
        t = dgType.get(d);
      } else if (x.delegate) continue;
      if (!t || !ART_RE.test(t)) continue;
      art.push(Object.assign({i: x.id, t, n: it.n, f: it.fee, v: it.vsize, j, o: L.length}, d ? {d} : {}));
    }
  }
  return art;
}

async function main() {
  const out = process.argv[2] || 'data', dir = path.join(out, 'btc'), file = path.join(dir, 'shelves.json'), t0 = Date.now();
  fs.mkdirSync(dir, {recursive: true});
  let old = {blocks: []}; try { old = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  const have = new Map((old.blocks || []).map(b => [b.height, b]));
  const artFile = path.join(dir, 'art.json'); let oldArt = {blocks: []}; try { oldArt = JSON.parse(fs.readFileSync(artFile, 'utf8')); } catch (e) {}
  const haveArt = new Map((oldArt.blocks || []).filter(b => b.art !== null).map(b => [b.height, b])), dgType = new Map(Object.entries(oldArt.delegates || {}));
  const feeFile = path.join(dir, 'fees.json'); let oldFees = {blocks: []}; try { oldFees = JSON.parse(fs.readFileSync(feeFile, 'utf8')); } catch (e) {}
  const haveFees = new Map((oldFees.blocks || []).map(b => [b.height, b])), keepFees = (h, id, F) => { if (F && F.feeRange) haveFees.set(h, {height: h, hash: id, fees: F.feeRange, middle: F.medianFee}); else if (F) haveFees.set(h, {height: h, hash: id, fees: null, middle: 0}); };
  const newest = (await mpJson('/api/v1/blocks', 20000)).j;
  const tip = newest[0].height, want = [];
  for (let h = tip; h > tip - KEEP; h--) want.push(h);
  // the block list (hash, time, pool) for the window, 15 at a time
  const info = new Map(newest.map(b => [b.height, b]));
  for (let h = tip - 15; h > tip - KEEP; h -= 15) { const L = (await mpJson('/api/v1/blocks/' + h, 20000)).j; for (const b of L) info.set(b.height, b); }
  // read the ones it does not have yet, newest first, a few a run
  let read = 0;
  for (const h of want) {
    const b = info.get(h), feesIn = haveFees.has(h) && (!b || haveFees.get(h).hash === b.id);
    if (have.has(h) && have.get(h).shelves && haveArt.has(h) && feesIn) continue;
    if (read >= MAX_READ || Date.now() - t0 > TIME_BOX) break;
    if (!b) continue;
    if (have.has(h) && have.get(h).shelves && haveArt.has(h)) {   // (only its fees are missing: its bytes and its fee list are enough)
      read++; try { const raw = await rawBlockOf(h, b.id), scan = BM.scanBlock(raw.bytes, h); if (scan.hash !== b.id) throw new Error('the bytes are not this block'); keepFees(h, b.id, feesOf(raw.bytes, scan.txs, await summaryOf(b.id))); console.log('  ' + h + ': fees ' + JSON.stringify(haveFees.get(h).fees)); } catch (e) { console.log('  ' + h + ': fees not worked out (' + e.message + ')'); }
      await sleep(300); continue; }
    let M = null, err = null;
    for (let tries = 0; tries < 2 && !M; tries++) { try { M = await readBlock(h, b.id); } catch (e) { err = e; await sleep(10000); } }
    read++;
    if (!M) { console.log('  ' + h + ': not read (' + (err && err.message) + ')'); continue; }
    keepFees(h, b.id, M.fees);
    const shelves = {};
    for (const it of M.items) { const k = shelfOf(it.kinds || []); shelves[k] = (shelves[k] || 0) + 1; }
    const C = M.checked;
    have.set(h, {height: h, hash: b.id, time: new Date(b.timestamp * 1000).toISOString().replace('.000', ''), transactions: M.block.transactions,
      shelves: Object.fromEntries(SHELVES.filter(([k]) => shelves[k]).map(([k]) => [k, shelves[k]])),
      checked: {ids: [C.transactions.matched, C.transactions.of], kinds: C.kinds.agreed != null ? [C.kinds.agreed, C.kinds.of] : null}});
    let art = null; try { art = await artOf(M, dgType); } catch (e) { console.log('  ' + h + ': art not listed (' + e.message + ')'); }
    if (art) { const L = M.items.filter(it => it.n > 0 && it.fee != null && it.vsize > 0).sort((a, b) => a.fee / a.vsize - b.fee / b.vsize), tot = L.reduce((n, it) => n + it.vsize, 0); let c = 0, r = 0;
      for (const it of L) { c += it.vsize; if (c >= tot / 2) { r = it.fee / it.vsize; break; } }   // (the fee rate in the middle of the block by size, as the halls' floor and sky take it)
      haveArt.set(h, {height: h, r: +r.toFixed(2), art}); }
    console.log('  ' + h + ': ' + M.block.transactions + ' transactions, shelves ' + JSON.stringify(have.get(h).shelves) + ', art ' + (art ? art.length : 'not known'));
  }
  const blocks = want.filter(h => have.has(h)).map(h => have.get(h));
  const doc = {
    data: 'Agent Blockhall corridor shelves ' + VERSION, made: new Date().toISOString().replace(/\.\d{3}/, ''), licence: LICENCE,
    what: 'For each of the last ' + KEEP + ' Bitcoin blocks (that have been read), how many of its transactions go on each kind of shelf in its hall: '
      + 'each transaction on one shelf, the first of its kinds in the halls\' own order (the order of shelves below), read the Block Manifest way; one with none of them is a regular payment. '
      + 'The counts add up to the block\'s transactions. Made by GitHub about every half hour; a block not read yet is not here.',
    shelves: SHELVES.map(([name, colour]) => ({name, colour})),
    upTo: blocks.length ? blocks[0].height : null, newestKnown: tip, keeps: KEEP, read: blocks.length,
    blocks,
    links: {frontPage: PORTAL, blockManifest: PORTAL + 'block-manifest.html?block=<height>', agentBlockhall: PORTAL + 'block-cube.html#block=<height>', dailyData: PORTAL + 'daily.html'}};
  fs.writeFileSync(file, JSON.stringify(doc));
  const artBlocks = want.map(h => haveArt.get(h) || (have.has(h) ? {height: h, art: null} : null)).filter(Boolean), used = new Set();
  for (const b of artBlocks) for (const a of b.art || []) if (a.d) used.add(a.d);
  fs.writeFileSync(artFile, JSON.stringify({
    data: 'Agent Blockhall art view list ' + VERSION, made: doc.made, licence: LICENCE,
    what: 'For each of the last ' + KEEP + ' Bitcoin blocks (that have been read), its pictures and 3D models, in the block\'s own order, read the Block Manifest way: '
      + 'i the inscription, t its type, n its transaction\'s place in the block, f that transaction\'s fee in sats, v its size in vB, j its place among the transaction\'s o inscriptions, '
      + 'd the inscription a delegate shows (its type t from ord\'s own record); r is the block\'s median fee rate (sat/vB, for the colour of its sky). art: null means not known yet (an inscription ord\'s list did not name): the art view reads that block itself. Made by GitHub about every half hour.',
    upTo: doc.upTo, newestKnown: tip, keeps: KEEP, blocks: artBlocks,
    delegates: Object.fromEntries([...dgType].filter(([k]) => used.has(k))),
    links: {artView: PORTAL + 'block-cube.html#art=<height>', blockManifest: PORTAL + 'block-manifest.html?block=<height>'}}));
  const feeBlocks = want.map(h => haveFees.get(h)).filter(b => b && (!info.has(b.height) || info.get(b.height).id === b.hash));
  fs.writeFileSync(feeFile, JSON.stringify({
    data: 'Agent Blockhall block fees ' + VERSION, made: doc.made, licence: LICENCE,
    what: 'For each of the last ' + KEEP + ' Bitcoin blocks (that have been read), its fee rates in sat/vB, to the decimal, worked out from the block\'s own bytes and what each of its transactions paid (mempool.space\'s list): '
      + 'fees is [the lowest that got in, the rate a tenth of its transactions paid less than, a quarter, half, three quarters, nine tenths, the highest], middle is the rate half way down a full block (0 for a block not half full), '
      + 'each transaction read with those in the same block it helps pay for, as miners pick them. fees: null is a block with no transactions but the miner\'s own. The same figures as mempool.space gives for a new block; it gives an older block\'s in whole numbers only. Made by GitHub about every half hour.',
    upTo: feeBlocks.length ? feeBlocks[0].height : null, newestKnown: tip, keeps: KEEP, blocks: feeBlocks,
    links: {bigScreen: PORTAL + 'block-cube.html', blockManifest: PORTAL + 'block-manifest.html?block=<height>'}}));
  console.log('Wrote ' + blocks.length + ' of the last ' + KEEP + ' blocks (read ' + read + ' this run), up to ' + doc.upTo + ', newest known ' + tip);
}
main().catch(e => { console.error(e); process.exit(1); });
