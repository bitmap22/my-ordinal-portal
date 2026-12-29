/* Agent Blockhall's Daily Data, by bitmap22. Always free.
   Run once a night by GitHub (the Daily Data workflow): it reads every Bitcoin block of one UTC day the Block Manifest way
   (agent-blockhall-mcp/server/manifest.js: every transaction sorted into the halls' kinds, every one checked) and writes the
   day as one JSON file and one CSV file, plus an index of all the days. Usage: node build-day.js [YYYY-MM-DD] <data folder>
   (the day defaults to yesterday, UTC). It asks the free public sites gently, the same way as Agent Blockhall and its tool.
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const BM = require(path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'manifest.js'));
const SP = require(path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'space.js'));   // (Blockspace Share: each block's bytes by kind)
const ORD = require(path.join(__dirname, 'ord.js'));   // (29 Dec 2026: ord itself, the second check of each block's inscriptions; ordinals.com's list is only asked when ord is not there)
const FEES = require(path.join(__dirname, '..', 'shelves', 'fees.js'));   // (a block's fee rates to the decimal)
const VERSION = '1.1.0', UA = 'agent-blockhall-mcp/daily-' + VERSION + ' (+https://ordportal.com/daily.html)';
const PORTAL = 'https://ordportal.com/', RAW = 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (' + 'https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE' + '). Bitcoin’s own data is public.';

/* ---------- being gentle with the sites: at most 30 at once, then 6 a second per site; rest any site that asks ---------- */
const MIRRORS = ['https://mempool.space', 'https://ordpool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'];
const MIRROR_V1 = 3;
// (24 Dec 2026: ordpool.space has no page for these, so it is not asked them. Its "no such page" used to end the asking, so when
// mempool.space said "slow down" no back-up was tried and blocks went unread)
const NO_ORDPOOL = /^\/api\/(?:blocks\/tip\/height$|block\/[0-9a-f]{64}\/(?:raw$|txs)|tx\/[0-9a-f]{64}\/(?:outspends$|merkle-proof$)|mempool\/recent$)/;
const ORD_R = ['https://ordinals.com'];
const ORD_LIST = 'https://ordinals.com';
const HASH_TOO = 'https://blockstream.info';
const PACE = {rate: 6, burst: 30, rest: 30}, sites = new Map();
const site = h => { let b = sites.get(h); if (!b) sites.set(h, b = {tok: PACE.burst, t: Date.now(), restUntil: 0}); return b; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function paceWait(host) { const b = site(host); for (;;) { const now = Date.now(); b.tok = Math.min(PACE.burst, b.tok + (now - b.t) / 1000 * PACE.rate); b.t = now; if (b.tok >= 1) { b.tok -= 1; return; } await sleep(Math.ceil((1 - b.tok) / PACE.rate * 1000)); } }
async function fetchT(url, ms) {
  const host = new URL(url).host, b = site(host);
  if (b.restUntil > Date.now()) throw new Error('resting ' + host);
  await paceWait(host);
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), ms || 20000);
  let r;
  try { r = await fetch(url, {signal: ctl.signal, headers: {'User-Agent': UA}}); } catch (e) { b.restUntil = Date.now() + PACE.rest * 1000; throw new Error('no answer from ' + host); } finally { clearTimeout(timer); }
  if (r.status === 429 || r.status === 503) { b.restUntil = Date.now() + (+r.headers.get('retry-after') || PACE.rest) * 1000; throw new Error('http ' + r.status + ' from ' + host); }
  if (r.status === 403) {   // (24 Dec 2026: ordinals.com's guard now and then asks GitHub's computers to show they are a person. On some nights it lets about half the pages by (the same ones each time: asking again brought nothing, tried on 24 Dec 2026), on others none. This job says who it is, never tries to pass or get past the guard, and once 40 asks in a row are refused with none ever answered it leaves the site alone)
    b.no = (b.no || 0) + 1; if (r.headers.get('cf-mitigated') === 'challenge') b.robot = (b.robot || 0) + 1; if (b.no >= 40 && !b.yes) b.restUntil = Date.now() + 36e5;
    throw new Error('http 403 from ' + host); }
  if (!r.ok) throw new Error('http ' + r.status + ' from ' + host);
  b.no = 0; b.yes = (b.yes || 0) + 1; return r;
}
let mpAt = 0;
async function mpFetch(p, ms) {
  const n = p.startsWith('/api/v1/') ? MIRROR_V1 : MIRRORS.length, order = [mpAt];
  for (let i = 0; i < n; i++) if (!order.includes(i)) order.push(i);
  let err = null;
  for (let round = 0; round < 3; round++) {
    let none = null, busy = false;   // (a site that has no such thing: the others are still asked, and it is believed when every one that answers says the same)
    for (const i of order) { if (i >= n || (MIRRORS[i] === 'https://ordpool.space' && NO_ORDPOOL.test(p))) continue; try { const r = await fetchT(MIRRORS[i] + p, ms); mpAt = i; return {r, site: MIRRORS[i]}; } catch (e) { err = e; if (/http 404/.test(String(e))) none = e; else busy = true; } }
    if (none && (!busy || round === 2)) throw none;
    await sleep(20000);   // (every site was busy: wait and try them all again)
  }
  throw err || new Error('no site answered');
}
const mpJson = async (p, ms) => { const x = await mpFetch(p, ms); return {j: await x.r.json(), site: x.site}; };
async function ordFetch(p, ms, list) {
  let err = null;
  for (const b of list || ORD_R) { try { return {r: await fetchT(b + p, ms), site: b}; } catch (e) { err = e; if (b === (list || ORD_R)[0] && /http 404/.test(String(e))) break; } }
  throw err || new Error('no site answered');
}

