// One-off, test only: which 3D models has this wallet (given by its owner, bitmap22) held? Its inscriptions now (ordinals.com), and
// the inscriptions made straight to it in its history (mempool.space's list of its transactions, each checked once on ordinals.com).
// Gentle: one ask at a time, a third of a second apart; at most 400 transactions.
const ADDR = process.argv[2], wait = ms => new Promise(r => setTimeout(r, ms));
let bad = 0, outs = 0; const get = async (u, json = true) => { await wait(350); let r; try { r = await fetch(u, {headers: json ? {Accept: 'application/json'} : {}, signal: AbortSignal.timeout(20000)}); } catch (e) { if (bad++ < 8) console.log('NOANSWER', u, String(e)); return null; } if (!r.ok) { if (bad++ < 8) console.log('STATUS', r.status, u); return null; } return json ? r.json() : r.text(); };
const typeOf = async id => { const j = await get('https://ordinals.com/r/inscription/' + id); return j ? {id, ct: j.content_type, n: j.number, h: j.height, len: j.content_length} : null; };
(async () => {
  const seen = new Set(), models = [];
  const now = await get('https://ordinals.com/address/' + ADDR); const held = (now && now.inscriptions) || [];
  console.log('HELD NOW', held.length, now ? Object.keys(now).join(',') : 'no answer');
  for (const id of held) { seen.add(id); const t = await typeOf(id); if (t) { console.log('NOW', t.n, t.ct, t.h, id); if (/^model\//.test(t.ct || '')) models.push(t); } }
  let last = null, txs = [];
  for (let k = 0; k < 16; k++) { const L = await get('https://mempool.space/api/address/' + ADDR + '/txs/chain' + (last ? '/' + last : '')); if (!L || !L.length) break; txs = txs.concat(L); last = L[L.length - 1].txid; if (txs.length >= 400) break; }
  console.log('TXS', txs.length);
  for (const tx of txs) {
    if (!tx.vout.some(o => o.scriptpubkey_address === ADDR)) continue;
    const wit = tx.vin.some(v => (v.witness || []).some(w => w.length > 200 && /0063036f7264/.test(w)));   // (an envelope: OP_FALSE OP_IF "ord")
    if (!wit) continue;
    for (let i = 0; i < 4; i++) { const id = tx.txid + 'i' + i; if (seen.has(id)) continue; const t = await typeOf(id); if (!t) break; seen.add(id); console.log('MADE', t.n, t.ct, t.h, id); if (/^model\//.test(t.ct || '')) models.push(t); }
  }
  // inscriptions sent to it later: what each small output paid to it carried (ordinals.com's record of that output)
  for (const tx of txs) for (let v = 0; v < tx.vout.length; v++) {
    const o = tx.vout[v]; if (o.scriptpubkey_address !== ADDR || o.value > 10000) continue;
    const j = await get('https://ordinals.com/output/' + tx.txid + ':' + v); if (outs++ < 3) console.log('OUTPUT', tx.txid + ':' + v, o.value, JSON.stringify(j && {inscriptions: j.inscriptions, spent: j.spent})); for (const id of (j && j.inscriptions) || []) { if (seen.has(id)) continue; seen.add(id); const t = await typeOf(id); if (t) { console.log('GOT', t.n, t.ct, t.h, id); if (/^model\//.test(t.ct || '')) models.push(t); } }
  }
  console.log('MODELS', JSON.stringify(models));
})();
