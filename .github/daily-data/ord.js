/* ord's own word on which inscriptions a block made, for Daily Data's second check, by bitmap22 (29 Dec 2026).
   ord (https://github.com/ordinals/ord, by Casey Rodarmor and its contributors, CC0: free for any use) is the program ordinals.com
   runs on. Its `decode` reads one transaction from a file, with no node and no site asked. The Daily Data workflow fetches its makers'
   own release each night, checks it against the fingerprint written in the workflow, and gives its place as ORD; nothing of it is kept.
   So that ord can catch what the portal's own reader missed, it is shown every transaction with the letters "ord" anywhere in its
   bytes (an inscription can't be without them), and any the portal's reader says made one: not only the ones both would find.
   Tried on 29 Dec 2026: 304 blocks, 27,543 inscriptions, no difference from the portal's reader; and on 14 blocks from 767,430 to
   982,150, the same 4,861 ids as ordinals.com's own lists.
   © 2026 bitmap22. All rights reserved. (ord is not ours.) */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const P = require(path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server', 'provenance.js'));
const BIN = process.env.ORD && fs.existsSync(process.env.ORD) ? process.env.ORD : null;
let dir = null;
// (ord is given nothing but its file: no settings, no keys, a home of its own)
const run = args => { if (!dir) { dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ord-')); process.on('exit', () => fs.rmSync(dir, {recursive: true, force: true})); } return cp.execFileSync(BIN, args, {env: {HOME: dir}, cwd: dir, timeout: 60000, maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe']}).toString(); };
let version = null;
if (BIN) try { version = (/^ord (\d[\w.-]*)/.exec(run(['--version'])) || [])[1] || null; } catch (e) { console.log('ord could not be started: ' + String(e.message).slice(0, 120)); }
const ready = !!version, name = 'ord ' + version + ', run by GitHub (https://github.com/ordinals/ord, CC0)';
const varint = (X, p) => { const f = X[p]; if (f < 253) return [f, p + 1]; const n = f === 253 ? 2 : f === 254 ? 4 : 8; let v = 0; for (let i = 0; i < n; i++) v += X[p + 1 + i] * 2 ** (8 * i); return [v, p + 1 + n]; };
// the ids of every inscription ord reads in a block's bytes; scan: the portal's own reading of the same bytes (BM.scanBlock)
function idsOf(X, scan) {
  let [n, p] = varint(X, 80); const ids = [];
  if (n !== scan.txs.length) throw new Error('the block has ' + n + ' transactions, not ' + scan.txs.length);
  for (let i = 0; i < n; i++) {
    const t = P.parseTx(X, p), b = Buffer.from(X.buffer, X.byteOffset + p, t.end - p); p = t.end;
    if (t.txid !== scan.txs[i].txid) throw new Error('transaction ' + i + ' is not the same one');
    if (b.indexOf('ord') < 0 && !scan.txs[i].ins.length) continue;
    const f = path.join(dir, 'tx'); fs.writeFileSync(f, b);
    const got = JSON.parse(run(['decode', '--compact', '--file', f])).inscriptions; if (!Array.isArray(got)) throw new Error('ord gave no list');
    for (let k = 0; k < got.length; k++) ids.push(t.txid + 'i' + k);
  }
  if (p !== X.length) throw new Error('the block has bytes left over');
  return ids;
}
module.exports = {ready, name, version, idsOf};