// the Bitmap Record (every bitmap claim of a block from 942,000 on: .github/bitmap-record), read once a run
let bmRecP = null;
const bitmapRecord = () => bmRecP || (bmRecP = fetchT('https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/bitmap-record/record.json', 60000).then(r => r.json()).catch(() => fetchT('https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@bitmap-record/record.json', 60000).then(r => r.json())).catch(() => null));
/* ---------- one block, read the Block Manifest way ---------- */
async function rawBlockOf(h, hash) {
    try { const {r, site} = await mpFetch('/api/block/' + hash + '/raw', 120000); return {bytes: new Uint8Array(await r.arrayBuffer()), site}; } catch (e) {}
    const {r, site} = await ordFetch('/r/block/' + h, 120000); let t = (await r.text()).trim(); if (t[0] === '"') t = t.slice(1, -1);
    if (!/^[0-9a-f]{160}/i.test(t)) throw new Error('no site gave the block’s bytes');
    const u = new Uint8Array(t.length >> 1); for (let i = 0; i < u.length; i++) u[i] = parseInt(t.substr(i * 2, 2), 16); return {bytes: u, site};
}
// Blockspace Share: the block's bytes by kind, from this reader's own reading only (so every day is read the same way), and only
// if the bytes are that block (their header's hash is its hash); and the fees each kind paid, from the block's fee list (summary),
// kept only if they add up to what its coinbase pays out less the new coins
function spaceOfBlock(scan, bytes, hash, summary, height) {
  if (scan.hash !== hash) throw new Error('the bytes are not block ' + hash);
  const own = BM.buildManifest({height: null, scan, hash, summary: [], tags: null, ordIds: null});
  let fees = null;
  if (summary) try { fees = SP.feesOf(scan.txs.map(t => t.txid), summary, bytes, height); } catch (e) { console.log('  ' + height + ': fees not counted (' + e.message + ')'); }
  return SP.splitBlock(own.items, scan.txs.map(t => t.size), bytes.length, fees);
}
// a block's fee list (each transaction's id and fee) from mempool.space or a copy
async function summaryOf(hash) { const x = await mpFetch('/api/v1/block/' + hash + '/summary', 120000); return BM.readSummary(await x.r.text()); }
// every inscription ordinals.com lists for a block
async function blockIds(h) { const S = new Set(); for (let p = 0; p < 400; p++) { const {r} = await ordFetch('/inscriptions/block/' + h + (p ? '/' + p : ''), 30000, [ORD_LIST]); const html = await r.text(); for (const m of html.matchAll(/\/inscription\/([0-9a-f]{64}i\d+)/g)) S.add(m[1]); if (!html.includes('/inscriptions/block/' + h + '/' + (p + 1))) break; } return [...S]; }
async function readBlock(h, hash) {
  const rawBlock = () => rawBlockOf(h, hash);
  const [raw, sum, tags, second, list] = await Promise.allSettled([rawBlock(),
    mpFetch('/api/v1/block/' + hash + '/summary', 120000).then(async x => ({list: BM.readSummary(await x.r.text()), site: x.site})),
    fetchT('https://ordpool.space/api/v1/block/' + hash + '/summary', 120000).then(async r => BM.readSummary(await r.text())),
    ordFetch('/r/blockhash/' + h, 20000).then(async x => ({hash: (await x.r.text()).trim().replace(/^"|"$/g, ''), site: x.site}))
      .catch(() => fetchT(HASH_TOO + '/api/block-height/' + h, 20000).then(async r => ({hash: (await r.text()).trim(), site: HASH_TOO}))), ORD.ready ? null : blockIds(h)]);   // (24 Dec 2026: blockstream.info runs its own software and node, so it is a second word on the hash when ordinals.com gives none)
  if (raw.status !== 'fulfilled') throw new Error('its bytes could not be had: ' + (raw.reason && raw.reason.message));
  if (sum.status !== 'fulfilled') throw new Error('its transaction list could not be had: ' + (sum.reason && sum.reason.message));
  const scan = BM.scanBlock(raw.value.bytes, h);
  let ids = list.status === 'fulfilled' ? list.value : null, idsBy = ORD_LIST;
  if (ORD.ready) try { ids = ORD.idsOf(raw.value.bytes, scan); idsBy = ORD.name; }
    catch (e) { console.log('  ' + h + ': ord could not read it (' + String(e.message).slice(0, 160) + '), so ordinals.com is asked'); ids = await blockIds(h).catch(() => null); }
  // bitmaps count only when checked as the first claim of their block (bop's index below 942,000; the Bitmap Record from 942,000)
  let bitmapFirst = null; if (scan.txs.some(t => t.bitmapClaim)) try { const rec = await bitmapRecord(); bitmapFirst = await BM.checkBitmaps(scan, h, async p => (await ordFetch(p, 30000, [ORD_LIST])).r.text(), async (n, hh) => rec && rec.upTo >= hh - 1 ? (rec.claims[n] || []).some(c => c.block < hh) : undefined); } catch (e) {}
  let runesHtml = null; if (scan.txs.some(t => t.rune && t.rune.etched)) try { runesHtml = await (await ordFetch('/block/' + h, 45000, [ORD_LIST])).r.text(); } catch (e) {}
  let space = null; try { space = spaceOfBlock(scan, raw.value.bytes, hash, sum.value.list, h); } catch (e) { console.log('  ' + h + ': blockspace not counted (' + e.message + ')'); }
  const M = BM.buildManifest({height: h, time: null, scan, rawSite: raw.value.site, hash, hashSite: 'https://mempool.space',
    secondHash: second.status === 'fulfilled' ? second.value.hash : null, secondSite: second.status === 'fulfilled' ? second.value.site : null,
    summary: sum.value.list, summarySite: sum.value.site, tags: tags.status === 'fulfilled' ? tags.value : null, tagSite: 'https://ordpool.space',
    ordIds: ids, ordSite: idsBy, runesHtml, bitmapFirst});
  Object.defineProperty(M, 'space', {value: space, enumerable: false});   // (kept out of the Block Manifest's own output)
  let fees = null; if (scan.hash === hash) try { fees = FEES.feesOf(raw.value.bytes, scan.txs, sum.value.list); } catch (e) { console.log('  ' + h + ': fees to the decimal not worked out (' + e.message + ')'); }
  Object.defineProperty(M, 'fees', {value: fees, enumerable: false});   // (23 Dec 2026: its fee rates to the decimal, for the corridor shelves job)
  return M;
}

