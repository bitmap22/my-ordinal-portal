/* A block's fees to the decimal, by bitmap22. Always free.
   mempool.space's own list of a block older than about five hours gives its fees rounded down to whole numbers (a lowest fee of
   0.6 reads 0). So each block's fees are worked out here from the chain: its own bytes say which transactions spend one another,
   and mempool.space's list of its transactions gives what each one paid.
   A transaction that spends another one in the same block helps pay for it (that is how miners pick them), so the two are read as
   one package: the best package first, then the best of what is left, as a miner fills a block.
   The figures are the same ones mempool.space gives for a new block: [lowest, the fee a tenth paid less than, a quarter, half,
   three quarters, nine tenths, highest] and the middle fee, half way down a full block.
   © 2026 bitmap22. All rights reserved. */
'use strict';
const hexOf = (B, a) => { let s = ''; for (let i = a + 31; i >= a; i--) s += (B[i] < 16 ? '0' : '') + B[i].toString(16); return s; };
// which transactions of the block each transaction spends (their places in the block), and its size in vB, to the quarter
function parentsOf(B, txs) {   // txs: [{txid, size}] in the block's order
  const at = new Map(txs.map((t, i) => [t.txid, i])), D = new DataView(B.buffer, B.byteOffset, B.byteLength); let p = 80;
  const vi = () => { const k = B[p++]; if (k < 253) return k; let v; if (k === 253) { v = D.getUint16(p, true); p += 2; } else if (k === 254) { v = D.getUint32(p, true); p += 4; } else { v = Number(D.getBigUint64(p, true)); p += 8; } return v; };
  if (vi() !== txs.length) throw new Error('its transaction count does not match');
  const out = [], vb = [];
  for (const t of txs) { const end = p + t.size; p += 4; const sw = B[p] === 0 && B[p + 1] === 1; if (sw) p += 2;
    const S = new Set(); for (let n = vi(); n > 0; n--) { const q = at.get(hexOf(B, p)); if (q != null) S.add(q); p += 36; const l = vi(); p += l + 4; } out.push([...S]);
    for (let n = vi(); n > 0; n--) { p += 8; const l = vi(); p += l; } const own = sw ? end - 4 - p + 2 : 0; if (own < 0) throw new Error('a transaction does not end where it should'); vb.push(t.size - own * .75); p = end; }
  if (p !== B.length) throw new Error('its bytes do not end where its transactions do');
  return {par: out, vb};
}
// each transaction's fee rate as a miner sees it: its best package's
function ratesOf(V, F, par) {
  const N = V.length, R = new Array(N).fill(0), kids = par.map(() => []); par.forEach((L, i) => L.forEach(p => kids[p].push(i)));
  const seen = new Uint8Array(N);
  for (let s = 0; s < N; s++) { if (seen[s]) continue; const G = [s]; seen[s] = 1; for (let k = 0; k < G.length; k++) for (const q of par[G[k]].concat(kids[G[k]])) if (!seen[q]) { seen[q] = 1; G.push(q); }
    if (G.length === 1) { R[s] = F[s] / V[s]; continue; }
    const left = new Set(G), anc = new Map();   // (its unpicked parents, and theirs)
    for (const i of G) { const A = new Set([i]), st = [i]; while (st.length) for (const p of par[st.pop()]) if (!A.has(p)) { A.add(p); st.push(p); } anc.set(i, A); }
    while (left.size) { let br = -1, best = -1; for (const i of left) { let v = 0, f = 0; for (const a of anc.get(i)) if (left.has(a)) { v += V[a]; f += F[a]; } if (f / v > br) { br = f / v; best = i; } } for (const a of anc.get(best)) if (left.delete(a)) R[a] = br; } }
  return R;
}
function feesOf(B, txs, summary) {   // txs: the block's own [{txid, size}], coinbase first; summary: [{txid, fee}]
  const paid = new Map(summary.map(t => [t.txid, t.fee])), L = txs.slice(1); if (!L.length) return {feeRange: null, medianFee: 0};
  const {par, vb} = parentsOf(B, txs), V = vb.slice(1);
  const F = L.map(t => { const f = paid.get(t.txid); if (f == null) throw new Error('no fee is known for ' + t.txid); return Number(f); });
  const R = ratesOf(V, F, par.slice(1).map(P => P.filter(x => x > 0).map(x => x - 1))), S = R.map((r, i) => [r, V[i]]).sort((a, b) => a[0] - b[0]), n = S.length;
  const nth = k => S[Math.min(n - 1, Math.floor(n * k / 100))][0], tail = Math.floor(n / 50), end = R.slice(n - tail), top = R.slice(0, tail);
  let c = 0, mid = 0; const a = 5e5 - 1250, b = 5e5 + 1250; let w = 0;   // (the middle: the average fee of the piece half way down a full block of a million units; a block not half full has none, so 0)
  for (const [r, v] of S) { const lo = Math.max(c, a), hi = Math.min(c + v, b); if (hi > lo) { mid += r * (hi - lo); w += hi - lo; } c += v; }
  const r3 = x => +x.toFixed(3);
  return {feeRange: [Math.min(nth(1), ...end), nth(10), nth(25), nth(50), nth(75), nth(90), Math.max(nth(99), ...top)].map(r3), medianFee: r3(w ? mid / w : 0), size: c};
}
module.exports = {feesOf, parentsOf, ratesOf};
