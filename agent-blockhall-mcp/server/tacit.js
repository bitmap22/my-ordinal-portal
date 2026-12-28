/* Tacit Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads a Tacit message in a Bitcoin transaction. Tacit (2026, tacit.finance) keeps its tokens on Bitcoin and hides how many are sent.
   Its message is in a taproot script the transaction opens: <key> OP_CHECKSIG OP_FALSE OP_IF "TACIT" 0x01 <message> OP_ENDIF, and the
   message's first byte says what kind it is. The shapes are from its published rules and its own open code (github.com/z0r0z/tacit, MIT);
   nothing is copied from either.
   It says what a message ASKS for: whether Tacit counted it takes every transaction before it, and its proofs, which no single block
   holds. An amount Tacit hides is said to be hidden, never guessed; one it writes openly is given. A token is named only when its message
   carries its name, or it is one of the three Tacit's own code names; any other is given by the start of its id. Fetches nothing.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.TacitRead = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.1', MAGIC = [0x54, 0x41, 0x43, 0x49, 0x54];
  // the tokens Tacit's own code names by their ids, all with 8 decimals
  const KNOWN = {f0bbe868af10c6c67652a99709bf32048d1aa7194efe3e9a1ef1bde43f94762b: 'TAC', '3cba71e1114af183cdeacc6b8457a474d17529fd28704480ca799d0d03126f34': 'tETH', '62a20d98fc1cd20289621d1315294cb8772f934d822e404b71e1f471cf0679c8': 'cBTC'};
  const hex = b => { let s = ''; for (const x of b) s += (x < 16 ? '0' : '') + x.toString(16); return s; };
  // the message in a script, or null when it is not Tacit's exact shape
  function payloadOf(S) {
    const n = S ? S.length : 0; if (n < 44 || S[0] !== 32 || S[33] !== 0xac || S[34] !== 0 || S[35] !== 0x63) return null;
    let p = 36, len = 0; const P = [];
    for (;;) {
      if (p >= n) return null; const c = S[p++]; if (c === 0x68) break; let l;
      if (c >= 1 && c <= 75) l = c; else if (c === 76) { if (p >= n) return null; l = S[p++]; } else if (c === 77) { if (p + 2 > n) return null; l = S[p] | S[p + 1] << 8; p += 2; } else return null;
      if (p + l > n) return null; P.push(S.subarray(p, p + l)); len += l; p += l;
    }
    if (p !== n || P.length < 3 || P[0].length !== 5 || MAGIC.some((v, i) => P[0][i] !== v) || P[1].length !== 1 || P[1][0] !== 1) return null;
    const o = new Uint8Array(len - 6); let q = 0; for (let i = 2; i < P.length; i++) { o.set(P[i], q); q += P[i].length; } return o.length ? o : null;
  }
  // a cursor over the message: anything past its end stops the reading (the message is then not in Tacit's shape)
  function cur(b) {
    let p = 1; const need = n => { if (p + n > b.length) throw 0; const a = p; p += n; return a; };
    const le = n => { const a = need(n); let v = 0n; for (let i = n - 1; i >= 0; i--) v = v << 8n | BigInt(b[a + i]); return v; };
    return {skip: n => { need(n); }, u8: () => b[need(1)], u16: () => Number(le(2)), u32: () => Number(le(4)), u64: () => le(8), id: () => { const a = need(32); return hex(b.subarray(a, a + 32)); },
      text: n => { const a = need(n); return new TextDecoder('utf-8', {fatal: true}).decode(b.subarray(a, a + n)); }, some: n => { const a = need(n); return b.subarray(a, a + n).some(x => x); },
      left: () => b.length - p, end: () => { if (p !== b.length) throw 0; }};
  }
  const must = v => { if (!v) throw 0; }, notes = (c, ok) => { const n = c.u8(); must(ok.includes(n)); c.skip(41 * n); return n; }, proof = c => { c.skip(c.u16()); };
  const send = type => c => { const asset = c.id(); c.skip(64); notes(c, [1, 2, 4, 8]); proof(c); c.end(); return {type, asset}; };
  const trade = c => { const asset = c.id(); must(c.u8() >= 1); c.skip(64); notes(c, [1, 2, 4, 8]); proof(c); c.end(); return {type: 'trade', asset}; };
  const name = c => { const n = c.u8(); must(n >= 1 && n <= 16); return c.text(n); }, places = c => { const d = c.u8(); must(d <= 8); return d; }, picture = c => { const n = c.u16(); must(n <= 256); const t = n ? c.text(n) : null; c.end(); return t; };
  const first = type => c => ({type, asset: c.id()}), only = type => () => ({type}), pair = (type, c) => ({type, asset: c.id(), other: c.id()});
  const READ = {
    0x21: c => { const tick = name(c), dec = places(c); c.skip(41); proof(c); const more = c.some(32), pic = picture(c); return {type: 'make', tick, dec, more, pic}; },
    0x22: send('send'), 0x23: send('send'),
    0x24: c => { const asset = c.id(); c.skip(73); proof(c); c.skip(64); c.end(); return {type: 'more', asset}; },
    0x25: c => { const asset = c.id(), q = c.u64(); c.skip(64); if (notes(c, [0, 1, 2, 4, 8])) proof(c); c.end(); return {type: 'burn', asset, q}; },
    0x26: trade, 0x3C: trade,
    0x27: c => { const tick = name(c), dec = places(c), max = c.u64(), lim = c.u64(); must(max > 0n && lim > 0n && lim <= max && max % lim === 0n); const from = c.u32(), until = c.u32(); must(!(from && until && until <= from)); return {type: 'open', tick, dec, max, lim, from, until, pic: picture(c)}; },
    0x28: c => { const asset = c.id(); c.skip(65); const q = c.u64(); must(q > 0n && c.some(32)); c.end(); return {type: 'mint', asset, q}; },
    0x29: first('mixer in'), 0x2A: first('mixer out'),
    0x2B: (c, b) => { const asset = c.id(); if (b.length === 161 && b[85] !== 9) return {type: 'to-eth', asset}; const max = c.u64(), lim = c.u64(); must(max > 0n); if (!lim) { c.skip(128); c.end(); return {type: 'drop-back', asset, q: max}; }
      must(max % lim === 0n); c.skip(36); const n = c.u8(); must(n <= 16); const tick = n ? c.text(n) : null, dec = places(c), i = c.u8(); must(i >= 1 && i <= 16); c.skip(64); c.end(); return {type: 'drop', asset, tick, dec, max, lim}; },
    // (161 bytes is a move to Ethereum; a drop is that long only when its token's name has 9 letters, which its 86th byte says)
    0x2C: c => { const asset = c.id(); c.skip(65); const q = c.u64(); must(q > 0n); c.skip(32); proof(c); c.end(); return {type: 'claim', asset, q}; },
    0x2D: c => { const v = c.u8(); must(v <= 1); const m = pair(v ? 'pool-open' : 'pool-add', c); m.q = c.u64(); m.q2 = c.u64(); c.skip(8 + 33 + 32 + 169 + 160); return m; },
    0x2E: c => { const m = pair('pool-out', c); c.skip(8); m.q = c.u64(); m.q2 = c.u64(); c.skip(2 * 234 + 128); const l = c.u16(); must(l); c.skip(l); c.end(); return m; },
    0x2F: c => { const m = pair('swaps', c); m.n = c.u8(); must(m.n >= 1 && m.n <= 16); return m; },
    0x31: only('pool-fee'),
    0x32: c => { c.skip(32); must(c.u8() <= 1); c.skip(16); const q = c.u64(), lo = c.u64(), hi = c.u64(), q2 = c.u64(), min = c.u64(); must(lo <= q && q <= hi && q2 >= min); c.skip(8); must(c.u8() <= 1); c.skip(4 + 33 * 4 + 32); const l = c.u16(); must(l); c.skip(l + 128); c.end(); return {type: 'swap', q, q2}; },
    0x33: c => { const n = c.u8(); must(n >= 2 && n <= 4); const m = pair('route', c); must(m.asset !== m.other); m.n = n; c.skip(45 + n * 67 + 36 + 98); const l = c.u16(); must(l); c.skip(l + 128); c.end(); return m; },
    0x34: only('farm'), 0x35: only('farm-in'), 0x36: only('farm-out'), 0x3B: only('farm-take'), 0x3E: only('farm-back'),
    0x37: first('trade'), 0x3D: first('trade'), 0x38: only('attest'),
    0x39: c => { c.skip(32); return send('send-bound')(c); },
    0x5B: c => { const asset = c.id(); must(c.u8() >= 1); c.skip(49); const q = c.u64(); c.skip(32); const sats = c.u64(); c.skip(64); const n = c.u8(); must(n === 1 || n === 2); c.skip(n === 2 ? 74 : 33); proof(c); c.end(); return {type: 'bid', asset, q, sats}; },
    0x5C: c => { const asset = c.id(); must(c.u8() >= 1); c.skip(49); const each = c.u64(), max = c.u64(), step = c.u64(), q = c.u64(); must(q > 0n && q <= max && step > 0n && step <= max); return {type: 'bid', asset, q}; },
    0x65: (c, b) => { must(b.length === 161); return {type: 'from-eth', asset: c.id()}; },
    0x66: (c, b) => { must(b.length === 197); return {type: 'lock'}; }, 0x67: (c, b) => { must(b.length === 109); return {type: 'unlock'}; },
    0x68: (c, b) => { must(b.length === 201); return {type: 'eth-call'}; }, 0x69: only('eth-said'),
    0x6C: c => { const asset = c.id(), i = c.u8(), o = c.u8(); must(i >= 1 && i <= 8 && o >= 1 && o <= 3); return {type: 'shield', asset}; },
    0x6D: c => { const asset = c.id(); c.skip(40); const i = c.u8(); must(i === 1 || i === 2); c.skip(32 * i); const o = c.u8(); must(o <= 3); c.skip(89 * o); const x = c.u8(); must(x <= 1 && o + x >= 1); return {type: x ? 'unshield' : 'shielded', asset}; },
    0x6E: only('proof')
  };
  for (const k of [0x43, 0x44, 0x45, 0x46, 0x47]) READ[k] = only('old-lock'); for (const k of [0x60, 0x61, 0x62, 0x63, 0x64]) READ[k] = only('old-bridge');
  // script: the taproot script a transaction opened. input: which of its inputs opened it (Tacit reads the first one, and a shielded move
  // on any). null: not Tacit
  function read(script, input) {
    const b = payloadOf(script); if (!b) return null; const code = b[0], f = READ[code];
    if (input > 0 && code !== 0x6D) return {type: 'misplaced', code, bad: true};
    if (!f) return {type: 'unknown', code, bad: true};
    try { return Object.assign({code}, f(cur(b), b)); } catch (e) { return {type: 'broken', code, bad: true}; }
  }
  const comma = s => { const [a, b] = String(s).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); };
  const nameOf = (id, N) => { const n = N || (a => a); return KNOWN[id] ? n(KNOWN[id]) : id ? n(id.slice(0, 8) + '…') : ''; };
  const shown = (q, d) => { if (!d) return comma(q); const s = String(q).padStart(d + 1, '0'); return comma((s.slice(0, -d) + '.' + s.slice(-d)).replace(/\.?0+$/, '')); };
  // an amount written openly, in whole tokens when its decimals are known, else in the smallest units
  function amount(q, id, dec, tick, N) { const n = N || (a => a); return dec != null ? shown(q, dec) + ' ' + n(tick || nameOf(id)) : KNOWN[id] ? shown(q, 8) + ' ' + n(KNOWN[id]) : comma(q) + ' × ' + nameOf(id, n); }
  // [label, words]
  function say(m, keep) {
    if (!m) return []; const N = keep || (a => a), R = [], add = (k, v) => R.push([k, v]), T = i => nameOf(i, N), A = (q, i) => amount(q, i, null, null, N), hid = () => add('how many', 'hidden, on purpose: Tacit never writes it in the open');
    const t = m.type, one = v => add('Tacit', v);
    if (t === 'unknown') one('a Tacit message of a kind this reader does not know (number ' + m.code + ')');
    else if (m.bad) one('a Tacit message that is not in the shape Tacit reads, so it does nothing');
    else if (t === 'make') { one('makes a new token: ' + N(m.tick)); add('how many', 'hidden in this message'); add('decimals', String(m.dec)); add('more later', m.more ? 'yes: its maker can make more' : 'no: what it makes now is all there will be'); }
    else if (t === 'open') { one('opens a new token anyone can mint: ' + N(m.tick)); add('most there can be', shown(m.max, m.dec)); add('each mint', shown(m.lim, m.dec)); if (m.from) add('from block', comma(m.from)); if (m.until) add('until block', comma(m.until)); }
    else if (t === 'send') { one('sends ' + T(m.asset)); hid(); }
    else if (t === 'send-bound') { one('sends ' + T(m.asset) + ', in a way that can be spent on Ethereum too'); hid(); }
    else if (t === 'more') { one('makes more ' + T(m.asset)); hid(); }
    else if (t === 'burn') one('destroys ' + A(m.q, m.asset));
    else if (t === 'mint') one('mints ' + A(m.q, m.asset));
    else if (t === 'trade') { one('trades ' + T(m.asset) + ' for bitcoin'); hid(); }
    else if (t === 'bid') { one('sells ' + A(m.q, m.asset) + ' to a buyer who had already signed'); if (m.sats != null) add('price', comma(m.sats) + ' sats'); }
    else if (t === 'drop') { one('puts aside ' + (m.tick ? amount(m.max, m.asset, m.dec, m.tick, N) : A(m.max, m.asset)) + ' for people to claim'); add('each claim', m.tick ? shown(m.lim, m.dec) : KNOWN[m.asset] ? shown(m.lim, 8) : comma(m.lim) + ' units'); }
    else if (t === 'drop-back') one('takes back ' + A(m.q, m.asset) + ' nobody claimed'); else if (t === 'claim') one('claims ' + A(m.q, m.asset) + ' that was put aside');
    else if (t === 'to-eth') { one('sends ' + T(m.asset) + ' over to Ethereum'); hid(); } else if (t === 'from-eth') { one('brings ' + T(m.asset) + ' over from Ethereum'); hid(); }
    else if (t === 'pool-open') one('opens a trading pool with ' + A(m.q, m.asset) + ' and ' + A(m.q2, m.other));
    else if (t === 'pool-add') one('adds ' + A(m.q, m.asset) + ' and ' + A(m.q2, m.other) + ' to a trading pool');
    else if (t === 'pool-out') one('takes ' + A(m.q, m.asset) + ' and ' + A(m.q2, m.other) + ' out of a trading pool');
    else if (t === 'swaps') one('settles ' + (m.n === 1 ? '1 swap' : m.n + ' swaps') + ' between ' + T(m.asset) + ' and ' + T(m.other));
    else if (t === 'swap') { one('swaps one token for another in a trading pool'); add('puts in', comma(m.q) + ' units'); add('gets out', comma(m.q2) + ' units'); }
    else if (t === 'route') { one('swaps ' + T(m.asset) + ' for ' + T(m.other) + ' through ' + m.n + ' trading pools'); hid(); }
    else if (t === 'shield') { one('moves ' + T(m.asset) + ' into the shielded pool, where its owner is hidden too'); hid(); }
    else if (t === 'shielded') { one('moves ' + T(m.asset) + ' inside the shielded pool: who and how many are both hidden'); }
    else if (t === 'unshield') { one('takes ' + T(m.asset) + ' out of the shielded pool'); hid(); }
    else if (t === 'mixer in') one('puts ' + T(m.asset) + ' into Tacit’s old mixer'); else if (t === 'mixer out') one('takes a token out of Tacit’s old mixer');
    else one({'pool-fee': 'collects the fees a trading pool has earned', farm: 'opens a farm that pays people for keeping coins in a trading pool', 'farm-in': 'puts pool shares into a farm', 'farm-out': 'takes pool shares out of a farm', 'farm-take': 'collects what a farm has paid', 'farm-back': 'takes back what a farm did not pay out',
      attest: 'a token’s maker says what backs it', lock: 'locks bitcoin to back cBTC', unlock: 'unlocks the bitcoin behind some cBTC', 'eth-call': 'signs an instruction for Ethereum', 'eth-said': 'carries a message from Ethereum', proof: 'carries the proof for other shielded moves', 'old-lock': 'an old way of locking bitcoin, no longer used for new ones', 'old-bridge': 'an old way over to Ethereum, no longer used for new ones'}[t]);
    // (a token its message does not name: its id, so it can be looked up; and an amount of one is in its smallest units)
    if (!m.bad) { const U = [m.asset, m.other].filter(i => i && !KNOWN[i]); if (!m.tick || t === 'drop') for (const i of U) add('token id', N(i)); if ((U.length && m.q != null) || t === 'swap') add('counted in', 'the token’s smallest units'); }
    return R;
  }
  const SHORT = {make: 'new token', open: 'new token', send: 'sent', 'send-bound': 'sent', more: 'more made', trade: 'traded', 'to-eth': 'to Ethereum', 'from-eth': 'from Ethereum', 'pool-open': 'new pool', 'pool-add': 'pool', 'pool-out': 'pool', swaps: 'swapped', swap: 'swap', route: 'swapped', shield: 'shielded', shielded: 'shielded', unshield: 'unshielded', 'mixer in': 'mixer', 'mixer out': 'mixer',
    'pool-fee': 'pool fees', farm: 'new farm', 'farm-in': 'farm', 'farm-out': 'farm', 'farm-take': 'farm', 'farm-back': 'farm', attest: 'statement', lock: 'bitcoin locked', unlock: 'bitcoin unlocked', 'eth-call': 'to Ethereum', 'eth-said': 'from Ethereum', proof: 'proof', 'old-lock': 'bitcoin locked', 'old-bridge': 'Ethereum'};
  // the box: a: the token (or Tacit), b: what happens to it
  function word(m) {
    if (!m) return {a: '', b: ''}; if (m.bad) return {a: '', b: m.type === 'unknown' ? 'unknown kind' : 'not counted'};
    const a = m.tick || (m.asset ? KNOWN[m.asset] || m.asset.slice(0, 8) : ''), q = m.type === 'drop' ? m.max : m.q, d = m.tick ? m.dec : KNOWN[m.asset] ? 8 : null;
    const B = {burn: ' destroyed', mint: ' minted', bid: ' sold', drop: ' to claim', 'drop-back': ' taken back', claim: ' claimed'}[m.type]; if (!a) return {a: SHORT[m.type], b: ''}; return {a, b: B ? (d != null ? shown(q, d) : comma(q) + ' units') + B : SHORT[m.type]};
  }
  const NOTE = 'what it asks for, from its own bytes. Whether Tacit counted it is not in the block';
  return {VERSION, NOTE, KNOWN, payloadOf, read, say, word, nameOf, amount};
});
