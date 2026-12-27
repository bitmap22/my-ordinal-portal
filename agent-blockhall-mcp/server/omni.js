/* Omni Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads what an Omni message in a Bitcoin transaction asks for, from the transaction's own bytes: who gets how much of which token,
   what is offered, made, granted, taken back or frozen. Omni (first called Mastercoin, 2013) is where USDT began.
   The shapes and start blocks are the ones Omni's own open code reads (github.com/OmniLayer/omnicore, MIT licence); nothing is copied from it.
   Omni has hidden its messages in three ways:
     A  inside made-up addresses (2013), beside a payment to Omni's marker address (the Exodus address);
     B  inside made-up keys of multisig outputs, scrambled with the sender's address, beside the same marker;
     C  in an OP_RETURN that starts with "omni" (from block 395,000).
   What it says is what a message ASKS for. Whether Omni counted it (enough to send, the right owner) is for Omni's ledger, which is
   worked out from every message since 2013 and is not in any one block. It never guesses:
     - a token is known by its number. Only a few well-known ones are named here, and only their amounts are shown in whole ones;
     - the sender is worked out from what unlocks the coins it spends; when that can't be done, it is left out.
   It fetches nothing. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.OmniRead = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.1';
  const AT = {first: 249498, buyEnd: 255365, p2sh: 322000, opReturn: 395000};
  const EXO = '946cb2e08075bcbaf157e47bcb67eb2b2339d242', EXODUS = '1EXoDusjGwvnjZUyKkxZ4UHEf77z6A5S4P';
  // the tokens named here: [name, splits into hundred-millionths]. 1 and 2 are set in Omni's own code; the others by the message that made them
  const NAMES = {1: ['OMNI', true], 2: ['Test OMNI', true], 3: ['MaidSafeCoin', false], 31: ['USDT', true]};
  // kinds of message: number: [our name for it, bytes it needs, the block Omni reads it from, its versions]
  const KINDS = {0: ['send', 16, 249498, 1], 3: ['owners', 16, 342650, 2], 4: ['all', 5, 395000, 1], 5: ['send-unique', 24, 0, 1], 20: ['offer', 33, 290630, 2], 22: ['accept', 16, 290630, 1],
    25: ['trade', 28, 400000, 1], 26: ['cancel-price', 28, 400000, 1], 27: ['cancel-pair', 12, 400000, 1], 28: ['cancel-all', 5, 400000, 1], 50: ['make-fixed', 25, 297110, 1], 51: ['make-sale', 39, 297110, 2], 53: ['close-sale', 8, 297110, 1],
    54: ['make-managed', 17, 323230, 1], 55: ['grant', 16, 323230, 1], 56: ['revoke', 16, 323230, 1], 70: ['issuer', 8, 323230, 1], 71: ['freeze-on', 8, 323230, 1], 72: ['freeze-off', 8, 323230, 1], 73: ['delegate', 8, 0, 1], 74: ['undelegate', 8, 0, 1],
    185: ['freeze', 37, 323230, 1], 186: ['unfreeze', 37, 323230, 1], 200: ['data', 4, 0, 1], 201: ['unique-data', 25, 0, 1], 65533: ['feature-off', 6, 0, 0], 65534: ['feature-on', 14, 0, 0], 65535: ['alert', 11, 0, 0]};
  const U8 = new TextDecoder('utf-8');
  const cat = L => { const o = new Uint8Array(L.reduce((n, b) => n + b.length, 0)); let p = 0; for (const b of L) { o.set(b, p); p += b.length; } return o; };
  const hex = b => { let s = ''; for (let i = 0; i < b.length; i++) s += (b[i] < 16 ? '0' : '') + b[i].toString(16); return s; };
  const big = (b, p, n) => { let v = 0n; for (let i = 0; i < n; i++) v = v << 8n | BigInt(b[p + i]); return v; }, num = (b, p, n) => Number(big(b, p, n));
  const ascii = s => Uint8Array.from(s, c => c.charCodeAt(0));

  // SHA-256 and RIPEMD-160: an address is made with both, and Omni scrambles with the first
  const K = new Uint32Array(64); (function () { let n = 0; for (let c = 2; n < 64; c++) { let p = true; for (let d = 2; d * d <= c; d++) if (c % d === 0) { p = false; break; } if (p) K[n++] = (Math.cbrt(c) % 1) * 4294967296; } })();
  function sha256(m) {
    const l = m.length, n = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(n), w = new Uint32Array(64), dv = new DataView(b.buffer), H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    b.set(m); b[l] = 0x80; dv.setUint32(n - 4, l << 3);
    const R = (x, r) => x >>> r | x << (32 - r);
    for (let o = 0; o < n; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) w[i] = w[i - 16] + (R(w[i - 15], 7) ^ R(w[i - 15], 18) ^ w[i - 15] >>> 3) + w[i - 7] + (R(w[i - 2], 17) ^ R(w[i - 2], 19) ^ w[i - 2] >>> 10);
      let [a, c, d, e, f, g, h, j] = H;
      for (let i = 0; i < 64; i++) { const t1 = (j + (R(f, 6) ^ R(f, 11) ^ R(f, 25)) + (f & g ^ ~f & h) + K[i] + w[i]) >>> 0, t2 = ((R(a, 2) ^ R(a, 13) ^ R(a, 22)) + (a & c ^ a & d ^ c & d)) >>> 0; j = h; h = g; g = f; f = (e + t1) >>> 0; e = d; d = c; c = a; a = (t1 + t2) >>> 0; }
      [a, c, d, e, f, g, h, j].forEach((v, i) => { H[i] = (H[i] + v) >>> 0; });
    }
    const out = new Uint8Array(32), ov = new DataView(out.buffer); H.forEach((v, i) => ov.setUint32(i * 4, v)); return out;
  }
  const RL = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13],
    RR = [5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11],
    SL = [11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6],
    SR = [8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11],
    KL = [0, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e], KR = [0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0];
  function ripemd160(m) {
    const l = m.length, n = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(n), dv = new DataView(b.buffer), H = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
    b.set(m); b[l] = 0x80; dv.setUint32(n - 8, l << 3, true);
    const rot = (x, r) => x << r | x >>> (32 - r), F = (j, x, y, z) => j === 0 ? x ^ y ^ z : j === 1 ? x & y | ~x & z : j === 2 ? (x | ~y) ^ z : j === 3 ? x & z | y & ~z : x ^ (y | ~z);
    for (let o = 0; o < n; o += 64) {
      let A = H.slice(), B = H.slice();
      for (let i = 0; i < 80; i++) { const j = i / 16 | 0; for (const [V, r, s, k, f] of [[A, RL, SL, KL, j], [B, RR, SR, KR, 4 - j]]) { const t = rot(V[0] + F(f, V[1], V[2], V[3]) + dv.getUint32(o + r[i] * 4, true) + k[j] | 0, s[i]) + V[4] | 0; V[0] = V[4]; V[4] = V[3]; V[3] = rot(V[2], 10); V[2] = V[1]; V[1] = t; } }
      const t = H[1] + A[2] + B[3] | 0; H[1] = H[2] + A[3] + B[4] | 0; H[2] = H[3] + A[4] + B[0] | 0; H[3] = H[4] + A[0] + B[1] | 0; H[4] = H[0] + A[1] + B[2] | 0; H[0] = t;
    }
    const out = new Uint8Array(20), ov = new DataView(out.buffer); H.forEach((v, i) => ov.setInt32(i * 4, v, true)); return out;
  }
  const hash160 = b => ripemd160(sha256(b));
  const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function base58(v0, h) { const b = cat([Uint8Array.of(v0), h]), u = cat([b, sha256(sha256(b)).subarray(0, 4)]); let v = big(u, 0, u.length), s = ''; while (v > 0n) { s = B58[Number(v % 58n)] + s; v /= 58n; } for (let i = 0; i < u.length && !u[i]; i++) s = '1' + s; return s; }

  function readTx(X) {
    let p = 4; const need = n => { if (!(p + n <= X.length)) throw new Error('cut short'); };
    const vi = () => { need(1); const f = X[p++]; if (f < 253) return f; const n = f === 253 ? 2 : f === 254 ? 4 : 8; need(n); let v = 0; for (let i = 0; i < n; i++) v += X[p++] * 2 ** (8 * i); return v; };
    if (X[4] === 0 && X[5] === 1) p = 6;
    const nin = vi(), ins = []; for (let i = 0; i < nin; i++) { need(36); p += 36; const l = vi(); need(l + 4); ins.push(X.subarray(p, p + l)); p += l + 4; }
    const nout = vi(), outs = []; for (let i = 0; i < nout; i++) { need(8); let v = 0; for (let k = 7; k >= 0; k--) v = v * 256 + X[p + k]; p += 8; const l = vi(); need(l); outs.push({v, s: X.subarray(p, p + l)}); p += l; }
    return {ins, outs};
  }
  // the pushes of a script; null when one runs off its end
  function pushes(b, p) {
    const o = [];
    while (p < b.length) { const c = b[p++]; let l = -1;
      if (c <= 75) l = c; else if (c === 76) l = b[p++]; else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) { l = b[p] + b[p + 1] * 256 + b[p + 2] * 65536 + b[p + 3] * 16777216; p += 4; }
      if (l >= 0) { if (!(p + l <= b.length)) return null; o.push(b.subarray(p, p + l)); p += l; } }
    return o;
  }
  const isPkh = s => s.length === 25 && s[0] === 0x76 && s[1] === 0xa9 && s[2] === 20 && s[23] === 0x88 && s[24] === 0xac, isSh = s => s.length === 23 && s[0] === 0xa9 && s[1] === 20 && s[22] === 0x87;
  const isMs = s => s.length >= 37 && s[s.length - 1] === 0xae && s[0] >= 0x51 && s[0] <= 0x60 && s[s.length - 2] >= 0x51 && s[s.length - 2] <= 0x60;
  const isOmni = b => b && b.length >= 4 && b[0] === 0x6f && b[1] === 0x6d && b[2] === 0x6e && b[3] === 0x69;
  // whose coins an input spends, from what unlocks them: a key (its hash is the address), or a script (its hash is)
  function spender(sig) {
    if (!sig.length) return null;   // (a SegWit coin: Omni does not take these as senders)
    const P = pushes(sig, 0); if (!P || !P.length) return null; const k = P[P.length - 1];
    if (P.length === 2 && P[0].length >= 60 && P[0].length <= 73 && (k.length === 33 && (k[0] === 2 || k[0] === 3) || k.length === 65 && k[0] === 4)) return base58(0, hash160(k));
    return k.length > 1 ? base58(5, hash160(k)) : null;
  }

  // a message's own words: five texts, each ended by a zero byte, and where they end
  function texts(b, p, n) { const T = []; for (let i = 0; i < n; i++) { let e = p; while (e < b.length && b[e]) e++; if (e >= b.length) return null; T.push(U8.decode(b.subarray(p, Math.min(e, p + 255)))); p = e + 1; } return {T, p}; }
  const tok = (id, q) => ({id, q: q.toString()});
  // the message itself, once it is found and unscrambled
  function decode(b, h, to) {
    if (b.length < 4) return {type: 'unread', bad: true};
    const ver = num(b, 0, 2), id = num(b, 2, 2), k = KINDS[id];
    if (!k || (k[3] ? ver >= k[3] : ver !== 65535)) return {type: 'unknown', id, version: ver};
    if (h < k[2]) return {type: 'too early', id, from: k[2]};
    const m = {type: k[0]}, bad = {type: k[0], bad: true}, t4 = () => num(b, 4, 4);
    if (b.length < k[1] || id === 20 && ver && b.length < 34 || id === 3 && ver && b.length < 20) return bad;
    switch (k[0]) {
      case 'send': case 'grant': m.what = tok(t4(), big(b, 8, 8)); if (to) m.to = to; break;
      case 'owners': m.what = tok(t4(), big(b, 8, 8)); if (ver) m.holders = num(b, 16, 4); break;
      case 'all': m.test = b[4] === 2; if (to) m.to = to; break;
      case 'send-unique': m.token = t4(); m.from = big(b, 8, 8).toString(); m.until = big(b, 16, 8).toString(); if (to) m.to = to; break;
      case 'offer': m.what = tok(t4(), big(b, 8, 8)); m.wants = big(b, 16, 8).toString(); m.blocks = b[24]; m.minFee = big(b, 25, 8).toString(); m.act = ver ? ({1: 'new', 2: 'change', 3: 'cancel'})[b[33]] || 'unknown' : m.what.q === '0' ? 'cancel' : 'offer'; break;
      case 'accept': m.what = tok(t4(), big(b, 8, 8)); if (to) m.to = to; break;
      case 'trade': case 'cancel-price': m.what = tok(t4(), big(b, 8, 8)); m.get = tok(num(b, 16, 4), big(b, 20, 8)); break;
      case 'cancel-pair': m.token = t4(); m.other = num(b, 8, 4); break;
      case 'cancel-all': m.test = b[4] === 2; break;
      case 'make-fixed': case 'make-sale': case 'make-managed': {
        const S = texts(b, 11, 5); if (!S) return bad; const pt = num(b, 5, 2); let p = S.p;
        m.test = b[4] === 2; m.splits = pt === 2 || pt === 66 || pt === 130; m.unique = pt === 5; m.name = S.T[2]; m.kind = [S.T[0], S.T[1]].filter(Boolean).join(' · '); m.site = S.T[3]; m.text = S.T[4];
        if (k[0] === 'make-fixed') { if (b.length < p + 8) return bad; m.makes = big(b, p, 8).toString(); }
        if (k[0] === 'make-sale') { if (b.length < p + 22) return bad; m.wants = num(b, p, 4); m.each = big(b, p + 4, 8).toString(); m.ends = num(b, p + 12, 8); m.early = b[p + 20]; m.keeps = b[p + 21]; }
        break; }
      case 'revoke': m.what = tok(t4(), big(b, 8, 8)); break;
      case 'issuer': case 'delegate': case 'undelegate': m.token = t4(); if (to) m.to = to; break;
      case 'close-sale': case 'freeze-on': case 'freeze-off': m.token = t4(); break;
      case 'freeze': case 'unfreeze': { m.token = t4(); const v = b[16]; if (v !== 0 && v !== 5) return bad; m.to = base58(v, b.subarray(17, 37)); break; }
      case 'unique-data': m.token = t4(); break;
      case 'data': m.bytes = b.length - 4; break;
    }
    return m;
  }

  // finds the message in a transaction (whole, as the chain holds it) of block h. null: no Omni message
  function read(X, h) {
    if (h < AT.first) return null;
    let T; try { T = readTx(X); } catch (e) { return null; }
    const O = T.outs, sh = h >= AT.p2sh, exo = O.filter(o => isPkh(o.s) && hex(o.s.subarray(3, 23)) === EXO), data = [];
    if (h >= AT.opReturn) for (const o of O) if (o.s[0] === 0x6a) { const P = pushes(o.s, 1); if (P && P.length && isOmni(P[0])) { P[0] = P[0].subarray(4); data.push(...P); } }
    if (!exo.length && !data.length) return null;
    // the addresses it pays that could be the one meant (Omni takes ordinary and script addresses only, never its own marker)
    const pays = O.filter(o => isPkh(o.s) && hex(o.s.subarray(3, 23)) !== EXO || sh && isSh(o.s)).map(o => { const k = isPkh(o.s); return {v: o.v, h: k ? o.s.subarray(3, 23) : o.s.subarray(2, 22), a: k ? base58(0, o.s.subarray(3, 23)) : base58(5, o.s.subarray(2, 22))}; });
    // who it is for: the only address paid; or, of several, the last one, leaving out the first that is the sender's own (its change)
    const ref = from => { if (pays.length < 2) return pays.length ? pays[0].a : from; let cut = false, r = null; for (const p of pays) if (p.a === from && !cut) cut = true; else r = p.a; return r; };
    const fin = (m, from, how) => { m.how = how; if (from) m.sender = from; return m; };
    if (data.length) { const from = spender(T.ins[0]); return fin(decode(cat(data).subarray(0, 255 * 31), h, from || pays.length < 2 ? ref(from) : null), from, 'C'); }
    const who = [...new Set(T.ins.map(spender).filter(Boolean))];
    const ms = O.filter(o => isMs(o.s));
    if (ms.length) {
      const keys = ms.flatMap(o => (pushes(o.s, 1) || []).slice(1)).slice(0, 255);
      for (const from of who) {   // (the scrambling is by the sender's address, so the right one shows itself: the first piece is numbered 1 and holds a kind of message Omni has)
        let s = from; const parts = []; for (const k of keys) { const x = sha256(ascii(s)); s = hex(x).toUpperCase(); const d = new Uint8Array(31); for (let i = 0; i < 31; i++) d[i] = (k[i + 1] || 0) ^ x[i]; if (!parts.length && (d[0] !== 1 || d[1] && d[1] !== 255 || !KINDS[d[3] << 8 | d[4]])) break; parts.push(d.subarray(1)); }
        if (parts.length) return fin(decode(cat(parts), h, ref(from)), from, 'B');
      }
      return fin({type: 'unread'}, null, 'B');
    }
    // the oldest way: one made-up address whose bytes are a number, then the message; the address meant carries the next number
    const D = pays.filter(p => /^00000000000000(01|02)$/.test(hex(p.h.subarray(1, 9))));
    if (D.length === 1) {
      const d = D[0], rest = pays.filter(p => p.a !== d.a); let r = rest.filter(p => p.h[0] === (d.h[0] + 1 & 255));
      if (r.length !== 1) r = rest.filter(p => p.v === d.v && exo.some(e => e.v === d.v));
      if (r.length === 1) return fin(decode(d.h.subarray(1), h, r[0].a), who.length === 1 ? who[0] : null, 'A');
    }
    const paid = exo.reduce((n, o) => n + o.v, 0);
    return fin({type: h <= AT.buyEnd ? 'founding' : 'mark', pays: paid}, who.length === 1 ? who[0] : null, 'A');
  }

  /* ---- in words ---- */
  const comma = s => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const whole = q => { const s = String(q).padStart(9, '0'), f = s.slice(-8).replace(/0+$/, ''); return comma(s.slice(0, -8)) + (f ? '.' + f : ''); };
  const nameOf = id => NAMES[id] ? NAMES[id][0] : 'token #' + id;
  const known = id => !!NAMES[id];
  const howMany = a => known(a.id) ? NAMES[a.id][1] ? whole(a.q) : comma(a.q) : comma(a.q) + (a.q === '1' ? ' unit' : ' units');
  const amount = a => howMany(a) + (known(a.id) ? ' ' : ' of ') + nameOf(a.id);
  const btc = q => whole(q) + ' BTC';
  const sh = q => { const n = Number(q); return n >= 1e9 ? (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B' : n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : null; };
  const brief = a => { const v = known(a.id) && NAMES[a.id][1] ? whole(a.q) : comma(a.q), n = v.replace(/,/g, ''); return sh(n) || (v.length > 11 ? comma(Math.floor(Number(n))) : v); };
  const VERB = {send: 'sent', owners: 'to all holders', grant: 'made', revoke: 'destroyed', offer: 'for sale', accept: 'buying', trade: 'offered', 'cancel-price': 'offer cancelled'};
  // two short lines for a box: what it is about, and what it does
  function word(m) {
    if (!m) return {a: '', b: ''};
    if (m.bad || m.type === 'unread' || m.type === 'unknown' || m.type === 'too early') return {a: '', b: 'not counted'};
    if (m.type === 'founding') return {a: 'MASTERCOIN', b: 'founding sale'}; if (m.type === 'mark') return {a: '', b: 'marker payment'};
    if (m.what) return {a: nameOf(m.what.id).replace('token ', ''), b: (m.act === 'cancel' ? '' : brief(m.what) + ' ') + (m.act === 'cancel' ? 'sale cancelled' : VERB[m.type])};
    if (/^make-/.test(m.type)) return {a: (m.name || 'NEW TOKEN').slice(0, 24), b: m.type === 'make-sale' ? 'new token, on sale' : 'new token'};
    const b = {all: 'everything sent', 'send-unique': 'sent', 'cancel-pair': 'offers cancelled', 'cancel-all': 'offers cancelled', 'close-sale': 'sale closed', issuer: 'new owner', 'freeze-on': 'freezing on', 'freeze-off': 'freezing off', delegate: 'helper added', undelegate: 'helper removed', freeze: 'address frozen', unfreeze: 'address unfrozen', data: 'data', 'unique-data': 'data', 'feature-on': 'new rule on', 'feature-off': 'rule off', alert: 'alert'}[m.type] || '';
    return {a: m.token != null ? nameOf(m.token).replace('token ', '') : '', b};
  }
  // [label, words, {raw: true} when they are someone's own words]. short(address) shortens an address; keep(name) marks a name, so a page in another language leaves it as it is
  function say(m, short, keep) {
    const S = short || (a => a), N = keep || (a => a), nm = id => known(id) ? N(nameOf(id)) : nameOf(id), A = a => howMany(a) + (known(a.id) ? ' ' : ' of ') + nm(a.id), R = [], add = (k, v, raw) => R.push(raw ? [k, v, {raw: true}] : [k, v]), what = v => add('omni', v);
    const text = (k, t) => { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t) add(k, t.length > 300 ? t.slice(0, 299) + '\u2026' : t, true); };
    if (!m) return R;
    const ms = [m.what, m.get].filter(Boolean);
    if (m.type === 'unread') { what('an Omni message that this transaction\u2019s own bytes do not explain on their own'); return R; }
    if (m.type === 'unknown') { what('an Omni message of a kind Omni does not know (number ' + comma(m.id) + ')'); return R; }
    if (m.type === 'too early') { what('an Omni message sent before Omni took its kind (from block ' + comma(m.from) + '), so it does nothing'); return R; }
    if (m.bad) { what('an Omni message that is not in the shape Omni reads, so it does nothing'); return R; }
    switch (m.type) {
      case 'founding': what('pays ' + btc(m.pays) + ' to the Exodus address: the August 2013 sale that made the first Mastercoins (now called OMNI)'); break;
      case 'mark': what('pays ' + btc(m.pays) + ' to Omni\u2019s marker address with no message Omni can read: this is how a token bought for bitcoin was paid for. Whether it paid for one is for Omni\u2019s ledger'); break;
      case 'send': what('sends ' + A(m.what)); break;
      case 'owners': what('shares out ' + A(m.what) + ' between everyone who holds ' + (m.holders != null ? nm(m.holders) : 'that token')); break;
      case 'all': what('sends every token its address holds'); break;
      case 'send-unique': what('sends one-of-a-kind pieces ' + comma(m.from) + ' to ' + comma(m.until) + ' of ' + nm(m.token)); break;
      case 'offer': if (m.act === 'cancel') what('takes its ' + nm(m.what.id) + ' off sale'); else { what((m.act === 'change' ? 'changes its sale: ' : 'puts up for sale ') + A(m.what)); add('price', btc(m.wants)); add('time to pay', comma(m.blocks) + (m.blocks === 1 ? ' block' : ' blocks')); } break;
      case 'accept': what('agrees to buy ' + A(m.what) + ' for bitcoin'); break;
      case 'trade': what('offers ' + A(m.what) + ' for ' + A(m.get)); break;
      case 'cancel-price': what('cancels its offers of ' + nm(m.what.id) + ' for ' + nm(m.get.id) + ' at one price'); break;
      case 'cancel-pair': what('cancels all its offers of ' + nm(m.token) + ' for ' + nm(m.other)); break;
      case 'cancel-all': what('cancels all its offers'); break;
      case 'make-fixed': what('makes a new token, with a supply that never changes'); add('supply', m.splits ? whole(m.makes) : comma(m.makes)); break;
      case 'make-sale': what('makes a new token and sells it to anyone who sends ' + nm(m.wants)); if (m.ends > 0 && m.ends < 4e9) add('sale ends', new Date(m.ends * 1000).toISOString().slice(0, 10)); break;
      case 'make-managed': what('makes a new token whose maker can add more or destroy some later'); break;
      case 'close-sale': what('closes the sale of ' + nm(m.token)); break;
      case 'grant': what('makes ' + (known(m.what.id) ? A(m.what) + ' more' : A(m.what) + ', new ones')); break;
      case 'revoke': what('destroys ' + A(m.what) + ' for good'); break;
      case 'issuer': what('hands ' + nm(m.token) + ' to a new owner'); break;
      case 'freeze-on': what('lets the owner of ' + nm(m.token) + ' freeze addresses'); break;
      case 'freeze-off': what('ends freezing for ' + nm(m.token)); break;
      case 'delegate': what('lets another address make more ' + nm(m.token)); break;
      case 'undelegate': what('stops another address making ' + nm(m.token)); break;
      case 'freeze': what('freezes ' + (known(m.token) ? 'the ' : '') + nm(m.token) + ' at an address, so it can\u2019t be moved'); break;
      case 'unfreeze': what('unfreezes ' + (known(m.token) ? 'the ' : '') + nm(m.token) + ' at an address'); break;
      case 'data': what('carries ' + comma(m.bytes) + ' bytes of someone\u2019s own data'); break;
      case 'unique-data': what('writes data on one-of-a-kind pieces of ' + nm(m.token)); break;
      case 'feature-on': what('asks for a new Omni rule to be turned on: it counts only when Omni\u2019s own team sends it'); break;
      case 'feature-off': what('asks for an Omni rule to be turned off: it counts only when Omni\u2019s own team sends it'); break;
      case 'alert': what('a warning to everyone running Omni\u2019s software: it counts only when Omni\u2019s own team sends it'); break;
    }
    if (m.name != null) { text('its name', m.name); text('it is for', m.kind); text('its website', m.site); text('description', m.text); if (m.unique) add('it splits', 'no: each piece is one of a kind'); else add('it splits', m.splits ? 'yes, down to hundred-millionths' : 'no, whole ones only'); }
    if (m.test) add('', 'on Omni\u2019s test side: test tokens, not real ones');
    if (m.sender) add('from', S(m.sender)); if (m.to) add('to', S(m.to));
    if (ms.some(a => !known(a.id) && a.q !== '0' && m.act !== 'cancel' && m.type !== 'cancel-price')) add('units', 'whether those are whole ones or hundred-millionths was set when the token was made: this message does not say which');
    return R;
  }
  const NOTE = 'what it asks for, from its own bytes. Whether Omni counted it is not in the block';
  return {VERSION, NOTE, START: AT.first, OP_RETURN: AT.opReturn, EXODUS, read, decode, word, say, amount, nameOf, base58, hash160, sha256};
});
