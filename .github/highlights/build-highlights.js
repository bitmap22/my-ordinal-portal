/* Highlights, by bitmap22. Always free.
   One real fact for each tool on the Ord Portal's front page, made each day by GitHub. Every fact comes from the tool's own
   code (the free Agent Blockhall MCP tool's, the same readers the pages use), run on yesterday's real blocks or on a real
   example from them, or read from the tool's own saved data. Each fact says when it was found and links to the tool, so
   anyone can check it there. A fact that can't be found today keeps its last one, with that one's own date: nothing is
   ever made up. Two tools (the Ordinal View Tester and the Sentinel ID Viewer) only check files you give them, so their
   line says what they check instead.
   (12 Dec 2026) Each fact also says its answer in short, for the big line on its tool's card: big (a number, or a word or
   two) and says (the few words under it), made from the same real values as the sentence, never from the sentence's
   words. Where they help: of [lit, all] (shown as dots) and tone (good, bad or care). If the short form can't be made,
   the fact is kept without it and the card shows the sentence. Claim Race and Hall Visits have a fact too now.
   Usage: node build-highlights.js <folder with the last highlights.json, written back there>
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const M = require(path.join(ROOT, 'agent-blockhall-mcp', 'server', 'index.js'));
const BD = require(path.join(ROOT, '.github', 'daily-data', 'build-day.js'));
const T = Object.fromEntries(M.TOOLS.map(t => [t.name, t.run]));
const VERSION = '1.1.0', PORTAL = 'https://ordportal.com/';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE). Bitcoin\'s data is public and is not part of it.';

const n0 = n => Number(n).toLocaleString('en-GB');
const pc = v => (v >= 10 ? v.toFixed(0) : v.toFixed(1)) + '%';
const btc = s => (s / 1e8).toFixed(3) + ' BTC';
const dayWords = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', timeZone: 'UTC'});
const hhmm = t => new Date(t).toISOString().slice(11, 16) + ' UTC';
const mins = ms => { const m = Math.round(ms / 60000); return m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m + ' min'; };
const q = encodeURIComponent;
// the fact in short (big, says, and where they help of and tone): left out if it can't be made, so the fact itself is never lost
const short = f => { try { const s = f(); return s && s.big != null && String(s.big).trim() && s.says ? s : {}; } catch (e) { return {}; } };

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
  const btcDay = await T.dailyData({day: D}).catch(e => { log.push('no Daily Data for ' + D + ': ' + e.message); return null; });
  const need = (x, what) => { if (!x) throw new Error(what + ' for ' + D + ' is not saved yet'); return x; };
  const blocksOf = x => (x.blocks || []).slice().sort((a, b) => a.height - b.height);
  const maxBy = (list, f) => list.reduce((a, b) => (f(b) > f(a) ? b : a), list[0]);
  const items = r => (r && r.items && r.items.list) || [];
  const insOf = it => it && (it.inscriptions && it.inscriptions[0] && (it.inscriptions[0].id || it.inscriptions[0])) || (it && it.txid + 'i0');
  // a real example from yesterday's blocks: the first item of this kind, looking through the blocks that have it
  async function example(kind, tries) {
    const hs = blocksOf(need(btcDay, 'Daily Data')).filter(b => b.counts && b.counts[kind] > 0).map(b => b.height);
    for (const h of hs.slice(0, tries || 3)) { const r = await T.blockManifest({height: h, kind, limit: 5}); const l = items(r); if (l.length) return {height: h, list: l}; }
    throw new Error('no ' + kind + ' in yesterday\'s blocks');
  }

  /* ---------- the halls ---------- */
  await fact('block-cube.html', 'Agent Blockhall', async () => {
    const b = maxBy(blocksOf(need(btcDay, 'Daily Data')), x => x.transactions);
    return {text: 'Yesterday\'s busiest Bitcoin block was ' + n0(b.height) + ': ' + n0(b.transactions) + ' transactions, each one a parcel on its shelves' + (b.minedBy ? ' (mined by ' + b.minedBy + ')' : '') + '.',
      link: PORTAL + 'block-cube.html#block=' + b.height, linkText: 'Walk into block ' + n0(b.height), period: D};
  });

  /* ---------- reading blocks ---------- */
  await fact('block-manifest.html', 'Block Manifest', async () => {
    // (23 Nov 2026: says only what was checked: a fee proven against the coinbase is said so; the words never claim more than the data)
    const b = maxBy(blocksOf(need(btcDay, 'Daily Data')).filter(x => x.totalFees != null), x => x.totalFees);
    return {text: 'Block ' + n0(b.height) + ' paid its miner the most fees yesterday: ' + btc(b.totalFees) + ' from ' + n0(b.transactions) + ' transactions' + (b.checked && b.checked.feesAgainstCoinbase === true ? ', its fees checked against what its coinbase pays out.' : '.'),
      link: PORTAL + 'block-manifest.html?block=' + b.height, linkText: 'See every transaction', period: D,
      ...short(() => ({big: btc(b.totalFees), says: 'the most fees a block paid its miner that day: block ' + n0(b.height)}))};
  });
  await fact('daily.html', 'Daily Data', async () => {
    const t = need(btcDay, 'Daily Data').totals, K = t.checked || {}, whole = !K.notRead && !K.feesMissing;
    return {text: 'On ' + Dw + ': ' + n0(t.blocks) + ' Bitcoin blocks, ' + n0(t.transactions) + ' transactions, ' + btc(t.totalFees) + ' in fees' + (K.feesMissing ? ' (' + n0(K.feesMissing) + ' block' + (K.feesMissing === 1 ? '' : 's') + ' with no fee figure left out)' : '') + ' and ' + n0((t.counts || {}).inscriptions || 0) + ' inscriptions' + (whole ? ', every block read.' : K.notRead ? ' (' + n0(K.notRead) + ' block' + (K.notRead === 1 ? '' : 's') + ' could not be read).' : '.'),
      link: PORTAL + 'daily.html?day=' + D, linkText: 'See every block of the day', period: D,
      ...short(() => ({big: n0(t.transactions), says: 'transactions in ' + n0(t.blocks) + ' Bitcoin blocks' + (whole ? ', every block read' : '')}))};
  });
  await fact('blockspace-share.html', 'Blockspace Share', async () => {
    const r = await T.blockspaceShare({period: 'day', at: D});
    if (!r.feesWhole) throw new Error('the fees of ' + D + ' are not all saved');
    const k = maxBy(r.kinds.filter(x => x.shareOfFees != null), x => x.shareOfAll - x.shareOfFees);
    return {text: 'On ' + Dw + ', ' + k.kind + ' used ' + pc(k.shareOfAll) + ' of Bitcoin\'s block space but paid only ' + pc(k.shareOfFees) + ' of the fees.',
      link: PORTAL + 'blockspace-share.html?by=day&at=' + D + '&show=fees', linkText: 'See who used the space and who paid', period: D,
      ...short(() => ({big: pc(k.shareOfAll), says: 'of the block space was used by ' + k.kind + ', which paid ' + pc(k.shareOfFees) + ' of the fees'}))};
  });
  await fact('track.html', 'Track', async () => {
    const bs = blocksOf(need(btcDay, 'Daily Data')); let gap = 0, at = null;
    for (let i = 1; i < bs.length; i++) { const g = Date.parse(bs[i].time) - Date.parse(bs[i - 1].time); if (g > gap) { gap = g; at = bs[i]; } }
    if (!at) throw new Error('too few blocks');
    return {text: 'The longest wait for a Bitcoin block on ' + Dw + ' was ' + mins(gap) + ', before block ' + n0(at.height) + ' (by the times written in the blocks). Track tells you the moment the next one comes.',
      link: PORTAL + 'track.html', linkText: 'Track the next block', period: D,
      ...short(() => ({big: mins(gap), says: 'the longest wait for a Bitcoin block that day, before block ' + n0(at.height)}))};
  });
  await fact('stuck-transaction.html', 'Stuck Transaction Doctor', async () => {
    const r = await T.stuckTx({}), f = r.facts || {}, aim = ((r.fees || {}).aims || [])[0], sc = (r.fees || {}).keepsScoreOfItself;
    if (f.nextBlockTakesNow == null) throw new Error('no next-block fee');
    return {text: 'At ' + hhmm(r.checked) + ', the next block was taking fees from ' + f.nextBlockTakesNow + ' sat/vB' + (aim && sc ? ', and ' + aim.feeRate + ' sat/vB got into the next block ' + sc.right + ' times out of the last ' + sc.of : '') + '.',
      link: PORTAL + 'stuck-transaction.html', linkText: 'Check a transaction', period: r.checked,
      ...short(() => aim && sc ? {big: aim.feeRate + ' sat/vB', says: 'got into the next block ' + sc.right + ' times out of the last ' + sc.of} : {big: f.nextBlockTakesNow + ' sat/vB', says: 'the lowest fee the next block was taking'})};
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
      link: PORTAL + 'inscription-cost-calculator.html', linkText: 'Work out your own file', period: now.toISOString().replace(/\.\d{3}/, ''),
      ...short(() => ({big: n0(sats) + ' sats', says: 'for a 100 KB inscription' + (usd != null ? ' ($' + usd.toFixed(2) + ')' : '') + ', at the live fee of ' + rate + ' sat/vB'}))};
  });

  // (12 Dec 2026) Claim Race: yesterday's blocks, each looked up in the Bitmap Record with the tool's own code
  await fact('claim-race.html', 'Claim Race', async () => {
    const bs = blocksOf(need(btcDay, 'Daily Data')); let claimed = 0, raced = 0, upTo = null;
    for (const b of bs) {
      const r = await T.bitmapClaims({number: b.height});
      if (r.taken == null) throw new Error('the Bitmap Record has not read block ' + b.height + ' yet');
      upTo = (r.record || {}).upTo || upTo; if (r.taken) { claimed++; if (r.claims > 1) raced++; }
    }
    if (!bs.length || !claimed) throw new Error('no bitmap of yesterday\'s blocks is claimed yet');
    return {text: 'Of the ' + n0(bs.length) + ' Bitcoin blocks mined on ' + Dw + ', ' + n0(claimed) + ' ' + (claimed === 1 ? 'has' : 'have') + ' been claimed as a bitmap, ' + n0(raced) + ' of them more than once: the first claim mined is the bitmap, every later one is a copy (every block read up to ' + n0(upTo) + ').',
      link: PORTAL + 'claim-race.html', linkText: 'See the claims waiting now', period: D,
      ...short(() => ({big: n0(raced), says: 'of the ' + n0(bs.length) + ' blocks mined that day had their bitmap claimed more than once'}))};
  });
  // (12 Dec 2026) Hall Visits: the newest day its own job has saved (said by its own date)
  await fact('hall-visits.html', 'Hall Visits', async () => {
    const ix = await T.hallVisits({}), d = (ix.days || []).map(x => x.day).filter(x => x <= D).pop(); if (!d) throw new Error('no day of Hall Visits is saved yet');
    const r = await T.hallVisits({day: d, hall: 'btc'}), t = (r.btc || {}).totals || {};
    if (!(t.blocks > 0)) throw new Error('nobody walked into a block on ' + d);
    return {text: 'On ' + dayWords(d) + ', visitors walked into ' + n0(t.blocks) + ' different block' + (t.blocks === 1 ? '' : 's') + ' in Agent Blockhall. Anonymous totals only: nothing personal is kept.',
      link: PORTAL + 'hall-visits.html', linkText: 'See which blocks', period: d,
      ...short(() => ({big: n0(t.blocks), says: 'different block' + (t.blocks === 1 ? '' : 's') + ' walked into in Agent Blockhall'}))};
  });

  /* ---------- checking an inscription (each on a real example from yesterday's blocks) ---------- */
  let html = null;
  await fact('provenance-check.html', 'Provenance Check', async () => {
    html = html || await example('HTML');
    const id = insOf(html.list[0]), r = await T.provenanceCheck({id}), i = r.inscription || {};
    return {text: 'Inscription #' + n0(i.number) + ' (' + i.contentType + ', made in block ' + n0(i.block) + ' on ' + dayWords(String(i.time).slice(0, 10)) + '): ' + r.verdict + ', from the chain\'s own bytes.',
      link: PORTAL + 'provenance-check.html?id=' + id, linkText: 'See every check', period: D,
      ...short(() => {
        const used = Object.values(r.checked).filter(c => c && !c.notNeeded), ok = used.filter(c => c.agrees === true).length, no = used.filter(c => c.agrees === false).length;
        // (said only when it matches the check's own verdict, so the card can never say something else than the sentence)
        if (!used.length || !String(r.verdict).startsWith(no ? no + ' of ' + used.length + ' checks differ' : ok + ' of ' + used.length + ' checks agree')) return null;
        return {big: ok + ' of ' + used.length, of: [ok, used.length], tone: no ? 'bad' : 'good', says: 'checks agree for inscription #' + n0(i.number) + (no ? ' (' + no + ' differ' + (no === 1 ? 's' : '') + ')' : '')};
      })};
  });
  await fact('code-read.html', 'Code Read', async () => {
    html = html || await example('HTML');
    const id = insOf(html.list[0]), r = await T.codeRead({id}), found = (r.kinds || []).filter(k => k.found).map(k => k.name.toLowerCase());
    return {text: 'Inscription #' + n0(r.number) + ', a web page made yesterday, read without running it: ' + (found.length ? 'it ' + found.join(', ') + '.' : r.complete === false ? 'in the part of its code that could be read, it asks no wallet for anything, loads nothing from outside the chain and sends nothing out (not all of it could be read).' : 'it asks no wallet for anything, loads nothing from outside the chain and sends nothing out.'),   // (28 Nov 2026: "nothing found" only covers what was read)
      link: PORTAL + 'code-read.html?id=' + id, linkText: 'See what it asks for', period: D,
      ...short(() => {
        const K = r.kinds || [], F = K.filter(k => k.found), part = r.complete === false;
        if (!K.length || r.isCode === false) return null;
        if (F.length === 1) return {big: F[0].name, tone: 'care', says: 'inscription #' + n0(r.number) + ', read without running it' + (part ? ' (not all of it could be read)' : '')};
        if (F.length) return {big: F.length + ' of ' + K.length, of: [F.length, K.length], tone: 'care', says: 'things Code Read looks for, found in inscription #' + n0(r.number) + (part ? ' (not all of it could be read)' : '')};
        return {big: 'Nothing found', tone: part ? undefined : 'good', says: part ? 'in the part of inscription #' + n0(r.number) + ' that could be read' : 'inscription #' + n0(r.number) + ' asks no wallet, loads nothing from outside, sends nothing out'};
      })};
  });
  await fact('recursion-map.html', 'Recursion Map', async () => {
    // yesterday's web pages, from up to 6 blocks: the first that loads other inscriptions (else the last one read, as it is)
    const hs = blocksOf(need(btcDay, 'Daily Data')).filter(b => b.counts && b.counts.HTML > 0).map(b => b.height).slice(0, 6);
    let best = null, tried = 0;
    for (const h of hs) {
      for (const it of items(await T.blockManifest({height: h, kind: 'HTML', limit: 3}))) {
        const id = insOf(it), r = await T.recursionMap({id}); tried++;
        if (!best || ((r.counts || {}).inscriptions || 0) > ((best.r.counts || {}).inscriptions || 0)) best = {id, r};
        if (((best.r.counts || {}).inscriptions || 0) > 0 || tried >= 10) break;
      }
      if (best && (((best.r.counts || {}).inscriptions || 0) > 0 || tried >= 10)) break;
    }
    if (!best) throw new Error('no web page inscription yesterday');
    const r = best.r, c = r.counts || {};
    return {text: 'Inscription #' + n0((r.root || {}).number) + ', made yesterday: ' + (c.inscriptions ? 'it loads ' + n0(c.inscriptions) + ' other inscription' + (c.inscriptions === 1 ? '' : 's') + (r.allOnChain ? ', all found on the chain' : '') + '.' : r.verdict + '.'),
      link: PORTAL + 'recursion-map.html?id=' + best.id, linkText: 'See the map', period: D,
      ...short(() => c.inscriptions ? {big: n0(c.inscriptions), says: 'other inscription' + (c.inscriptions === 1 ? '' : 's') + ' loaded by inscription #' + n0((r.root || {}).number) + (r.allOnChain ? ', all found on the chain' : '')} : null)};
  });
  let kid = null;
  async function child() {
    if (kid) return kid;
    const ex = await example('children', 4);
    for (const it of ex.list) { const id = insOf(it), ci = await T.inscription({id}), p = ci && ci.parents && ci.parents[0]; if (p) return (kid = {id, number: ci.number, parent: p.id || p}); }
    throw new Error('no child with a parent found');
  }
  await fact('trade-check.html', 'Authenticity Check', async () => {
    const c = await child(), r = await T.authenticityCheck({id: c.id, collection: c.parent});
    const said = String(r.words || r.verdict).split(' (checked:')[0].replace(/\s+$/, '');   // (its first plain sentence; every reason is on the page)
    return {text: 'Authenticity Check on inscription #' + n0(c.number) + ', made yesterday in the collection it names: ' + said + (/[.!?]$/.test(said) ? '' : '.'),
      link: PORTAL + 'trade-check.html?id=' + c.id + '&collection=' + c.parent, linkText: 'See every reason', period: D,
      ...short(() => ['GO', 'STOP', 'NOT SURE'].includes(r.verdict) ? {big: r.verdict, tone: r.verdict === 'GO' ? 'good' : r.verdict === 'STOP' ? 'bad' : 'care', says: 'for inscription #' + n0(c.number) + ', checked against the collection it names'} : null)};
  });
  await fact('collection-check.html', 'Collection Check', async () => {
    const c = await child(), r = await T.collectionCheck({parent: c.parent, limit: 5}), p = r.parent || {};
    return {text: 'The collection under inscription #' + n0(p.number) + ' (it grew yesterday): ' + r.verdict + ', each one proven from the chain.',
      link: PORTAL + 'collection-check.html?parent=' + c.parent, linkText: 'See the proof', period: D,
      ...short(() => {
        const k = r.counts || {}; if (!(k.listed > 0) || !(k.proven >= 0)) return null;
        return {big: n0(k.proven), says: (k.proven === k.listed ? (k.listed === 1 ? 'child, proven from the chain' : 'children, all proven from the chain') : 'of ' + n0(k.listed) + ' listed children proven so far') + ', under inscription #' + n0(p.number)};
      })};
  });
  await fact('rune-proof.html', 'Rune Proof', async () => {
    const ex = await example('runes etched', 6);
    for (const it of ex.list) {
      const r = await T.runeProof({rune: it.txid}), rn = r.rune || {};
      if (!rn.name) continue;
      return {text: 'The rune ' + rn.name + (r.etching && r.etching.symbol ? ' ' + r.etching.symbol : '') + ' was etched in block ' + n0(rn.block) + ' on ' + dayWords(String(rn.time).slice(0, 10)) + ': ' + (r.answer === 'proven' ? 'proven from its own bytes, with ord\'s own rules.' : String(r.verdict || r.answer) + '.'),
        link: PORTAL + 'rune-proof.html?rune=' + q(rn.id || it.txid), linkText: 'See the proof', period: D,
        ...short(() => r.answer ? {big: String(r.answer).toUpperCase(), tone: r.answer === 'proven' ? 'good' : 'care', says: 'the rune ' + rn.name + ', etched in block ' + n0(rn.block)} : null)};
    }
    throw new Error('no rune made yesterday could be proven');
  });
  await fact('second-opinion.html', 'Second Opinion', async () => {
    const b = maxBy(blocksOf(need(btcDay, 'Daily Data')).filter(x => x.minedBy), x => x.transactions);
    const claim = 'block ' + b.height + ' was mined by ' + b.minedBy, r = await T.secondOpinion({claim});
    return {text: '"Block ' + n0(b.height) + ' was mined by ' + b.minedBy + '": ' + r.verdict + '.', link: PORTAL + 'second-opinion.html?claim=' + q(claim), linkText: 'Check a claim of your own', period: D,
      ...short(() => {
        const used = (r.sources || []).filter(s => s.agrees !== null), yes = used.filter(s => s.agrees).length, W = {true: 'TRUE', false: 'FALSE'}[r.answer];
        // (one source alone is said so, and is not lit green: it was not checked against a second)
        return W ? Object.assign({big: W, says: '\u201cBlock ' + n0(b.height) + ' was mined by ' + b.minedBy + '\u201d' + (used.length === 1 ? ' (one source only)' : '')}, used.length > 1 ? {tone: r.answer === 'true' ? 'good' : 'bad'} : {}, used.length ? {of: [yes, used.length]} : {}) : null;
      })};
  });
  await fact('earned-traits.html', 'Earned Traits', async () => {
    const bs = blocksOf(need(btcDay, 'Daily Data')).filter(x => x.counts && x.counts.bitmaps > 0);
    for (const b of bs.slice(0, 6)) {
      let r; try { r = await T.earnedTraits({bitmap: String(b.height)}); } catch (e) { continue; }
      const t = (r.traits || [])[0]; if (!t) continue;
      return {text: r.bitmap + ' (a block from ' + Dw + ') has earned "' + t.trait + '": ' + t.why + '.', link: PORTAL + 'earned-traits.html?bitmap=' + b.height, linkText: 'See its proof', period: D,
        ...short(() => ({big: t.trait, says: 'earned by ' + r.bitmap + ', a block from ' + Dw}))};
    }
    throw new Error('no bitmap of yesterday has a trait yet');
  });

  /* ---------- the data sites ---------- */
  await fact('truth-league.html', 'Truth League', async () => {
    const r = await T.truthLeague({days: 7}); let right = 0, wrong = 0;
    for (const ch of Object.values(r.league || {})) for (const s of ch) { right += s.right || 0; wrong += s.wrong || 0; }
    return {text: 'In the last 7 days the data sites gave ' + n0(right) + ' right answer' + (right === 1 ? '' : 's') + ' and ' + n0(wrong) + ' wrong, checked against ' + n0((r.record || {}).checks || 0) + ' blocks proved from their own bytes.',
      link: PORTAL + 'truth-league.html', linkText: 'See which sites tell the truth', period: (r.record || {}).lastCheck,
      ...short(() => ({big: n0(right), says: 'right answer' + (right === 1 ? '' : 's') + ' from the data sites in the last 7 days, and ' + n0(wrong) + ' wrong'}))};
  });
  await fact('source-health.html', 'Source Health', async () => {
    const j = JSON.parse(await (await fetch('https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/source-health/latest.json?t=' + Date.now())).text());
    const ok = (j.results || []).filter(x => x.state === 'answers'), fast = maxBy(ok, x => -x.ms);
    return {text: 'At ' + hhmm(j.at) + ', ' + j.counts.answers + ' of the ' + j.counts.asked + ' free data sites were answering' + (fast ? '; the fastest was ' + fast.site + ' (' + n0(fast.ms) + ' ms)' : '') + '.',
      link: PORTAL + 'source-health.html', linkText: 'See every site', period: j.at,
      ...short(() => ({big: j.counts.answers + ' of ' + j.counts.asked, of: [j.counts.answers, j.counts.asked], tone: j.counts.answers === j.counts.asked ? 'good' : 'care', says: 'free data sites answering' + (fast ? '; fastest: ' + fast.site + ' (' + n0(fast.ms) + ' ms)' : '')}))};
  });
  for (const [page, chain, name] of [['safety-scan.html', 'bitcoin', 'Safety Scan']]) {
    await fact(page, name, async () => {
      const r = await T.safetyScan({chain}), key = Object.fromEntries((r.key || []).map(k => [k.mark, k.name.toLowerCase()]));
      const ins = (r.blocks || []).reduce((n, b) => n + (b.inscriptions || 0), 0), marks = Object.entries(r.totals || {}).filter(([, v]) => v > 0);
      return {text: 'In the last ' + n0(r.scanned) + ' ' + r.chain + ' blocks, ' + n0(ins) + ' inscriptions were read without running them: ' + (marks.length ? marks.map(([k, v]) => n0(v) + ' marked "' + (key[k] || k) + '"').join(', ') : 'none was marked') + '.',
        link: PORTAL + page, linkText: 'See the marks', period: r.updated,
        ...short(() => ({big: n0(ins), says: 'inscriptions read without running them, in the last ' + n0(r.scanned) + ' blocks'}))};
    });
  }


  /* ---------- the two tools that check your own files: what they check (not data) ---------- */
  facts['ordinal-view-tester.html'] = {tool: 'Ordinal View Tester', page: PORTAL + 'ordinal-view-tester.html', about: true,
    text: 'No fact of the day for this one: it tests your own HTML file before you inscribe it, not the chain.', link: PORTAL + 'ordinal-view-tester.html', linkText: 'Test a file',
    big: 'Your own file', says: 'tested on every screen size before you inscribe it'};
  facts['sentinel-id-viewer.html'] = {tool: 'Sentinel ID Viewer', page: PORTAL + 'sentinel-id-viewer.html', about: true,
    text: 'No fact of the day for this one: it checks a list of inscriptions you give it, not the chain.', link: PORTAL + 'sentinel-id-viewer.html', linkText: 'Go through a list',
    big: 'Your own list', says: 'of inscriptions: each one scanned, never run, then marked by you'};

  const out = {data: 'Ord Portal Highlights ' + VERSION, licence: LICENCE, made: now.toISOString().replace(/\.\d{3}/, ''), day: D,
    what: 'One real fact for each tool on the Ord Portal\'s front page, made each day by GitHub with the tool\'s own code (the Agent Blockhall MCP tool), on yesterday\'s (UTC) blocks or a real example from them, or from the tool\'s own saved data. period: the day or time the fact is about. kept: true when today\'s could not be found, so the last one is kept, with its own date. about: true for the two tools that check your own files: their line says what they check (not data). big and says: the fact in short, for the big line on the tool\'s card (a number or a word or two, and the few words under it), made from the same real values as text; of: [lit, all], shown as dots; tone: good, bad or care. A fact without big has no short form: show its text.',
    facts};
  fs.writeFileSync(file, JSON.stringify(out, null, 1));
  console.log(log.join('\n'));
  console.log('\n' + Object.keys(facts).length + ' facts written to ' + file);
}
main().catch(e => { console.error(e); process.exit(1); });