/* ---------- the blocks of one UTC day (by the time written in each block) ---------- */
async function blockAt(ts) { return (await mpJson('/api/v1/mining/blocks/timestamp/' + ts, 20000)).j; }
async function blocksOfDay(t0, t1) {
  const lo = await blockAt(t0 - 7200), hi = await blockAt(Math.min(t1 + 7200, Math.floor(Date.now() / 1000)));
  const out = new Map();
  for (let h = hi.height; h >= lo.height; ) {
    const list = (await mpJson('/api/v1/blocks/' + h, 20000)).j;
    if (!list.length) break;
    for (const b of list) if (b.timestamp >= t0 && b.timestamp < t1) out.set(b.height, b);
    h = list[list.length - 1].height - 1;
  }
  return [...out.values()].sort((a, b) => a.height - b.height);
}

/* ---------- only the last 31 days are kept (28 Dec 2026) ----------
   An older day's JSON and CSV are deleted, and only its totals stay, in the index's `earlier` list: the charts of every day so far
   are drawn from it. The 31 days are counted back from the newest day saved, so if this job stops for a while nothing goes until a
   new day is in. A file is deleted only once its day's totals are in `earlier`. */
const KEEP_DAYS = 31;
function keepNewest(out, index) {
  const newest = index.days[index.days.length - 1].day, cut = new Date(Date.parse(newest + 'T00:00:00Z') - (KEEP_DAYS - 1) * 864e5).toISOString().slice(0, 10);
  const E = new Map((index.earlier || []).map(d => [d.day, d])), dir = path.join(out, 'days');
  for (const {day, blocks, firstBlock, lastBlock, transactions, totalFees, inscriptions, runes, 'BRC-20': brc20, made} of index.days) {
    if (day < cut) E.set(day, {day, blocks, firstBlock, lastBlock, transactions, totalFees, inscriptions, runes, 'BRC-20': brc20, made}); else E.delete(day);
  }
  index.keeps = KEEP_DAYS;
  index.days = index.days.filter(d => d.day >= cut);
  index.earlier = [...E.values()].sort((a, b) => a.day < b.day ? -1 : 1);
  const gone = fs.readdirSync(dir).filter(f => { const m = /^(\d{4}-\d{2}-\d{2})\.(json|csv)$/.exec(f); return m && m[1] < cut && E.has(m[1]); });
  for (const f of gone) fs.unlinkSync(path.join(dir, f));
  // every day in the list has its files: if one is missing, the last save did not come whole, and this one must not take its place
  for (const d of index.days) for (const x of ['json', 'csv']) if (!fs.existsSync(path.join(dir, d.day + '.' + x))) throw new Error('days/' + d.day + '.' + x + ' is missing: nothing is saved');
  return [...new Set(gone.map(f => f.slice(0, 10)))];
}

