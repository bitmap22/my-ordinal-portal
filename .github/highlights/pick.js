/* The Block Manifest's fact of the day, by bitmap22: which of yesterday's blocks is worth a look, and why.
   (28 Dec 2026, bitmap22: until now it told the block with the most fees, every day.) Each kind of fact below has one number a day;
   the one told is the one furthest from what that number is on the days saved before it (Daily Data keeps 31), the same kind is
   never told two days running, and one told a few days ago has to be that much more unusual to be told again. Everything is counted from Daily Data's own blocks. The busiest block
   by transactions is Agent Blockhall's fact, so a block told there is not told here for being full, and the day's longest wait is Track's.
   pick(day, before, recent): day and before (oldest first) are Daily Data days, recent the kinds told lately (newest first).
   Gives back {kind, text, height, linkText} or null. No other packages, fetches nothing.
   © 2026 bitmap22. All rights reserved. */
'use strict';
const n0 = n => Number(n).toLocaleString('en-GB'), btc = s => (s / 1e8).toFixed(3) + ' BTC';
const blocksOf = d => ((d && d.blocks) || []).filter(b => b && b.height != null).slice().sort((a, b) => a.height - b.height);
const best = (L, f) => { let r = null, v = -Infinity; for (const x of L) { const y = f(x); if (y != null && isFinite(y) && y > v) { v = y; r = x; } } return r && {b: r, v}; };
const count = k => b => (b.counts && b.counts[k] != null ? b.counts[k] : null);
const busiest = d => { const m = best(blocksOf(d), b => b.transactions); return m && m.b.height; };
const named = b => b.minedBy && !/^unknown$/i.test(b.minedBy);
// the longest run of blocks found one after another by the same miner
function run(d) {
  const B = blocksOf(d); let r = null, n = 0;
  for (let i = 0; i < B.length; i++) { n = i && named(B[i]) && B[i].minedBy === B[i - 1].minedBy && B[i].height === B[i - 1].height + 1 ? n + 1 : named(B[i]) ? 1 : 0; if (n && (!r || n > r.v)) r = {b: B[i - n + 1], v: n, to: B[i].height}; }
  return r;
}
const most = k => d => { const m = best(blocksOf(d), count(k)); return m && m.v > 0 ? m : null; };
const KINDS = {
  fees: {of: d => best(blocksOf(d), b => b.totalFees), say: m => 'Block ' + n0(m.b.height) + ' paid its miner the most fees yesterday: ' + btc(m.v) + ' from ' + n0(m.b.transactions) + ' transactions.', top: 'most'},
  runes: {of: most('runes'), say: m => 'Block ' + n0(m.b.height) + ' was packed with runes yesterday: ' + n0(m.v) + ' of its ' + n0(m.b.transactions) + ' transactions.', top: 'most', full: true},
  alkanes: {of: most('Alkanes'), say: m => 'Block ' + n0(m.b.height) + ' had the most Alkanes yesterday: ' + n0(m.v) + ' of its ' + n0(m.b.transactions) + ' transactions.', top: 'most', full: true},
  inscriptions: {of: most('inscriptions'), say: m => 'Block ' + n0(m.b.height) + ' had the most inscriptions yesterday: ' + n0(m.v) + ' in one block.', top: 'most'},
  etched: {of: d => { const m = most('runes etched')(d); return m && m.v > 1 ? m : null; }, say: m => 'Block ' + n0(m.b.height) + ' is where the most new runes were made yesterday: ' + n0(m.v) + ' in one block.', top: 'most'},
  emptiest: {of: d => { const m = best(blocksOf(d), b => (b.transactions > 0 ? -b.transactions : null)); return m && {b: m.b, v: -m.v}; }, low: true, say: m => 'Block ' + n0(m.b.height) + ' was the emptiest yesterday: ' + (m.v === 1 ? 'nothing in it but the miner\'s own transaction.' : 'only ' + n0(m.v) + ' transactions.'), top: 'fewest'},
  run: {of: d => { const m = run(d); return m && m.v > 2 ? m : null; }, say: m => m.b.minedBy + ' found ' + n0(m.v) + ' blocks in a row yesterday, ' + n0(m.b.height) + ' to ' + n0(m.to) + '.', top: 'most'}
};
const TOLD = {most: 'That\'s the most in ', fewest: 'That\'s the fewest in '};
const AGAIN = [99, 2, 1.2, .6];   // (how much more unusual a kind has to be to be told again, by how many days ago it was told; 99: never the day after, unless there is nothing else)
const median = a => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const nextDay = d => new Date(Date.parse(d + 'T12:00:00Z') + 864e5).toISOString().slice(0, 10);

function pick(day, before, recent) {
  const past = (before || []).filter(d => d && d.day < day.day).sort((a, b) => (a.day < b.day ? -1 : 1)).slice(-30), told = recent || [], full = busiest(day), L = [];
  const again = k => { const i = told.indexOf(k); return i >= 0 && i < AGAIN.length ? AGAIN[i] : 0; };
  // how many days, one after another up to yesterday, the number beats
  const beats = (m, K) => { let n = 0, d = day.day; for (let i = past.length - 1; i >= 0; i--) { if (nextDay(past[i].day) !== d) break; const o = K.of(past[i]); if (o && (K.low ? o.v <= m.v : o.v >= m.v)) break; n++; d = past[i].day; } return n; };
  for (const [kind, K] of Object.entries(KINDS)) {
    const m = K.of(day); if (!m || (K.full && m.b.height === full)) continue;
    const lg = v => Math.log(v + 1) * (K.low ? -1 : 1), P = past.map(K.of).filter(Boolean).map(o => lg(o.v)); let z = 0;
    if (P.length >= 7) { const md = median(P), sp = 1.4826 * median(P.map(v => Math.abs(v - md))); z = (lg(m.v) - md) / Math.max(sp, .12); }
    const n = beats(m, K);
    L.push({kind, score: z - again(kind), z, n, height: m.b.height, text: K.say(m) + (n >= 7 ? ' ' + TOLD[K.top] + n + ' days.' : '')});
  }
  // a miner that found one block, and none on the days saved before it
  if (past.length >= 14) {
    const c = new Map(); for (const b of blocksOf(day)) if (named(b)) c.set(b.minedBy, (c.get(b.minedBy) || []).concat(b));
    const seen = new Set(); for (const d of past) for (const b of blocksOf(d)) seen.add(b.minedBy);
    const one = [...c.entries()].filter(([k, v]) => v.length === 1 && !seen.has(k))[0];
    let n = 0, d = day.day; for (let i = past.length - 1; i >= 0 && nextDay(past[i].day) === d; i--) { n++; d = past[i].day; }
    if (one && n >= 14) L.push({kind: 'rare miner', score: 3 - again('rare miner'), z: 3, n, height: one[1][0].height, text: 'Block ' + n0(one[1][0].height) + ' was found by ' + one[0] + ' yesterday, its first in ' + (n + 1) + ' days.'});
  }
  if (!L.length) return null;
  L.sort((a, b) => b.score - a.score);
  return Object.assign({all: L}, L[0]);
}
module.exports = {pick, KINDS};
