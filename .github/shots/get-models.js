// One-off, test only: the two 3D model files inscribed to bitmap22's wallet, read from their own Bitcoin transactions (mempool.space's
// copy of each transaction), so the cube's headset code can be tried on the real files. Two asks, a second apart.
const fs = require('fs'), wait = ms => new Promise(r => setTimeout(r, ms));
function body(hex) {   // the first envelope's body (OP_FALSE OP_IF "ord" ... OP_0 body... OP_ENDIF)
  const b = Buffer.from(hex, 'hex');
  for (let i = 0; i + 6 < b.length; i++) {
    if (!(b[i] === 0 && b[i + 1] === 0x63 && b[i + 2] === 3 && b[i + 3] === 0x6f && b[i + 4] === 0x72 && b[i + 5] === 0x64)) continue;
    let p = i + 6; const out = [];
    const push = () => { const op = b[p++]; let n; if (op === 0) return {op, d: Buffer.alloc(0)}; if (op <= 75) n = op; else if (op === 76) n = b[p++]; else if (op === 77) { n = b.readUInt16LE(p); p += 2; } else if (op === 78) { n = b.readUInt32LE(p); p += 4; } else if (op >= 81 && op <= 96) return {op, d: Buffer.from([op - 80])}; else return {op, d: null}; const d = b.subarray(p, p + n); p += n; return {op, d}; };
    while (p < b.length) { const t = push(); if (t.op === 0) break; if (t.op === 0x68 || !t.d) return null; push(); }
    while (p < b.length) { const t = push(); if (t.op === 0x68 || !t.d) break; out.push(t.d); }
    return Buffer.concat(out);
  }
  return null;
}
(async () => {
  fs.mkdirSync('models', {recursive: true});
  for (const id of ['77f8ee1f1443846fd85ec54d725db393329711d31ba09ff949304745fb72f90ci0', 'd54987227b4c4c835ebc4b557c5a0dcbe8a551dad8e2e3b6de35c6ae06df7a3bi0']) {
    await wait(1000); const tx = await (await fetch('https://mempool.space/api/tx/' + id.slice(0, 64))).json();
    for (const v of tx.vin) for (const w of v.witness || []) { const B = body(w); if (B && B.length) { fs.writeFileSync('models/' + id.slice(0, 8) + '.glb', B); console.log('FILE', id, B.length, B.subarray(0, 4).toString()); const b64 = B.toString('base64'); for (let i = 0; i < b64.length; i += 4000) console.log('B64', id.slice(0, 8), b64.slice(i, i + 4000)); } }
  }
})();
