// Hall Counter: counts what visitors do in Agent Blockhall and Doge Cube, as anonymous daily totals.
// It runs on Cloudflare at ordportal.com/hall-count. Nothing personal is kept: no IP address, no cookie, no browser
// name, no visitor id. (22 Nov 2026) Against fake counts: each visitor may count at most LIMIT things a minute (Cloudflare's
// own rate limiter counts them by address for that minute and forgets it; this counter never sees or keeps it). More are
// ignored, so a flood of fake visits can't bend the totals or use up the free daily allowance. Each count is only "on this day, this happened once more", e.g. "a person walked into block 925,000".
//   GET /hall-count?s=btc&e=walk&b=925000&w=p   count one thing (the halls send these; anything not on the lists below is ignored)
//   GET /hall-count/day?d=2026-11-22            that day's totals, as JSON (public: the catalog is public anyway)
// (29 Nov 2026) Also against floods: a block number far ahead of where its chain could be is ignored (so made-up blocks can't
// fill the day with rows), a day's totals are kept in Cloudflare's free cache (a minute for today, an hour for a finished day)
// so asking again and again doesn't read the database each time, the database is asked for a day at most 40 times a minute
// from one visitor, and if the database doesn't answer the halls carry on as normal.
// © 2026 bitmap22. All rights reserved.

const SITES = ['btc', 'doge'];
// e: walk (walked into a block, or the common room), stay (stayed in it at least t seconds),
//    hold (picked up a parcel of kind k), look (held it at least t seconds)
const STAY = ['30', '120', '600'], LOOK = ['10', '60'];
const KINDS = new Set(['inscriptions', 'images', 'text', 'HTML', 'JSON', 'audio / video', '3D models', 'other files', 'delegates',
  'children', 'cursed', 'bitmaps', 'BRC-20', 'BRC-420', 'TAP', 'DMT mints', 'NAT', 'CRC-20 · LEAF', 'runes', 'runes etched',
  'runes minted', 'runes moved', 'Alkanes', 'Atomicals', 'SRC-20', 'Stamps', 'Counterparty', 'Omni', 'CAT-21', 'Labitbu', 'OpenTimestamps',
  'with pictures', 'taproot', 'segwit', 'legacy', 'consolidations', 'batch payouts', 'multisig', 'messages', 'coinbase', 'regular',
  'dogemaps', 'names', 'DRC-20', 'dunes', 'dunes etched', 'dunes minted', 'dunes moved', 'pay to script', 'pay to address',
  'pay to key', 'OP_RETURN data', 'Lightning closes', 'big overpays']);
// the highest block a count may be for: a little above where each chain could be by now (Bitcoin makes about 144 blocks a day,
// Dogecoin about 1,440; the allowance is more, and moves on by itself). On 29 Nov 2026 Bitcoin was at block 978,064.
const TIP = {btc: [978064, 160], doge: [8000000, 1600]}, TIP_AT = Date.UTC(2026, 10, 29);
const maxBlock = s => TIP[s][0] + 5000 + Math.ceil(Math.max(0, Date.now() - TIP_AT) / 864e5) * TIP[s][1];
// the first day the counter counted (no day before it, or after today, is looked up)
const FIRST_DAY = '2026-11-22';
// browsers that say they are automated: counted as agents whatever the page says
const AUTO = /HeadlessChrome|Playwright|Puppeteer|PhantomJS|Selenium|bot\b|crawler|spider/i;

const ok = (body, type) => new Response(body, {status: body == null ? 204 : 200, headers: {
  'content-type': type || 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store'}});

function keyOf(q, ua) {
  const s = q.get('s'), e = q.get('e'), b = q.get('b'), k = q.get('k') || '', t = q.get('t') || '';
  if (!SITES.includes(s)) return null;
  if (!(b === 'common' || (/^\d{1,8}$/.test(b || '') && Number(b) <= maxBlock(s)))) return null;
  if (e === 'walk') { if (k || t) return null; }
  else if (e === 'stay') { if (k || !STAY.includes(t)) return null; }
  else if (e === 'hold') { if (!KINDS.has(k) || t || b === 'common') return null; }
  else if (e === 'look') { if (!KINDS.has(k) || !LOOK.includes(t) || b === 'common') return null; }
  else return null;
  const w = q.get('w') === 'a' || AUTO.test(ua || '') ? 'agent' : 'person';
  return [q.get('x') === '1' ? 'test' : 'live', s, e, b === 'common' ? b : String(Number(b)), k, t, w].join('|');
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (req.method === 'OPTIONS') return ok(null);
    if (req.method !== 'GET' && req.method !== 'POST') return new Response(null, {status: 405});
    if (u.pathname === '/hall-count/day') {
      const d = u.searchParams.get('d') || '', today = new Date().toISOString().slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return ok(JSON.stringify({error: 'd must be a day like 2026-11-22'}));
      if (d < FIRST_DAY || d > today) return ok(JSON.stringify({error: 'd must be a day from ' + FIRST_DAY + ' to today (UTC)'}));
      // the cache first (one copy for each day, whatever else is in the address)
      const ck = new Request('https://ordportal.com/hall-count/day?d=' + d), cache = typeof caches !== 'undefined' ? caches.default : null;
      if (cache) try { const hit = await cache.match(ck); if (hit) return hit; } catch (e) {}
      if (env.LIMIT) {
        const who = req.headers.get('cf-connecting-ip') || 'unknown';
        try { const {success} = await env.LIMIT.limit({key: 'day|' + who}); if (!success) return new Response(JSON.stringify({error: 'too many asks for a day\u2019s totals: try again in a minute'}), {status: 429, headers: {'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store', 'retry-after': '60'}}); } catch (e) {}
      }
      let r;
      try { r = await env.DB.prepare('SELECT key, n FROM counts WHERE day = ?1').bind(d).all(); }
      catch (e) { return new Response(JSON.stringify({error: 'the counter\u2019s database did not answer: try again later'}), {status: 503, headers: {'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'no-store', 'retry-after': '300'}}); }
      // a finished day keeps an hour (once it is five minutes over, so a count sent at midnight is in); today a minute
      const done = d < today && Date.now() - Date.parse(d + 'T00:00:00Z') > 864e5 + 3e5;
      const res = new Response(JSON.stringify({day: d, counts: Object.fromEntries((r.results || []).map(x => [x.key, x.n]))}), {status: 200, headers: {
        'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=' + (done ? 3600 : 60)}});
      if (cache) try { await cache.put(ck, res.clone()); } catch (e) {}
      return res;
    }
    if (u.pathname === '/hall-count') {
      const key = keyOf(u.searchParams, req.headers.get('user-agent'));
      if (key && env.LIMIT) {   // (over the limit: ignored, with the same empty answer, so the halls carry on as normal)
        const who = req.headers.get('cf-connecting-ip') || 'unknown';
        try { const {success} = await env.LIMIT.limit({key: who}); if (!success) return ok(null); } catch (e) {}
      }
      if (key) {
        const day = new Date().toISOString().slice(0, 10);
        try { await env.DB.prepare('INSERT INTO counts (day, key, n) VALUES (?1, ?2, 1) ON CONFLICT(day, key) DO UPDATE SET n = n + 1').bind(day, key).run(); } catch (e) {}   // (not counted: the halls carry on)
      }
      return ok(null);
    }
    return new Response('Not found', {status: 404});
  }
};