/* ---------- shared with ord-fill.js (29 Dec 2026) ---------- */
// the day's inscription check, added up from its blocks: how many agreed, how many were not checked, and by whom (blocks each)
function inscriptionChecks(K, blocks) {
  K.inscriptions = [0, 0]; K.inscriptionsListed = 0; K.inscriptionsNotChecked = 0; delete K.inscriptionsCheckedByOrdpoolOnly; const by = {};
  for (const b of blocks) {
    const c = b.checked; if (!c) continue;
    if (c.inscriptions) { K.inscriptions[0] += c.inscriptions[0]; K.inscriptions[1] += c.inscriptions[1]; K.inscriptionsListed += c.inscriptions[2]; if (c.inscriptions[1]) { const w = /^ord /.test((b.sources || {}).inscriptions || '') ? 'ord' : 'ordinals.com'; by[w] = (by[w] || 0) + 1; } }
    else if ((b.counts || {}).inscriptions > 0) { K.inscriptionsNotChecked++; if (c.kinds) K.inscriptionsCheckedByOrdpoolOnly = (K.inscriptionsCheckedByOrdpoolOnly || 0) + 1; }
  }
  K.inscriptionsBy = by;
}
// plain words for every check that could not be made, and pairs that were never filled set to null
function notesOf(K, robot) {
  const notes = [];
  if (K.notRead) notes.push(K.notRead + ' block' + (K.notRead === 1 ? ' was' : 's were') + ' not read at all (no site gave its bytes or transaction list): see notRead on each.');
  if (K.secondSiteNotAsked) notes.push('For ' + K.secondSiteNotAsked + ' block' + (K.secondSiteNotAsked === 1 ? '' : 's') + ', no second site answered, so the hash was only checked against its own bytes.');
  if (K.kindsNotChecked) notes.push('For ' + K.kindsNotChecked + ' block' + (K.kindsNotChecked === 1 ? '' : 's') + ', ordpool.space did not answer, so their kinds were read once and not checked (null on those blocks).');
  const poolOnly = K.inscriptionsCheckedByOrdpoolOnly || 0, by0 = K.inscriptionsNotChecked - poolOnly;   // (24 Dec 2026: said as it is: ordpool.space's tags say which transactions hold an inscription, so these were checked, by one site and not two)
  if (poolOnly) notes.push('For ' + poolOnly + ' block' + (poolOnly === 1 ? '' : 's') + ' with inscriptions, ordinals.com gave no list, so their inscriptions were checked against ordpool.space only (null on those blocks).');
  if (by0) notes.push('For ' + by0 + ' block' + (by0 === 1 ? '' : 's') + ' with inscriptions, ordinals.com did not answer, so their inscriptions were not checked (null on those blocks). It was not a disagreement.');
  if ((poolOnly || by0 || K.runesEtchedNotChecked) && robot) notes.push('ordinals.com asked GitHub\'s computer to show it is a person, which this job does not try to do.');
  if (K.runesEtchedNotChecked) notes.push('For ' + K.runesEtchedNotChecked + ' block' + (K.runesEtchedNotChecked === 1 ? '' : 's') + ', ordinals.com did not say which runes were made, so etchings were not checked.');
  if (K.feesMissing) notes.push('Fees: ' + K.feesMissing + ' block' + (K.feesMissing === 1 ? ' has' : 's have') + ' no fee figure (see feesNote on each), so the day\'s fee total leaves ' + (K.feesMissing === 1 ? 'it' : 'them') + ' out and is lower than the real total.');
  if (K.feesNotProven) notes.push('Fees: for ' + K.feesNotProven + ' block' + (K.feesNotProven === 1 ? '' : 's') + ', the fee total could not be proven against what the coinbase pays out (a miner may take less than it could): those totals are mempool.space\'s.');
  if (K.differences) notes.push(K.differences + ' difference' + (K.differences === 1 ? '' : 's') + ' between this reader and the second sites across the day: open a block in the Block Manifest to see each one.');
  for (const k of ['kinds', 'inscriptions', 'runesEtched']) if (K[k] && K[k][1] === 0) K[k] = null;   // (nothing was checked: null, not [0, 0])
  if (!notes.length) notes.push('Every block was read and every check was made.');
  return notes;
}
const WHAT = 'Every Bitcoin block whose time falls in this UTC day, read the Block Manifest way: each block’s transactions sorted into Agent Blockhall’s hall kinds (counts), its fees and who mined it, and its checks: its hash worked out from its own bytes and asked of a second site, each transaction’s id and size worked out from the bytes against mempool.space’s list, its kinds against ordpool.space’s tags, its inscriptions against what ord reads in the same bytes (ord is the free program ordinals.com runs on: GitHub runs it here; a block whose sources.inscriptions is ordinals.com was checked against that site’s list instead; totals.checked.inscriptionsBy counts the blocks of each), and rune etchings against the runes ordinals.com says the block made. [matched, of] pairs. null means that check could not be made because a site did not answer: it is not a disagreement. totals.notes says in plain words which checks could not be made.';
// the day as a spreadsheet: one row per block (text written by miners stays out of it)
// (was: the day's spreadsheet as it is saved, when it is written again: it keeps its own columns, so a kind that was not counted
// when the day was made never turns up as 0)
function csvOf(day, blocks, was) {
  const col = k => 'kind_' + k.replace(/[^a-z0-9]+/gi, '_').toLowerCase(), had = was ? new Set(was.split('\n')[0].split(',')) : null;
  const kinds = BM.KIND_NAMES.filter(k => !had || had.has(col(k))), q = v => v == null ? '' : String(v);
  const head = ['day', 'height', 'hash', 'time_utc', 'mined_by', 'transactions', 'fees_sats'].concat(kinds.map(col))
    .concat(['ids_matched', 'ids_of', 'kinds_agreed', 'kinds_of', 'inscriptions_agreed', 'inscriptions_of', 'hash_second_site_agrees', 'differences', 'not_read']);
  const rows = [head.join(',')];
  for (const b of blocks) rows.push([day, b.height, b.hash, b.time, b.minedBy ? '"' + b.minedBy.replace(/"/g, '""').replace(/^[=+\-@]/, "'$&") + '"' : '', b.transactions, b.totalFees].map(q)
    .concat(kinds.map(k => q(b.counts ? b.counts[k] || 0 : '')))
    .concat(b.checked ? [b.checked.ids[0], b.checked.ids[1], b.checked.kinds && b.checked.kinds[0], b.checked.kinds && b.checked.kinds[1], b.checked.inscriptions && b.checked.inscriptions[0], b.checked.inscriptions && b.checked.inscriptions[1], b.checked.secondSite && b.checked.secondSite.agrees, b.checked.differences, ''].map(q) : ['', '', '', '', '', '', '', '', q(b.notRead).replace(/,/g, ';')]).join(','));
  return rows.join('\n') + '\n';
}

/* ---------- the day ---------- */
const sumInto = (T, o) => { for (const [k, v] of Object.entries(o || {})) T[k] = (T[k] || 0) + v; };
async function main() {
  const dayArg = process.argv[2] && /^\d{4}-\d{2}-\d{2}$/.test(process.argv[2]) ? process.argv[2] : null;
  const out = process.argv[dayArg ? 3 : 2] || process.argv[3] || 'data';
  const day = dayArg || new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const t0 = Date.parse(day + 'T00:00:00Z') / 1000, t1 = t0 + 86400;
  if (t1 > Date.now() / 1000) throw new Error(day + ' has not finished yet (UTC)');
  console.log('Daily Data for ' + day);
  const list = await blocksOfDay(t0, t1);
  console.log(list.length + ' blocks: ' + (list.length ? list[0].height + ' to ' + list[list.length - 1].height : 'none'));
  const blocks = [], T = {transactions: 0, totalFees: 0, counts: {}, pools: {}, checked: {hashFromItsBytes: 0, secondSiteAgrees: 0, secondSiteAsked: 0, ids: [0, 0], sizes: [0, 0], kinds: [0, 0], inscriptions: [0, 0], inscriptionsListed: 0, runesEtched: [0, 0], differences: 0, notRead: 0,
    secondSiteNotAsked: 0, kindsNotChecked: 0, inscriptionsNotChecked: 0, runesEtchedNotChecked: 0}};
  const spaceBlocks = [];
  for (const b of list) {
    let M = null, err = null;
    for (let tries = 0; tries < 3 && !M; tries++) { try { M = await readBlock(b.height, b.id); } catch (e) { err = e; await sleep(15000); } }
    const pool = b.extras && b.extras.pool ? b.extras.pool.name : null;
    if (!M) { console.log('  ' + b.height + ': not read (' + (err && err.message) + ')'); T.checked.notRead++; spaceBlocks.push({height: b.height, split: null}); blocks.push({height: b.height, hash: b.id, time: new Date(b.timestamp * 1000).toISOString().replace('.000', ''), minedBy: pool, notRead: String(err && err.message || err)}); continue; }
    spaceBlocks.push({height: b.height, split: M.space || null});
    const C = M.checked;
    const rec = {height: b.height, bitmap: b.height + '.bitmap', hash: b.id, time: new Date(b.timestamp * 1000).toISOString().replace('.000', ''), minedBy: pool || M.block.minedBy,
      transactions: M.block.transactions, totalFees: M.block.totalFees, feesNote: M.block.feesNote, counts: M.counts,
      checked: {hashFromItsBytes: C.blockHash.fromItsOwnBytes, secondSite: C.blockHash.secondSite, ids: [C.transactions.matched, C.transactions.of], sizes: [C.sizes.matched, C.sizes.of],
        kinds: C.kinds.agreed != null ? [C.kinds.agreed, C.kinds.of] : null, inscriptions: C.inscriptions.agreed != null ? [C.inscriptions.agreed, C.inscriptions.of, C.inscriptions.listed] : null,
        runesEtched: C.runesEtched ? [C.runesEtched.made, C.runesEtched.tried] : null, differences: C.differences.length, feesAgainstCoinbase: C.fees ? C.fees.agrees : null},
      sources: M.sources, blockManifest: PORTAL + 'block-manifest.html?block=' + b.height};
    blocks.push(rec);
    T.transactions += rec.transactions; if (rec.totalFees != null) T.totalFees += rec.totalFees; else T.checked.feesMissing = (T.checked.feesMissing || 0) + 1;
    if (rec.checked.feesAgainstCoinbase === true) T.checked.feesCheckedByCoinbase = (T.checked.feesCheckedByCoinbase || 0) + 1; else if (rec.totalFees != null) T.checked.feesNotProven = (T.checked.feesNotProven || 0) + 1; sumInto(T.counts, rec.counts); if (rec.minedBy) T.pools[rec.minedBy] = (T.pools[rec.minedBy] || 0) + 1;
    const K = T.checked; if (rec.checked.hashFromItsBytes) K.hashFromItsBytes++; if (rec.checked.secondSite) { K.secondSiteAsked++; if (rec.checked.secondSite.agrees) K.secondSiteAgrees++; }
    for (const k of ['ids', 'sizes', 'kinds', 'runesEtched']) if (rec.checked[k] && rec.checked[k][0] != null) { K[k][0] += rec.checked[k][0]; K[k][1] += rec.checked[k][1]; }
    K.differences += rec.checked.differences;
    // (where a site did not answer, that check was not made: counted, so a reader never takes it for "0 of 0")
    if (!rec.checked.secondSite) K.secondSiteNotAsked++;
    if (!rec.checked.kinds) K.kindsNotChecked++;
    if (rec.checked.runesEtched && rec.checked.runesEtched[0] == null) K.runesEtchedNotChecked++;
    console.log('  ' + b.height + ': ' + rec.transactions + ' txs, ids ' + rec.checked.ids.join('/') + ', kinds ' + (rec.checked.kinds || ['-']).join('/') + ', inscriptions ' + (rec.checked.inscriptions || ['-']).slice(0, 2).join('/') + ', differences ' + rec.checked.differences);
  }
  const K = T.checked; inscriptionChecks(K, blocks);
  const notes = notesOf(K, !!site(new URL(ORD_LIST).host).robot);
  T.notes = notes;
  const file = {
    data: 'Agent Blockhall Daily Data ' + VERSION, day, utc: {from: new Date(t0 * 1000).toISOString().replace('.000', ''), to: new Date(t1 * 1000).toISOString().replace('.000', '')},
    made: new Date().toISOString().replace(/\.\d{3}/, ''), licence: LICENCE,
    what: WHAT,
    totals: Object.assign({blocks: blocks.length, firstBlock: blocks.length ? blocks[0].height : null, lastBlock: blocks.length ? blocks[blocks.length - 1].height : null}, T),
    blocks,
    links: {page: PORTAL + 'daily.html?day=' + day, blockManifest: PORTAL + 'block-manifest.html?block=<height>', track: PORTAL + 'track.html?track=block', agentBlockhall: PORTAL + 'block-cube.html', mcpTool: 'io.github.bitmap22/agent-blockhall (dailyData)', csv: RAW + 'days/' + day + '.csv'}
  };
  fs.mkdirSync(path.join(out, 'days'), {recursive: true});
  fs.writeFileSync(path.join(out, 'days', day + '.json'), JSON.stringify(file));
  fs.writeFileSync(path.join(out, 'days', day + '.csv'), csvOf(day, blocks));
  // the index: the days kept, and the totals of every day before them
  const ip = path.join(out, 'index.json');
  let index = {data: 'Agent Blockhall Daily Data', licence: LICENCE, days: []};
  try { index = JSON.parse(fs.readFileSync(ip, 'utf8')); } catch (e) { if (fs.readdirSync(path.join(out, 'days')).some(f => !f.startsWith(day))) throw new Error('the list of days could not be read (' + e.message + '), and there are days saved: nothing is saved'); }
  index.days = (index.days || []).filter(d => d.day !== day);
  index.days.push({day, blocks: blocks.length, firstBlock: file.totals.firstBlock, lastBlock: file.totals.lastBlock, transactions: T.transactions, totalFees: T.totalFees,
    inscriptions: T.counts.inscriptions || 0, runes: T.counts.runes || 0, 'BRC-20': T.counts['BRC-20'] || 0, notRead: T.checked.notRead, made: file.made, notes, json: RAW + 'days/' + day + '.json', csv: RAW + 'days/' + day + '.csv'});
  index.days.sort((a, b) => a.day < b.day ? -1 : 1);
  const gone = keepNewest(out, index);
  index.updated = file.made; index.licence = LICENCE;
  index.links = {page: PORTAL + 'daily.html', mcpTool: 'io.github.bitmap22/agent-blockhall (dailyData)', agentBlockhall: PORTAL + 'block-cube.html'};
  fs.writeFileSync(ip, JSON.stringify(index, null, 1));
  // Blockspace Share: the day's bytes by kind (space/days/<day>.json and space/index.json)
  const sp = SP.dayRecord(day, spaceBlocks); SP.writeDay(out, sp);
  console.log('Blockspace Share: ' + sp.read + ' of ' + sp.blocks + ' blocks counted, ' + sp.size + ' bytes; fees of ' + sp.feesRead + ' blocks, ' + sp.fees + ' sats');
  console.log('Wrote ' + day + ': ' + blocks.length + ' blocks, ' + T.transactions + ' transactions, ids ' + T.checked.ids.join('/') + ', kinds ' + (T.checked.kinds || ['not checked']).join('/') + ', inscriptions ' + (T.checked.inscriptions || ['not checked']).join('/') + ', not read ' + T.checked.notRead);
  console.log('Notes: ' + notes.join(' | '));
  console.log('Kept in full: ' + index.days.length + ' days, ' + index.days[0].day + ' to ' + index.days[index.days.length - 1].day + (gone.length ? '. Deleted (only their totals stay): ' + gone.join(', ') : '. No day was old enough to go.'));
}
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
module.exports = {readBlock, mpJson, sleep, BM, SP, blocksOfDay, rawBlockOf, spaceOfBlock, summaryOf, keepNewest, KEEP_DAYS, ORD, inscriptionChecks, notesOf, csvOf, WHAT};   // (the corridor's shelves read their blocks the same way: .github/shelves/build-shelves.js)
