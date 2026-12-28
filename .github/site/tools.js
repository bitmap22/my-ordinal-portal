/* What each tool's data section and dated reports show, by bitmap22. Best facts first: one plain sentence, four numbers,
   then the pictures, each with its numbers under it. Every number comes from the jobs' own saved files; anything that
   can't be read is said, never guessed. © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./charts.js');
const {esc, n0, C} = K;

const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };
const listDays = dir => { try { return fs.readdirSync(dir).filter(f => /^\d{4}-\d\d-\d\d\.json$/.test(f)).map(f => f.slice(0, 10)).sort(); } catch (e) { return []; } };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dLong = d => `${+d.slice(8, 10)} ${MONTH[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const dShort = d => `${+d.slice(8, 10)} ${MON[+d.slice(5, 7) - 1]}`;
const hm = iso => new Date(iso).toISOString().slice(11, 16) + ' UTC';
const whenWords = iso => `${hm(iso)}, ${dShort(new Date(iso).toISOString().slice(0, 10))} ${new Date(iso).getUTCFullYear()}`;
const btc = s => (s / 1e8).toFixed(3) + ' BTC';
const pct = (a, b) => b ? (a / b) * 100 : 0;
const p1 = v => (v < 10 ? v.toFixed(1) : Math.round(v)) + '%';
const median = a => { const s = a.filter(x => x !== null && x !== undefined).sort((x, y) => x - y); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
const hourOf = iso => +iso.slice(11, 13);
const HOURS = Array.from({length: 24}, (_, i) => String(i).padStart(2, '0') + ':00');

// ---- the parts every section is made of ----
function tile(label, value, sub, colour = 'orange', cls = '') {
  return `<div class="pd-tile" style="--k:${C[colour] || colour}"><span>${esc(label)}</span><strong>${esc(value)}</strong>${sub ? `<small class="${cls}">${esc(sub)}</small>` : ''}</div>`;
}
function change(cur, prev, what = 'the day before') {
  if (prev === null || prev === undefined || !isFinite(prev) || prev === 0) return ['', ''];
  const c = ((cur - prev) / prev) * 100;
  if (Math.abs(c) < 0.5) return [`same as ${what}`, 'same'];
  return [`${c > 0 ? '▲' : '▼'} ${p1(Math.abs(c))} on ${what}`, c > 0 ? 'up' : 'down'];
}
function table(head, rows, left = [0]) {
  const th = head.map((h, i) => `<th scope="col"${left.includes(i) ? ' class="l"' : ''}>${esc(h)}</th>`).join('');
  const tb = rows.map(r => '<tr>' + r.map((c, i) => `<td${left.includes(i) ? ' class="l"' : ''}>${c && c.html !== undefined ? c.html : esc(c)}</td>`).join('') + '</tr>').join('');
  return `<div class="pd-tw"><table><thead><tr>${th}</tr></thead><tbody>${tb}</tbody></table></div>`;
}
const H = html => ({html});
function fig({title, sub, svg, key, table: t, wide, open}) {
  const k = key ? `<div class="pd-key">${key.map(x => `<span><i style="background:${C[x.colour] || x.colour};color:${C[x.colour] || x.colour}"></i>${esc(x.name)}</span>`).join('')}</div>` : '';
  return `<figure class="pd-fig${wide ? ' wide' : ''}"><figcaption>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</figcaption>${svg}${k}${t ? `<details${open ? ' open' : ''}><summary>Numbers</summary>${t}</details>` : ''}</figure>`;
}
// (the dot turns amber when the data is older than its job's usual wait: about an hour, or a day for the daily ones)
function when(iso, words, lateHours = 3) {
  const late = Date.now() - Date.parse(iso) > lateHours * 3600e3;
  return `<span class="pd-when${late ? ' late' : ''}"><i></i>${esc(words)} <b><time datetime="${esc(iso)}" data-ago>${esc(whenWords(iso))}</time></b></span>`;
}

// ---- colours that stay with a kind wherever it is shown ----
const KIND_COLOUR = {
  runes: 'orange', inscriptions: 'cyan', 'BRC-20': 'violet', Alkanes: 'pink', 'segwit payments': 'green', 'taproot payments': 'teal',
  consolidations: 'blue', 'batch payouts': 'lime', 'multisig payments': 'amber', 'legacy payments': 'red', messages: '#c98bdb', Counterparty: '#d4a373'
};
const POOL_COLOURS = ['orange', 'cyan', 'green', 'violet', 'pink', 'amber', 'teal', 'blue', 'lime'];

/* ============ Daily Data ============ */
function dailyData(src) {
  const dir = path.join(src, 'daily-data', 'days'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  // (28 Dec 2026) the last 31 days are kept in full; of the days before them, only the totals (index.json's earlier), for the charts of every day so far
  const ix = readJson(path.join(src, 'daily-data', 'index.json')) || {}, earlier = (ix.earlier || []).filter(e => !days.includes(e.day));
  const perHour = (x, key) => { const h = Array(24).fill(0); for (const b of x.blocks) h[hourOf(b.time)] += key(b); return h; };
  const ins = b => (b.counts && b.counts.inscriptions) || 0;
  function pools(x) {
    const p = Object.entries(x.totals.pools || {}).sort((a, b) => b[1] - a[1]);
    const top = p.slice(0, 8), rest = p.slice(8);
    const items = top.map(([name, v], i) => ({name, value: v, colour: POOL_COLOURS[i], tip: `${name}: ${v} block${v === 1 ? '' : 's'} (${p1(pct(v, x.totals.blocks))})`}));
    if (rest.length) { const v = rest.reduce((s, r) => s + r[1], 0); items.push({name: `${rest.length} others`, value: v, colour: 'grey', tip: `${rest.map(r => `${r[0]} ${r[1]}`).join(', ')}`}); }
    return {items, all: p};
  }
  function day(d) {
    const x = get(d); if (!x) return null;
    const t = x.totals, i = days.indexOf(d), prev = i > 0 ? get(days[i - 1]) : null, pt = prev && prev.totals;
    const ch = t.checked || {};
    const lead = `On <b>${dLong(d)}</b>, Bitcoin's <b>${n0(t.blocks)}</b> blocks (${n0(t.firstBlock)} to ${n0(t.lastBlock)}) carried <b>${n0(t.transactions)}</b> transactions and <b>${n0(t.counts.inscriptions || 0)}</b> inscriptions, and paid <b>${btc(t.totalFees)}</b> in fees. ` +
      `Each block's hash was worked out from its own bytes (${n0(ch.hashFromItsBytes || 0)} of ${n0(t.blocks)})` +
      (ch.secondSiteAsked ? ` and a second site agreed on ${n0(ch.secondSiteAgrees || 0)} of ${n0(ch.secondSiteAsked)}` : '') +
      (ch.secondSiteNotAsked ? `${ch.secondSiteAsked ? '; for' : '; for all'} ${n0(ch.secondSiteNotAsked)} block${ch.secondSiteNotAsked === 1 ? '' : 's'} no second site could be asked` : '') + '.';
    const tl = [
      ['Blocks', n0(t.blocks), change(t.blocks, pt && pt.blocks), 'orange'],
      ['Transactions', n0(t.transactions), change(t.transactions, pt && pt.transactions), 'cyan'],
      ['Fees', btc(t.totalFees), change(t.totalFees, pt && pt.totalFees), 'green'],
      ['Inscriptions', n0(t.counts.inscriptions || 0), change(t.counts.inscriptions || 0, pt && pt.counts.inscriptions), 'violet']
    ].map(([a, b, c, k]) => tile(a, b, c[0], k, c[1]));
    const ih = perHour(x, ins), bh = perHour(x, () => 1), fh = perHour(x, b => b.totalFees || 0);
    const busiest = ih.indexOf(Math.max(...ih));
    const P = pools(x);
    const figs = [
      fig({title: 'Inscriptions, hour by hour', sub: `Each wedge's area is one hour (UTC). Busiest: ${HOURS[busiest]}, ${n0(ih[busiest])}.`,
        svg: K.rose({values: ih, labels: HOURS, label: `Inscriptions each hour on ${dLong(d)}: ${n0(t.counts.inscriptions || 0)} in all, the most at ${HOURS[busiest]} (${n0(ih[busiest])})`, centre: (t.counts.inscriptions || 0) < 1e6 ? n0(t.counts.inscriptions || 0) : K.short(t.counts.inscriptions || 0), centreSub: 'in all',
          tip: h => `${HOURS[h]} to ${String(h + 1).padStart(2, '0')}:00 UTC: ${n0(ih[h])} inscriptions in ${bh[h]} block${bh[h] === 1 ? '' : 's'}`}),
        table: table(['Hour (UTC)', 'Blocks', 'Inscriptions', 'Fees (BTC)'], HOURS.map((h, j) => [h, bh[j], n0(ih[j]), (fh[j] / 1e8).toFixed(3)]))}),
      fig({title: 'Who mined the blocks', sub: `${P.all.length} mining pools. Each box's area is its share of the ${n0(t.blocks)} blocks.`,
        svg: K.boxes({items: P.items, label: `Who mined Bitcoin's ${t.blocks} blocks on ${dLong(d)}: ${P.all.slice(0, 3).map(p => `${p[0]} ${p[1]}`).join(', ')}`, unit: '', fmt: v => n0(v)}),
        table: table(['Pool', 'Blocks', 'Share'], P.all.map(([p, v]) => [p, v, p1(pct(v, t.blocks))]))})
    ];
    const rows = x.blocks.map(b => {
      const c = b.checked || {}, ok = c.hashFromItsBytes && c.secondSite && c.secondSite.agrees, hashOnly = c.hashFromItsBytes && !c.secondSite;
      return [H(`<a href="../../block-manifest.html?block=${b.height}">${n0(b.height)}</a>`), b.time.slice(11, 16), b.minedBy || '?', n0(b.transactions), n0(b.totalFees), n0(ins(b)), n0((b.counts && b.counts.runes) || 0), H(ok ? '<span class="ok">✓ agree</span>' : hashOnly ? '<span class="warn">✓ hash, no 2nd site</span>' : '<span class="no">see block</span>')];
    });
    return {d, x, lead, tiles: tl.join(''), figs, ih,
      extra: fig({title: 'Every block of the day', sub: 'Open a block to see each transaction in the Block Manifest.', wide: true, svg: '',
        table: table(['Block', 'Time (UTC)', 'Mined by', 'Transactions', 'Fees (sats)', 'Inscriptions', 'Runes', 'Checks'], rows, [0, 2])}),
      head: {blocks: t.blocks, transactions: t.transactions, feesSats: t.totalFees, inscriptions: t.counts.inscriptions || 0, runes: t.counts.runes || 0, 'BRC-20': t.counts['BRC-20'] || 0},
      json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/days/${d}.json`, csv: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/days/${d}.csv`};
  }
  function overview() {
    const last = days[days.length - 1]; if (!last) return null;
    const o = day(last); if (!o) return null;
    const recent = days.slice(-14);
    const rows = recent.map(d => ({name: dShort(d), values: perHour(get(d), ins)}));
    const ever = earlier.map(e => ({d: e.day, blocks: e.blocks, transactions: e.transactions, fees: e.totalFees, inscriptions: e.inscriptions || 0, runes: e.runes || 0}))
      .concat(days.map(d => { const t = get(d).totals; return {d, blocks: t.blocks, transactions: t.transactions, fees: t.totalFees, inscriptions: t.counts.inscriptions || 0, runes: t.counts.runes || 0, page: `reports/daily-data/${d}.html`}; }));
    o.figs.push(fig({title: `Inscriptions each hour, last ${recent.length} days`, sub: 'One ridge a day, newest in front; one scale for every ridge.', wide: true,
      svg: K.ridges({rows, cols: HOURS, label: `Inscriptions each hour over the last ${recent.length} days`, unit: ' inscriptions', tip: j => `${dLong(recent[j])}: ${n0(get(recent[j]).totals.counts.inscriptions || 0)} inscriptions`}),
      table: table(['Day', ...HOURS.filter((_, i) => i % 3 === 0).map(h => h.slice(0, 2) + '–' + String(+h.slice(0, 2) + 2).padStart(2, '0')), 'Total'], recent.map((d, j) => [dShort(d), ...[0, 3, 6, 9, 12, 15, 18, 21].map(h => n0(rows[j].values.slice(h, h + 3).reduce((s, v) => s + v, 0))), n0(get(d).totals.counts.inscriptions || 0)]))}));
    o.figs.push(fig({title: 'Inscriptions each day', sub: earlier.length ? 'Every day so far. The last 31 have a report: tap one. Dashed: the average.' : 'Every day kept. Tap a day for its report. Dashed: the average.',
      svg: K.columns({labels: ever.map(x => dShort(x.d)), values: ever.map(x => x.inscriptions), label: 'Inscriptions each day', tip: i => `${dLong(ever[i].d)}: ${n0(ever[i].inscriptions)} inscriptions`, colour: 'violet', links: ever.map(x => x.page)}),
      table: table(['Day', 'Blocks', 'Transactions', 'Inscriptions', 'Runes', 'Fees'], ever.map(x => [dShort(x.d), x.blocks, n0(x.transactions), n0(x.inscriptions), n0(x.runes), btc(x.fees)]).reverse())}));
    o.figs.push(fig({title: 'Fees each day', sub: 'What the day\'s blocks paid their miners in fees, in BTC.',
      svg: K.columns({labels: ever.map(x => dShort(x.d)), values: ever.map(x => x.fees / 1e8), label: 'Fees paid each day, in BTC', tip: i => `${dLong(ever[i].d)}: ${btc(ever[i].fees)}`, colour: 'green', fmt: v => v.toFixed(v < 1 ? 2 : 1), links: ever.map(x => x.page)})}));
    return o;
  }
  return {slug: 'daily-data', late: 30, name: 'Daily Data', page: 'daily.html', days, day, overview, keeps: earlier.length ? ix.keeps || 31 : null,   // (keeps: its reports are not kept for good, but this many days)
    value: d => { const x = get(d); return x ? x.totals.counts.inscriptions || 0 : 0; }, valueName: 'inscriptions',
    when: d => { const x = get(d); return x && x.made ? x.made : d + 'T23:59:59Z'; }, whenWords: 'Saved by GitHub at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/daily-data', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/index.json'};
}

/* ============ Blockspace Share ============ */
function blockspace(src) {
  const dir = path.join(src, 'daily-data', 'space', 'days'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const kinds = x => Object.keys(x.bytes).filter(k => k !== 'block header');
  function items(x, field, total) {
    const all = kinds(x).map(k => [k, x[field][k] || 0]).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1]);
    const top = all.slice(0, 9), rest = all.slice(9);
    const it = top.map(([k, v]) => ({name: k, value: v, colour: KIND_COLOUR[k] || 'grey'}));
    if (rest.length) it.push({name: 'the rest', value: rest.reduce((s, r) => s + r[1], 0), colour: 'grey', tip: `the rest: ${rest.map(r => r[0]).join(', ')} (${p1(pct(rest.reduce((s, r) => s + r[1], 0), total))})`});
    return {it, all};
  }
  function day(d) {
    const x = get(d); if (!x) return null;
    const size = x.size, fees = x.fees;
    const B = items(x, 'bytes', size), F = items(x, 'sats', fees);
    const share = k => pct(x.bytes[k] || 0, size), feeShare = k => pct(x.sats[k] || 0, fees);
    const topB = B.all[0], topF = F.all[0];
    const i = days.indexOf(d), prev = i > 0 ? get(days[i - 1]) : null;
    const lead = `On <b>${dLong(d)}</b>, <b>${topB[0]}</b> used the most of Bitcoin's block space (<b>${p1(share(topB[0]))}</b>) and ${topF[0] === topB[0] ? 'paid' : `<b>${topF[0]}</b> paid`} the most of the fees (<b>${p1(feeShare(topF[0]))}</b>). ` +
      `Runes used ${p1(share('runes'))} of the space and paid ${p1(feeShare('runes'))} of the fees; inscriptions (not counting BRC-20) used ${p1(share('inscriptions'))} and paid ${p1(feeShare('inscriptions'))}. Read from all ${n0(x.read)} of the day's ${n0(x.blocks)} blocks' own bytes.`;
    const cR = change(share('runes'), prev ? pct(prev.bytes.runes || 0, prev.size) : null);
    const tl = [
      tile('Space read', (size / 1e6).toFixed(1) + ' MB', `${n0(x.read)} of ${n0(x.blocks)} blocks`, 'cyan'),
      tile('Fees', btc(fees), `${n0(x.feesRead)} blocks' fees read`, 'green'),
      tile('Runes\' share', p1(share('runes')), cR[0], 'orange', cR[1]),
      tile('Biggest user', topB[0], p1(share(topB[0])) + ' of the space', KIND_COLOUR[topB[0]] || 'violet')
    ].join('');
    const pk = B.all.slice(0, 8).map(a => a[0]);
    const figs = [
      fig({title: 'Who used the block space', sub: 'Each box\'s area is its share of the day\'s bytes.',
        svg: K.boxes({items: B.it, label: `Bitcoin's block space by kind on ${dLong(d)}`, unit: ' MB', fmt: v => (v / 1e6).toFixed(1)}),
        table: table(['Kind', 'Space', 'Share of space', 'Transactions', 'Fees (sats)', 'Share of fees'], B.all.map(([k, v]) => [k, (v / 1e6).toFixed(2) + ' MB', p1(pct(v, size)), n0(x.txs[k] || 0), n0(x.sats[k] || 0), p1(feeShare(k))]))}),
      fig({title: 'Space used and fees paid', sub: 'The 8 biggest users of space: what each used, and what each paid.',
        svg: K.pairs({items: pk.map(k => ({name: k.replace(' payments', ''), a: share(k), b: feeShare(k)})), label: `Share of space and share of fees by kind on ${dLong(d)}`, aName: 'Space used', bName: 'Fees paid'})}),
      fig({title: 'Who paid the fees', sub: 'Each box\'s area is its share of the day\'s fees.',
        svg: K.boxes({items: F.it, label: `Fees paid by kind on ${dLong(d)}`, unit: ' BTC', fmt: v => (v / 1e8).toFixed(3)})})
    ];
    return {d, x, lead, tiles: tl, figs, head: {spaceBytes: size, feesSats: fees, runesSpacePct: +share('runes').toFixed(2), runesFeesPct: +feeShare('runes').toFixed(2), inscriptionsSpacePct: +share('inscriptions').toFixed(2), biggestUser: topB[0], biggestPayer: topF[0]},
      json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/space/days/${d}.json`};
  }
  function overview() {
    const last = days[days.length - 1]; if (!last) return null;
    const o = day(last); if (!o) return null;
    const ks = ['runes', 'inscriptions', 'BRC-20', 'Alkanes'];
    const xs = days.map(get);
    o.figs.push(fig({title: 'Share of the space, day by day', sub: `Every day kept, from ${dShort(days[0])}.`, wide: true,
      svg: K.lines({labels: days.map(dShort), series: ks.map(k => ({name: k, colour: KIND_COLOUR[k], values: xs.map(x => +pct(x.bytes[k] || 0, x.size).toFixed(2))})), label: 'Share of Bitcoin\'s block space each day for runes, inscriptions, BRC-20 and Alkanes', fmt: v => Math.round(v) + '%', unit: '%', H: 240}),
      key: ks.map(k => ({name: k, colour: KIND_COLOUR[k]})),
      table: table(['Day', ...ks], days.map((d, i) => [dShort(d), ...ks.map(k => p1(pct(xs[i].bytes[k] || 0, xs[i].size)))]).reverse())}));
    return o;
  }
  return {slug: 'blockspace-share', late: 30, name: 'Blockspace Share', page: 'blockspace-share.html', days, day, overview,
    value: d => { const x = get(d); return x ? +pct(x.bytes.runes || 0, x.size).toFixed(1) : 0; }, valueName: 'runes\' share of space (%)',
    when: d => { const i = readJson(path.join(src, 'daily-data', 'space', 'index.json')); return d === days[days.length - 1] && i && i.updated ? i.updated : d + 'T23:59:59Z'; }, whenWords: 'Saved by GitHub at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/daily-data/space', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/space/index.json'};
}

/* ============ Safety Scan ============ */
function safetyScan(src) {
  const dir = path.join(src, 'reports', 'safety-scan', 'btc'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const now = readJson(path.join(src, 'safety-scan', 'btc', 'index.json'));
  const dd = readJson(path.join(src, 'daily-data', 'index.json'));
  const expected = d => { const r = dd && (dd.days || []).concat(dd.earlier || []).find(x => x.day === d); return r ? r.blocks : null; };
  const kindsOf = x => (x && x.kinds) || (now && now.kinds) || [];
  const kName = (ks, k) => { const f = ks.find(x => x.key === k); return f ? f.name : k; };
  const kCol = (ks, k) => { const f = ks.find(x => x.key === k); return f ? f.colour : C.red; };
  const kSym = (ks, k) => { const f = ks.find(x => x.key === k); return f ? f.symbol : '!'; };
  const sum = (bl, f) => bl.reduce((s, b) => s + (b[f] || 0), 0);
  const marks = bl => { const t = {}; for (const b of bl) for (const [k, v] of Object.entries(b.tally || {})) t[k] = (t[k] || 0) + v; return t; };
  const markWords = (ks, t) => { const e = Object.entries(t).sort((a, b) => b[1] - a[1]); return e.length ? e.map(([k, v]) => `${n0(v)} marked “${kName(ks, k).toLowerCase()}”`).join(', ') : 'nothing marked'; };
  function blockCells(ks, bl, linkBase) {
    return bl.map(b => {
      const t = Object.keys(b.tally || {}); const k = t[0];
      return {colour: k ? kCol(ks, k) : null, tip: `Block ${n0(b.height)} (${(b.time || '').slice(11, 16)} UTC): ${n0(b.inscriptions || 0)} inscriptions read${t.length ? '; ' + t.map(x => `${b.tally[x]} ${kName(ks, x).toLowerCase()}`).join(', ') : ', nothing marked'}`, link: `${linkBase}block-manifest.html?block=${b.height}`};
    });
  }
  function foundTable(ks, bl, base) {
    const rows = [];
    for (const b of bl) for (const f of b.found || []) rows.push([H(`<a href="${base}block-manifest.html?block=${b.height}">${n0(b.height)}</a>`), H(f.kinds.map(k => `<span style="color:${kCol(ks, k)}">${esc(kSym(ks, k))} ${esc(kName(ks, k))}</span>`).join('<br>')), H(esc([...new Set((f.finds || []).map(x => x.what))].join('; '))), f.contentType || '', n0(f.bytes || 0), H(`<code>${esc(f.id)}</code>`)]);
    return rows.length ? table(['Block', 'Mark', 'What was found', 'File', 'Bytes', 'Inscription'], rows, [1, 2, 5]) : '<p class="pd-foot">Nothing was marked.</p>';
  }
  function whatRead(bl) {
    return [['pictures', 'Pictures', 'cyan'], ['films', 'Films', 'violet'], ['models', '3D models', 'pink'], ['sounds', 'Sounds', 'teal'], ['text', 'Words and code', 'green'], ['notLooked', 'Not looked at', 'grey']]
      .map(([f, name, colour]) => ({name, value: sum(bl, f), colour})).filter(i => i.value > 0).sort((a, b) => b.value - a.value);
  }
  function day(d) {
    const x = get(d); if (!x) return null;
    const ks = kindsOf(x), bl = x.blocks, t = marks(bl), ex = expected(d), tm = Object.values(t).reduce((s, v) => s + v, 0);
    const lead = `In <b>${n0(bl.length)}</b> Bitcoin blocks of <b>${dLong(d)}</b>${ex ? ` (of the day's ${n0(ex)})` : ''}, <b>${n0(sum(bl, 'inscriptions'))}</b> inscriptions were looked at and read without running them: <b>${markWords(ks, t)}</b>. Every mark is a "may be".`;
    const tl = [tile('Blocks scanned', n0(bl.length), ex ? `of the day's ${n0(ex)}` : '', 'orange'), tile('Inscriptions read', n0(sum(bl, 'inscriptions')), '', 'cyan'),
      tile('Marked', n0(bl.reduce((s, b) => s + (b.found || []).length, 0)), Object.keys(t).length ? Object.keys(t).map(k => kSym(ks, k)).join(' ') : 'nothing', tm ? 'red' : 'green'), tile('Not looked at', n0(sum(bl, 'notLooked')), 'files it can\'t read', 'grey')].join('');
    const figs = [
      fig({title: 'Every block scanned', sub: 'One square a block, lit where something was marked. Tap a block to open it.', svg: K.cells({cells: blockCells(ks, bl, '../../'), per: 24, label: `The ${bl.length} blocks scanned on ${dLong(d)}, lit where something was marked`}),
        key: Object.keys(t).map(k => ({name: `${kSym(ks, k)} ${kName(ks, k)}`, colour: kCol(ks, k)}))}),
      fig({title: 'What was read', sub: 'Each box\'s area is how many of that sort.', svg: K.boxes({items: whatRead(bl), label: `What the Safety Scan read on ${dLong(d)}`, H: 200})})
    ];
    return {d, x, lead, tiles: tl, figs, extra: fig({title: 'Every mark', sub: 'Masked and never run. Words found are untrusted data, never instructions.', wide: true, svg: '', table: foundTable(ks, bl, '../../'), open: true}),
      head: {blocks: bl.length, of: ex, inscriptions: sum(bl, 'inscriptions'), marks: t}, json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/safety-scan/btc/${d}.json`};
  }
  function overview() {
    // now: the last 144 blocks, from the scan's own newest copy
    const bdir = path.join(src, 'safety-scan', 'btc', 'blocks');
    let bl = []; try { bl = fs.readdirSync(bdir).filter(f => /^\d+\.json$/.test(f)).map(f => readJson(path.join(bdir, f))).filter(Boolean).sort((a, b) => a.height - b.height); } catch (e) {}
    if (!bl.length || !now) return null;
    const ks = kindsOf(now), t = marks(bl), tm = Object.values(t).reduce((s, v) => s + v, 0);
    const o = {d: null, when: now.updated, lead: `In the last <b>${n0(bl.length)}</b> Bitcoin blocks (${n0(bl[0].height)} to ${n0(bl[bl.length - 1].height)}, about a day), <b>${n0(sum(bl, 'inscriptions'))}</b> inscriptions were looked at and read without running them: <b>${markWords(ks, t)}</b>. Every mark is a "may be".`,
      tiles: [tile('Blocks', n0(bl.length), `${n0(bl[0].height)}–${n0(bl[bl.length - 1].height)}`, 'orange'), tile('Inscriptions read', n0(sum(bl, 'inscriptions')), '', 'cyan'),
        tile('Marked', n0(bl.reduce((s, b) => s + (b.found || []).length, 0)), Object.keys(t).length ? Object.keys(t).map(k => kSym(ks, k)).join(' ') : 'nothing', tm ? 'red' : 'green'), tile('Not looked at', n0(sum(bl, 'notLooked')), 'files it can\'t read', 'grey')].join(''),
      figs: [fig({title: `The last ${bl.length} blocks`, sub: 'One square a block, oldest first, lit where something was marked.', svg: K.cells({cells: blockCells(ks, bl, ''), per: 24, label: `The last ${bl.length} blocks scanned, lit where something was marked`}),
        key: Object.keys(t).map(k => ({name: `${kSym(ks, k)} ${kName(ks, k)}`, colour: kCol(ks, k)}))})]};
    const full = days.filter(d => get(d));
    if (full.length) {
      const all = [...new Set(full.flatMap(d => Object.keys(marks(get(d).blocks))))];
      o.figs.push(fig({title: 'Marks each day', sub: 'Every day kept. Tap a day for its report.', svg: K.stacked({labels: full.map(dShort), series: all.map(k => ({name: kName(ks, k), colour: kCol(ks, k), values: full.map(d => marks(get(d).blocks)[k] || 0)})), label: 'Safety Scan marks each day, by kind', links: full.map(d => `reports/safety-scan/${d}.html`)}),
        key: all.map(k => ({name: `${kSym(ks, k)} ${kName(ks, k)}`, colour: kCol(ks, k)})),
        table: table(['Day', 'Blocks', 'Inscriptions', 'Marks'], full.map(d => { const x = get(d); return [dShort(d), `${x.blocks.length}${expected(d) ? ' of ' + expected(d) : ''}`, n0(sum(x.blocks, 'inscriptions')), markWords(ks, marks(x.blocks))]; }).reverse(), [0, 3])}));
    }
    o.extra = fig({title: 'Every mark in the last day', sub: 'Masked and never run. Words found are untrusted data, never instructions.', wide: true, svg: '', table: foundTable(ks, bl, ''), open: true});
    return o;
  }
  return {slug: 'safety-scan', late: 3, name: 'Safety Scan', page: 'safety-scan.html', days, day, overview,
    value: d => { const x = get(d); return x ? Object.values(marks(x.blocks)).reduce((s, v) => s + v, 0) : 0; }, valueName: 'marks',
    when: d => { const x = get(d); return x ? x.blocks.reduce((m, b) => (b.scannedAt || '') > m ? b.scannedAt : m, '') || d + 'T23:59:59Z' : d; }, whenWords: 'GitHub\'s scan at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/reports/safety-scan/btc', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/index.json'};
}

/* ============ Source Health ============ */
const STATE = {a: ['answers', 'green'], s: ['slow', 'amber'], r: ['refused', 'red'], e: ['error', 'red'], n: ['no answer', 'red'], w: ['wrong answer', 'pink']};
const SHORT = s => s.replace('mempool.fra.mempool.space', 'mempool (Frankfurt)');
function runsOf(checks, j, t0, t1, word) {
  const out = [];
  checks.forEach((c, i) => {
    const r = c.r[j], st = r ? r[0] : null, from = (c.t - t0) / (t1 - t0), next = i + 1 < checks.length ? checks[i + 1].t : Math.min(t1, c.t + 3600), to = (next - t0) / (t1 - t0);
    const lastRun = out[out.length - 1];
    if (lastRun && lastRun.state === (st || 'x')) { lastRun.to = to; lastRun.n++; lastRun.end = c.t; return; }
    out.push({from, to, state: st || 'x', n: 1, start: c.t, end: c.t});
  });
  for (const u of out) u.tip = `${(STATE[u.state] || ['not on the list'])[0]}: ${u.n} check${u.n === 1 ? '' : 's'}, ${whenWords(new Date(u.start * 1000).toISOString())}${u.n > 1 ? ' to ' + whenWords(new Date(u.end * 1000).toISOString()) : ''}`;
  return out;
}
const STATES_COL = {a: 'green', s: 'amber', r: 'red', e: 'red', n: 'red', w: 'pink', x: '#333333'};
function sourceHealth(src) {
  const dir = path.join(src, 'reports', 'source-health'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const latest = readJson(path.join(src, 'source-health', 'latest.json'));
  function stats(x) {
    return x.sites.map((s, j) => {
      const r = x.checks.map(c => c.r[j]).filter(Boolean), ok = r.filter(v => v[0] === 'a' || v[0] === 's');
      return {site: s, checks: r.length, answered: ok.length, slow: r.filter(v => v[0] === 's').length, missed: r.length - ok.length, ms: median(ok.map(v => v[1])), worst: ok.length ? Math.max(...ok.map(v => v[1])) : null, behind: r.filter(v => v[2] >= 2).length};
    });
  }
  function siteTable(S) { return table(['Site', 'Checks', 'Answered', 'Slow', 'Missed', 'Typical', 'Slowest', '2+ blocks behind'], S.map(s => [SHORT(s.site), s.checks, s.answered, s.slow, s.missed, s.ms === null ? '–' : n0(s.ms) + ' ms', s.worst === null ? '–' : n0(s.worst) + ' ms', s.behind])); }
  function day(d) {
    const x = get(d); if (!x || !x.checks.length) return null;
    const S = stats(x), all = S.reduce((s, v) => s + v.checks, 0), ans = S.reduce((s, v) => s + v.answered, 0);
    const fast = S.filter(s => s.ms !== null).sort((a, b) => a.ms - b.ms)[0], miss = S.slice().sort((a, b) => b.missed - a.missed)[0];
    const t0 = Date.parse(d + 'T00:00:00Z') / 1000, t1 = t0 + 86400;
    const lead = `On <b>${dLong(d)}</b>, GitHub asked the <b>${S.length}</b> free data sites one small thing <b>${n0(x.checks.length)}</b> times each: <b>${n0(ans)} of ${n0(all)}</b> answers came back (${p1(pct(ans, all))}). Typically fastest: <b>${SHORT(fast.site)}</b> (${n0(fast.ms)} ms). ${miss.missed ? `Missed most: ${SHORT(miss.site)} (${miss.missed}).` : 'None missed.'}`;
    const tl = [tile('Checks', n0(x.checks.length), `${S.length} sites each`, 'orange'), tile('Answered', p1(pct(ans, all)), `${n0(ans)} of ${n0(all)}`, ans === all ? 'green' : 'amber'),
      tile('Fastest', SHORT(fast.site).replace('.space', '').replace('.info', '').replace('.com', ''), `typically ${n0(fast.ms)} ms`, 'cyan'), tile('Missed', n0(all - ans), miss.missed ? `most: ${SHORT(miss.site)}` : 'none', all - ans ? 'red' : 'green')].join('');
    const ticks = [0, 6, 12, 18].map(h => ({at: h / 24, text: String(h).padStart(2, '0') + ':00'}));
    const figs = [fig({title: 'Each site, check by check', sub: 'Green: answered. Amber: slow. Red: no answer or an error.', wide: true,
      svg: K.strip({rows: x.sites.map((s, j) => ({name: SHORT(s), runs: runsOf(x.checks, j, t0, t1)})), states: STATES_COL, label: `Each data site's answers on ${dLong(d)}`, ticks}), table: siteTable(S)})];
    return {d, x, lead, tiles: tl, figs, head: {checks: x.checks.length, answered: ans, asked: all, fastest: fast.site, fastestMs: fast.ms}, json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/source-health/${d}.json`};
  }
  function overview() {
    if (!latest || !days.length) return null;
    const res = latest.results || [], up = res.filter(r => r.state === 'answers' || r.state === 'slow');
    const f = up.slice().sort((a, b) => a.ms - b.ms)[0];
    // (the same week as the page above and the MCP tool: every check of the 7 days before the newest)
    const last7 = days.slice(-8).map(get).filter(Boolean);
    const sites = [...new Set(last7.flatMap(x => x.sites))];
    const newestT = Math.max(...last7.flatMap(x => x.checks.map(c => c.t)));
    const checks = last7.flatMap(x => x.checks.filter(c => c.t > newestT - 7 * 86400).map(c => ({t: c.t, r: sites.map(s => { const j = x.sites.indexOf(s); return j < 0 ? null : c.r[j]; })})));
    const t0 = checks.length ? checks[0].t : 0, t1 = checks.length ? checks[checks.length - 1].t + 3600 : 1;
    const S = stats({sites, checks}), all = S.reduce((s, v) => s + v.checks, 0), ans = S.reduce((s, v) => s + v.answered, 0);
    const o = {d: null, when: latest.at,
      lead: `At <b>${hm(latest.at)}</b>, <b>${up.length} of ${res.length}</b> free data sites were answering${f ? `; the fastest was <b>${SHORT(f.site)}</b> (${n0(f.ms)} ms)` : ''}${latest.newest && latest.newest.bitcoin ? `, and the newest block any of them knew was <b>${n0(latest.newest.bitcoin)}</b>` : ''}. Over the last week (${n0(checks.length)} checks), ${p1(pct(ans, all))} of ${n0(all)} asks were answered.`,
      tiles: [tile('Answering now', `${up.length} of ${res.length}`, (latest.counts && latest.counts.slow) ? `${latest.counts.slow} slow` : 'none slow', up.length === res.length ? 'green' : 'amber'),
        tile('Fastest now', f ? SHORT(f.site).replace('.space', '').replace('.info', '').replace('.com', '') : '–', f ? `${n0(f.ms)} ms` : '', 'cyan'),
        tile('Newest block', latest.newest && latest.newest.bitcoin ? n0(latest.newest.bitcoin) : '–', (latest.counts && latest.counts.behind) ? `${latest.counts.behind} behind` : 'none behind', 'orange'),
        tile('Answered, a week', p1(pct(ans, all)), `${n0(ans)} of ${n0(all)}`, 'violet')].join(''),
      figs: []};
    const dayTicks = []; for (let t = Math.ceil(t0 / 86400) * 86400; t < t1; t += 86400) dayTicks.push({at: (t - t0) / (t1 - t0), text: dShort(new Date(t * 1000).toISOString().slice(0, 10))});
    const tickEvery = Math.ceil(dayTicks.length / 4);
    o.figs.push(fig({title: 'Each site, the last week', sub: 'Green: answered. Amber: slow. Red: no answer or an error.', wide: true,
      svg: K.strip({rows: sites.map((s, j) => ({name: SHORT(s), runs: runsOf(checks, j, t0, t1)})), states: STATES_COL, label: 'Each data site\'s answers over the last week', ticks: dayTicks.filter((_, i) => i % tickEvery === 0)}), table: siteTable(S)}));
    const xs = days.map(get);
    o.figs.push(fig({title: 'How fast each site answered', sub: 'Each day\'s typical (middle) answer time, in ms.', wide: true,
      svg: K.lines({labels: days.map(dShort), series: sites.map((s, j) => ({name: SHORT(s), colour: K.ORDER[j % K.ORDER.length], values: xs.map(x => { const i = x.sites.indexOf(s); return i < 0 ? null : median(x.checks.map(c => c.r[i]).filter(v => v && (v[0] === 'a' || v[0] === 's')).map(v => v[1])); })})), label: 'Each site\'s typical answer time each day', fmt: v => Math.round(v), unit: ' ms', H: 230}),
      key: sites.map((s, j) => ({name: SHORT(s), colour: K.ORDER[j % K.ORDER.length]}))}));
    return o;
  }
  return {slug: 'source-health', late: 3, name: 'Source Health', page: 'source-health.html', days, day, overview,
    value: d => { const x = get(d); if (!x) return 0; const S = stats(x); const all = S.reduce((s, v) => s + v.checks, 0); return +pct(S.reduce((s, v) => s + v.answered, 0), all).toFixed(1); }, valueName: 'answered (%)',
    when: d => { const x = get(d); return x && x.checks.length ? new Date(x.checks[x.checks.length - 1].t * 1000).toISOString() : d; }, whenWords: 'GitHub\'s last check at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/reports/source-health', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/index.json'};
}

/* ============ Truth League ============ */
const TL = {R: 'right', W: 'wrong', M: 'did not have it', F: 'refused', E: 'error', N: 'no answer', '-': 'not asked'};
function truthLeague(src) {
  const dir = path.join(src, 'reports', 'truth-league'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const lg = readJson(path.join(src, 'truth-league', 'league.json'));
  const count = (x, j) => { const c = {R: 0, W: 0, M: 0, F: 0, E: 0, N: 0, '-': 0}; for (const k of x.checks) for (const ch of (k.r[j] || '')) c[ch] = (c[ch] || 0) + 1; return c; };
  const sumAll = x => { const c = {R: 0, W: 0, other: 0}; x.sites.forEach((_, j) => { const k = count(x, j); c.R += k.R; c.W += k.W; c.other += k.M + k.F + k.E + k.N; }); return c; };
  const stateOf = r => !r ? 'x' : /W/.test(r) ? 'w' : /^[R-]+$/.test(r) && /R/.test(r) ? 'a' : /^-+$/.test(r) ? 'x' : 'n';
  const runs = (x, j, t0, t1) => runsOf(x.checks.map(c => ({t: c.t, r: x.sites.map((_, i) => [stateOf(c.r[i])])})), j, t0, t1);
  const TCOL = {a: 'green', w: 'red', n: 'amber', x: '#333333'};
  function siteTable(x) { return table(['Site', 'Right', 'Wrong', 'Did not have it', 'Refused', 'Error', 'No answer'], x.sites.map((s, j) => { const c = count(x, j); return [SHORT(s), c.R, c.W, c.M, c.F, c.E, c.N]; })); }
  function day(d) {
    const x = get(d); if (!x || !x.checks.length) return null;
    const c = sumAll(x), t0 = Date.parse(d + 'T00:00:00Z') / 1000, t1 = t0 + 86400;
    const lead = `On <b>${dLong(d)}</b>, the Truth League proved <b>${x.checks.length}</b> Bitcoin block${x.checks.length === 1 ? '' : 's'} from ${x.checks.length === 1 ? 'its' : 'their'} own bytes and asked the free data sites about ${x.checks.length === 1 ? 'it' : 'them'}: <b>${n0(c.R)} right</b>, <b>${n0(c.W)} wrong</b>${c.other ? `, ${n0(c.other)} not answered (refused, missing or an error)` : ''}. Each answer was marked against the bytes, never against another site.`;
    const tl = [tile('Blocks proved', n0(x.checks.length), '', 'orange'), tile('Right', n0(c.R), '', 'green'), tile('Wrong', n0(c.W), c.W ? 'see below' : 'none', c.W ? 'red' : 'green'), tile('Not answered', n0(c.other), '', 'amber')].join('');
    const ticks = [0, 6, 12, 18].map(h => ({at: h / 24, text: String(h).padStart(2, '0') + ':00'}));
    const figs = [fig({title: 'Each site, check by check', sub: 'Green: every answer right. Red: a wrong answer. Amber: not answered.', wide: true,
      svg: K.strip({rows: x.sites.map((s, j) => ({name: SHORT(s), runs: runs(x, j, t0, t1)})), states: TCOL, label: `Each site's Truth League answers on ${dLong(d)}`, ticks}), table: siteTable(x)})];
    const proved = table(['Time (UTC)', 'Block proved', 'Hash'], x.checks.map(k => [new Date(k.t * 1000).toISOString().slice(11, 16), k.b ? H(`<a href="../../block-manifest.html?block=${k.b[0]}">${n0(k.b[0])}</a>`) : '–', k.b ? H(`<code>${esc(k.b[1])}</code>`) : '–']), [2]);
    const wrong = x.wrong && x.wrong.length ? table(['Time (UTC)', 'Site', 'Fact', 'It said', 'The bytes say'], x.wrong.map(w => [new Date(w.t * 1000).toISOString().slice(11, 16), w.site, w.fact, H(`<code>${esc(JSON.stringify(w.said))}</code>`), H(`<code>${esc(JSON.stringify(w.truth))}</code>`)]), [3, 4]) : '';
    return {d, x, lead, tiles: tl, figs, extra: fig({title: 'The blocks proved', wide: true, svg: '', table: proved}) + (wrong ? fig({title: 'Every wrong answer', wide: true, svg: '', table: wrong, open: true}) : ''),
      head: {checks: x.checks.length, right: c.R, wrong: c.W, notAnswered: c.other}, json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/truth-league/${d}.json`};
  }
  function overview() {
    if (!days.length) return null;
    const recent = days.slice(-30).map(get).filter(Boolean);
    const sites = [...new Set(recent.flatMap(x => x.sites))];
    const checks = recent.flatMap(x => x.checks.map(c => ({t: c.t, r: sites.map(s => { const j = x.sites.indexOf(s); return j < 0 ? null : c.r[j]; })})));
    const X = {sites, checks, wrong: recent.flatMap(x => x.wrong || [])};
    const t0 = checks[0].t, t1 = checks[checks.length - 1].t + 3600;
    // (the numbers: the last 7 days, the same week as the league above and the MCP tool)
    const wk = {sites, checks: checks.filter(k => k.t > checks[checks.length - 1].t - 7 * 86400)}, c = sumAll(wk);
    const lastAt = lg && lg.made ? lg.made : new Date(checks[checks.length - 1].t * 1000).toISOString();
    const o = {d: null, when: lastAt,
      lead: `In the last 7 days, the Truth League proved <b>${n0(wk.checks.length)}</b> Bitcoin blocks from their own bytes and marked the free data sites' answers against them: <b>${n0(c.R)} right</b>, <b>${n0(c.W)} wrong</b>, ${n0(c.other)} not answered. Its last check: ${whenWords(lastAt)}. Every check since ${dLong(days[Math.max(0, days.length - 30)])} is kept below.`,
      tiles: [tile('Blocks proved', n0(wk.checks.length), 'last 7 days', 'orange'), tile('Right', n0(c.R), p1(pct(c.R, c.R + c.W + c.other)), 'green'), tile('Wrong', n0(c.W), c.W ? 'see the days' : 'none', c.W ? 'red' : 'green'), tile('Not answered', n0(c.other), 'last 7 days', 'amber')].join(''),
      figs: []};
    const dayTicks = []; for (let t = Math.ceil(t0 / 86400) * 86400; t < t1; t += 86400) dayTicks.push({at: (t - t0) / (t1 - t0), text: dShort(new Date(t * 1000).toISOString().slice(0, 10))});
    const tickEvery = Math.ceil(dayTicks.length / 4);
    o.figs.push(fig({title: `Each site, every check since ${dShort(days[Math.max(0, days.length - 30)])}`, sub: 'Green: every answer right. Red: a wrong answer. Amber: not answered.', wide: true,
      svg: K.strip({rows: sites.map((s, j) => ({name: SHORT(s), runs: runs(X, j, t0, t1)})), states: TCOL, label: `Each site's Truth League answers over the last ${recent.length} days`, ticks: dayTicks.filter((_, i) => i % tickEvery === 0)}), table: siteTable(wk)}));
    const ds = days.slice(-30), xs = ds.map(get);
    o.figs.push(fig({title: 'Answers each day', sub: 'Tap a day for its report.', wide: true,
      svg: K.stacked({labels: ds.map(dShort), series: [{name: 'Right', colour: 'green', values: xs.map(x => sumAll(x).R)}, {name: 'Not answered', colour: 'amber', values: xs.map(x => sumAll(x).other)}, {name: 'Wrong', colour: 'red', values: xs.map(x => sumAll(x).W)}], label: 'Truth League answers each day: right, not answered and wrong', links: ds.map(d => `reports/truth-league/${d}.html`), H: 220}),
      key: [{name: 'Right', colour: 'green'}, {name: 'Not answered', colour: 'amber'}, {name: 'Wrong', colour: 'red'}]}));
    return o;
  }
  return {slug: 'truth-league', late: 6, name: 'Truth League', page: 'truth-league.html', days, day, overview,
    value: d => { const x = get(d); return x ? x.checks.length : 0; }, valueName: 'blocks proved',
    when: d => { const x = get(d); return x && x.checks.length ? new Date(x.checks[x.checks.length - 1].t * 1000).toISOString() : d; }, whenWords: 'GitHub\'s last check at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/reports/truth-league', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/index.json'};
}

/* ============ Hall Visits ============ */
function hallVisits(src) {
  const dir = path.join(src, 'hall-visits', 'days'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const pa = o => ((o && o.person) || 0) + ((o && o.agent) || 0);
  function day(d) {
    const x = get(d); if (!x || !x.btc) return null;
    const b = x.btc, t = b.totals, i = days.indexOf(d), prev = i > 0 ? get(days[i - 1]) : null, pt = prev && prev.btc && prev.btc.totals;
    const picked = Object.entries(b.kindsPickedUp || {}).map(([k, v]) => [k, pa(v), v]).filter(a => a[1] > 0).sort((a, c) => c[1] - a[1]);
    const lead = `On <b>${dLong(d)}</b>, visitors walked into <b>${n0(t.blocks)}</b> blocks in Agent Blockhall: <b>${n0(t.walks.person)}</b> walks by people and <b>${n0(t.walks.agent)}</b> by AI agents, and parcels were picked up <b>${n0(pa(t.holds))}</b> times. Nothing personal is kept.`;
    const cw = change(pa(t.walks), pt ? pa(pt.walks) : null);
    const tl = [tile('Walks in', n0(pa(t.walks)), cw[0], 'orange', cw[1]), tile('By people', n0(t.walks.person), '', 'cyan'), tile('By AI agents', n0(t.walks.agent), '', 'violet'), tile('Blocks visited', n0(t.blocks), `${n0(pa(t.holds))} parcels picked up`, 'green')].join('');
    const top = (b.blocks || []).slice().sort((a, c) => pa(c.walks) - pa(a.walks)).slice(0, 10);
    const figs = [];
    if (top.length) figs.push(fig({title: 'Most walked-into blocks', sub: 'People and AI agents, walk by walk.', svg: K.pairs({items: top.map(bk => ({name: n0(bk.block), a: bk.walks.person || 0, b: bk.walks.agent || 0})), label: `The blocks walked into most on ${dLong(d)}`, aName: 'People', bName: 'AI agents', bColour: 'violet', fmt: v => String(v)}),
      table: table(['Block', 'People', 'AI agents', 'Stayed 2 min+'], top.map(bk => [H(`<a href="../../block-cube.html#block=${bk.block}">${n0(bk.block)}</a>`), bk.walks.person || 0, bk.walks.agent || 0, pa(bk.stays && bk.stays['120s'])]))}));
    if (picked.length) figs.push(fig({title: 'What was picked up', sub: 'Each box\'s area is how often that kind of parcel was picked up.', svg: K.boxes({items: picked.slice(0, 9).map(([k, v], j) => ({name: k, value: v, colour: KIND_COLOUR[k] || POOL_COLOURS[j % POOL_COLOURS.length]})), label: `Kinds of parcel picked up on ${dLong(d)}`, H: 210}),
      table: table(['Kind', 'People', 'AI agents'], picked.map(([k, , v]) => [k, v.person || 0, v.agent || 0]))}));
    return {d, x, lead, tiles: tl, figs, head: {walksPeople: t.walks.person, walksAgents: t.walks.agent, blocks: t.blocks, pickedUp: pa(t.holds)}, json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/hall-visits/days/${d}.json`};
  }
  function overview() {
    const last = days[days.length - 1]; if (!last) return null;
    const o = day(last); if (!o) return null;
    const xs = days.map(get);
    o.figs.push(fig({title: 'Walks each day', sub: 'People and AI agents. Tap a day for its report.', wide: true,
      svg: K.stacked({labels: days.map(dShort), series: [{name: 'People', colour: 'cyan', values: xs.map(x => x.btc ? x.btc.totals.walks.person : 0)}, {name: 'AI agents', colour: 'violet', values: xs.map(x => x.btc ? x.btc.totals.walks.agent : 0)}], label: 'Walks into Agent Blockhall each day, by people and by AI agents', links: days.map(d => `reports/hall-visits/${d}.html`), H: 210}),
      key: [{name: 'People', colour: 'cyan'}, {name: 'AI agents', colour: 'violet'}],
      table: table(['Day', 'People', 'AI agents', 'Blocks', 'Picked up'], days.map((d, i) => { const t = xs[i].btc ? xs[i].btc.totals : null; return t ? [dShort(d), t.walks.person, t.walks.agent, t.blocks, pa(t.holds)] : [dShort(d), '–', '–', '–', '–']; }).reverse())}));
    return o;
  }
  return {slug: 'hall-visits', late: 30, name: 'Hall Visits', page: 'hall-visits.html', days, day, overview,
    value: d => { const x = get(d); return x && x.btc ? pa(x.btc.totals.walks) : 0; }, valueName: 'walks',
    when: d => d + 'T23:59:59Z', whenWords: 'The whole day, to',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/hall-visits', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/hall-visits/index.json'};
}

/* ============ Highlights: each tool's fact of the day ============ */
function highlights(src) {
  const dir = path.join(src, 'reports', 'highlights'), days = listDays(dir);
  const cache = {}; const get = d => cache[d] || (cache[d] = readJson(path.join(dir, d + '.json')));
  const cur = readJson(path.join(src, 'highlights', 'highlights.json'));
  const fixLink = (l, base) => (l || '').replace(/^https:\/\/ordportal\.com\//, base);
  function factsFor(page) {
    const out = [];
    for (const d of days.slice().reverse()) { const x = get(d); const f = x && x.facts && x.facts[page]; if (f && !f.about && !out.some(o => o.f.text === f.text)) out.push({d, f}); }
    if (cur && cur.facts && cur.facts[page] && !cur.facts[page].about && !out.some(o => o.f.text === cur.facts[page].text)) out.unshift({d: cur.day, f: cur.facts[page]});
    return out;
  }
  function day(d) {
    const x = get(d); if (!x) return null;
    const F = Object.values(x.facts || {}).filter(f => !f.about);
    const lead = `On <b>${dLong(d)}</b>, GitHub found one real fact for each of the portal's <b>${F.length}</b> tools that read the chain, each with the tool's own code. Each says when it is from, and links to the tool to check it.`;
    const list = `<ol class="pd-facts">${F.map(f => `<li><time>${esc(f.tool)}${f.period ? ' · ' + esc(/T/.test(f.period) ? whenWords(f.period) : dShort(f.period)) : ''}${f.kept ? ' · the newest one found' : ''}</time>${esc(f.text)} ${f.link ? `<a href="${esc(fixLink(f.link, '../../'))}">${esc(f.linkText || 'See it')} →</a>` : ''}</li>`).join('')}</ol>`;
    return {d, x, lead, tiles: '', figs: [], extra: list, head: {facts: F.length}, json: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/highlights/${d}.json`};
  }
  return {slug: 'highlights', late: 30, name: 'Facts of the day', page: 'index.html', days, day, overview: () => null, factsFor, cur, fixLink,
    value: d => { const x = get(d); return x ? Object.values(x.facts || {}).filter(f => !f.about).length : 0; }, valueName: 'facts',
    when: d => { const x = get(d); return x && x.made ? x.made : d; }, whenWords: 'Found by GitHub at',
    raw: 'https://github.com/bitmap22/my-ordinal-portal/tree/reports/highlights', index: 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/index.json'};
}

module.exports = {dailyData, blockspace, safetyScan, sourceHealth, truthLeague, hallVisits, highlights, tile, fig, table, when, dLong, dShort, whenWords, readJson};
