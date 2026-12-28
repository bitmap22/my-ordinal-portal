/* Highlights, by bitmap22. Always free.
   One real fact for each tool on the Ord Portal's front page that has news of its own, made each day by GitHub. Every fact
   comes from the tool's own code (the free Agent Blockhall MCP tool's, the same readers the pages use), run on yesterday's
   real blocks, or read from the tool's own saved data. Each fact says when it was found and links to the tool, so
   anyone can check it there. A fact that can't be found today keeps its last one, with that one's own date: nothing is
   ever made up. The tools that check something you give them have no fact (28 Dec 2026).
   Usage: node build-highlights.js <folder with the last highlights.json, written back there>
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = require(path.join(ROOT, 'agent-blockhall-mcp', 'server', 'index.js'));
const BD = require(path.join(ROOT, '.github', 'daily-data', 'build-day.js'));
const PK = require('./pick.js');
const T = Object.fromEntries(M.TOOLS.map(t => [t.name, t.run]));
const VERSION = '1.0.0', PORTAL = 'https://ordportal.com/';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE). Bitcoin\'s data is public and is not part of it.';

const n0 = n => Number(n).toLocaleString('en-GB');
const pc = v => (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + '%';
const btc = s => (s / 1e8).toFixed(3) + ' BTC';
const dayWords = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', timeZone: 'UTC'});
const hhmm = t => new Date(t).toISOString().slice(11, 16) + ' UTC';
const mins = ms => { const m = Math.round(ms / 60000); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min'; };
const q = encodeURIComponent;

async function main() {
  const dir = process.argv[2] || 'out', file = path.join(dir, 'highlights.json');
  fs.mkdirSync(dir, {recursive: true});
  let old = {facts: {}}; try { old = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  const now = new Date(), D = new Date(now.getTime() - 864e5).toISOString().slice(0, 10), Dw = dayWords(D);
  const facts = {}, log = [];
  // one fact: f() returns {text, link, period} or throws; a failure keeps the last fact (with its own date)
  async function fact(page, name, f) {
    const t0 = Date.now();
    try {
      const r = await f();
      facts[page] = Object.assign({tool: name, page: PORTAL + page, found: now.toISOString().replace(/\.\d{3}/, '')}, r);
      log.push('ok   ' + page + ' (' + (Date.now() - t0) + ' ms): ' + r.text);
    } catch (e) {
      if (old.facts && old.facts[page]) { facts[page] = Object.assign({}, old.facts[page], {kept: true}); log.push('kept ' + page + ': ' + e.message); }
      else log.push('none ' + page + ': ' + e.message);
    }
  }
  // (28 Dec 2026: full: true. Since 24 Dec the tool answers in short unless asked, without each block's kinds, so seven facts found nothing and stayed on 21 December's)
  const btcDay = await T.dailyData({day: D, full: true}).catch(e => { log.push('no Daily Data for ' + D + ': ' + e.message); return null; });
  const need = (x, what) => { if (!x) throw new Error(what + ' for ' + D + ' is not saved yet'); return x; };
  const blocksOf = x => (x.blocks || []).slice().sort((a, b) => a.height - b.height);
  const maxBy = (list, f) => list.reduce((a, b) => (f(b) > f(a) ? b : a), list[0]);

  /* ---------- the halls ---------- */
  await fact('block-cube.html', 'Agent Blockhall', async () => {
    const b = maxBy(blocksOf(need(btcDay, 'Daily Data')), x => x.transactions);
    return {text: 'Yesterday\'s busiest Bitcoin block was ' + n0(b.height) + ': ' + n0(b.transactions) + ' transactions, each one a parcel on its shelves' + (b.minedBy ? ' (mined by ' + b.minedBy + ')' : '') + '.',
      link: PORTAL + 'block-cube.html#block=' + b.height, linkText: 'Walk into block ' + n0(b.height), period: D};
  });

  /* ---------- reading blocks ---------- */
  await fact('block-manifest.html', 'Block Manifest', async () => {
    // (28 Dec 2026, bitmap22: "yes": the most unusual of several kinds of fact, not the block with the most fees every day: pick.js)
    const day = need(btcDay, 'Daily Data'), before = [], was = (old.facts && old.facts['block-manifest.html']) || {};
    for (let i = 30; i >= 1; i--) { const d = new Date(Date.parse(D + 'T12:00:00Z') - i * 864e5).toISOString().slice(0, 10); await T.dailyData({day: d, full: true}).then(x => { if (x && x.blocks) before.push(Object.assign({}, x, {day: d})); }).catch(() => {}); }   // (a day not saved is left out)
    const told = (was.kinds || (was.period ? ['fees'] : [])).slice(was.period === D ? 1 : 0), p = PK.pick(Object.assign({}, day, {day: D}), before, told); if (!p) throw new Error('nothing to tell');
    return {text: p.text, link: PORTAL + 'block-manifest.html?block=' + p.height, linkText: 'See every transaction', period: D, kinds: [p.kind].concat(told).slice(0, 4)};   // (kinds: the kinds told lately, newest first)
  });
  await fact('daily.html', 'Daily Data', async () => {
    const t = need(btcDay, 'Daily Data').totals, K = t.checked || {}, whole = !K.notRead && !K.feesMissing;
    return {text: 'On ' + Dw + ': ' + n0(t.blocks) + ' Bitcoin blocks, ' + n0(t.transactions) + ' transactions, ' + btc(t.totalFees) + ' in fees' + (K.feesMissing ? ' (' + n0(K.feesMissing) + ' block' + (K.feesMissing === 1 ? '' : 's') + ' with no fee figure left out)' : '') + ' and ' + n0((t.counts || {}).inscriptions || 0) + ' inscriptions' + (whole ? ', every block read.' : K.notRead ? ' (' + n0(K.notRead) + ' block' + (K.notRead === 1 ? '' : 's') + ' could not be read).' : '.'),
      link: PORTAL + 'daily.html?day=' + D, linkText: 'See every block of the day', period: D};
  });
  await fact('blockspace-share.html', 'Blockspace Share', async () => {
    const r = await T.blockspaceShare({period: 'day', at: D});
    if (!r.feesWhole) throw new Error('the fees of ' + D + ' are not all saved');
    const k = maxBy(r.kinds.filter(x => x.shareOfFees != null), x => x.shareOfAll - x.shareOfFees);
    return {text: 'On ' + Dw + ', ' + k.kind + ' used ' + pc(k.shareOfAll) + ' of Bitcoin\'s block space but paid only ' + pc(k.shareOfFees) + ' of the fees.',
      link: PORTAL + 'blockspace-share.html?by=day&at=' + D + '&show=fees', linkText: 'See who used the space and who paid', period: D};
  });
  await fact('track.html', 'Track', async () => {
    const bs = blocksOf(need(btcDay, 'Daily Data')); let gap = 0, at = null;
    for (let i = 1; i < bs.length; i++) { const g = Date.parse(bs[i].time) - Date.parse(bs[i - 1].time); if (g > gap) { gap = g; at = bs[i]; } }
    if (!at) throw new Error('too few blocks');
    return {text: 'The longest wait for a Bitcoin block on ' + Dw + ' was ' + mins(gap) + ', before block ' + n0(at.height) + ' (by the times written in the blocks). Track tells you the moment the next one comes.',
      link: PORTAL + 'track.html', linkText: 'Track the next block', period: D};
  });
  await fact('stuck-transaction.html', 'Stuck Transaction Doctor', async () => {
    const r = await T.stuckTx({}), f = r.facts || {}, aim = ((r.fees || {}).aims || [])[0], sc = (r.fees || {}).keepsScoreOfItself;
    if (f.nextBlockTakesNow == null) throw new Error('no next-block fee');
    return {text: 'At ' + hhmm(r.checked) + ', the next block was taking fees from ' + f.nextBlockTakesNow + ' sat/vB' + (aim && sc ? ', and ' + aim.feeRate + ' sat/vB got into the next block ' + sc.right + ' times out of the last ' + sc.of : '') + '.',
      link: PORTAL + 'stuck-transaction.html', linkText: 'Check a transaction', period: r.checked};
  });
  await fact('inscription-cost-calculator.html', 'Inscription Cost Calculator', async () => {
    const fees = (await BD.mpJson('/api/v1/fees/recommended', 20000)).j, prices = (await BD.mpJson('/api/v1/prices', 20000)).j;
    const rate = fees.halfHourFee; if (!(rate > 0)) throw new Error('no live fee');
    // the calculator's own sum, with its own settings: 102,400 bytes, 200 vB extra, 330 sats postage
    const b = 102400, vb = Math.ceil(b / 4) + Math.ceil(Math.ceil(b / 520) * 3 / 4) + 200, sats = Math.ceil(vb * rate - 1e-9) + 330;
    // (24 Nov 2026) the dollar figure only when a second, separate source agrees within 1% (CoinGecko: Powered by CoinGecko)
    let second = null; for (const [u, f] of [['https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd', j => +j.bitcoin.usd]]) { try { const r = await fetch(u, {signal: AbortSignal.timeout(15000)}); if (r.ok) { second = f(await r.json()); if (second > 0) break; } } catch (e) {} }
    const usd = prices.USD && second > 0 && Math.abs(second - prices.USD) / prices.USD <= 0.01 ? sats / 1e8 * prices.USD : null;
    return {text: 'At ' + hhmm(now) + ', a 100 KB inscription cost about ' + n0(sats) + ' sats' + (usd != null ? ' ($' + usd.toFixed(2) + ')' : '') + ', at the live "within half an hour" fee of ' + rate + ' sat/vB.',
      link: PORTAL + 'inscription-cost-calculator.html', linkText: 'Work out your own file', period: now.toISOString().replace(/\.\d{3}/, '')};
  });

  // (28 Dec 2026, bitmap22: "some might not need a daily thing") The tools that check something you give them have no fact of the day:
  // Provenance Check, Code Read, Recursion Map, Authenticity Check, Collection Check, Rune Proof, Second Opinion, Earned Traits,
  // the Ordinal View Tester and the Sentinel ID Viewer. A piece picked at random for them said nothing worth reading.

  /* ---------- the data sites ---------- */
  await fact('truth-league.html', 'Truth League', async () => {
    const r = await T.truthLeague({days: 7}); let right = 0, wrong = 0;
    for (const ch of Object.values(r.league || {})) for (const s of ch) { right += s.right || 0; wrong += s.wrong || 0; }
    return {text: 'In the last 7 days the data sites gave ' + n0(right) + ' right answer' + (right === 1 ? '' : 's') + ' and ' + n0(wrong) + ' wrong, checked against ' + n0((r.record || {}).checks || 0) + ' blocks proved from their own bytes.',
      link: PORTAL + 'truth-league.html', linkText: 'See which sites tell the truth', period: (r.record || {}).lastCheck};
  });
  await fact('source-health.html', 'Source Health', async () => {
    const j = JSON.parse(await (await fetch('https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/source-health/latest.json?t=' + Date.now())).text());
    const ok = (j.results || []).filter(x => x.state === 'answers'), fast = maxBy(ok, x => -x.ms);
    return {text: 'At ' + hhmm(j.at) + ', ' + j.counts.answers + ' of the ' + j.counts.asked + ' free data sites were answering' + (fast ? '; the fastest was ' + fast.site + ' (' + n0(fast.ms) + ' ms)' : '') + '.',
      link: PORTAL + 'source-health.html', linkText: 'See every site', period: j.at};
  });
  for (const [page, chain, name] of [['safety-scan.html', 'bitcoin', 'Safety Scan']]) {
    await fact(page, name, async () => {
      const r = await T.safetyScan({chain}), key = Object.fromEntries((r.key || []).map(k => [k.mark, k.name.toLowerCase()]));
      const ins = (r.blocks || []).reduce((n, b) => n + (b.inscriptions || 0), 0), marks = Object.entries(r.totals || {}).filter(([, v]) => v > 0);
      return {text: 'In the last ' + n0(r.scanned) + ' ' + r.chain + ' blocks, ' + n0(ins) + ' inscriptions were read without running them: ' + (marks.length ? marks.map(([k, v]) => n0(v) + ' marked "' + (key[k] || k) + '"').join(', ') : 'none was marked') + '.',
        link: PORTAL + page, linkText: 'See the marks', period: r.updated};
    });
  }


  /* ---------- Hall Visits: the last 7 saved days added up, from the counter's own days (13 Dec 2026: its card had no fact and no line;
     22 Dec 2026, bitmap22: "show the week instead": a quiet day read "0 walks by people"). A week with no visit at all makes no new
     fact: the last one is kept, with its own date ---------- */
  await fact('hall-visits.html', 'Hall Visits', async () => {
    const r = await T.hallVisits(), from = new Date(Date.parse(D + 'T00:00:00Z') - 6 * 864e5).toISOString().slice(0, 10);
    const L = ((r && r.days) || []).filter(x => x.day >= from && x.day <= D && x.btc && x.btc.walks); if (!L.some(x => x.day === D)) throw new Error('Hall Visits for ' + D + ' is not saved yet');
    const add = (k, w) => L.reduce((n, x) => n + ((x.btc[k] && x.btc[k][w]) || 0), 0), ag = add('walks', 'agent'), walks = add('walks', 'person') + ag, held = add('holds', 'person') + add('holds', 'agent');
    if (!walks) throw new Error('no visits in the 7 days to ' + D);
    return {text: 'In the ' + L.length + ' days to ' + Dw + ', visitors walked into halls in Agent Blockhall ' + n0(walks) + ' time' + (walks === 1 ? '' : 's') + ' and picked up ' + n0(held) + ' parcel' + (held === 1 ? '' : 's') + '.' + (ag ? ' AI agents made ' + n0(ag) + ' of those walks.' : ''),
      link: PORTAL + 'hall-visits.html', linkText: 'See what they looked at', period: D};
  });

  const out = {data: 'Ord Portal Highlights ' + VERSION, licence: LICENCE, made: now.toISOString().replace(/\.\d{3}/, ''), day: D,
    what: 'One real fact for each tool on the Ord Portal\'s front page that has news of its own (the tools that check something you give them have none), made each day by GitHub with the tool\'s own code (the Agent Blockhall MCP tool), on yesterday\'s (UTC) blocks or from the tool\'s own saved data. period: the day or time the fact is about. kept: true when today\'s could not be found, so the last one is kept, with its own date.',
    facts};
  fs.writeFileSync(file, JSON.stringify(out, null, 1));
  console.log(log.join('\n'));
  console.log('\n' + Object.keys(facts).length + ' facts written to ' + file);
}
main().catch(e => { console.error(e); process.exit(1); });
