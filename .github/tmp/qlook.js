// A one-off check (work branch only, never on main): the portal's own vault reader over real Bitcoin blocks from mempool.space,
// each opening checked against the coin it spends; and the raw bytes of a few transactions, for the reader's offline tests.
'use strict';
const V = require('../../agent-blockhall-mcp/server/vault.js');
const HEIGHTS = [978393, 978454, 978456, 978535, 978540, 978542, 978560, 978646, 978653, 978455, 978457, 978458, 978541, 978543, 978559, 978561, 978652, 978654, 978700, 978750, 978800, 978900, 979000, 970000, 970001, 960000, 950000, 900000, 840000, 800000];
const FIX = ['aa73b4816285c47069c989753a756c0afe24924a7140fd4456d8c1459e3bc8b7', '287ee9f21a63c07d6f924ef5753461d276c02cce8fb9ee6f26e6499c193e2ad3', '22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726', 'ec6e77343c41b96a5bd141687aabf792ef4d2dd151bb6d439701372249b445f2', '7a7d29122b77a77e42b7f3f2f371ceb9d34dfcf071fdf61e899c2568793c1f21', 'eab72471c94ce322a1aeba32e019a6176c4211a24738709d84b910316706c898', '2fd631e98c8ee275980b3c08812efb3f7d0fa2273e9b677b3bc31824d48a93a7'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, bin) {
  for (let a = 0; a < 4; a++) {
    try { const r = await fetch(url, {headers: {'User-Agent': 'ordportal.com (a one-off test read)'}}); if (r.ok) return bin ? new Uint8Array(await r.arrayBuffer()) : (await r.text()).trim(); if (r.status === 404) return null; }
    catch (e) {}
    await sleep(3000 * (a + 1));
  }
  throw new Error('no answer: ' + url);
}
const prevTx = async id => { const h = await get('https://mempool.space/api/tx/' + id + '/hex'); await sleep(1100); return Uint8Array.from(Buffer.from(h, 'hex')); };
(async () => {
  let txs = 0, ms = 0, made = 0, opened = 0, may = 0, proven = 0;
  for (const h of HEIGHTS) {
    const id = await get('https://mempool.space/api/block-height/' + h); await sleep(1100); if (!id) { console.log('block', h, 'not mined yet'); continue; }
    const X = await get('https://mempool.space/api/block/' + id + '/raw', true); await sleep(1100);
    const t0 = Date.now(), R = V.scanBlock(X), dt = Date.now() - t0; ms += dt;
    console.log('block', h, 'bytes', X.length, 'read in', dt, 'ms | vaults made:', R.made.length, '| opened:', R.opened.length, '| may be opening a written-out vault:', R.mayOpen.length);
    made += R.made.length; opened += R.opened.length; may += R.mayOpen.length;
    for (const m of R.made) console.log('  MADE', JSON.stringify(m));
    for (const e of R.opened.concat(R.mayOpen)) { const c = V.confirm(e, await prevTx(e.spends.txid)); if (c.proven) proven++; const st = JSON.parse(await get('https://mempool.space/api/tx/' + e.spends.txid + '/status')); await sleep(1100); console.log('  ' + (e.lockSha256 ? 'OPENED' : 'MAY-OPEN'), JSON.stringify(e), '| checked:', JSON.stringify(c), '| that vault was made in block', st.block_height); }
  }
  console.log('\nTOTAL blocks', HEIGHTS.length, '| reading time', ms, 'ms | made', made, '| opened', opened, '| may-open', may, '| openings proven', proven);
  for (const id of FIX) console.log('FIX ' + id + ' ' + await get('https://mempool.space/api/tx/' + id + '/hex')), await sleep(1100);
})().catch(e => { console.error(e); process.exit(1); });
