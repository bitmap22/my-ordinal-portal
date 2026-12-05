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
    ['305a24ffea912b9cf428f29ebf952321c96dab5bab284fc0d0801562f5abab07', 'reported StarkWare QSB spend, block 964199', true],
    ['4fab76e9b0538a49a77443030f8e0243a5d2558155647a839acea0efaa4edc91', 'StarkWare repo: pipeline funding', true],
    ['ff70bb3068c8692e391c3f848118724365985547c2a30c1cfc425a86ff3e2072', 'StarkWare repo: transactions funding', true],
    ['0379ec2cbf258fb2e2d73822755ce0a5d3bbf63886a95516ba719ec3ac6c0f30', 'StarkWare repo: transactions spend', false],
    ['b597741822a4f427a5c9efcd78c7e26d306b71d8b8511c61a396bb8c8ea2e246', 'opening of the unknown 9846-byte lock, block 978535', true],
    ['9e663c2323a03d2f1aa9580739eeb1b0401c2fd8ee7ba8a5fefe806e8d478448', 'Espresso first-version SegWit spend, block 978245', true],
    ['664cbbc55362fcd6bd5dda5ae4dea346a09c911b27593a64a68f9b925e8f01ac', 'Espresso first-version SegWit spend, block 978324', true],
    ['fa160ab0659890d7d6945f63fd84448b074f1592d476b4fed931254778cd57b4', 'Espresso pins-88 spend', false]
  ];
  for (const [id, why, follow] of list) { try { await tx(id, why, follow); } catch (e) { console.log('ERR ' + id + ' ' + e.message); } }
  const tip = await get(A + '/blocks/tip/height'); console.log('TIP ' + tip);
  console.log('DONE');
})();
