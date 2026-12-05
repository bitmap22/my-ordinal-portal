// A one-off look (work branch only, never on main): reads a few named Bitcoin blocks from mempool.space and prints the transactions
// that open or make an unusually large lock, so the portal's own reader can be written from what the chain itself shows.
'use strict';
const crypto = require('crypto');
const HEIGHTS = [978454, 978456, 978542, 978560, 978653];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha = b => crypto.createHash('sha256').update(b).digest();
const hex = b => Buffer.from(b).toString('hex');
async function get(url, bin) {
  for (let a = 0; a < 4; a++) {
    try { const r = await fetch(url, {headers: {'User-Agent': 'ordportal.com (a one-off test read)'}}); if (r.ok) return bin ? Buffer.from(await r.arrayBuffer()) : (await r.text()).trim(); }
    catch (e) {}
    await sleep(3000 * (a + 1));
  }
  throw new Error('no answer: ' + url);
}
function parse(X) {
  let p = 80; const vi = () => { const f = X[p++]; if (f < 253) return f; const n = f === 253 ? 2 : f === 254 ? 4 : 8; let v = 0; for (let i = 0; i < n; i++) v += X[p++] * 2 ** (8 * i); return v; };
  const ntx = vi(), txs = [];
  for (let t = 0; t < ntx; t++) {
    const a = p, ver = X.readUInt32LE(p); p += 4; let sw = 0; if (X[p] === 0 && X[p + 1] === 1) { sw = 1; p += 2; }
    const s = p, nin = vi(), ins = [];
    for (let i = 0; i < nin; i++) { const prev = hex(Buffer.from(X.subarray(p, p + 32)).reverse()), vout = X.readUInt32LE(p + 32); p += 36; const l = vi(), sig = X.subarray(p, p + l); p += l; const seq = X.readUInt32LE(p); p += 4; ins.push({prev, vout, sig, seq, w: []}); }
    const nout = vi(), outs = [];
    for (let i = 0; i < nout; i++) { const v = Number(X.readBigUInt64LE(p)); p += 8; const l = vi(); outs.push({v, spk: X.subarray(p, p + l)}); p += l; }
    const e = p;
    if (sw) for (let i = 0; i < nin; i++) { const n = vi(); for (let k = 0; k < n; k++) { const l = vi(); ins[i].w.push(X.subarray(p, p + l)); p += l; } }
    const lock = X.readUInt32LE(p); p += 4;
    const core = Buffer.concat([X.subarray(a, a + 4), X.subarray(s, e), X.subarray(p - 4, p)]);
    txs.push({n: t, txid: hex(Buffer.from(sha(sha(core))).reverse()), ver, ins, outs, lock, size: p - a, vsize: Math.ceil((core.length * 3 + (p - a)) / 4)});
  }
  return txs;
}
const kind = s => s.length === 34 && s[0] === 0 && s[1] === 32 ? 'p2wsh' : s.length === 22 && s[0] === 0 && s[1] === 20 ? 'p2wpkh' : s.length === 34 && s[0] === 0x51 && s[1] === 32 ? 'p2tr'
  : s.length === 23 && s[0] === 0xa9 && s[22] === 0x87 ? 'p2sh' : s.length === 25 && s[0] === 0x76 ? 'p2pkh' : s[0] === 0x6a ? 'op_return' : 'bare(' + s.length + ')';
