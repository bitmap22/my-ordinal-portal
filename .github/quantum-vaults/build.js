/* Agent Blockhall's Quantum Vault Record, by bitmap22. Always free.
   A "quantum vault" is a lock built from hashes and one-time secrets instead of a wallet key, working under Bitcoin's rules as
   they are today. This keeps one record of them: it reads every Bitcoin block from 977,000 on with the portal's own reader
   (Quantum Vault Read, agent-blockhall-mcp/server/vault.js), and four older blocks by name (where StarkWare's first three
   vaults were made and the first was opened), and writes down
     - every vault MADE whose lock is written out in full on the chain (so it is seen while it rests),
     - every vault OPENED, but only once the coin it spends has been looked up and is locked to exactly that lock,
     - which inscriptions sit in a resting vault (asked of ordinals.com, which follows every sat), and when each left,
     - and big locks of no design the reader knows: listed only, never called a vault, so a new design is noticed.
   It says which design a lock has. It does NOT say a lock is safe: these designs are new research nobody outside has checked.
   When the reader learns a new design, the blocks listed under unknown are read again, so a lock it now knows is moved to
   the vaults.
   Run by GitHub (the Quantum Vault Record workflow) a stretch of blocks at a time until it reaches the newest block, then it
   keeps up. What it has read is saved before ordinals.com is asked anything, and when ordinals.com does not answer it stops
   asking and keeps a list (toAsk) for its next run, so no block is read twice and no vault is forgotten (1.2.0).
   Usage: node build.js <data folder> [minutes]      (QV_FROM and QV_TO: a short stretch, for trying it only)
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const V = require(path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'vault.js'));
const VERSION = '1.2.0', UA = 'agent-blockhall-mcp/quantum-vault-record-' + VERSION + ' (+https://ordportal.com/block-cube.html)';
const FROM = +(process.env.QV_FROM || 977000), TO = +(process.env.QV_TO || 0), SAFE = 6, UNKNOWN_MAX = 300, ASK_MAX = 300, QUIET_MAX = 3, TOASK_MAX = 3000;
// blocks older than FROM that are read by name: StarkWare QSB's first three vaults were made in 945,090, 949,973 and 958,306,
// and the third was opened in 964,199 (read from the chain on 5 Dec 2026, two sources agreeing)
const ALSO = process.env.QV_FROM ? [] : [945090, 949973, 958306, 964199];
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal)';

/* ---------- being gentle with the sites (the same way as the Bitmap Record): 6 a second per site, rest any site that asks ---------- */
const MIRRORS = ['https://mempool.space', 'https://ordpool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'];
const PACE = {rate: 6, burst: 30, rest: 30}, sites = new Map();
const site = h => { let b = sites.get(h); if (!b) sites.set(h, b = {tok: PACE.burst, t: Date.now(), restUntil: 0}); return b; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function paceWait(host) { const b = site(host); for (;;) { const now = Date.now(); b.tok = Math.min(PACE.burst, b.tok + (now - b.t) / 1000 * PACE.rate); b.t = now; if (b.tok >= 1) { b.tok -= 1; return; } await sleep(Math.ceil((1 - b.tok) / PACE.rate * 1000)); } }
let nF={},slowF=[];async function fetchT(url,ms){const t=Date.now(),h=new URL(url).host;try{const r=await fetchT0(url,ms);nF[h+' ok']=(nF[h+' ok']||0)+1;return r;}catch(e){nF[e.message]=(nF[e.message]||0)+1;throw e;}finally{if(h==='ordinals.com')console.log('ask '+url.slice(20,50)+' '+(Date.now()-t)+' ms '+JSON.stringify(nF));if(Date.now()-t>3000)slowF.push(url.slice(8,60)+' '+(Date.now()-t));}}
async function fetchT0(url, ms) {
  const host = new URL(url).host, b = site(host);
  if (b.restUntil > Date.now()) throw new Error('resting ' + host);
  await paceWait(host);
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), ms || 20000);
  let r;
  try { r = await fetch(url, {signal: ctl.signal, headers: {'User-Agent': UA, Accept: 'application/json, text/plain, */*'}}); } catch (e) { b.restUntil = Date.now() + PACE.rest * 1000; throw new Error('no answer from ' + host); } finally { clearTimeout(timer); }
  if (r.status === 429 || r.status === 503) { b.restUntil = Date.now() + (+r.headers.get('retry-after') || PACE.rest) * 1000; throw new Error('http ' + r.status + ' from ' + host); }
  if (!r.ok) throw new Error('http ' + r.status + ' from ' + host);
  return r;
}
let at = 0;
async function mp(p, ms) {
  let err = null;
  for (let round = 0; round < 3; round++) {
    for (let k = 0; k < MIRRORS.length; k++) { const i = (at + k) % MIRRORS.length; try { const r = await fetchT(MIRRORS[i] + p, ms); at = i; return r; } catch (e) { err = e; } }
    await sleep(20000);
  }
  throw err || new Error('no site answered');
}
const unhex = h => { if (!/^([0-9a-f]{2})+$/i.test(h)) throw new Error('not hex'); const u = new Uint8Array(h.length >> 1); for (let i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; };
const txBytes = async id => unhex((await (await mp('/api/tx/' + id + '/hex', 30000)).text()).trim());
const txBlock = async id => { const s = await (await mp('/api/tx/' + id + '/status', 20000)).json(); return s && s.confirmed ? s.block_height : null; };
// which inscriptions sit in an output, as ordinals.com follows them (its recursive endpoint /r/utxo). null: it could not be asked;
// 'gone': ordinals.com does not have that output (it has been spent, so it holds nothing now)
let asked = 0, quiet = 0, askStop = Infinity;   // (quiet: how many asks in a row had no answer. After QUIET_MAX it is not asked again this run)
async function inscriptionsIn(outpoint) {
  if (asked >= ASK_MAX || quiet >= QUIET_MAX || Date.now() >= askStop) return null; asked++;
  for (let a = 0; a < 3; a++) {
    try { const j = await (await fetchT('https://ordinals.com/r/utxo/' + outpoint, 20000)).json(); quiet = 0; if (!j || !Array.isArray(j.inscriptions)) return null; return j.inscriptions.filter(x => typeof x === 'string' && /^[0-9a-f]{64}i\d{1,6}$/.test(x)).slice(0, 2000); }
    catch (e) { if (/http 404/.test(e.message)) { quiet = 0; return 'gone'; } if (a < 2) await sleep(8000 * (a + 1)); }
  }
  quiet++; return null;
}

/* ---------- one block ---------- */
async function readBlock(h) {
  const hash = (await (await mp('/api/block-height/' + h, 20000)).text()).trim();
  if (!/^[0-9a-f]{64}$/.test(hash)) throw new Error('no hash for block ' + h);
  const X = new Uint8Array(await (await mp('/api/block/' + hash + '/raw', 120000)).arrayBuffer());
  if (V.hex(V.sha256(V.sha256(X.subarray(0, 80))).reverse()) !== hash) throw new Error('block ' + h + ': its bytes do not match its hash');
  const tt=Date.now();const SS=V.scanBlock(X);if(Date.now()-tt>1500)console.log('  scan alone '+(Date.now()-tt)+' ms');return SS;
}
function note(R, h, u) { if (R.unknown.length >= UNKNOWN_MAX) R.unknown.shift(); R.unknown.push(Object.assign({block: h}, u)); }
async function doBlock(h, R, run) {
  const t0=Date.now();const S = await readBlock(h);const t1=Date.now();console.log('block '+h+': read+scan '+(t1-t0)+' ms, made '+S.made.length+' opened '+S.opened.length+' mayOpen '+S.mayOpen.length+' unknown '+S.unknown.length+' '+JSON.stringify(nF)+' '+slowF.join(' | '));nF={};slowF=[];
  for (const m of S.made) {
    const id = m.tx + ':' + m.output, old = R.vaults[id];
    if (old) Object.assign(old, {design: m.design, sats: m.sats, made: {block: h, tx: m.tx}, madeSeen: true});   // (met again, or met after its opening: what is known of it is kept)
    else R.vaults[id] = {design: m.design, sats: m.sats, made: {block: h, tx: m.tx}, madeSeen: true, opened: null, inscriptions: null};
  }
  for (const e of S.opened.concat(S.mayOpen)) {
    const id = e.spends.txid + ':' + e.spends.vout, was = R.vaults[id];
    if (was && was.opened && was.opened.tx === e.tx && was.opened.input === e.input) continue;   // (a block read again: this opening was proven the first time, and a coin is spent only once)
    const prev = await txBytes(e.spends.txid), c = V.confirm(e, prev);
    if (!c.proven) {
      const T = V.readTx(prev, 0), o = T.outs[e.spends.vout], l = o ? o.spk[1] - o.spk[0] : 0;
      if (e.lockSha256) note(R, h, {tx: e.tx, input: e.input, what: 'a lock with the shape of ' + e.name + ', but the coin it spends is not locked to it'});
      else if (l >= 600) note(R, h, {tx: e.tx, input: e.input, lockBytes: l, spends: id, what: 'a spend from a written-out lock of no known design'});
      continue;
    }
    let v = R.vaults[id];
    if (!v) v = R.vaults[id] = {design: c.design, sats: c.sats, made: {block: await txBlock(e.spends.txid), tx: e.spends.txid}, madeSeen: false, opened: null, inscriptions: null};
    v.opened = {block: h, tx: e.tx, input: e.input};
    for (const iid of v.inscriptions || []) { const I = R.inscriptions[iid]; if (I && I.vault === id && I.until == null) I.until = h; }
    run.opened.push({id, tx: e.tx, outs: V.readTx(await txBytes(e.tx), 0)});
  }
  for (const u of S.unknown) note(R, h, {tx: u.tx, output: u.output, input: u.input, lockBytes: u.lockBytes, what: u.what});
}
const put = (R, iid, id, v, until) => { const old = R.inscriptions[iid]; if (old && old.vault !== id) { (R.past[iid] = R.past[iid] || []).push(old); if (R.past[iid].length > 20) R.past[iid].shift(); } R.inscriptions[iid] = {vault: id, design: v.design, since: v.made.block, until}; };
// what sits in the vaults: asked of ordinals.com once for each resting vault (a vault is one coin: what is in it never changes).
// A vault already opened holds nothing now; when it was the only coin its opening spent, what its opening's outputs hold came out of it.
// An opening whose outputs could not be asked about waits in toAsk (by its vault), and is asked about on the next run.
async function contents(R, run) {
  console.log('contents: list '+(R.toAsk||[]).length+' run '+run.opened.length);
  const later = [], had = new Set(run.opened.map(o => o.id));
  const list = run.opened.concat((R.toAsk || []).filter(id => !had.has(id) && R.vaults[id] && R.vaults[id].opened).map(id => ({id, tx: R.vaults[id].opened.tx})));
  for (const o of list) {
    const v = R.vaults[o.id]; if (!v || v.inscriptions != null) continue;
    if (o.outs && o.outs.ins.length !== 1) continue;
    if (quiet >= QUIET_MAX || asked >= ASK_MAX || Date.now() >= askStop) { later.push(o.id); continue; }
    if (!o.outs) { try { o.outs = V.readTx(await txBytes(o.tx), 0); } catch (e) { later.push(o.id); continue; } if (o.outs.ins.length !== 1) continue; }
    const got = []; let all = true;
    for (let k = 0; k < Math.min(o.outs.outs.length, 4); k++) { const L = await inscriptionsIn(o.tx + ':' + k); if (L == null) { all = false; break; } if (L !== 'gone') got.push(...L); }
    if (!all) { later.push(o.id); continue; }
    if (got.length) { v.inscriptions = got; v.inscriptionsHow = 'what its opening\'s outputs held when this record read them (the vault was the only coin that opening spent)'; for (const iid of got) put(R, iid, o.id, v, v.opened.block); }
  }
  R.toAsk = Array.from(new Set(later)).slice(-TOASK_MAX);
  for (const id of Object.keys(R.vaults)) {
    const v = R.vaults[id]; if (v.opened || v.inscriptions != null || (v.askedAt != null && R.upTo - v.askedAt < 36)) continue;
    const L = await inscriptionsIn(id); if (L == null) continue;
    if (L === 'gone') { v.askedAt = R.upTo; continue; }   // (already spent: its opening is in a block this record has not reached yet, or was not proven; asked again 36 blocks on)
    delete v.askedAt;
    v.inscriptions = L; v.inscriptionsHow = 'ordinals.com, asked when the vault was resting'; for (const iid of L) put(R, iid, id, v, null);
  }
}

(async () => {
  const dir = process.argv[2], minutes = +(process.argv[3] || 50);
  if (!dir) throw new Error('usage: node build.js <data folder> [minutes]');
  const file = path.join(dir, 'record.json'), stop = Date.now() + minutes * 60000;
  let R = null; try { R = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  if (!R || R.from !== FROM) R = {record: 'Agent Blockhall Quantum Vault Record ' + VERSION, from: FROM, upTo: FROM - 1, vaults: {}, inscriptions: {}, past: {}, unknown: []};
  // the reader has learnt something since this record was last written: read the blocks under unknown again
  const reader = 'Quantum Vault Read ' + V.VERSION;
  if (R.reader && R.reader !== reader) R.again = Array.from(new Set((R.again || []).concat(R.unknown.map(u => u.block)))).sort((a, b) => a - b);
  R.record = 'Agent Blockhall Quantum Vault Record ' + VERSION; R.reader = reader; R.past = R.past || {}; R.alsoRead = R.alsoRead || [];
  // (from 22 Dec 2026 ordinals.com stopped answering GitHub's machines, and until 1.2.0 an opening it was not asked about was not asked about again: those are put on the list once)
  if (!R.toAsk) R.toAsk = Object.keys(R.vaults).filter(id => { const v = R.vaults[id]; return v.opened && v.opened.block > 981131 && v.inscriptions == null; });
  askStop = stop + 5 * 60000;   // (the job itself may run 70 minutes, reading takes up to 50: asking ends 5 minutes after that)
  const tip = +(await (await mp('/api/blocks/tip/height', 20000)).text()), end = TO || tip - SAFE;   // (the newest few blocks wait: they could still change)
  const save = () => {
    const ids = Object.keys(R.vaults), rest = ids.filter(k => !R.vaults[k].opened), ins = Object.keys(R.inscriptions), by = {};
    for (const k of ids) by[R.vaults[k].design] = (by[R.vaults[k].design] || 0) + 1;
    R.designs = Object.fromEntries(Object.entries(V.DESIGNS).map(([k, d]) => [k, {name: d.name, by: d.by, seen: d.seen}]));
    R.about = 'Every quantum vault the portal\'s reader can prove, read from every Bitcoin block from ' + FROM.toLocaleString('en-US') + ' to ' + R.upTo.toLocaleString('en-US') + (R.alsoRead.length ? ', and from ' + R.alsoRead.length + ' older blocks read by name (alsoRead)' : '') + '. vaults: each by its coin (transaction id:output), with its design, sats, where it was made, and where it was opened (null while it rests). inscriptions: each inscription found in a vault, with the vault, the block it has been there since, and the block it left (null while it rests there). unknown: big locks of no design the reader knows, listed only.';
    R.limits = ['A vault of Espresso PQSB (SegWit) shows only its lock\'s fingerprint while it rests, so it is in this record only once it has been opened.',
      'Blocks before ' + FROM.toLocaleString('en-US') + ' are not read, but for the few named in alsoRead (where StarkWare QSB\'s first three vaults were made and the first was opened). So any other vault made before block ' + FROM.toLocaleString('en-US') + ' is in this record only if it was opened in that block or later.',
      'A vault of a design the reader does not know, or of a known design with other settings, is not in this record (it may be under unknown).',
      'Which inscriptions a vault holds is asked of ordinals.com once, while the vault rests; a vault opened before this record reached it has a list only when it was the only coin its opening spent and what came out had not moved on. When ordinals.com does not answer, the vault waits under toAsk and is asked about on a later run; what it held may have moved on by then.',
      'When the reader learns a new design, the blocks listed under unknown are read again. unknown keeps its newest ' + UNKNOWN_MAX + ' entries.',
      'The newest ' + SAFE + ' blocks are not read yet (they could still change), so this record is always a little behind the chain: see upTo.'];
    R.note = V.NOTE;
    R.counts = {vaults: ids.length, resting: rest.length, opened: ids.length - rest.length, byDesign: by, inscriptionsResting: ins.filter(k => R.inscriptions[k].until == null).length, inscriptionsLeft: ins.filter(k => R.inscriptions[k].until != null).length, unknown: R.unknown.length};
    R.updated = new Date().toISOString().replace(/\.\d+Z$/, 'Z'); R.licence = LICENCE;
    fs.writeFileSync(file + '.tmp', JSON.stringify(R)); fs.renameSync(file + '.tmp', file);
  };
  let n = 0; const run = {opened: []};
  // the openings read this run that are still to be asked about, put on the list before each save
  const list = () => { R.toAsk = Array.from(new Set((R.toAsk || []).concat(run.opened.filter(o => o.outs.ins.length === 1 && R.vaults[o.id] && R.vaults[o.id].inscriptions == null).map(o => o.id)))).slice(-TOASK_MAX); };
  // one block, whole or not at all: if it cannot be read, the record is left as it was before the block
  const whole = async (h, before) => {
    for (let a = 0; a < 6; a++) { try { const keep = JSON.stringify([R.vaults, R.inscriptions, R.unknown]); try { if (before) before(); await doBlock(h, R, run); return true; } catch (e) { [R.vaults, R.inscriptions, R.unknown] = JSON.parse(keep); throw e; } } catch (e) { console.log('  block ' + h + ': ' + e.message + ' (trying again)'); await sleep(15000 * (a + 1)); } }
    return false;
  };
  // the older blocks read by name, once each; then any blocks to read again with a reader that has learnt a new design
  for (const h of ALSO) { if (R.alsoRead.indexOf(h) >= 0 || Date.now() >= stop) continue; if (!(await whole(h))) { console.log('block ' + h + ' could not be read: the next run tries it again'); break; } R.alsoRead.push(h); R.alsoRead.sort((a, b) => a - b); n++; }
  while (R.again && R.again.length && Date.now() < stop) {
    const h = R.again[0];
    if (!(await whole(h, () => { R.unknown = R.unknown.filter(u => u.block !== h); }))) { console.log('block ' + h + ' could not be read again: the next run tries it again'); break; }
    R.again.shift(); n++;
    if (n % 25 === 0) { list(); save(); }   // (what is read again is kept as it goes)
  }
  if (R.again && !R.again.length) delete R.again;
  R.unknown.sort((a, b) => a.block - b.block);
  for (let h = R.upTo + 1; h <= end && Date.now() < stop && !R.again; h++) {
    if (!(await whole(h))) { console.log('block ' + h + ' could not be read: stopping here, the next run starts again from it'); break; }
    R.upTo = h; n++;
    if (n % 100 === 0) { await contents(R, run); run.opened = []; save(); console.log('read up to block ' + h + ' (' + (end - h) + ' to go)'); }
  }
  list(); save();   // (what was read is safe on disk before anything is asked)
  await contents(R, run); save();
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'behind=' + Math.max(0, end - R.upTo) + '\n');   // (how many blocks it still has to read: the next step starts another run straight away if it is behind)
  console.log('Quantum Vault Record: read ' + n + ' blocks this run, up to block ' + R.upTo + ' of ' + end + '; ' + JSON.stringify(R.counts) + '; asked ordinals.com ' + asked + ' times' + (R.toAsk.length ? '; ' + R.toAsk.length + ' vaults still to ask about' : ''));
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
