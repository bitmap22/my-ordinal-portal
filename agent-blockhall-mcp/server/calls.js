/* Call Check, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Every kind of call the Ord Portal's tools make to other sites, tried once a day by GitHub's computers: a ✓ when it answered with
   the right thing, a ✗ with the reason when it didn't. Only GitHub's computers make these calls (.github/workflows/call-check.yml),
   one site at a time and gently. The Source Health page, its agent commands and the Agent Blockhall MCP tool only read what GitHub
   saved, on the call-check branch: today.json (the last check, in full) and month.json (the last 31 days, one line a day).
   It only reads: nothing is sent, posted or counted (the visit counter is asked for a past day's totals, which counts nothing).
   Each call asks for something settled and well known (block 840,000, the first bitcoin transaction in block 170, inscription #0),
   so a right answer can be told from a wrong one. A ✓ says the call works; whether a site's answers are true is the Truth League's job.
   The same file is for the GitHub job, the Source Health page and the MCP tool. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.CallCheck = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.0';
  const WAIT_MS = 30000, KEEP_DAYS = 31;
  const RAW = 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/', CDN = 'https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@';
  const TODAY_URLS = [RAW + 'call-check/today.json', CDN + 'call-check/today.json'];   // (the second is a copy that can be some hours old)
  const MONTH_URLS = [RAW + 'call-check/month.json', CDN + 'call-check/month.json'];

  /* ---------- what is asked for: settled, well-known things (each checked against three block sites on 6 Dec 2026) ---------- */
  const H1 = '00000000839a8e6886ab5951d76f411475428afc90947ee320161bbf18eb6048';     // block 1
  const H170 = '00000000d1145790a8694403d4063f323d499e655c83426834d4ce2f8dd4a2ee';   // block 170: the first bitcoin sent from one person to another
  const H840 = '0000000000000000000320283a032748cef8227873ff4872689bf23f1cda83a5';   // block 840,000 (the fourth halving)
  const T170 = 'f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16';   // that first transaction, in block 170
  const C1 = '0e3e2357e806b6cdb1f70b54c3a3a17b6714ee1f0e68bebb44a74b1efd512098';     // block 1's coinbase: its 50 BTC have never moved
  const I0 = '6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0';   // inscription #0
  const I0C = '681b5373c03e3f819231afd9227f54101395299c9e58356bda278e2f32bef2cdi0';  // a child of inscription #0
  const SAT0 = 1252201400444387;                                                       // inscription #0's sat
  const T840 = 1713571767;                                                             // block 840,000's time
  const ADDR = 'bc1qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq9e75rs';                          // the all-zero address: nobody's, and quiet (a busy address's page on ordinals.com is 33 MB)
  const RUNE = 'UNCOMMON•GOODS';                                                  // the first rune

  /* ---------- the sites, and how gently each is asked (milliseconds between two asks of the same site) ---------- */
  const SITES = {
    'mempool.space': {base: 'https://mempool.space', gap: 1200}, 'ordpool.space': {base: 'https://ordpool.space', gap: 1200},
    'mempool.fra.mempool.space': {base: 'https://mempool.fra.mempool.space', gap: 1200}, 'blockstream.info': {base: 'https://blockstream.info', gap: 1200},
    'ordinals.com': {base: 'https://ordinals.com', gap: 3000}, 'api.coingecko.com': {base: 'https://api.coingecko.com', gap: 1500},
    'raw.githubusercontent.com': {base: RAW.slice(0, -1), gap: 300}, 'cdn.jsdelivr.net': {base: CDN.slice(0, -1), gap: 300},
    'ordportal.com': {base: 'https://ordportal.com', gap: 1000},
    'relay.primal.net': {base: 'wss://relay.primal.net'}, 'nostr.oxtr.dev': {base: 'wss://nostr.oxtr.dev'}, 'offchain.pub': {base: 'wss://offchain.pub'},
    'relay.snort.social': {base: 'wss://relay.snort.social'}, 'relay.nostr.net': {base: 'wss://relay.nostr.net'}
  };
  const ESPLORA = ['mempool.space', 'ordpool.space', 'mempool.fra.mempool.space', 'blockstream.info'];   // (the MCP tool's order; Agent Blockhall's page skips ordpool.space, which browsers can't read)
  const NO_ORDPOOL = ['tip', 'raw', 'txs', 'outspends', 'merkle', 'recent'];   // (24 Dec 2026: ordpool.space has no page for these, so the tools do not ask it them)
  const MEMPOOL = ESPLORA.slice(0, 3);                                                                  // (mempool.space's own /api/v1 calls: blockstream.info has none)
  const RELAYS = ['relay.primal.net', 'nostr.oxtr.dev', 'offchain.pub', 'relay.snort.social', 'relay.nostr.net'];
  const GROUPS = [
    {group: 'Blocks, transactions and fees', sites: ESPLORA},
    {group: 'Inscriptions and runes', sites: ['ordinals.com']},
    {group: 'Bitcoin’s price', sites: ['api.coingecko.com']},
    {group: 'Our own data files', sites: ['raw.githubusercontent.com', 'cdn.jsdelivr.net']},
    {group: 'Play Together’s message relays', sites: RELAYS},
    {group: 'Our visit counter', sites: ['ordportal.com']}
  ];

  /* ---------- reading an answer: each test gives back what it found (a few words), or throws why it is not the right answer ---------- */
  const fmt = n => Number(n).toLocaleString('en-GB');
  const no = why => { throw new Error(why); };
  const text = r => r.text.trim().replace(/^"|"$/g, '');
  const J = r => { try { return JSON.parse(r.text); } catch (e) { return no('not JSON'); } };
  const hex = (s, n) => /^[0-9a-f]+$/i.test(s) && s.length % 2 === 0 && (!n || s.length === n) ? s.toLowerCase() : no('not the hex it should be');
  const bytesOf = h => { const b = new Uint8Array(h.length / 2); for (let i = 0; i < b.length; i++) b[i] = parseInt(h.substr(i * 2, 2), 16); return b; };
  async function sha256(b) {
    if (typeof crypto !== 'undefined' && crypto.subtle) return new Uint8Array(await crypto.subtle.digest('SHA-256', b));
    return new Uint8Array(require('crypto').createHash('sha256').update(Buffer.from(b)).digest());
  }
  const hashId = async b => [...(await sha256(await sha256(b)))].reverse().map(x => x.toString(16).padStart(2, '0')).join('');   // a block's or transaction's id
  const height = (min) => r => { const n = Number(text(r)); return Number.isInteger(n) && n >= min ? 'block ' + fmt(n) : no('not a block height'); };
  const same = (want, say) => r => text(r).toLowerCase() === want ? say : no('a different answer from the one asked for');
  const has = (needle, say) => r => r.text.includes(needle) ? say : no('the page does not hold what was asked for');
  const list = (say, min) => r => { const j = J(r); return Array.isArray(j) && j.length >= (min || 0) ? say(j) : no('not the list it should be'); };
  const png = r => r.bytes.length > 8 && r.bytes[0] === 0x89 && r.bytes[1] === 0x50 && r.bytes[2] === 0x4e && r.bytes[3] === 0x47 ? 'the picture (' + fmt(r.bytes.length) + ' bytes)' : no('not the picture it should be');

  /* ---------- every call the tools make. on: the sites it is asked of (in the order the tools ask them) ---------- */
  const E = (id, what, path, test) => ({id, group: GROUPS[0].group, what, path, test, on: NO_ORDPOOL.includes(id) ? ESPLORA.filter(s => s !== 'ordpool.space') : ESPLORA});
  const V1 = (id, what, path, test) => ({id, group: GROUPS[0].group, what, path, test, on: MEMPOOL});
  const O = (id, what, path, test, extra) => Object.assign({id, group: GROUPS[1].group, what, path, test, on: ['ordinals.com']}, extra || {});
  const DATA = [['source-health', 'week.json', 'Source Health: the week of hourly checks'], ['source-health', 'latest.json', 'Source Health: the last hourly check'],
    ['shelves', 'btc/shelves.json', 'Agent Blockhall: the corridor shelves'], ['shelves', 'btc/art.json', 'Agent Blockhall: the art on the shelves'],
    ['daily-data', 'index.json', 'Daily Data: the list of days'], ['daily-data', 'space/index.json', 'Blockspace Share: the list of days'],
    ['highlights', 'highlights.json', 'Highlights'], ['safety-scan', 'btc/index.json', 'The Safety Scan'],
    ['truth-league', 'league.json', 'The Truth League'], ['truth-league', 'order.json', 'The Truth League: which site to ask first'],
    ['bitmap-record', 'record.json', 'The Bitmap Record'], ['quantum-vaults', 'record.json', 'The Quantum Vault Record'],
    ['hall-visits', 'index.json', 'Hall Visits'], ['reports', 'index.json', 'Reports: every dated report']];
  const CALLS = [
    E('tip', 'The newest block’s height', '/api/blocks/tip/height', height(840000)),
    E('hash', 'A block’s hash, from its height', '/api/block-height/840000', same(H840, 'block 840,000’s hash')),
    E('block', 'A block’s details', '/api/block/' + H840, r => { const j = J(r); return j.id === H840 && j.height === 840000 ? 'block 840,000: ' + fmt(j.tx_count) + ' transactions' : no('not block 840,000'); }),
    E('header', 'A block’s header', '/api/block/' + H840 + '/header', async r => await hashId(bytesOf(hex(text(r), 160))) === H840 ? 'block 840,000’s header (its hash checks out)' : no('its hash is not block 840,000’s')),
    E('raw', 'A block’s raw bytes', '/api/block/' + H1 + '/raw', async r => r.bytes.length > 80 && await hashId(r.bytes.slice(0, 80)) === H1 ? 'block 1, ' + fmt(r.bytes.length) + ' bytes (its hash checks out)' : no('not block 1’s bytes')),
    E('txs', 'A block’s transactions', '/api/block/' + H170 + '/txs', list(j => j.length + ' transactions of block 170', 2)),
    E('tx', 'A transaction', '/api/tx/' + T170, r => J(r).txid === T170 ? 'the first transaction in block 170' : no('a different transaction')),
    E('txhex', 'A transaction’s raw bytes', '/api/tx/' + T170 + '/hex', async r => await hashId(bytesOf(hex(text(r)))) === T170 ? 'its bytes (their hash checks out)' : no('not its bytes')),
    E('status', 'Whether a transaction is in a block', '/api/tx/' + T170 + '/status', r => { const j = J(r); return j.confirmed && j.block_height === 170 ? 'in block 170' : no('not in block 170, it says'); }),
    E('outspends', 'Where a transaction’s coins went', '/api/tx/' + T170 + '/outspends', list(j => j.length + ' outputs, said where each went', 2)),
    E('outspend', 'Where one of its outputs went', '/api/tx/' + T170 + '/outspend/0', r => { const j = J(r); return typeof j.spent === 'boolean' ? (j.spent ? 'spent' : 'never spent') + ', it says' : no('not its answer'); }),
    E('merkle', 'Proof a transaction is in its block', '/api/tx/' + T170 + '/merkle-proof', r => J(r).block_height === 170 ? 'the proof for block 170' : no('not the proof for block 170')),
    E('addr', 'An address’s totals', '/api/address/' + ADDR, r => J(r).address === ADDR ? 'the address’s totals' : no('a different address')),
    E('addrtxs', 'An address’s transactions', '/api/address/' + ADDR + '/txs', list(j => j.length ? j.length + ' transactions' : 'its list (empty)')),
    E('recent', 'The newest waiting transactions', '/api/mempool/recent', list(j => j.length + ' waiting')),
    V1('v1blocks', 'The newest blocks, with their extras', '/api/v1/blocks', list(j => j[0] && j[0].height > 840000 ? 'the newest from block ' + fmt(j[0].height) : no('not the newest blocks'), 1)),
    V1('v1from', 'Blocks from a height, with their extras', '/api/v1/blocks/840000', list(j => j[0] && j[0].height === 840000 ? 'from block 840,000' : no('not from block 840,000'), 1)),
    V1('summary', 'A block’s transactions in short (ordpool.space’s carry ordinal tags)', '/api/v1/block/' + H170 + '/summary', list(j => j.length + ' transactions of block 170', 2)),
    V1('fees', 'Fee levels', '/api/v1/fees/recommended', r => { const j = J(r); return j.fastestFee > 0 ? fmt(j.fastestFee) + ' sat/vB to be in the next block' : no('no fee levels'); }),
    V1('precise', 'Fee levels, to two decimal places', '/api/v1/fees/precise', r => { const j = J(r); return j.fastestFee > 0 ? fmt(j.fastestFee) + ' sat/vB to be in the next block' : no('no fee levels'); }),
    V1('mblocks', 'The next blocks being filled', '/api/v1/fees/mempool-blocks', list(j => j.length + ' blocks waiting to be mined')),
    V1('diff', 'The next difficulty change', '/api/v1/difficulty-adjustment', r => { const j = J(r); return typeof j.progressPercent === 'number' ? Math.round(j.progressPercent) + '% of the way there' : no('not the difficulty change'); }),
    V1('prices', 'Bitcoin’s price now', '/api/v1/prices', r => { const j = J(r); return j.USD > 0 ? '$' + fmt(j.USD) : no('no price'); }),
    V1('hprice', 'Bitcoin’s price on a past day', '/api/v1/historical-price?currency=USD&timestamp=' + T840, r => { const j = J(r), p = j.prices && j.prices[0]; return p && p.USD > 0 ? '$' + fmt(p.USD) + ' when block 840,000 was mined' : no('no price'); }),
    V1('at', 'Which block was mined at a time', '/api/v1/mining/blocks/timestamp/' + T840, r => J(r).height === 840000 ? 'block 840,000' : no('not block 840,000')),
    V1('feerates', 'The fee rates of the last day’s blocks', '/api/v1/mining/blocks/fee-rates/24h', list(j => j.length + ' points', 1)),
    V1('pools', 'Who mined this week’s blocks', '/api/v1/mining/pools/1w', r => { const j = J(r); return Array.isArray(j.pools) && j.pools.length ? j.pools.length + ' mining pools' : no('no mining pools'); }),
    V1('ttimes', 'When a transaction was first seen', '/api/v1/transaction-times?txId[]=' + T170, list(j => 'an answer for it', 1)),
    V1('cpfp', 'A transaction’s fee, with its family’s', '/api/v1/cpfp/' + T170, r => { const j = J(r); return j && typeof j === 'object' && !Array.isArray(j) ? 'its answer' : no('not its answer'); }),
    V1('rbf', 'Whether a transaction was replaced', '/api/v1/tx/' + T170 + '/rbf', r => { const j = J(r); return j && typeof j === 'object' && 'replacements' in j ? (j.replacements ? 'replaced' : 'never replaced') : no('not its answer'); }),
    {id: 'feed', group: GROUPS[0].group, what: 'The live feed of new blocks', path: '/api/v1/ws', ws: JSON.stringify({action: 'want', data: ['blocks']}), on: ['mempool.space', 'mempool.fra.mempool.space'],
      test: r => { const j = J(r); return Array.isArray(j.blocks) && j.blocks.length && j.blocks[0].height > 840000 ? 'the newest blocks, from block ' + fmt(j.blocks[j.blocks.length - 1].height) : no('not the newest blocks'); }, wsWant: d => /"blocks"/.test(d)},

    O('height', 'The newest block’s height', '/r/blockheight', height(840000)),
    O('newhash', 'The newest block’s hash', '/r/blockhash', r => /^0{8}[0-9a-f]{56}$/.test(text(r)) ? 'a block hash' : no('not a block hash')),
    O('hashat', 'A block’s hash, from its height', '/r/blockhash/840000', same(H840, 'block 840,000’s hash')),
    O('time', 'The newest block’s time', '/r/blocktime', r => Number(text(r)) > T840 ? new Date(Number(text(r)) * 1000).toISOString().slice(0, 16).replace('T', ' ') + ' UTC' : no('not a time')),
    O('info', 'A block’s details', '/r/blockinfo/840000', r => { const j = J(r); return j.hash === H840 && j.transaction_count === 3050 ? 'block 840,000: 3,050 transactions' : no('not block 840,000'); }),
    O('rblock', 'A block’s raw bytes', '/r/block/1', async r => { const b = bytesOf(hex(text(r))); return b.length > 80 && await hashId(b.slice(0, 80)) === H1 ? 'block 1 (its hash checks out)' : no('not block 1'); }),
    O('rtx', 'A transaction’s raw bytes', '/r/tx/' + T170, async r => await hashId(bytesOf(hex(text(r)))) === T170 ? 'the first transaction in block 170 (its hash checks out)' : no('not that transaction')),
    O('rins', 'An inscription’s record', '/r/inscription/' + I0, r => { const j = J(r); return j.id === I0 && j.number === 0 ? 'inscription #0' : no('not inscription #0'); }),
    O('children', 'An inscription’s children', '/r/children/' + I0, r => { const j = J(r); return Array.isArray(j.ids) && j.ids.includes(I0C) ? fmt(j.ids.length) + ' children of #0' : no('not #0’s children'); }),
    O('parents', 'An inscription’s parents', '/r/parents/' + I0C, r => { const j = J(r); return Array.isArray(j.ids) && j.ids.includes(I0) ? 'its parent, #0' : no('not its parent'); }),
    O('meta', 'An inscription’s metadata', '/r/metadata/' + I0, r => /metadata not found/.test(r.text) ? 'none for #0, as it should be (it has none)' : no('not ord’s answer'), {expect404: true}),
    O('sat', 'The inscriptions on a sat', '/r/sat/' + SAT0, r => { const j = J(r); return Array.isArray(j.ids) && j.ids.includes(I0) ? 'inscription #0’s sat' : no('not #0’s sat'); }, {needs: 'SAT0'}),
    O('satat', 'One inscription on a sat', '/r/sat/' + SAT0 + '/at/0', r => J(r).id === I0 ? 'inscription #0' : no('not inscription #0'), {needs: 'SAT0'}),
    O('utxo', 'What an output holds', '/r/utxo/' + C1 + ':0', r => J(r).value === 5e9 ? 'block 1’s 50 BTC' : no('not block 1’s 50 BTC')),
    O('content', 'An inscription’s file', '/content/' + I0, png),
    O('undelegated', 'An inscription’s own file (not its delegate’s)', '/r/undelegated-content/' + I0, png),
    O('preview', 'The sealed preview', '/preview/' + I0, has(I0, 'inscription #0’s preview')),
    O('page', 'An inscription’s page', '/inscription/' + I0, has(I0, 'inscription #0’s page')),
    O('bynum', 'An inscription’s page, from its number', '/inscription/0', has(I0, 'inscription #0’s page')),
    O('json', 'An inscription’s details, as JSON', '/inscription/' + I0, r => J(r).id === I0 ? 'inscription #0' : no('not inscription #0'), {headers: {Accept: 'application/json'}}),
    O('blocklist', 'A block’s list of inscriptions', '/inscriptions/block/767430', has(I0, 'block 767,430’s list, with #0')),
    O('blockpage', 'A block’s page (its rune etchings)', '/block/170', has(H170, 'block 170’s page')),
    O('blockjson', 'A block’s page, as JSON', '/block/170', r => J(r).hash === H170 ? 'block 170' : no('not block 170'), {headers: {Accept: 'application/json'}}),
    O('output', 'What an output holds, as JSON', '/output/' + C1 + ':0', r => J(r).value === 5e9 ? 'block 1’s 50 BTC' : no('not block 1’s 50 BTC'), {headers: {Accept: 'application/json'}}),
    O('rune', 'A rune’s page', '/rune/' + encodeURIComponent(RUNE), has(RUNE, 'the first rune, ' + RUNE)),
    O('runes', 'The list of runes', '/runes', has('/rune/', 'the list')),
    O('address', 'An address’s inscriptions and runes', '/address/' + ADDR, has(ADDR, 'the address’s page')),

    {id: 'price', group: GROUPS[2].group, what: 'Bitcoin’s price now', path: '/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', on: ['api.coingecko.com'],
      test: r => { const j = J(r); return j.bitcoin && j.bitcoin.usd > 0 ? '$' + fmt(j.bitcoin.usd) : no('no price'); }},
    ...DATA.map(([branch, file, what]) => ({id: 'data:' + branch + '/' + file, group: GROUPS[3].group, what, path: '/' + branch + '/' + file, on: ['raw.githubusercontent.com', 'cdn.jsdelivr.net'],
      url: site => (site === 'cdn.jsdelivr.net' ? CDN : RAW) + branch + '/' + file, test: r => { J(r); return fmt(r.bytes.length) + ' bytes'; }})),
    {id: 'relay', group: GROUPS[4].group, what: 'Read one message', path: '', ws: JSON.stringify(['REQ', 'call-check', {kinds: [1], limit: 1}]), on: RELAYS,
      wsWant: d => /^\["(EOSE|EVENT)","call-check"/.test(d), test: () => 'it answered'},   // (what the message says is never kept)
    {id: 'counter', group: GROUPS[5].group, what: 'A day’s hall visit totals', path: '/hall-count/day?d=', on: ['ordportal.com'],
      url: () => 'https://ordportal.com/hall-count/day?d=' + new Date(Date.now() - 864e5).toISOString().slice(0, 10), test: r => J(r).day ? 'yesterday’s totals' : no('no totals')}
  ];
  const known = {SAT0};
  const urlOf = (c, site) => c.url ? c.url(site) : SITES[site].base + c.path;
  const keyOf = (c, site) => c.id + '@' + site;

  /* ---------- asking (GitHub's computers only) ---------- */
  const STATE = {works: 'a', 'no answer': 'n', refused: 'r', error: 'e', 'wrong answer': 'w', 'not asked': 'x'};
  const FROM = Object.fromEntries(Object.entries(STATE).map(([k, v]) => [v, k]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function askHttp(url, c, opt) {
    const go = opt.fetch || fetch, t0 = Date.now(), ctl = new AbortController(), k = setTimeout(() => ctl.abort(), WAIT_MS);
    try {
      const r = await go(url, {signal: ctl.signal, headers: Object.assign({}, c.headers || {})}), bytes = new Uint8Array(await r.arrayBuffer());
      return {http: r.status, ms: Date.now() - t0, bytes, text: new TextDecoder().decode(bytes), retryAfter: r.headers.get('retry-after')};
    } catch (e) { return {http: null, ms: Date.now() - t0, failed: e && e.name === 'AbortError' ? 'nothing in ' + WAIT_MS / 1000 + ' seconds' : 'it could not be reached (' + String(e && e.cause && e.cause.code || e && e.message || e).slice(0, 60) + ')'}; }
    finally { clearTimeout(k); }
  }
  function askWs(url, c, opt) {
    const W = opt.WebSocket || (typeof WebSocket !== 'undefined' ? WebSocket : null);
    if (!W) return Promise.resolve({failed: 'no WebSocket here', ms: 0});
    return new Promise(res => {
      const t0 = Date.now(); let s = null, over = false;
      const done = x => { if (over) return; over = true; clearTimeout(k); try { s.close(); } catch (e) {} res(Object.assign({ms: Date.now() - t0}, x)); };
      const k = setTimeout(() => done({failed: 'nothing in ' + WAIT_MS / 1000 + ' seconds'}), WAIT_MS);
      try {
        s = new W(url);
        s.onopen = () => { try { s.send(c.ws); } catch (e) { done({failed: 'it could not be asked'}); } };
        s.onmessage = e => { const d = String(e.data); if (c.wsWant(d)) done({http: 101, text: d, bytes: new Uint8Array(0)}); };
        s.onerror = () => done({failed: 'it could not be reached'});
        s.onclose = () => done({failed: 'it closed without answering'});
      } catch (e) { done({failed: 'it could not be reached'}); }
    });
  }
  // one call of one site: asked once; asked once more after a rest if the site asked us to slow down or put up a robot check
  async function one(c, site, opt, last) {
    const url = urlOf(c, site), out = {call: c.id, site, group: c.group, what: c.what, asked: url};
    if (c.needs && known[c.needs] == null) return Object.assign(out, {state: 'not asked', note: 'what it needs to ask for is not known yet'});
    let r = c.ws ? await askWs(url, c, opt) : await askHttp(url, c, opt), again = false;
    if (!c.ws && !last && (r.http === 429 || r.http === 403 || r.http === 503)) {
      const rest = r.http === 429 && /^\d+$/.test(r.retryAfter || '') ? Math.min(60, +r.retryAfter) * 1000 : 15000;
      await sleep(rest); r = await askHttp(url, c, opt); again = true;
    }
    Object.assign(out, {http: r.http, ms: r.ms, askedTwice: again || undefined});
    if (r.failed) return Object.assign(out, {state: 'no answer', note: r.failed});
    if (r.http === 429) return Object.assign(out, {state: 'refused', note: 'asked us to slow down'});
    if (r.http === 403 || r.http === 401) return Object.assign(out, {state: 'refused', note: /Just a moment|challenge|cf-chl/i.test(r.text) ? 'a robot check stopped it' : 'said no'});
    const okHttp = c.expect404 ? r.http === 404 || (r.http >= 200 && r.http < 300) : (r.http >= 200 && r.http < 300) || r.http === 101;
    if (!okHttp) return Object.assign(out, {state: 'error', note: 'http ' + r.http + (r.text && r.text.length < 120 && !/</.test(r.text) ? ': ' + r.text.trim() : '')});
    try { out.says = await c.test(r); out.state = 'works'; }
    catch (e) { out.state = 'wrong answer'; out.note = String(e && e.message || e); }
    return out;
  }
  // every call, once: each site's calls one after another (gently), the sites side by side
  async function run(opt) {
    opt = opt || {};
    const at = new Date().toISOString(), jobs = new Map();
    for (const c of CALLS) for (const s of c.on) { if (!jobs.has(s)) jobs.set(s, []); jobs.get(s).push(c); }
    const got = new Map(); let n = 0; const of = [...jobs.values()].reduce((a, l) => a + l.length, 0);
    await Promise.all([...jobs.entries()].map(async ([site, cs]) => {
      for (let i = 0; i < cs.length; i++) { if (i) await sleep(SITES[site].gap || 1000); const r = await one(cs[i], site, opt); r.words = words(r); got.set(keyOf(cs[i], site), r); if (opt.progress) opt.progress(++n, of, r); }
    }));
    // (6 Dec 2026) a call a robot check or "slow down" stopped twice is asked once more at the end, after that site's other calls:
    // ordinals.com's robot check can stop the first ask from a new computer and then let the rest through
    const late = new Map(); for (const c of CALLS) for (const s of c.on) { const r = got.get(keyOf(c, s)); if (r.state === 'refused') { if (!late.has(s)) late.set(s, []); late.get(s).push(c); } }
    await Promise.all([...late.entries()].map(async ([site, cs]) => {
      for (const c of cs) { await sleep(Math.max(SITES[site].gap || 1000, 5000)); const was = got.get(keyOf(c, site)), r = await one(c, site, opt, true); r.askedLater = was.note || 'refused'; r.words = words(r); got.set(keyOf(c, site), r); }
    }));
    const results = []; for (const c of CALLS) for (const s of c.on) results.push(got.get(keyOf(c, s)));
    return {at, from: opt.from || 'GitHub’s computers', counts: counts(results), results};
  }
  function counts(results) { const x = {checks: results.length, works: 0, failed: 0, notAsked: 0}; for (const r of results) { if (r.state === 'works') x.works++; else if (r.state === 'not asked') x.notAsked++; else x.failed++; } return x; }
  const SAYS = {'no answer': 'no answer', refused: 'refused', error: 'answered with an error', 'wrong answer': 'answered, but not with what was asked', 'not asked': 'not asked'};
  function words(r) {
    const why = {'a robot check stopped it': 'a robot check stopped the first two asks', 'asked us to slow down': 'it asked us to slow down at the first two asks', 'said no': 'it said no to the first two asks'};
    const again = r.askedLater ? 'asked again at the end: ' + (why[r.askedLater] || 'the first two asks were refused') : r.askedTwice ? 'asked twice, 15 seconds or more apart' : '';
    if (r.state === 'works') return 'works (' + fmt(r.ms) + ' ms' + (again ? '; ' + again : '') + '): ' + r.says;
    return SAYS[r.state] + (r.note ? ': ' + r.note : '') + (again ? ' (' + again + ')' : '');
  }

  /* ---------- the month's record: one line a day, one letter and the time it took for each call of each site ---------- */
  function addToRecord(rec, check, keepDays) {
    const keys = []; for (const c of CALLS) for (const s of c.on) keys.push(keyOf(c, s));
    rec = rec && rec.v === 1 ? rec : {v: 1, keys, days: []};
    if (rec.keys.join() !== keys.join()) rec.days = rec.days.map(d => Object.assign({}, d, {r: keys.map(k => { const i = rec.keys.indexOf(k); return i >= 0 ? d.r[i] : null; })}));   // (a list that has changed: keep what matches)
    rec.keys = keys;
    const by = new Map(check.results.map(r => [r.call + '@' + r.site, r]));
    const t = Math.round(Date.parse(check.at) / 1000), day = check.at.slice(0, 10);
    rec.days = rec.days.filter(d => d.d !== day);   // (a second check on the same day replaces the first)
    rec.days.push({d: day, t, r: keys.map(k => { const r = by.get(k); return r ? [STATE[r.state], r.ms == null ? null : r.ms] : null; })});
    const cut = t - (keepDays || KEEP_DAYS) * 86400;
    rec.days = rec.days.filter(d => d.t > cut).sort((a, b) => a.t - b.t); rec.made = check.at; rec.licence = LICENCE;
    return rec;
  }
  // what the record says about each call of each site: how many days it worked
  function summarise(rec, opt) {
    opt = opt || {};
    if (!rec || rec.v !== 1 || !rec.days || !rec.days.length) return {days: 0, note: 'no record yet'};
    const out = []; let checks = 0, works = 0;
    rec.keys.forEach((k, i) => {
      const [call, site] = [k.slice(0, k.lastIndexOf('@')), k.slice(k.lastIndexOf('@') + 1)];
      if (opt.site && site !== opt.site) return; if (opt.call && call !== opt.call) return;
      const rows = rec.days.filter(d => d.r[i] && d.r[i][0] !== 'x'), ok = rows.filter(d => d.r[i][0] === 'a');
      const bad = rows.filter(d => d.r[i][0] !== 'a'), last = bad[bad.length - 1];
      checks += rows.length; works += ok.length;
      out.push({call, site, days: rows.length, worked: ok.length, lastFailed: last ? {day: last.d, was: FROM[last.r[i][0]]} : null});
    });
    return {from: 'GitHub’s computers (once a day)', days: rec.days.length, since: rec.days[0].d, lastDay: rec.days[rec.days.length - 1].d, checks, worked: works,
      workedPct: checks ? Math.round(works / checks * 1000) / 10 : null, calls: out};
  }

  /* ---------- reading what GitHub saved (for the page, the agent commands and the MCP tool: no calls to the sites) ---------- */
  async function read(urls, opt) {
    let err = null;
    for (const u of urls) {
      const r = await askHttp(u + (u.includes('raw.githubusercontent') ? '?t=' + Math.floor(Date.now() / 60000) : ''), {}, opt || {});
      if (r.http === 200) { try { const j = JSON.parse(r.text); j.readFrom = u; return j; } catch (e) { err = new Error('it could not be read'); } }
      else err = new Error(r.failed || 'http ' + r.http);
    }
    throw err || new Error('nothing saved yet');
  }
  const today = opt => read(TODAY_URLS, opt), record = opt => read(MONTH_URLS, opt);

  const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE). What each site said is its own answer.';
  const callsOut = CALLS.map(c => ({id: c.id, group: c.group, what: c.what, on: c.on.slice(), asks: c.url ? c.url(c.on[0]) : SITES[c.on[0]].base + c.path}));
  return {VERSION, GROUPS, SITES: Object.keys(SITES), CALLS: callsOut, TODAY_URLS, MONTH_URLS, KEEP_DAYS, LICENCE, STATE: FROM, run, words, counts, addToRecord, summarise, today, record};
});
