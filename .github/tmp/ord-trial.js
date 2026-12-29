// Temporary (29 Dec 2026): does ord's own reader find the same inscriptions as the portal's? Asks ordinals.com nothing. Saves nothing. Removed before any merge.
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const BM = require('../../agent-blockhall-mcp/server/manifest.js'), P = require('../../agent-blockhall-mcp/server/provenance.js');
const UA = 'agent-blockhall-ord-trial/0.1 (+https://ordportal.com/)', ORD = process.env.ORD, MP = ['https://mempool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(p) { let e; for (let k = 0; k < 4; k++) { for (const b of MP) { try { const r = await fetch(b + p, {headers: {'User-Agent': UA}, signal: AbortSignal.timeout(120000)}); if (r.ok) return r; e = new Error('http ' + r.status + ' ' + b); } catch (x) { e = x; } await sleep(500); } await sleep(15000); } throw e; }
const vi = (X, p) => { const f = X[p]; if (f < 253) return [f, p + 1]; const n = f === 253 ? 2 : f === 254 ? 4 : 8; let v = 0; for (let i = 0; i < n; i++) v += X[p + 1 + i] * 2 ** (8 * i); return [v, p + 1 + n]; };
const tmp = path.join(process.env.RUNNER_TEMP || '/tmp', 'tx.bin');
let spawns = 0, ordMs = 0;
function ord(bytes) { fs.writeFileSync(tmp, bytes); const t = Date.now(), o = cp.execFileSync(ORD, ['decode', '--compact', '--file', tmp], {maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe']}); spawns++; ordMs += Date.now() - t; return JSON.parse(o); }
const type = s => String(s == null ? '' : s).split(';')[0].trim().toLowerCase();
async function block(h, hash) {
  if (!hash) hash = (await (await get('/api/block-height/' + h)).text()).trim();
  const X = new Uint8Array(await (await get('/api/block/' + hash + '/raw')).arrayBuffer()), scan = BM.scanBlock(X, h);
  if (scan.hash !== hash) throw new Error('not that block');
  let [n, p] = vi(X, 80); const ids = [], bad = []; let asked = 0, mine = 0;
  for (let i = 0; i < n; i++) {
    const t = P.parseTx(X, p), b = Buffer.from(X.buffer, X.byteOffset + p, t.end - p); p = t.end; const S = scan.txs[i];
    if (S.txid !== t.txid) throw new Error('order'); mine += S.ins.length;
    // every transaction with the letters "ord" anywhere in its bytes goes to ord (more than can hold an inscription), and any the portal's reader says has one: so ord can catch what the portal missed
    if (b.indexOf('ord') < 0 && !S.ins.length) continue;
    asked++; const o = ord(b).inscriptions; o.forEach((x, k) => ids.push(t.txid + 'i' + k));
    if (o.length !== S.ins.length) { bad.push(t.txid + ': ord ' + o.length + ', portal ' + S.ins.length); continue; }
    o.forEach((x, k) => { const m = S.ins[k], len = x.body ? x.body.length / 2 : 0; if (len !== m.bytes) bad.push(t.txid + 'i' + k + ': size ord ' + len + ', portal ' + m.bytes); if (x.content_type && m.contentType && !['unknown', 'delegate'].includes(m.contentType) && type(x.content_type) !== type(m.contentType)) bad.push(t.txid + 'i' + k + ': type ord ' + JSON.stringify(x.content_type).slice(0, 60) + ', portal ' + JSON.stringify(m.contentType).slice(0, 60)); });
  }
  return {h, n, asked, ord: ids.length, mine, bad, fp: crypto.createHash('sha256').update(ids.sort().join('\n')).digest('hex').slice(0, 16)};
}
(async () => {
  const what = process.argv[2], t0 = Date.now(); let list;
  if (/^\d{4}-/.test(what)) { const d = await (await fetch('https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/days/' + what + '.json')).json(); list = d.blocks.map(b => [b.height, b.hash, b.checked && b.checked.inscriptions]); }
  else list = what.split(',').map(h => [+h]);
  let same = 0, diff = 0, fail = 0, tot = 0, had = 0;
  for (const [h, hash, chk] of list) {
    try { const r = await block(h, hash); tot += r.ord; if (chk) had++; if (r.bad.length) diff++; else same++;
      if (r.bad.length || !hash) console.log(`RESULT block ${h} txs ${r.n} shown-to-ord ${r.asked} ord ${r.ord} portal ${r.mine} differ ${r.bad.length} list ${r.fp}`); for (const b of r.bad.slice(0, 6)) console.log('RESULT    ' + b);
    } catch (e) { fail++; console.log('RESULT block ' + h + ' failed: ' + String(e.message).slice(0, 200)); }
    await sleep(600);
  }
  console.log(`RESULT SUM ${what.slice(0, 12)}: blocks ${list.length} same ${same} differ ${diff} failed ${fail} | inscriptions by ord ${tot} | had an ordinals.com answer saved ${had} | ord runs ${spawns}, ${(ordMs / Math.max(1, spawns)).toFixed(1)} ms each | ${((Date.now() - t0) / 60000).toFixed(1)} min in all`);
})().catch(e => { console.error(e); process.exit(1); });
