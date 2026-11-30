// One-off, test only: which 3D models were inscribed straight to this wallet (given by its owner, bitmap22)? Read from the
// transactions themselves (mempool.space's list of the wallet's transactions): each inscription's envelope carries its own type.
// Gentle: one ask at a time, a third of a second apart; at most 400 transactions. (ordinals.com answers this runner 403 now.)
const ADDR = process.argv[2], wait = ms => new Promise(r => setTimeout(r, ms));
const get = async u => { await wait(350); const r = await fetch(u, {headers: {Accept: 'application/json'}, signal: AbortSignal.timeout(20000)}); if (!r.ok) { console.log('STATUS', r.status, u); return null; } return r.json(); };
function envelopes(hex) {   // the content type of each envelope (OP_FALSE OP_IF "ord" ... OP_ENDIF) in one witness item
  const b = Buffer.from(hex, 'hex'), out = [];
  for (let i = 0; i + 6 < b.length; i++) {
    if (!(b[i] === 0 && b[i + 1] === 0x63 && b[i + 2] === 3 && b[i + 3] === 0x6f && b[i + 4] === 0x72 && b[i + 5] === 0x64)) continue;
    let p = i + 6, ct = null, len = 0;
    const push = () => { const op = b[p++]; let n; if (op === 0) return {op, d: Buffer.alloc(0)}; if (op <= 75) n = op; else if (op === 76) n = b[p++]; else if (op === 77) { n = b.readUInt16LE(p); p += 2; } else if (op === 78) { n = b.readUInt32LE(p); p += 4; } else if (op >= 81 && op <= 96) return {op, d: Buffer.from([op - 80])}; else return {op, d: null}; const d = b.subarray(p, p + n); p += n; return {op, d}; };
    while (p < b.length) { const t = push(); if (t.op === 0 || t.op === 0x68 || !t.d) break; const v = push(); if (t.d.length === 1 && t.d[0] === 1 && v.d) ct = v.d.toString(); }
    while (p < b.length) { const t = push(); if (t.op === 0x68 || !t.d) break; len += t.d.length; }
    out.push({ct, len}); i = p;
  }
  return out;
}
(async () => {
  let last = null, txs = [];
  for (let k = 0; k < 16; k++) { const L = await get('https://mempool.space/api/address/' + ADDR + '/txs/chain' + (last ? '/' + last : '')); if (!L || !L.length) break; txs = txs.concat(L); last = L[L.length - 1].txid; if (txs.length >= 400) break; }
  console.log('TXS', txs.length); const models = [];
  for (const tx of txs) {
    let n = 0; for (const v of tx.vin) for (const w of v.witness || []) for (const e of envelopes(w)) {
      const id = tx.txid + 'i' + n++; console.log('MADE', tx.status && tx.status.block_height, e.ct, e.len, id, tx.vout.some(o => o.scriptpubkey_address === ADDR) ? 'to this wallet' : 'from this wallet');
      if (/^model\//.test(e.ct || '')) models.push({id, ct: e.ct, len: e.len, h: tx.status && tx.status.block_height});
    }
  }
  console.log('MODELS', JSON.stringify(models));
})();
