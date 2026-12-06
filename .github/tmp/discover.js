// One-off look (not kept): confirms the example values the daily call check will use, from two sources where there are two.
const UA = 'agent-blockhall-call-check/1.0 (+https://ordportal.com/source-health.html)';
const get = async (u, h = {}, wait = 30000) => { const t = Date.now(), c = new AbortController(), k = setTimeout(() => c.abort(), wait);
  try { const r = await fetch(u, {headers: {'User-Agent': UA, ...h}, signal: c.signal}); const b = Buffer.from(await r.arrayBuffer()); return {s: r.status, ms: Date.now() - t, b, ct: r.headers.get('content-type') || ''}; }
  catch (e) { return {s: null, ms: Date.now() - t, e: String(e.cause && e.cause.code || e.message), b: Buffer.alloc(0)}; } finally { clearTimeout(k); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const say = (...a) => console.log('SAY', ...a);
const txt = r => r.b.toString('utf8');
(async () => {
  const M = ['https://mempool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'];
  for (const h of [0, 1, 840000, 170, 767430]) for (const m of M) { const r = await get(m + '/api/block-height/' + h); say('hash', h, m, r.s, txt(r).slice(0, 70)); }
  for (const m of M) { const r = await get(m + '/api/block/00000000839a8e6886ab5951d76f411475428afc90947ee320161bbf18eb6048/txids'); say('block1 txids', m, r.s, txt(r).slice(0, 90)); }
  for (const m of M) { const r = await get(m + '/api/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16/status'); say('tx170 status', m, r.s, txt(r).slice(0, 160)); }
  for (const m of M) { const r = await get(m + '/api/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5'); say('840000 block', m, r.s, txt(r).slice(0, 200)); }
  for (const m of M) for (const a of ['1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', '1BitcoinEaterAddressDontSendf59kuE']) { const r = await get(m + '/api/address/' + a); say('addr', m, a, r.s, r.ms + 'ms', txt(r).slice(0, 200)); }
  const O = 'https://ordinals.com', I0 = '6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0';
  const ord = async (p, h, wait) => { const r = await get(O + p, h, wait); await sleep(2500); return r; };
  let r = await ord('/r/inscription/' + I0); say('ord insc0', r.s, txt(r).slice(0, 600));
  for (const p of ['/r/blockheight', '/r/blockhash', '/r/blockhash/840000', '/r/blocktime', '/r/blockinfo/840000', '/r/block/1', '/r/children/' + I0, '/r/parents/' + I0, '/r/metadata/' + I0, '/r/tx/f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16', '/r/utxo/0e3e2357e806b6cdb1f70b54c3a3a17b6714ee1f0e68bebb44a74b1efd512098:0', '/r/undelegated-content/' + I0, '/r/inscriptions', '/status']) {
    r = await ord(p); say('ord', p, r.s, r.ms + 'ms', r.ct, r.b.length + 'B', txt(r).replace(/\s+/g, ' ').slice(0, 220)); }
  for (const p of ['/inscription/' + I0, '/inscription/0', '/inscriptions/block/767430', '/block/840000', '/rune/UNCOMMON%E2%80%A2GOODS', '/runes', '/preview/' + I0, '/content/' + I0]) {
    r = await ord(p); say('ord page', p, r.s, r.ms + 'ms', r.ct, r.b.length + 'B', txt(r).includes(I0) ? 'has I0' : '', txt(r).includes('0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5') ? 'has H840000' : ''); }
  for (const p of ['/output/0e3e2357e806b6cdb1f70b54c3a3a17b6714ee1f0e68bebb44a74b1efd512098:0', '/inscription/' + I0, '/block/840000']) { r = await ord(p, {Accept: 'application/json'}); say('ord json', p, r.s, r.ms + 'ms', r.ct, r.b.length + 'B', txt(r).slice(0, 260)); }
  for (const n of [126744012, 126750483]) { r = await ord('/inscription/' + n); const m = /\/inscription\/([0-9a-f]{64}i\d+)/.exec(txt(r)); say('number', n, r.s, m ? m[1] : 'no id'); if (m) { const c = await ord('/r/children/' + m[1]); say(' children', c.s, txt(c).slice(0, 300)); const p = await ord('/r/parents/' + m[1]); say(' parents', p.s, txt(p).slice(0, 300)); const md = await ord('/r/metadata/' + m[1]); say(' metadata', md.s, txt(md).slice(0, 120)); } }
  for (const a of ['1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', '1BitcoinEaterAddressDontSendf59kuE']) { r = await ord('/address/' + a, {}, 60000); say('ord address', a, r.s, r.ms + 'ms', r.b.length + 'B', r.e || ''); }
  r = await get('https://ordpool.space/api/v1/block/0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5/summary'); say('ordpool summary', r.s, r.ms + 'ms', r.b.length + 'B', txt(r).slice(0, 160));
  r = await get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd'); say('coingecko', r.s, txt(r).slice(0, 100));
  r = await get('https://ordportal.com/hall-count/day?d=' + new Date(Date.now() - 864e5).toISOString().slice(0, 10)); say('hall-count', r.s, txt(r).slice(0, 200));
  say('WebSocket in node', typeof WebSocket);
  const ws = (u, send, want, wait = 15000) => new Promise(res => { const t = Date.now(); let s; const done = x => { try { s.close(); } catch (e) {} res(Object.assign({ms: Date.now() - t}, x)); }; const k = setTimeout(() => done({got: 'nothing in time'}), wait);
    try { s = new WebSocket(u); s.onopen = () => s.send(send); s.onmessage = e => { const d = String(e.data); if (want(d)) { clearTimeout(k); done({got: d.slice(0, 140)}); } }; s.onerror = e => { clearTimeout(k); done({got: 'error ' + (e && e.message || '')}); }; } catch (e) { clearTimeout(k); done({got: 'threw ' + e.message}); } });
  for (const u of ['wss://mempool.space/api/v1/ws', 'wss://mempool.fra.mempool.space/api/v1/ws']) { const x = await ws(u, JSON.stringify({action: 'want', data: ['blocks']}), d => /"blocks"/.test(d)); say('feed', u, x.ms + 'ms', x.got); }
  for (const u of ['wss://relay.primal.net', 'wss://nostr.oxtr.dev', 'wss://offchain.pub', 'wss://relay.snort.social', 'wss://relay.nostr.net']) { const x = await ws(u, JSON.stringify(['REQ', 'cc1', {kinds: [1], limit: 1}]), d => /^\["(EOSE|EVENT)","cc1"/.test(d)); say('relay', u, x.ms + 'ms', x.got.slice(0, 60)); }
})().catch(e => { console.error(e); process.exit(1); });
