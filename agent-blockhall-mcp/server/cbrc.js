/* CBRC-20 Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads a CBRC-20 note in an inscription. CBRC-20 (Cybord, December 2023) keeps its words out of the file: they are in the
   inscription's "metaprotocol" field (ord's tag 7), so the file itself can be anything, often just "0" or a picture:
     cbrc-20:deploy   (the token's name, most, limit and decimals are in its metadata, ord's tag 5, as CBOR)
     cbrc-20:mint:BORD=1000
     cbrc-20:transfer:BORD=500
     cbrc-20:xmail:MOTO   (sends to a list of addresses: who gets how much is in its metadata. Seen on the chain in block 826,000)
   The shape is the one its makers published (inscription 130c7903…c7f9i0); nothing is copied from it.
   What it says is what a note ASKS for. Whether it counts (first come first served, within its limits, a balance to send) is for
   the CBRC-20 ledger, which no single block holds. It never guesses. It fetches nothing. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.CbrcRead = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.1', U8 = new TextDecoder('utf-8');
  const join = L => { const o = new Uint8Array(L.reduce((n, b) => n + b.length, 0)); let p = 0; for (const b of L) { o.set(b, p); p += b.length; } return o; };
  // CBOR (RFC 8949), only what a token's details need: a map of texts to texts or numbers. null when it is anything else
  function cborMap(b) {
    let p = 0; const bad = () => { throw new Error('not that'); };
    const len = a => { if (a < 24) return a; const n = a === 24 ? 1 : a === 25 ? 2 : a === 26 ? 4 : a === 27 ? 8 : bad(); if (p + n > b.length) bad(); let v = 0n; for (let i = 0; i < n; i++) v = v << 8n | BigInt(b[p++]); return v <= 9007199254740991n ? Number(v) : v; };
    const val = d => { if (d > 5 || p >= b.length) bad(); const c = b[p++], t = c >> 5, a = c & 31;
      if (t === 0) return String(len(a)); if (t === 1) return String(-1n - BigInt(len(a)));
      if (t === 2 || t === 3) { const n = len(a); if (typeof n !== 'number' || p + n > b.length) bad(); p += n; return t === 3 ? U8.decode(b.subarray(p - n, p)) : null; }
      if (t === 4) { const n = len(a); if (typeof n !== 'number' || n > 1000) bad(); const L = []; for (let i = 0; i < n; i++) L.push(val(d + 1)); return L; }
      if (t === 5) { const n = len(a), o = {}; if (typeof n !== 'number' || n > 200) bad(); for (let i = 0; i < n; i++) { const k = val(d + 1), v = val(d + 1); if (typeof k === 'string' && !(k in o)) o[k] = v; } return o; }
      if (t === 6) { len(a); return val(d + 1); } if (t === 7 && a >= 20 && a <= 23) return null; if (t === 7 && a >= 25 && a <= 27) { p += 1 << a - 24; return null; } return bad(); };
    try { const o = val(0); return o && typeof o === 'object' && !Array.isArray(o) ? o : null; } catch (e) { return null; }
  }
  const tidy = (s, n) => String(s).replace(/[\u0000-\u001f\u007f\ufffd]+/g, ' ').trim().slice(0, n), numOk = s => typeof s === 'string' && /^\d{1,40}(\.\d{1,18})?$/.test(s);
  // mp: the metaprotocol field (bytes or text); meta: the pieces of its metadata field. null: not CBRC-20
  function read(mp, meta) {
    if (!mp) return null; const s = (typeof mp === 'string' ? mp : U8.decode(mp)).trim(), m = /^cbrc-20:([a-z]+)(?::([^]*))?$/i.exec(s);
    if (!m) return /^cbrc-20$/i.test(s) ? {op: null, bad: true} : null;
    const op = m[1].toLowerCase(), rest = m[2] || '';
    if (op === 'deploy') {
      const o = meta && meta.length ? cborMap(join(meta)) : null, pick = k => { if (!o) return null; const q = Object.keys(o).find(x => x.toLowerCase() === k); return q && typeof o[q] === 'string' ? tidy(o[q], 40) : null; };
      const r = {op, tick: pick('tick'), max: pick('max'), lim: pick('lim'), dec: pick('dec')}; if (!r.tick) r.bad = true; return r;
    }
    if (op === 'mint' || op === 'transfer') { const i = rest.lastIndexOf('='), tick = tidy(i > 0 ? rest.slice(0, i) : '', 40), amt = i > 0 ? rest.slice(i + 1).trim() : ''; return tick && numOk(amt) ? {op, tick, amt} : {op, tick: tick || null, bad: true}; }
    if (op === 'xmail') {   // (every line of the list must be an address and an amount, or none of it is said)
      const tick = tidy(rest, 40), o = meta && meta.length ? cborMap(join(meta)) : null, L = o && Array.isArray(o.targets) ? o.targets : [];
      const to = L.map(t => t && typeof t === 'object' && typeof t.addr === 'string' && /^[a-zA-Z0-9]{25,100}$/.test(t.addr) && numOk(t.amt) ? {addr: t.addr, amt: t.amt} : null);
      if (!tick || !to.length || to.includes(null)) return {op, tick: tick || null, bad: true};
      const P = Math.max(...to.map(t => (t.amt.split('.')[1] || '').length)), sum = to.reduce((n, t) => { const [a, b] = t.amt.split('.'); return n + BigInt(a + (b || '').padEnd(P, '0')); }, 0n).toString().padStart(P + 1, '0');
      return {op, tick, amt: P ? sum.slice(0, -P) + '.' + sum.slice(-P) : sum, to};
    }
    return {op: tidy(op, 20), bad: true};
  }
  const comma = s => { const [a, b] = String(s).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); };
  function word(m) { return !m ? {a: '', b: ''} : m.bad ? {a: m.tick || '', b: 'not counted'} : m.op === 'deploy' ? {a: m.tick, b: 'new token'} : {a: m.tick, b: comma(m.amt) + (m.op === 'mint' ? ' minted' : ' to send')}; }
  // [label, words, {raw: true} when they are someone's own words]
  function say(m, keep) {
    const N = keep || (a => a), R = [], add = (k, v) => R.push([k, v]);
    if (!m) return R;
    if (m.bad) { add('CBRC-20', 'a CBRC-20 note that is not in the shape its rules ask for, so it does nothing'); return R; }
    if (m.op === 'deploy') { add('CBRC-20', 'makes a new token: ' + N(m.tick)); if (numOk(m.max)) add('most there can be', comma(m.max)); if (numOk(m.lim)) add('each mint', 'up to ' + comma(m.lim)); if (numOk(m.dec)) add('decimals', m.dec); }
    else if (m.op === 'xmail') add('CBRC-20', 'asks to send ' + comma(m.amt) + ' ' + N(m.tick) + (m.to.length > 1 ? ' to ' + m.to.length + ' addresses' : ' to one address'));
    else add('CBRC-20', (m.op === 'mint' ? 'mints ' : 'gets ready to send ') + comma(m.amt) + ' ' + N(m.tick));
    return R;
  }
  const NOTE = 'what it asks for, from the inscription\u2019s own metaprotocol field. Whether CBRC-20 counted it is not in the block';
  return {VERSION, NOTE, read, word, say, cborMap};
});
