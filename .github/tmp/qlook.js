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
(async () => {
  const B = {};
  for (const h of HEIGHTS) { const id = await get('https://mempool.space/api/block-height/' + h); await sleep(1500); B[h] = parse(await get('https://mempool.space/api/block/' + id + '/raw', true)); console.log('block', h, id, 'transactions:', B[h].length); await sleep(1500); }
  const all = new Map(); for (const h of HEIGHTS) for (const t of B[h]) all.set(t.txid, [h, t]);
  const want = new Set();
  for (const h of HEIGHTS) for (const t of B[h]) {
    if (!t.n) continue;
    let why = '';
    t.ins.forEach((x, i) => { const last = x.w.length ? x.w[x.w.length - 1] : null; if (last && last.length >= 600) why += ' in' + i + ':bigWitnessScript(' + last.length + ')'; if (x.sig.length >= 600) why += ' in' + i + ':bigScriptSig(' + x.sig.length + ')'; if (x.w.length >= 30) why += ' in' + i + ':manyItems(' + x.w.length + ')'; });
    t.outs.forEach((o, i) => { if (/^bare/.test(kind(o.spk)) && o.spk.length > 120) why += ' out' + i + ':bigBareLock(' + o.spk.length + ')'; });
    if (!why) continue;
    console.log('\n=== block ' + h + ' tx #' + t.n + ' ' + t.txid + ' why:' + why);
    console.log('version', t.ver, 'locktime', t.lock, 'bytes', t.size, 'vbytes', t.vsize, 'inputs', t.ins.length, 'outputs', t.outs.length);
    t.outs.forEach((o, i) => console.log('  out' + i, o.v + ' sats', kind(o.spk), o.spk.length > 120 ? 'LOCK ' + hex(o.spk) : hex(o.spk)));
    t.ins.forEach((x, i) => {
      console.log('  in' + i, 'spends', x.prev + ':' + x.vout, 'sequence', x.seq.toString(16), 'scriptSig bytes', x.sig.length, 'witness items', x.w.length, 'lengths', JSON.stringify(x.w.map(v => v.length)));
      if (x.sig.length) console.log('    scriptSig ' + hex(x.sig));
      const last = x.w.length ? x.w[x.w.length - 1] : null;
      if (last && last.length >= 600) { console.log('    witnessScript sha256 ' + hex(sha(last))); console.log('    witnessScript ' + hex(last)); x.w.slice(0, -1).forEach((v, k) => console.log('    item' + k + ' ' + hex(v))); }
      want.add(x.prev + ':' + x.vout);
    });
  }
  console.log('\n=== where those coins came from (when it is in one of the blocks read)');
  for (const k of want) { const [id, vo] = k.split(':'), f = all.get(id); if (!f) { console.log(k, 'not in the blocks read'); continue; } const o = f[1].outs[+vo]; console.log(k, 'made in block', f[0], 'tx #' + f[1].n, o.v + ' sats', kind(o.spk), hex(o.spk), '| that tx: inputs', f[1].ins.length, 'outputs', f[1].outs.map(q => kind(q.spk) + ':' + q.v).join(' ')); }
})().catch(e => { console.error(e); process.exit(1); });
