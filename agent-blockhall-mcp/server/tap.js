/* TAP Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads what a TAP payout asks for, from its own words on the chain: which token, how much, and to whom. TAP is a token system
   written as inscriptions. Two of its steps pay tokens out: "token-send" (from the account that made it) and "token-auth" (signed
   ahead by an account that set up a signer, so anyone may put it on the chain). token-auth also sets up and cancels those signers,
   and since block 952,317 it can carry other signed steps (stakes, rewards, locks).
   The rules read here are the ones TAP's own open rulebook gives (github.com/Trac-Systems/tap-protocol-specs); nothing is copied
   from it. What it says is what a payout ASKS for. Whether TAP counted it (enough to send, a signature that fits, each used once)
   is for TAP's ledger, which is worked out from every step since 2023 and is not in any one block. It never guesses: a line of a
   payout that TAP's rules can't read (an amount with a comma, an address that is not a Bitcoin address) is counted and said so,
   never shown as a payment.
   The same file is for the portal's pages and the free Agent Blockhall MCP tool. It fetches nothing. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.TapRead = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.0', AT = {first: 801993, textAmounts: 885588, steps: 952317};
  const NOTE = 'what it asks for, from its own words. Whether TAP counted it is not in the block';
  // someone else's words: hidden and direction-changing characters taken out
  const tidy = (v, n) => String(v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').trim().slice(0, n || 32);
  const isNat = v => /^dmt-nat$/i.test(String(v || '').trim());
  const nameOf = v => isNat(v) ? 'NAT' : tidy(v);
  const HEX = /^[0-9a-f]{64}i\d{1,6}$/i;
  const addr = v => { let s = typeof v === 'string' ? v.trim() : ''; if (/^bc1/i.test(s)) s = s.toLowerCase(); return /^(bc1[02-9ac-hj-np-z]{11,87}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/.test(s) ? s : null; };
  // an amount as TAP writes them: plain digits, with or without a decimal point. From block 885,588 it has to be text, not a bare number
  function amt(v, h) {
    if (typeof v === 'number') { if (h >= AT.textAmounts || !Number.isFinite(v)) return null; v = String(v); }
    if (typeof v !== 'string') return null; const m = /^(\d{1,60})(?:\.(\d{1,60}))?$/.exec(v.trim()); if (!m) return null;
    const a = m[1].replace(/^0+(?=\d)/, ''), b = (m[2] || '').replace(/0+$/, ''); return a === '0' && !b ? null : a + (b ? '.' + b : '');
  }
  const comma = s => { const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); };
  function sum(L) {
    const d = Math.max(0, ...L.map(s => (s.split('.')[1] || '').length)); let t = 0n; for (const s of L) { const [a, b] = s.split('.'); t += BigInt(a + (b || '').padEnd(d, '0')); }
    const s = String(t).padStart(d + 1, '0'); return d ? (s.slice(0, -d) + '.' + s.slice(-d)).replace(/\.?0+$/, '') : s;
  }
  // o: the inscription's own JSON, h: its block. null: not one of these steps
  function read(o, h) {
    if (!o || typeof o !== 'object' || String(o.p || '').toLowerCase() !== 'tap' || !(h == null || h >= AT.first)) return null;
    if (h == null) h = AT.steps;
    const op = String(o.op || '').toLowerCase(), R = op === 'token-auth' && o.redeem && typeof o.redeem === 'object' && !Array.isArray(o.redeem) ? o.redeem : null;
    if (op !== 'token-send' && op !== 'token-auth') return null;
    if (op === 'token-auth' && !R) {
      if (typeof o.cancel === 'string') return {type: 'signer off', signer: HEX.test(o.cancel.trim()) ? o.cancel.trim().toLowerCase() : null};
      if (Array.isArray(o.auth)) return {type: 'signer on', tokens: o.auth.slice(0, 100).map(nameOf).filter(Boolean), nat: o.auth.length > 0 && o.auth.every(isNat)};
      return null;
    }
    const L = (R || o).items, out = {type: R ? 'signed payout' : 'payout', pays: [], unread: 0}, one = (R || o);
    if (R) out.signer = typeof R.auth === 'string' && HEX.test(R.auth.trim()) ? R.auth.trim().toLowerCase() : null;
    if (Array.isArray(L)) for (const x of L) {
      const q = x && typeof x === 'object' ? amt(x.amt, h) : null, to = x && addr(x.address), t = x && (typeof x.tick === 'string' || typeof x.tick === 'number') ? nameOf(x.tick) : '';
      if (!q || !to || !t) { out.unread++; continue; }
      const p = {token: t, amount: q, to}; if (typeof x.dta === 'string' && x.dta.trim()) p.note = tidy(x.dta, 512); out.pays.push(p);
    }
    if (R && typeof R.data === 'string' && R.data.trim()) out.note = tidy(R.data, 512);
    const S = R && h >= AT.steps && Array.isArray(R.actions) ? R.actions.filter(a => a && typeof a === 'object').slice(0, 200) : [];
    if (S.length) out.steps = S.map(a => { const s = {does: tidy(String(a.op || '').toLowerCase(), 24)}, q = amt(a.amt, h); if (/^(stake|lock)$/.test(s.does) && q && a.tick) { s.token = nameOf(a.tick); s.amount = q; } if (s.does === 'claim-rwd' && a.rt) s.token = nameOf(a.rt); return s; });
    if (!out.pays.length && !out.steps && !out.unread) return null;
    const by = new Map(); for (const p of out.pays) { const k = p.token.toLowerCase(); if (!by.has(k)) by.set(k, {token: p.token, L: []}); by.get(k).L.push(p.amount); }
    out.sums = Array.from(by.values()).map(b => ({token: b.token, amount: sum(b.L)})); out.people = new Set(out.pays.map(p => p.to)).size;
    out.nat = out.sums.some(s => s.token === 'NAT') || !!(out.steps && out.steps.some(s => s.token === 'NAT'));
    return out;
  }
  const cut = s => { const [a, b] = comma(s).split('.'); return b && b.length > 4 ? a + '.' + b.slice(0, 4) + '…' : a + (b ? '.' + b : ''); };   // (on a box only: the card has every digit)
  const paid = m => { const s = 'pays ' + cut(m.sums[0].amount); return m.people < 2 ? s : (s + ' to ' + m.people + ' addresses').length > 28 ? s + ' to ' + m.people : s + ' to ' + m.people + ' addresses'; };
  // the two lines on a box: a, what it is about; b, what it does
  function word(m) {
    if (m.type === 'signer on') return {a: 'SIGNER', b: 'set up to sign payouts'};
    if (m.type === 'signer off') return {a: 'SIGNER', b: 'cancelled'};
    if (m.pays.length) return {a: m.sums.length === 1 ? m.sums[0].token.slice(0, 16) : m.sums.length + ' TOKENS', b: m.sums.length > 1 ? 'pays ' + (m.people === 1 ? '1 address' : m.people + ' addresses') : paid(m)};
    const s = m.steps && m.steps[0]; if (!s) return {a: 'TAP', b: 'a payout TAP can’t read'};
    const x = s.token ? s.token.slice(0, 16) : 'TAP';
    switch (s.does) {
      case 'stake': return {a: x, b: s.amount ? 'stakes ' + cut(s.amount) : 'a stake'};
      case 'unstake': return {a: x, b: 'takes a stake back'};
      case 'claim-rwd': return {a: x, b: 'collects a reward'};
      case 'lock': return {a: x, b: s.amount ? 'locks ' + cut(s.amount) : 'a lock'};
      case 'claim': return {a: x, b: 'collects what was locked'};
      case 'refund': return {a: x, b: 'gets a lock back'};
      case 'execute': case 'execute-action': return {a: x, b: 'runs a step signed before'};
    }
    return {a: x, b: 'a signed step: ' + s.does};
  }
  // the card's lines: [label, words] or [label, words, {raw: true}] (someone else's own words). short: how an address is shortened;
  // keep: marks a token's name so it is not translated. All of it is shown up to `most` payments; past that it says how many more
  function say(m, short, keep, most) {
    const S = short || (a => a), N = keep || (a => a), A = p => comma(p.amount) + ' ' + N(p.token), R = [], add = (k, v, raw) => R.push(raw ? [k, v, {raw: true}] : [k, v]), id = s => s.slice(0, 8) + '…' + s.slice(-6);
    most = most || 12;
    if (m.type === 'signer on') { add('TAP', 'sets up a signer: what it signs can be paid out of this account'); add('tokens', m.tokens.length ? m.tokens.map(N).join(', ') : 'any this account holds'); return R; }
    if (m.type === 'signer off') { add('TAP', 'cancels a signer: it can sign nothing new'); if (m.signer) add('signer', id(m.signer)); return R; }
    const P = m.pays;
    if (P.length === 1) { add('TAP', 'pays ' + A(P[0])); add('to', S(P[0].to)); if (P[0].note) add('note', P[0].note.length > 120 ? P[0].note.slice(0, 120) + '…' : P[0].note, true); }
    else if (P.length) {
      add('TAP', m.people === 1 ? 'pays 1 address, ' + P.length + ' payments' : 'pays ' + m.people + ' addresses' + (P.length > m.people ? ', ' + P.length + ' payments' : ''));
      for (const s of m.sums) add('in all', A(s));
      if (m.people === 1) add('to', S(P[0].to));
      else { for (const p of P.slice(0, P.length > most ? most - 1 : most)) add('to ' + S(p.to), A(p)); if (P.length > most) add('and more', (P.length - most + 1) + ' more payments, all in its own text'); }
      const n = P.filter(p => p.note).length; if (n) add('notes', n === P.length ? 'each payment has a note, in its own text' : n + ' of them have a note, in its own text');
    }
    if (m.unread) add(P.length ? 'left out' : 'TAP', m.unread === 1 ? '1 payment TAP can’t read: its amount or address is not written the way TAP needs' : m.unread + ' payments TAP can’t read: their amounts or addresses are not written the way TAP needs');
    for (const s of (m.steps || []).slice(0, most)) add('TAP', {stake: s.amount ? 'stakes ' + A(s) : 'puts tokens in a stake', unstake: 'takes a stake back', 'claim-rwd': s.token ? 'collects the reward a stake has earned, in ' + N(s.token) : 'collects the reward a stake has earned', lock: s.amount ? 'locks ' + A(s) + ' until its rule is met' : 'locks tokens until its rule is met',
      claim: 'collects what was locked', refund: 'gets back what was locked', execute: 'runs a step signed before', 'execute-action': 'runs a step signed before'}[s.does] || 'a signed step: ' + N(s.does));
    if (m.steps && m.steps.length > most) add('and more', (m.steps.length - most) + ' more signed steps, all in its own text');
    if (m.note && !(P.length === 1 && P[0].note === m.note)) add('note', m.note.length > 120 ? m.note.slice(0, 120) + '…' : m.note, true);
    if (m.type === 'signed payout') { if (m.signer) add('signed by', 'the account that set up signer ' + id(m.signer)); }
    else add('from', 'the account that made it, once it has moved this inscription');
    return R;
  }
  // the same in one line, for the agent tool and lists: what it pays, how much, and to whom
  function line(m) {
    const L = say(m), P = m.pays || []; if (!L.length) return '';
    if (P.length === 1) return L[0][1] + ' to ' + P[0].to;
    if (P.length) return L[0][1] + (m.sums.length <= 3 ? ', ' + m.sums.map(s => comma(s.amount) + ' ' + s.token).join(' and ') + ' in all' : ', in ' + m.sums.length + ' tokens');
    return L[0][1];
  }
  return {VERSION, NOTE, START: AT.first, read, word, say, line, amount: comma, sum};
});
