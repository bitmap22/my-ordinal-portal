/* Counterparty Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads what a Counterparty message in a Bitcoin transaction asks for, from the transaction's own bytes: who sends how much of what,
   what an offer gives and wants, what a dispenser sells and for how much, what is made, locked, handed over or destroyed.
   Counterparty (January 2014) keeps its messages inside ordinary Bitcoin transactions. The shapes read here are the ones Counterparty's
   own open code reads (github.com/CounterpartyXCP/counterparty-core, MIT licence), with its own start blocks; nothing is copied from it.
   What it says is what a message ASKS for. Whether Counterparty counted it (enough to send, the right owner, in time) is for
   Counterparty's ledger, which is worked out from every message since 2014 and is not in any one block. It never guesses:
     - an amount is shown in whole ones only where the bytes settle it (BTC and XCP always split into hundred-millionths; a message that
       makes an asset says whether it splits). Anywhere else it is a count of the asset's own units, and says so;
     - a payment to a dispenser with no message, and a coin moved with assets tied to it, look like ordinary payments: only the ledger knows.
   The same file is for the portal's pages and the free Agent Blockhall MCP tool. It fetches nothing. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.CParty = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.0';
  // Counterparty's own start blocks (its protocol_changes.json)
  const AT = {first: 278310, burnEnd: 283810, inHash: 293000, dividend2: 288151, issue2: 283272, scrambled: 333500, p2sh: 423888, castText: 423888, subassets: 467417, short: 489956, segwit: 557236, p2shData: 585538,
    reset: 753500, plainText: 745825, issue4: 819300, taproot: 902000, forever: 952800, multiTaproot: 971700, ordMap: 971700};
  const L1 = new TextDecoder('latin1'), U8 = new TextDecoder('utf-8', {fatal: true}), PRE = 'CNTRPRTY';
  const cat = L => { const o = new Uint8Array(L.reduce((n, b) => n + b.length, 0)); let p = 0; for (const b of L) { o.set(b, p); p += b.length; } return o; };
  const hex = b => { let s = ''; for (let i = 0; i < b.length; i++) s += (b[i] < 16 ? '0' : '') + b[i].toString(16); return s; };
  const big = (b, p, n) => { let v = 0n; for (let i = 0; i < n; i++) v = v << 8n | BigInt(b[p + i]); return v; };
  const starts = (b, at, w) => { if (b.length < at + w.length) return false; for (let i = 0; i < w.length; i++) if (b[at + i] !== w.charCodeAt(i)) return false; return true; };

  // SHA-256 (only for an address's check letters)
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
  const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function base58(b) { const u = cat([b, sha256(sha256(b)).subarray(0, 4)]); let v = big(u, 0, u.length), s = ''; while (v > 0n) { s = B58[Number(v % 58n)] + s; v /= 58n; } for (let i = 0; i < u.length && !u[i]; i++) s = '1' + s; return s; }
  const B32 = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function segwitAddr(ver, prog) {
    const v5 = [ver]; let acc = 0, bits = 0; for (const x of prog) { acc = (acc << 8 | x) & 0xfff; bits += 8; while (bits >= 5) { bits -= 5; v5.push(acc >> bits & 31); } } if (bits) v5.push(acc << (5 - bits) & 31);
    const pm = L => { let c = 1; for (const v of L) { const t = c >>> 25; c = (c & 0x1ffffff) << 5 ^ v; [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((g, i) => { if (t >> i & 1) c ^= g; }); } return c >>> 0; };
    const ck = (pm([3, 3, 0, 2, 3, ...v5, 0, 0, 0, 0, 0, 0]) ^ (ver ? 0x2bc830a3 : 1)) >>> 0; let s = 'bc1'; for (const v of v5) s += B32[v]; for (let i = 0; i < 6; i++) s += B32[ck >>> 5 * (5 - i) & 31]; return s;
  }
  // a lock as the address people know, or null when it has none
  function addrOf(s) {
    if (s.length === 25 && s[0] === 0x76 && s[1] === 0xa9 && s[2] === 20 && s[23] === 0x88 && s[24] === 0xac) return base58(cat([Uint8Array.of(0), s.subarray(3, 23)]));
    if (s.length === 23 && s[0] === 0xa9 && s[1] === 20 && s[22] === 0x87) return base58(cat([Uint8Array.of(5), s.subarray(2, 22)]));
    if (s.length >= 4 && s.length <= 42 && s[1] === s.length - 2 && (s[0] === 0 && (s.length === 22 || s.length === 34) || s[0] >= 0x51 && s[0] <= 0x60)) return segwitAddr(s[0] ? s[0] - 0x50 : 0, s.subarray(2));
    return null;
  }
  // an address packed inside a message: since taproot 1 (a key's hash), 2 (a script's hash) or 3 (a SegWit version and its program);
  // before, 21 bytes: the address's own first byte and hash, or 0x80 and up for a SegWit one
  function addrIn(b, h) {
    if (h >= AT.taproot) {
      if (b.length === 21 && b[0] === 1) return base58(cat([Uint8Array.of(0), b.subarray(1)]));
      if (b.length === 21 && b[0] === 2) return base58(cat([Uint8Array.of(5), b.subarray(1)]));
      if (b.length >= 22 && b[0] === 3) { const v = b[1], n = b.length - 2; if (v <= 16 && n <= 40 && (v || n === 20 || n === 32)) return segwitAddr(v, b.subarray(2)); }
    }
    if (!b.length) throw new Error('no address');
    if (h >= AT.segwit && b[0] >= 0x80 && b[0] <= 0x8f) { const v = b[0] - 0x80, n = b.length - 1; if (n < 2 || n > 40 || !v && n !== 20 && n !== 32) throw new Error('not an address'); return segwitAddr(v, b.subarray(1)); }
    return base58(b);
  }

  /* ---- the transaction, and the message in it ---- */
  function readTx(X) {
    let p = 4; const vi = () => { const f = X[p++]; if (f < 253) return f; const n = f === 253 ? 2 : f === 254 ? 4 : 8; let v = 0; for (let i = 0; i < n; i++) v += X[p++] * 2 ** (8 * i); return v; };
    const sw = X[4] === 0 && X[5] === 1; if (sw) p = 6;
    const nin = vi(), ins = []; for (let i = 0; i < nin; i++) { const id = X.subarray(p, p + 32), vo = X.subarray(p + 32, p + 36); p += 36; const l = vi(); ins.push({id, vout: vo[0] | vo[1] << 8 | vo[2] << 16, sig: X.subarray(p, p + l), wit: []}); p += l + 4; }
    const nout = vi(), outs = []; for (let i = 0; i < nout; i++) { let v = 0; for (let k = 7; k >= 0; k--) v = v * 256 + X[p + k]; p += 8; const l = vi(); outs.push({v, s: X.subarray(p, p + l)}); p += l; }
    if (sw) for (const i of ins) for (let n = vi(); n > 0; n--) { const l = vi(); i.wit.push(X.subarray(p, p + l)); p += l; }
    return {ins, outs};
  }
  // RC4: Counterparty scrambles its data with the id of the transaction's first input
  function stream(key, n) {
    const S = new Uint8Array(256), o = new Uint8Array(n); for (let i = 0; i < 256; i++) S[i] = i;
    for (let i = 0, j = 0; i < 256; i++) { j = j + S[i] + key[i % key.length] & 255; const t = S[i]; S[i] = S[j]; S[j] = t; }
    for (let k = 0, i = 0, j = 0; k < n; k++) { i = i + 1 & 255; j = j + S[i] & 255; const t = S[i]; S[i] = S[j]; S[j] = t; o[k] = S[S[i] + S[j] & 255]; }
    return o;
  }
  // a script as [opcode, pushed bytes or null]; null when a push runs off its end
  function ops(b) {
    const o = []; let p = 0;
    while (p < b.length) { const c = b[p++]; let l = -1;
      if (c <= 75) l = c; else if (c === 76) l = b[p++]; else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) { l = b[p] + b[p + 1] * 256 + b[p + 2] * 65536 + b[p + 3] * 16777216; p += 4; }
      if (l >= 0) { if (!(p + l <= b.length)) return null; o.push([c, b.subarray(p, p + l)]); p += l; } else o.push([c, null]); }
    return o;
  }
  const BURN = '818895f3dc2c178629d3d2d8fa3ec4a3f8179821';   // (the hash in 1CounterpartyXXXXXXXXXXXXXXXUWLpVr: bitcoin sent there can never be spent)
  const isBurn = s => s.length === 25 && s[0] === 0x76 && s[24] === 0xac && hex(s.subarray(3, 23)) === BURN;
  // the message's own bytes (after CNTRPRTY), and the first address it pays before them: {data, to, toSats} or {no: why} or null (nothing of Counterparty's)
  function messageOf(T, h) {
    if (h < AT.first || !T.ins.length || T.ins[0].id.every(v => !v)) return null;
    return h < AT.scrambled ? oldMessage(T, h) : newMessage(T, h);
  }
  const KEYL = 1600;   // (as many scrambled bytes as any one output holds: a stamp's three keys, or an OP_RETURN before its size was let go; made longer when asked)
  function keyOf(T) { const key = T.ins[0].id.slice().reverse(); let s = stream(key, KEYL); return b => { if (b.length > s.length) s = stream(key, b.length); const o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b[i] ^ s[i]; return o; }; }
  // 2014, until block 333,500: written plainly, in an OP_RETURN or in the second key of a 1-of-2; or (from 293,000) scrambled inside addresses
  function oldMessage(T, h) {
    let data = [], n = 0, to = null, toSats = 0, un = null, inHash = false, burn = false;
    const add = b => { if (b.length) { data.push(b); n += b.length; } };
    for (const o of T.outs) {
      const s = o.s, P = s.length === 25 && s[0] === 0x76 ? null : ops(s), pkh = s.length === 25 && s[0] === 0x76 && s[1] === 0xa9 && s[2] === 20 && s[23] === 0x88 && s[24] === 0xac;
      if (P && P.length === 2 && P[0][0] === 0x6a && P[1][1]) add(P[1][1]);
      else if (P && P.length === 5 && P[0][0] === 0x51 && P[3][0] === 0x52 && P[4][0] === 0xae && P[2][1] && P[2][1].length) { const k = P[2][1]; add(k.subarray(1, 1 + k[0])); }
      else if (pkh && h >= AT.inHash) { un = un || keyOf(T); const d = un(s.subarray(3, 23));
        if (starts(d, 1, PRE) || inHash) { inHash = true; const c = d.subarray(1, 1 + d[0]); if (c.length >= 8 && starts(c, c.length - 8, PRE)) { add(c.subarray(0, c.length - 8)); break; } add(c); } }
      if (!to && !n && pkh) { to = addrOf(s); toSats = o.v; burn = isBurn(s); }
    }
    const D = cat(data);
    if (burn) return h <= AT.burnEnd ? {burn: true, to, toSats, data: D} : null;
    if (!starts(D, 0, PRE)) return null;
    return D.length > 8 ? {data: D.subarray(8), to, toSats} : null;
  }
  // from block 333,500: every output is read in turn, and one Counterparty cannot read makes it pass the whole transaction over
  function newMessage(T, h) {
    const un = keyOf(T), data = []; let to = null, toSats = 0, n = 0, no = null, seen = false, burn = false;
    for (let i = 0; i < T.outs.length; i++) {
      const o = T.outs[i], s = o.s, P = ops(s), last = P && P.length ? P[P.length - 1][0] : -1; let d = null, dest = null;
      if (s[0] === 0x6a) {
        const b = P && P.length === 2 && P[1][1] || null;
        if (b && h >= AT.taproot && b.length === 8 && starts(b, 0, PRE)) { seen = true; d = b; }
        else { const u = b && un(b); if (u && starts(u, 0, PRE)) { seen = true; d = u.subarray(8); } else no = no || 'its transaction also carries an OP_RETURN that is not Counterparty\u2019s'; }
      } else if (last === 0xac && P.length >= 3) {
        const b = P[2][1] || Uint8Array.of(P[2][0] === 0x51 ? 1 : P[2][0]), u = un(b);
        if (u.length > 8 && starts(u, 1, PRE)) { seen = true; const L = Math.min(u[0], u.length - 1); d = L < 8 ? new Uint8Array(0) : u.subarray(9, 1 + L); } else dest = addrOf(s) || '?';
      } else if (last === 0xae) {
        const k = [], c = P.map(x => x[0]), keys = P.slice(1, -2).map(x => x[1]);
        if (P.length === 5 && c[3] === 0x52 && c[0] >= 0x51 && c[0] <= 0x53 || P.length === 6 && c[4] === 0x53 && c[0] >= 0x51 && c[0] <= 0x53) k.push(...keys);
        if (!k.length || k.some(x => !x || x.length < 2)) { no = no || 'one of its outputs is a kind Counterparty cannot read'; continue; }
        const u = un(cat(k.slice(0, -1).map(x => x.subarray(1, x.length - 1))));
        if (u.length > 8 && starts(u, 1, PRE)) { seen = true; const L = Math.min(u[0], u.length - 1); d = L < 8 ? new Uint8Array(0) : u.subarray(9, 1 + L); } else dest = (c[0] - 0x50) + ' of ' + k.length + ' keys';
      } else if (s.length === 23 && s[0] === 0xa9 && s[1] === 20 && s[22] === 0x87 && h >= AT.p2sh) dest = addrOf(s);
      else if (h >= AT.taproot ? s.length >= 4 && s.length <= 42 && s[1] === s.length - 2 && (s[0] === 0 && (s.length === 22 || s.length === 34) || s[0] >= 0x51 && s[0] <= 0x60) : h >= AT.segwit && s[0] === 0 && (s.length === 22 || s.length === 34)) dest = addrOf(s);
      else no = no || (s.length === 34 && s[0] === 0x51 || s[0] === 0 ? 'one of its outputs is a kind Counterparty could not read yet' : 'one of its outputs is a kind Counterparty cannot read');
      if (no) { if (seen) break; continue; }
      if (d) {
        if (h >= AT.taproot && d.length === 8 && starts(d, 0, PRE) && T.ins[0].wit.length === 3) { const w = fromWitness(T.ins[0].wit[1], h); if (w) { data.push(w); n += w.length; } else no = 'the data it points to is not in a shape Counterparty reads'; }
        else { data.push(d); n += d.length; }
      } else if (!n && !(to && burn)) { if (!to) { to = dest; toSats = o.v; burn = isBurn(s); } } else break;   // (the first ordinary output after the data ends it)
    }
    if (!seen) return null;
    if (no) return {no};
    let D = data.length === 1 ? data[0] : cat(data);   // (one piece is kept as it is: one read from an inscription brings its parts with it)
    if (h >= AT.p2shData && h < AT.taproot && D.length === 4 && starts(D, 0, 'P2SH')) { D = fromP2sh(T); if (!D) return {first: true, to: null}; }
    return D.length ? {data: D, to, toSats} : null;
  }
  // from block 902,000 the data can sit in the first input's taproot script: bare, or as an inscription whose metadata is the message
  function fromWitness(script, h) {
    const P = ops(script); if (!P || P.length < 5 || P[0][0] !== 0 || P[1][0] !== 0x63 || P[P.length - 1][0] !== 0xac) return null;
    if (P.length >= 7 && P[2][1] && L1.decode(P[2][1]) === 'ord' && P[3][1] && P[3][1].length === 1 && P[3][1][0] === 7) {
      let mime = ''; try { mime = P[6][1] ? U8.decode(P[6][1]) : ''; } catch (e) {}
      const meta = [], desc = []; let at = null;
      for (let i = 7; i < P.length - 3; i++) { const b = P[i][1]; if (!b) continue;
        if (b.length === 1 && b[0] === 5) { at = meta; continue; } if (!b.length || b.length === 1 && b[0] === 0) { at = desc; continue; }
        if (at) at.push(b); }
      if (!meta.length) return null;
      let v; try { v = cbor(cat(meta)); } catch (e) { return null; }
      if (v instanceof Map && h >= AT.ordMap) v = v.get('xcp');
      if (!Array.isArray(v) || !v.length || typeof v[0] !== 'bigint') return null;
      const L = v.slice(1); L.push(mime); if (desc.length) L.push(cat(desc)); const o = Uint8Array.of(Number(v[0] & 255n)); o.list = L; return o;   // (its parts, read already)
    }
    const L = []; for (let i = 2; i < P.length - 3; i++) if (P[i][1]) L.push(P[i][1]); return L.length ? cat(L) : null;
  }
  // blocks 585,538 to 901,999: long messages could be split over two transactions, the data in the second one's input scripts
  function fromP2sh(T) {
    const L = []; for (const i of T.ins) { const P = ops(i.sig), r = P && P.length && P[P.length - 1][1]; if (!r) continue; const Q = ops(r); if (!Q || !Q.length || !Q[0][1] || !Q[1] || Q[1][0] !== 0x75) continue; const d = Q[0][1]; if (starts(d, 0, PRE)) L.push(d.subarray(8)); else if (d.length) return null; }
    return L.length ? cat(L) : null;
  }
  // CBOR, with whole numbers kept whole however big (BigInt), byte strings as bytes, and a map as a Map
  function cbor(b) {
    let p = 0, deep = 0;
    const it = () => {
      if (p >= b.length || ++deep > 24) throw new Error('cbor');
      const c = b[p++], mt = c >> 5, ai = c & 31; let v = 0n, out;
      if (ai < 24) v = BigInt(ai); else if (ai < 28) { const n = 1 << ai - 24; if (p + n > b.length) throw new Error('cbor'); v = big(b, p, n); if (mt !== 7) p += n; } else if (ai !== 31 || mt < 2 || mt > 5) throw new Error('cbor');
      if (mt === 7) { if (ai === 20) out = false; else if (ai === 21) out = true; else if (ai === 22 || ai === 23) out = null; else if (ai === 25 || ai === 26 || ai === 27) { const n = 1 << ai - 24, dv = new DataView(b.buffer, b.byteOffset + p, n); out = ai === 27 ? dv.getFloat64(0) : ai === 26 ? dv.getFloat32(0) : half(dv.getUint16(0)); out = {f: out}; p += n; } else throw new Error('cbor'); }
      else if (ai === 31) { const L = []; while (b[p] !== 255) { if (p >= b.length) throw new Error('cbor'); L.push(it()); } p++; out = mt === 4 ? L : mt === 5 ? new Map(L.reduce((a, x, i) => (i % 2 ? a[a.length - 1].push(x) : a.push([x]), a), [])) : mt === 2 ? cat(L) : L.join(''); }
      else if (mt === 0) out = v; else if (mt === 1) out = -1n - v;
      else { const n = Number(v); if (mt < 4) { if (p + n > b.length) throw new Error('cbor'); const d = b.subarray(p, p + n); p += n; out = mt === 2 ? d : U8.decode(d); }
        else { if (n > b.length) throw new Error('cbor'); if (mt === 4) { out = []; for (let i = 0; i < n; i++) out.push(it()); } else if (mt === 5) { out = new Map(); for (let i = 0; i < n; i++) { const k = it(); out.set(k, it()); } } else out = it(); } }
      deep--; return out;
    };
    return it();
  }
  const half = v => { const s = v & 0x8000 ? -1 : 1, e = v >> 10 & 31, m = v & 1023; return s * (e === 0 ? m * 2 ** -24 : e === 31 ? (m ? NaN : Infinity) : (1 + m / 1024) * 2 ** (e - 15)); };

  /* ---- what the message says ---- */
  const FIRST4 = 26n ** 3n, NUMERIC = 26n ** 12n + 1n, TOP = 2n ** 64n - 1n, ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', SUB = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-_@!';
  // an asset's name from its number: 0 is bitcoin, 1 is XCP, then four letters and up in base 26; the biggest numbers are names of their own (A and the number)
  function assetName(id, h) {
    if (typeof id !== 'bigint') throw new Error('not an asset'); if (id === 0n) return 'BTC'; if (id === 1n) return 'XCP';
    if (id < FIRST4 || id > TOP) throw new Error('not an asset');
    if (id >= NUMERIC && h >= AT.scrambled) return 'A' + id;
    let s = ''; while (id > 0n) { s = ALPHA[Number(id % 26n)] + s; id /= 26n; } return s;
  }
  function longName(b) { if (b.length > 200) throw new Error('too long'); let v = big(b, 0, b.length), s = ''; while (v > 0n) { const r = Number(v % 68n); if (!r) { s = '!' + s; } else s = SUB[r - 1] + s; v /= 68n; } return s; }
  const nameSplits = a => a === 'BTC' || a === 'XCP' ? true : null;   // (every other asset: only the message that made it says whether it splits)
  const amt = (asset, q, splits) => ({asset, q: q.toString(), splits: splits == null ? nameSplits(asset) : splits});
  const text = b => { if (b == null) return ''; if (typeof b === 'string') return b; try { return U8.decode(b); } catch (e) { return ''; } };
  const memoOf = b => { if (!b || !b.length) return null; try { const t = U8.decode(b); if (/^[\x20-\x7e\u00a0-\uffff\s]+$/.test(t)) return {text: t}; } catch (e) {} return {hex: hex(b)}; };
  const need = c => { if (!c) throw new Error('not in its shape'); };
  const nn = v => { need(typeof v === 'bigint' && v >= 0n); return v; };
  const num = v => Number(v);
  const pascal = b => b.length ? b.subarray(1, 1 + Math.min(b[0], b.length - 1)) : b;
  const list = (d, h) => { if (h < AT.taproot) return null; if (d.list) return d.list; try { const v = cbor(d.subarray(1)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
  const NAMES = {0: 'send', 2: 'send', 3: 'multi-send', 4: 'sweep', 10: 'order', 11: 'btcpay', 12: 'dispenser', 13: 'dispense', 20: 'issuance', 21: 'issuance', 22: 'issuance', 23: 'issuance', 30: 'broadcast', 40: 'bet', 50: 'dividend', 60: 'burn', 70: 'cancel',
    80: 'rps', 81: 'rps-resolve', 90: 'fairminter', 91: 'fairmint', 100: 'utxo', 101: 'attach', 102: 'detach', 110: 'destroy', 120: 'pool-deposit', 121: 'pool-withdraw'};
  const START = {2: AT.short, 3: 616614, 4: AT.p2shData, 12: AT.p2shData, 13: 866000, 21: AT.subassets, 22: AT.reset, 23: AT.reset, 90: 866000, 91: 866000, 100: 866000, 101: 866000, 102: 866000, 120: AT.forever, 121: AT.forever};
  function decode(data, h, M) {
    let id = null, d = null;   // (d: the message with its type's byte still in front, so that a list read from a taproot script comes with it)
    if (data.length > 1 || data.list) if (h >= AT.short && data[0] > 0) { id = data[0]; d = data; }
    if (id == null) { if (data.length <= 4) return null; id = num(big(data, 0, 4)); d = data.subarray(3); }
    const m = {id, type: NAMES[id] || 'unknown'}, b = d.subarray(1), L = b.length, q = (p) => big(b, p, 8);
    if (!NAMES[id] || h < (START[id] || 0)) { m.type = 'unknown'; return m; }
    try {
      if (id === 0) { need(L === 16); m.what = amt(assetName(q(0), h), q(8)); m.to = M.to; }
      else if (id === 2) {
        const v = list(d, h); let ok = false;
        if (v && v.length === 4) try { const a = assetName(v[0], h); need(a !== 'BTC'); m.what = amt(a, nn(v[1])); m.to = addrIn(v[2], h); m.memo = memoOf(v[3]); ok = true; } catch (e) {}
        if (!ok) { need(L >= 37 && L - 37 <= 34); const a = assetName(q(0), h); need(a !== 'BTC'); m.what = amt(a, q(8)); m.to = addrIn(b.subarray(16, 37), h); m.memo = memoOf(b.subarray(37)); }
      } else if (id === 3) m.sends = multi(b, h);
      else if (id === 4) {
        const v = list(d, h); let ok = false; const set = (to, f, memo, old) => { m.to = to; m.balances = !!(f & 1); m.ownership = !!(f & 2); m.memo = memo && memo.length ? f & 4 ? {hex: hex(memo)} : old ? {text: U8.decode(memo)} : memoOf(memo) : null; };
        if (v && v.length === 3) try { set(addrIn(v[0], h), num(nn(v[1])), v[2]); ok = true; } catch (e) {}
        if (!ok) { need(L >= 22 && L - 22 <= 34); set(addrIn(b.subarray(0, 21), h), b[21], b.subarray(22), true); }
      } else if (id === 10) { need(L === 42); m.give = amt(assetName(q(0), h), q(8)); m.get = amt(assetName(q(16), h), q(24)); m.blocks = b[32] << 8 | b[33]; m.feeRequired = q(34).toString(); if (!m.blocks && h >= AT.forever) m.noEnd = true; }
      else if (id === 11) { need(L === 64); m.orders = [hex(b.subarray(0, 32)), hex(b.subarray(32))]; m.pays = M.toSats; m.to = M.to; }
      else if (id === 12) {
        need(L >= 33); m.what = amt(assetName(q(0), h), q(8)); m.holds = amt(m.what.asset, q(16)); m.price = q(24).toString(); const st = b[32]; m.state = st === 0 || st === 1 ? 'open' : st === 10 ? 'close' : 'unknown'; let p = 33;
        if (st === 1 || h >= AT.issue4 && st === 10 && L > p) { m.on = addrIn(b.subarray(p, p + 21), h < AT.taproot ? h : AT.taproot - 1); p += 21; }
        if (L > p) m.oracle = addrIn(b.subarray(p, p + 21), h < AT.taproot ? h : AT.taproot - 1);
      } else if (id === 13) { m.to = M.to; m.pays = M.toSats; }
      else if (id >= 20 && id <= 23) issue(m, d, b, h, M);
      else if (id === 30) {
        const v = list(d, h); let ok = false;
        if (v && v.length === 5) try { m.time = num(nn(v[0])); m.value = v[1] && typeof v[1] === 'object' ? v[1].f : num(v[1]); m.feeFraction = num(nn(v[2])); m.mime = v[3] || 'text/plain'; said(m, v[4], h); ok = true; } catch (e) {}
        if (!ok) { need(L >= 16); const dv = new DataView(b.buffer, b.byteOffset, L); m.time = dv.getUint32(0); m.value = dv.getFloat64(4); m.feeFraction = dv.getUint32(12); m.mime = 'text/plain'; const r = b.subarray(16);
          if (h >= AT.castText) { let n = 0, k = 1; need(r.length); n = r[0]; if (n === 253) { n = r[1] | r[2] << 8; k = 3; } else if (n === 254) { n = r[1] | r[2] << 8 | r[3] << 16 | r[4] << 24 >>> 0; k = 5; } need(n <= r.length); m.text = n ? text(r.subarray(r.length - n)) : ''; }
          else m.text = text(r.length <= 52 ? pascal(r) : r); }
        if (/^lock$/i.test(m.text || '')) m.closes = true;
      } else if (id === 40) { need(L === 38); const dv = new DataView(b.buffer, b.byteOffset, L); m.bet = ['up', 'down', 'equal', 'not equal'][dv.getUint16(0)] || 'unknown'; m.deadline = dv.getUint32(2); m.stake = amt('XCP', big(b, 6, 8)); m.against = amt('XCP', big(b, 14, 8)); m.target = dv.getFloat64(22); m.leverage = dv.getUint32(30); m.blocks = dv.getUint32(34); m.feed = M.to; }
      else if (id === 50) { need(L === 24 && h >= AT.dividend2 || L === 16); m.asset = assetName(q(8), h); m.each = amt(L === 24 ? assetName(q(16), h) : 'XCP', q(0)); }
      else if (id === 60) { m.burn = true; }
      else if (id === 70) { need(L === 32); m.offer = hex(b); }
      else if (id === 90) minter(m, d, b, h);
      else if (id === 91) { const v = list(d, h); let ok = false; if (v && v.length === 2) try { m.what = amt(assetName(v[0], h), nn(v[1])); ok = true; } catch (e) {} if (!ok) { const p = U8.decode(b).split('|'); need(p.length === 2 && /^\d+$/.test(p[1])); m.what = amt(okName(p[0]), BigInt(p[1])); } }
      else if (id === 100) { const p = U8.decode(b).split('|'); need(p.length === 4 && /^\d+$/.test(p[3])); m.type = /^[0-9a-f]{64}:\d+$/i.test(p[0]) ? 'detach' : 'attach'; m.what = amt(okName(p[2]), BigInt(p[3])); if (m.type === 'attach') m.vout = /^[0-9a-f]{64}:\d+$/i.test(p[1]) ? num(p[1].split(':')[1]) : null; else m.to = okAddr(p[1]); }
      else if (id === 101) { const p = U8.decode(b).split('|'); need(p.length === 3 && /^\d+$/.test(p[1]) && /^\d*$/.test(p[2])); m.what = amt(okName(p[0]), BigInt(p[1])); m.vout = p[2] ? num(p[2]) : null; }
      else if (id === 102) { const s = U8.decode(b); m.to = s === '0' ? null : okAddr(s); }
      else if (id === 110) { need(L >= 16); m.what = amt(assetName(q(0), h), q(8)); m.memo = memoOf(b.subarray(16)); }
      else if (id === 120) { need(L === 48); m.pool = [amt(assetName(q(0), h), q(16)), amt(assetName(q(8), h), q(24))]; }
      else if (id === 121) { need(L === 40); m.pool = [amt(assetName(q(0), h), q(24)), amt(assetName(q(8), h), q(32))]; m.share = q(16).toString(); }
    } catch (e) { return {id, type: m.type, bad: true}; }
    return m;
  }
  const okName = s => { need(/^(BTC|XCP|[A-Z]{4,12}|A\d{17,20}|([A-Z]{4,12}|A\d{17,20})\.[a-zA-Z0-9.\-_@!]{1,240})$/.test(s)); return s; }, okAddr = s => /^[a-zA-Z0-9_]{20,100}$/.test(s) ? s : null;
  // the words (or the file) a message carries with it
  function said(m, v, h) { need(typeof m.mime === 'string'); if (/^text\/|^application\/(json|xml|javascript)|^$/i.test(m.mime || '')) m.text = v == null ? '' : typeof v === 'string' ? v : U8.decode(v); else { need(v instanceof Uint8Array || typeof v === 'string'); m.file = {type: String(m.mime).slice(0, 80), bytes: v.length}; } }
  function issue(m, d, b, h, M) {
    const sub = m.id === 21 || m.id === 23, L = b.length, v = list(d, h); let id, q, div, lock = false, reset = false, long = null, desc = null, ok = false;
    if (v && v.length === (sub ? 9 : 7)) try {
      const ds = v[v.length - 1]; m.mime = v[v.length - 2] || 'text/plain'; if (sub) { need(v[6] instanceof Uint8Array); long = longName(v[6]); }
      id = v[0]; q = nn(v[1]); div = !!num(v[2] || 0); lock = !!num(v[3] || 0); reset = !!num(v[4] || 0); need(typeof m.mime === 'string'); if (ds != null) said(m, ds, h); else m.keepsText = true; ok = true;
    } catch (e) { delete m.text; delete m.file; }
    if (!ok) {
      m.mime = 'text/plain'; long = null; lock = reset = false; let p = 0; const q8 = () => { const r = big(b, p, 8); p += 8; return r; };
      if (sub) { const n = h >= AT.reset ? 20 : 18; need(L >= n); id = q8(); q = q8(); div = !!b[p++]; if (n === 20) { lock = !!b[p++]; reset = !!b[p++]; } const c = b[p++]; need(p + c <= L); long = longName(b.subarray(p, p + c)); desc = b.subarray(p + c); }
      else {
        const n = h >= AT.reset ? 19 : 26;
        if (h >= AT.issue2 && L >= n) { id = q8(); q = q8(); div = !!b[p++]; if (n === 19) { lock = !!b[p++]; reset = !!b[p++]; } p = n; desc = b.subarray(p); if (L - n <= 42 && h < AT.plainText) desc = pascal(desc); }
        else { need(L === 17); id = q8(); q = q8(); div = !!b[p]; desc = new Uint8Array(0); }
      }
      if (desc.length === 5 && desc[0] === 0xc0 && L1.decode(desc.subarray(1)) === 'NULL') m.keepsText = true; else m.text = text(desc);
    }
    m.asset = assetName(id, h); need(m.asset !== 'BTC' && m.asset !== 'XCP'); if (long != null) { need(/^([A-Z]{4,12}|A\d{17,20})\.[a-zA-Z0-9.\-_@!]{1,240}$/.test(long)); m.number = m.asset; m.asset = long; }
    m.makes = amt(m.asset, q, div); m.reset = reset; m.locks = lock || /^lock$/i.test(m.text || ''); m.locksText = h >= 866000 && /^lock_description$/i.test(m.text || ''); if (m.locks && /^lock$/i.test(m.text || '') || m.locksText) delete m.text;
    if (M.to && !reset) m.to = M.to; m.stamp = /stamp:/i.test(m.text || '');
  }
  function minter(m, d, b, h) {
    const v = list(d, h); let F = null;
    if (v && v.length >= 17) try { const w = v.length >= 21, n = i => nn(typeof v[i] === 'boolean' ? BigInt(v[i]) : v[i]);
      F = [assetName(v[0], h), v[1] === 0n ? '' : assetName(v[1], h), n(2), n(3), n(4), n(5), n(6), n(7), n(8), n(9), n(10), n(11), n(12), !!num(v[13]), !!num(v[14]), !!num(v[15]), !!num(v[16])]; m.mime = (w ? v[19] : v[17]) || 'text/plain'; said(m, w ? v[20] : v[18], h); if (w) m.intoPool = v[17]; } catch (e) { F = null; delete m.text; delete m.file; }
    if (!F) { need(h < AT.taproot); const p = U8.decode(b).split('|'); need(p.length >= 17); for (let i = 2; i < 16; i++) need(/^\d+$/.test(p[i])); const n = p.slice(2, 16).map(BigInt); F = [okName(p[0]), p[1] ? okName(p[1]) : '', n[0], n[1], n[2], 0n, n[3], n[4], n[5], n[6], n[7], n[8], n[9], !!num(n[10]), !!num(n[11]), !!num(n[12]), !!num(n[13])]; m.text = p.slice(16).join('|'); }
    const [a, par, price, by, tx, who, hard, pre, from, to, soft, softBy, fee, burn, lockT, lockQ, div] = F, A = q => q > 0n ? amt(a, q, div) : null;
    Object.assign(m, {asset: a, parent: par || null, price: price > 0n ? amt('XCP', price) : null, gives: price > 0n ? amt(a, by, div) : null, perMint: A(tx), perPerson: A(who), most: A(hard), first: A(pre), from: num(from) || null, until: num(to) || null, atLeast: A(soft), atLeastBy: num(softBy) || null, keeps: num(fee) / 1e6, burns: burn, locks: lockQ, locksText: lockT});
    if (m.intoPool != null) { m.intoPool = m.intoPool > 0n ? amt(a, m.intoPool, div) : null; }
  }
  // many sends in one: a list of addresses, then each asset with who gets how much, packed bit by bit
  function multi(b, h) {
    const n = b[0] << 8 | b[1], A = []; need(n > 0); let p = 2;
    for (let i = 0; i < n; i++) if (h >= AT.multiTaproot) { const l = b[p++]; need(l && p + l <= b.length && b[p] >= 1 && b[p] <= 3); A.push(addrIn(b.subarray(p, p + l), h)); p += l; } else { need(p + 21 <= b.length); A.push(addrIn(b.subarray(p, p + 21), Math.min(h, AT.taproot - 1))); p += 21; }
    let w = 0; while (1 << w < n) w++;
    let at = p * 8; const bits = k => { need(at + k <= b.length * 8); let v = 0n; for (let i = 0; i < k; i++, at++) v = v << 1n | BigInt(b[at >> 3] >> 7 - (at & 7) & 1); return v; };
    const memo = () => { if (!bits(1)) return null; const hx = !!bits(1), l = num(bits(6)), u = new Uint8Array(l); for (let i = 0; i < l; i++) u[i] = num(bits(8)); return hx ? {hex: hex(u)} : {text: U8.decode(u)}; };
    const all = memo(), byAsset = new Map();
    while (bits(1)) { const a = assetName(bits(64), h), c = w ? num(bits(w)) + 1 : 1, L = []; for (let i = 0; i < c; i++) { const k = w ? num(bits(w)) : 0; need(k < n); const q = bits(64), mm = memo(); L.push(Object.assign({to: A[k], what: amt(a, q)}, mm || all ? {memo: mm || all} : {})); } byAsset.set(a, L); }
    const out = [...byAsset.values()].flat(); need(out.length); return out;
  }

  // read(a whole transaction's bytes, its block's height): what its Counterparty message asks for, or null when it carries none
  function read(X, h) {
    let T; try { T = readTx(X); } catch (e) { return null; }
    const M = messageOf(T, h); if (!M) return null;
    if (M.no) return {type: 'passed over', why: M.no};
    if (M.first) return {type: 'first half'};
    if (M.burn) return {type: 'burn', pays: M.toSats, to: M.to};
    const m = decode(M.data, h, M); if (!m) return null;
    if (m.type === 'burn') { m.pays = M.toSats; m.to = M.to; }
    return m;
  }

  /* ---- in words ---- */
  const comma = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const whole = q => { const s = q.padStart(9, '0'), f = s.slice(-8).replace(/0+$/, ''); return comma(s.slice(0, -8)) + (f ? '.' + f : ''); };
  const howMany = a => a.splits === true ? whole(a.q) : a.splits === false ? comma(a.q) : comma(a.q) + (a.q === '1' ? ' unit' : ' units');
  const amount = a => howMany(a) + (a.splits == null ? ' of ' : ' ') + a.asset;
  const btc = v => whole(String(v)) + ' BTC';
  // the few words for a box: its main word, and what it does
  function word(m) {
    const cut = (s, n) => s.length > n ? s.slice(0, n - 1) + '\u2026' : s, W = (a, b) => ({a: cut(a, 26), b: cut(b, 34)});
    if (!m || m.bad || m.type === 'unknown' || m.type === 'passed over' || m.type === 'first half') return {a: '', b: ''};
    switch (m.type) {
      case 'send': return W(m.what.asset, 'send ' + howMany(m.what));
      case 'multi-send': { const A = [...new Set(m.sends.map(s => s.what.asset))]; return W(A.length === 1 ? A[0] : A.length + ' ASSETS', m.sends.length + (m.sends.length === 1 ? ' send' : ' sends')); }
      case 'sweep': return W('SWEEP', m.balances ? 'moves everything' : 'hands over its assets');
      case 'order': return W(m.give.asset + '\u2192' + m.get.asset, m.get.splits ? 'asks ' + amount(m.get) : m.give.splits ? 'pays ' + amount(m.give) : 'an offer to trade');
      case 'btcpay': return W(btc(m.pays), 'pays for a trade');
      case 'dispenser': return W(m.what.asset, m.state === 'open' ? 'dispenser' + (m.oracle ? '' : ' \u00b7 ' + btc(m.price)) : m.state === 'close' ? 'closes its dispenser' : 'dispenser');
      case 'dispense': return W(btc(m.pays), 'buys from a dispenser');
      case 'issuance': return W(m.asset, m.reset ? 'starts again: ' + howMany(m.makes) : m.makes.q !== '0' ? 'makes ' + howMany(m.makes) : m.to ? 'gets a new owner' : m.locks ? 'supply locked' : m.locksText ? 'description locked' : 'its description');
      case 'broadcast': return W('BROADCAST', m.closes ? 'closes its feed' : m.file ? 'a file' : (m.text || '').replace(/\s+/g, ' ').trim() || 'a price or a result');
      case 'bet': return W('BET', howMany(m.stake) + ' against ' + howMany(m.against) + ' XCP');
      case 'dividend': return W(m.asset, 'pays holders ' + m.each.asset);
      case 'burn': return W(btc(m.pays), 'burned for XCP');
      case 'cancel': return W('CANCEL', 'an order or a bet');
      case 'rps': return W('ROCK PAPER SCISSORS', 'a new game');
      case 'rps-resolve': return W('ROCK PAPER SCISSORS', 'shows its hand');
      case 'fairminter': return W(m.asset, 'opens a mint');
      case 'fairmint': return W(m.what.asset, m.what.q === '0' ? 'mint' : 'mint ' + howMany(m.what));
      case 'attach': return W(m.what.asset, 'tied to a coin');
      case 'detach': return W(m.what ? m.what.asset : 'UNTIED', 'freed from a coin');
      case 'destroy': return W(m.what.asset, 'destroys ' + howMany(m.what));
      case 'pool-deposit': return W(m.pool[0].asset + ' + ' + m.pool[1].asset, 'into a trading pool');
      case 'pool-withdraw': return W(m.pool[0].asset + ' + ' + m.pool[1].asset, 'out of a trading pool');
    }
    return {a: '', b: ''};
  }
  // the lines for a card: [label, words, {raw: true} when they are someone's own words]. short(address) shortens an address; keep(name) marks an asset's name, so a page in another language leaves it as it is
  function say(m, short, keep) {
    const S = short || (a => a), N = keep || (a => a), AM = a => howMany(a) + (a.splits == null ? ' of ' : ' ') + N(a.asset), R = [], add = (k, v, raw) => R.push(raw ? [k, v, {raw: true}] : [k, v]), what = v => add('counterparty', v), memo = o => { const v = o ? (o.text != null ? o.text : o.hex).trim() : ''; if (v) add('memo', v, true); }, text = (k, t) => { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t) add(k, t.length > 300 ? t.slice(0, 299) + '\u2026' : t, true); };
    if (!m) return R;
    if (m.type === 'passed over') { what('a Counterparty message that Counterparty\u2019s own rules pass over: ' + m.why); return R; }
    if (m.type === 'first half') { what('the first half of a long Counterparty message: the second transaction carries what it says'); return R; }
    if (m.type === 'unknown') { what('a Counterparty message of a kind Counterparty does not know (number ' + comma(String(m.id)) + ')'); return R; }
    if (m.bad) { what('a Counterparty message that is not in the shape Counterparty reads, so it does nothing'); return R; }
    const units = [];   // (the amounts whose whole ones the message does not settle)
    const A = a => { if (a.splits == null && a.q !== '0' && !units.some(u => u.asset === a.asset)) units.push(a); return AM(a); };
    switch (m.type) {
      case 'send': what('sends ' + A(m.what)); if (m.to) add('to', S(m.to)); memo(m.memo); break;
      case 'multi-send': { const to = new Set(m.sends.map(s => s.to)).size, as = new Set(m.sends.map(s => s.what.asset)).size; what(comma(String(m.sends.length)) + (m.sends.length === 1 ? ' send' : ' sends') + ' in one: ' + comma(String(as)) + (as === 1 ? ' asset' : ' assets') + ' to ' + comma(String(to)) + (to === 1 ? ' address' : ' addresses'));
        for (const s of m.sends.slice(0, 5)) add('', A(s.what) + ' \u2192 ' + S(s.to)); if (m.sends.length > 5) add('', '+ ' + comma(String(m.sends.length - 5)) + ' more'); const o = m.sends.find(s => s.memo); if (o) memo(o.memo); break; }
      case 'sweep': what(m.balances && m.ownership ? 'moves everything its address holds, and the assets it owns, to another address' : m.balances ? 'moves everything its address holds to another address' : m.ownership ? 'hands the assets its address owns to another address' : 'a sweep that asks for nothing to be moved'); add('to', S(m.to)); memo(m.memo); break;
      case 'order': what('offers ' + A(m.give) + ' for ' + A(m.get)); add('open for', m.noEnd ? 'as long as it takes, until it is filled or cancelled' : comma(String(m.blocks)) + (m.blocks === 1 ? ' block' : ' blocks')); break;
      case 'btcpay': what('pays ' + btc(m.pays) + ' for a trade two orders agreed'); if (m.to) add('to', S(m.to)); add('its orders', m.orders.map(S).join(' \u00b7 '), true); break;
      case 'dispenser':
        if (m.state === 'close') { what('closes its dispenser of ' + N(m.what.asset) + ': what is left in it goes back'); if (m.on) add('it is at', S(m.on)); }
        else if (m.state === 'open') { what('opens a dispenser: pay it bitcoin and it sends you ' + A(m.what)); add('price', m.oracle ? whole(String(BigInt(m.price) * 1000000n)) + ' in the money its price feed uses' : btc(m.price) + ' for ' + howMany(m.what)); add('put in', A(m.holds)); if (m.on) add('it is at', S(m.on)); if (m.oracle) add('price feed', S(m.oracle)); }
        else what('a dispenser message in a state Counterparty does not know');
        break;
      case 'dispense': what('pays ' + btc(m.pays) + ' to a dispenser and gets what it sells'); if (m.to) add('dispenser', S(m.to)); add('', 'what it sells is not in this transaction: the dispenser said so when it was opened'); break;
      case 'issuance':
        what(m.reset ? 'wipes ' + N(m.asset) + ' and starts it again with ' + howMany(m.makes)
          : m.makes.q !== '0' ? 'makes ' + AM(m.makes) : m.to ? 'hands ' + N(m.asset) + ' to a new owner' : m.locks ? 'locks ' + N(m.asset) + ': no more can ever be made' : m.locksText ? 'locks the description of ' + N(m.asset) + ' for good' : m.keepsText ? 'an update to ' + N(m.asset) + ' that changes nothing it says' : 'sets the description of ' + N(m.asset) + ' and makes none of it');
        if (m.to) add('new owner', S(m.to)); if (m.locks && (m.reset || m.makes.q !== '0' || m.to)) add('supply', 'locked with this: no more can ever be made');
        if (m.makes.q !== '0') add('it splits', m.makes.splits ? 'yes, down to hundred-millionths' : 'no, whole ones only'); if (m.number) add('its number', m.number, true);
        if (m.stamp) add('it holds', 'a Stamp: its file is kept in the asset\u2019s description'); else if (m.file) add('it holds', 'a file (' + m.file.type + ', ' + comma(String(m.file.bytes)) + ' bytes)'); else text('description', m.text); break;
      case 'broadcast': what(m.closes ? 'closes its feed for good: nothing more can be posted from it' : 'posts to its feed, for anyone to read'); if (!m.closes) { if (m.file) add('it posts', 'a file (' + m.file.type + ', ' + comma(String(m.file.bytes)) + ' bytes)'); else text('it says', m.text); if (Number.isFinite(m.value) && m.value !== 0 && m.value !== -1) add('value', String(m.value), true); } break;
      case 'bet': what('bets ' + AM(m.stake) + ' against ' + AM(m.against) + (m.bet === 'up' ? ' that a feed\u2019s number goes up' : m.bet === 'down' ? ' that a feed\u2019s number goes down' : m.bet === 'equal' ? ' that a feed says ' + m.target : m.bet === 'not equal' ? ' that a feed does not say ' + m.target : '')); if (m.feed) add('feed', S(m.feed)); add('open for', comma(String(m.blocks)) + (m.blocks === 1 ? ' block' : ' blocks')); break;
      case 'dividend': what('pays everyone who holds ' + N(m.asset) + ' ' + A(m.each) + ' for each one they hold'); break;
      case 'burn': what('burns ' + btc(m.pays) + ' for XCP: this is how all XCP was first made, in January and February 2014'); break;
      case 'cancel': what('cancels an order or a bet it made earlier'); add('which one', S(m.offer), true); break;
      case 'rps': what('starts a game of rock, paper, scissors'); break;
      case 'rps-resolve': what('shows its hand in a game of rock, paper, scissors'); break;
      case 'fairminter': what('opens a mint of ' + N(m.asset) + ' that anyone can join'); add('price', m.price ? AM(m.price) + ' for ' + howMany(m.gives) : 'free'); if (m.perMint) add('each mint', (m.price ? 'up to ' : '') + howMany(m.perMint)); if (m.perPerson) add('each address', 'up to ' + howMany(m.perPerson)); if (m.most) add('most there can be', howMany(m.most)); if (m.first) add('kept by its maker', howMany(m.first)); if (m.atLeast) add('called off unless', howMany(m.atLeast) + ' are minted' + (m.atLeastBy ? ' by block ' + comma(String(m.atLeastBy)) : ''));
        if (m.from) add('starts', 'block ' + comma(String(m.from))); if (m.until) add('ends', 'block ' + comma(String(m.until))); if (m.price && m.burns) add('what is paid', 'is burned'); if (m.keeps) add('its maker keeps', m.keeps + '% of every mint'); add('it splits', m.most || m.perMint ? ((m.most || m.perMint).splits ? 'yes, down to hundred-millionths' : 'no, whole ones only') : 'not settled here'); if (m.file) add('it holds', 'a file (' + m.file.type + ', ' + comma(String(m.file.bytes)) + ' bytes)'); else text('description', m.text); break;
      case 'fairmint': what(m.what.q === '0' ? 'mints ' + N(m.what.asset) + ': how many is set by the mint, not by this message' : 'mints ' + A(m.what)); break;
      case 'attach': what('ties ' + A(m.what) + ' to a coin: whoever holds the coin holds it'); add('the coin', m.vout != null ? 'out ' + comma(String(m.vout + 1)) : 'its first output that can hold one'); break;
      case 'detach': what(m.what ? 'frees ' + A(m.what) + ' from the coin it was tied to' : 'frees whatever is tied to the coins it spends'); if (m.to) add('to', S(m.to)); break;
      case 'destroy': what('destroys ' + A(m.what) + ' for good'); memo(m.memo); break;
      case 'pool-deposit': what('puts ' + A(m.pool[0]) + ' and ' + A(m.pool[1]) + ' into their trading pool'); break;
      case 'pool-withdraw': what('takes a share out of the trading pool of ' + N(m.pool[0].asset) + ' and ' + N(m.pool[1].asset)); add('at least', A(m.pool[0]) + ' \u00b7 ' + A(m.pool[1])); break;
    }
    // (an amount whose whole ones the message does not settle: both readings, never a guess)
    for (const u of units.slice(0, 2)) add('units', 'that is ' + comma(u.q) + ' whole ' + (u.q === '1' ? 'one' : 'ones') + ', or ' + whole(u.q) + ' if ' + N(u.asset) + ' can be split: this message does not say which');
    return R;
  }
  const NOTE = 'what it asks for, from its own bytes. Whether Counterparty counted it is not in the block';
  return {VERSION, NOTE, START: AT.first, read, decode, messageOf, readTx, word, say, amount, howMany, addrOf, assetName};
});