const V = require('./vault.js');
const one = hexs => parse(Buffer.concat([Buffer.alloc(80), Buffer.from([1]), Buffer.from(hexs, 'hex')]))[0];
const EXTRA = [978455, 978457, 978458, 978541, 978543, 978559, 978561, 978652, 978654, 978700, 978750, 978800, 970000, 970001, 960000, 950000];
(async () => {
  // A. the reader, over every input of every block read: which locks does it say are Espresso SegWit vaults being opened?
  const found = [];
  for (const h of HEIGHTS.concat(EXTRA)) {
    const id = await get('https://mempool.space/api/block-height/' + h); await sleep(1200);
    const T = parse(await get('https://mempool.space/api/block/' + id + '/raw', true)); await sleep(1200);
    let big = 0, hit = 0;
    for (const t of T) { if (!t.n) continue; t.ins.forEach((x, i) => { if (x.w.length < 3 || x.sig.length) return; const last = x.w[x.w.length - 1]; if (last.length >= 600) big++; const r = V.pqsbSegwit(last); if (r) { hit++; found.push({h, t, i, r, last}); } }); }
    console.log('block', h, 'transactions', T.length, '| inputs with a lock of 600 bytes or more:', big, '| read as an Espresso vault opening:', hit);
  }
  // B. each one checked against the chain: the coin it spends must be locked to exactly this lock's fingerprint
  console.log('\n=== each opening, checked');
  for (const f of found) { const x = f.t.ins[f.i]; const prev = one(await get('https://mempool.space/api/tx/' + x.prev + '/hex')); await sleep(1200); const st = JSON.parse(await get('https://mempool.space/api/tx/' + x.prev + '/status')); await sleep(1200);
    const spk = prev.outs[x.vout].spk, want = Buffer.concat([Buffer.from([0, 32]), sha(f.last)]);
    console.log('opened in block', f.h, 'tx', f.t.txid, 'input', f.i, JSON.stringify(f.r), '| vault made in block', st.block_height, 'tx', x.prev + ':' + x.vout, prev.outs[x.vout].v + ' sats', '| fingerprint matches the lock:', Buffer.compare(spk, want) === 0); }
  // C. the older-style spends seen in block 978,560: what lock did each coin sit behind?
  console.log('\n=== the locks behind the older-style spends');
  for (const k of ['7a7d29122b77a77e42b7f3f2f371ceb9d34dfcf071fdf61e899c2568793c1f21:0', '2fd631e98c8ee275980b3c08812efb3f7d0fa2273e9b677b3bc31824d48a93a7:0']) { const [id, vo] = k.split(':'); const t = one(await get('https://mempool.space/api/tx/' + id + '/hex')); await sleep(1200); const st = JSON.parse(await get('https://mempool.space/api/tx/' + id + '/status')); await sleep(1200); const o = t.outs[+vo];
    console.log(k, 'made in block', st.block_height, o.v + ' sats', kind(o.spk), '| all outputs:', t.outs.map(q => kind(q.spk) + ':' + q.v).join(' ')); console.log('  LOCK ' + hex(o.spk)); }
  // D. the coin put into the big written-out lock in block 978,560: is it an inscription?
  console.log('\n=== the coin put into the 4,696-byte lock');
  const src = one(await get('https://mempool.space/api/tx/a86596b54d7a4a5e62dcf6fb94cf5718f294642566ea91cdc1f3be8003070463/hex')); await sleep(1200);
  src.ins.forEach((x, i) => { const w = x.w, sc = w.length >= 2 ? w[w.length - 2] : null, at = sc ? sc.indexOf(Buffer.from('0063036f7264', 'hex')) : -1; console.log('  input', i, 'witness lengths', JSON.stringify(w.map(v => v.length)), '| ord envelope in its script:', at >= 0, at >= 0 ? '| first bytes after it: ' + hex(sc.subarray(at + 6, at + 60)) : ''); });
  console.log('  outputs', src.outs.map(q => kind(q.spk) + ':' + q.v).join(' '));
  for (const u of ['https://ordinals.com/output/22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726:0', 'https://ordinals.com/inscription/a86596b54d7a4a5e62dcf6fb94cf5718f294642566ea91cdc1f3be8003070463i0']) {
    try { const r = await fetch(u, {headers: {Accept: 'application/json', 'User-Agent': 'ordportal.com (a one-off test read)'}}); const tx = await r.text(); console.log('  ordinals.com', u.split('.com')[1], r.status, tx.slice(0, 900)); } catch (e) { console.log('  ordinals.com did not answer', String(e).slice(0, 80)); }
    await sleep(1500); }
})().catch(e => { console.error(e); process.exit(1); });
