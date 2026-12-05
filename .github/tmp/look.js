// TEMPORARY, read-only: run Quantum Vault Read on real blocks (their raw bytes), check every opening against the coin it spends,
// and check the block ids against a second source. Removed before anything is merged.
const A = 'https://mempool.space/api', B = 'https://blockstream.info/api';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(u, as) { for (let k = 0; k < 5; k++) { try { const r = await fetch(u, {headers: {'user-agent': 'ordportal-quantum-vault-read'}}); if (r.status === 404) return null; if (r.ok) return as === 'bytes' ? new Uint8Array(await r.arrayBuffer()) : (await r.text()).trim(); } catch (e) {} await sleep(1500 * (k + 1)); } return undefined; }
const QV = require('../../agent-blockhall-mcp/server/vault.js');
const KNOWN = [945090, 949973, 958306, 964199, 977209, 977468, 977737, 978411, 978232, 978237, 978243, 978245, 978320, 978324, 978345, 978393, 978454, 978456, 978535, 978540, 978542, 978560, 978646, 978653, 978800, 978848];
const PLAIN = [945089, 945091, 949972, 958305, 964198, 964200, 977000, 977208, 977736, 978000, 978236, 978410, 978700, 978900, 900000, 840000, 800000, 700000, 600000, 481824, 950000, 960000, 970000, 975000];
(async () => {
  console.log('READER ' + QV.VERSION);
  let ms = 0, bytes = 0, n = 0;
  for (const [kind, list] of [['KNOWN', KNOWN], ['PLAIN', PLAIN]]) for (const h of list) {
    const [ha, hb] = [await get(A + '/block-height/' + h), await get(B + '/block-height/' + h)];
    if (!ha) { console.log('BLOCK ' + h + ' could not be read'); continue; }
    const X = await get(A + '/block/' + ha + '/raw', 'bytes'); if (!X) { console.log('BLOCK ' + h + ' bytes could not be read'); continue; }
    const t0 = Date.now(), R = QV.scanBlock(X), dt = Date.now() - t0; ms += dt; bytes += X.length; n++;
    console.log('BLOCK ' + h + ' ' + kind + ' idsAgree=' + (hb ? ha === hb : null) + ' bytes=' + X.length + ' readMs=' + dt + ' made=' + R.made.length + ' opened=' + R.opened.length + ' mayOpen=' + R.mayOpen.length + ' unknown=' + R.unknown.length);
    for (const m of R.made) console.log('  MADE ' + m.tx + ':' + m.output + ' ' + m.design + ' sats=' + m.sats + ' lockBytes=' + m.lockBytes + ' hashes=' + m.hashes);
    for (const ev of R.opened.concat(R.mayOpen)) { const hex = await get(A + '/tx/' + ev.spends.txid + '/hex'); let c; try { c = hex ? QV.confirm(ev, Uint8Array.from(Buffer.from(hex, 'hex'))) : {proven: false, why: 'the coin\'s transaction could not be read'}; } catch (e) { c = {proven: false, why: e.message}; }
      console.log('  ' + (ev.lockSha256 ? 'OPENED ' : 'MAY-OPEN ') + ev.tx + ' input ' + ev.input + ' spends ' + ev.spends.txid + ':' + ev.spends.vout + (ev.design ? ' ' + ev.design + ' lockBytes=' + ev.lockBytes : ' unlockBytes=' + ev.unlockBytes) + ' => ' + JSON.stringify(c)); }
    for (const u of R.unknown) console.log('  UNKNOWN ' + u.tx + ' ' + (u.output !== undefined ? 'output ' + u.output : 'input ' + u.input) + ' lockBytes=' + u.lockBytes + ' ' + u.what);
  }
  console.log('TOTAL blocks=' + n + ' bytes=' + bytes + ' readMs=' + ms);
  console.log('DONE');
})();
