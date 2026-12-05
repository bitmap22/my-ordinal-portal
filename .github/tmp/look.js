// TEMPORARY, read-only: fetch named transactions from two public sources, check they agree byte for byte, print them.
// Removed before anything is merged.
const A = 'https://mempool.space/api', B = 'https://blockstream.info/api';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(u, as) { for (let k = 0; k < 4; k++) { try { const r = await fetch(u, {headers: {'user-agent': 'ordportal-quantum-vault-read'}}); if (r.status === 404) return null; if (r.ok) return as === 'json' ? await r.json() : (await r.text()).trim(); } catch (e) {} await sleep(1500 * (k + 1)); } return undefined; }
const QV = require('../../agent-blockhall-mcp/server/vault.js');
const seen = new Set();
async function tx(id, why, follow) {
  if (seen.has(id)) return; seen.add(id);
  const [ha, hb, st] = [await get(A + '/tx/' + id + '/hex'), await get(B + '/tx/' + id + '/hex'), await get(A + '/tx/' + id + '/status', 'json')];
  if (ha === null && hb === null) { console.log('TX ' + id + ' NOT-ON-CHAIN (both sources say no such transaction) [' + why + ']'); return; }
  const agree = ha && hb ? ha === hb : null;
  console.log('TX ' + id + ' [' + why + '] agree=' + agree + ' status=' + JSON.stringify(st) + ' bytes=' + ((ha || hb || '').length / 2));
  const h = ha || hb; if (!h) { console.log('  could not be read'); return; }
  console.log('HEX ' + id + ' ' + h);
  const X = Uint8Array.from(Buffer.from(h, 'hex')), T = QV.readTx(X, 0);
  for (let i = 0; i < T.outs.length; i++) { const l = T.outs[i].spk[1] - T.outs[i].spk[0]; if (l >= 600) { const sp = await get(A + '/tx/' + id + '/outspend/' + i, 'json'); console.log('  OUT ' + i + ' sats=' + T.sats(i) + ' lockBytes=' + l + ' spent=' + JSON.stringify(sp)); if (sp && sp.spent && follow) await tx(sp.txid, 'spends ' + id.slice(0, 8) + ':' + i, false); } }
  if (follow) for (let i = 0; i < T.ins.length; i++) { const s = T.spends(i); await tx(s.txid, 'made the coin spent by ' + id.slice(0, 8) + ' input ' + i, false); }
}
(async () => {
  const list = [
    ['b129ba001294f71a425c3220e430ad141aa64d64cc7e03f0c6a56457086beeb5', 'record unknown: spend from a 9954-byte lock, block 977468', true],
    ['51856d2d5f13aa3ef4c2c35e32e56ef2c7f47ca2deb905ba5a3b106fb80ffb89', 'record unknown: spend from a 9923-byte lock, block 978411', true],
    ['17ce828794a7394d2f26f4466118b022975f35fb10644fb01f5dc6476efb05e6', 'record unknown: 2165-byte lock shown by a spend, block 978237', true]
  ];

  for (const [id, why, follow] of list) { try { await tx(id, why, follow); } catch (e) { console.log('ERR ' + id + ' ' + e.message); } }
  const tip = await get(A + '/blocks/tip/height'); console.log('TIP ' + tip);
  console.log('DONE');
})();
