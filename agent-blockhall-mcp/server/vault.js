/* Quantum Vault Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads a Bitcoin block's own bytes and says where a "quantum vault" is made or opened: a lock built from hashes and one-time
   secrets instead of a wallet key, which works under Bitcoin's rules as they are today (no upgrade).
   It knows four designs, each written from the locks the chain itself shows (nothing here is copied from anyone's code):
     - Espresso PQSB (SegWit): at rest the chain shows only the lock's fingerprint, so a vault of this kind is seen only when it
       is opened. Read from the openings in blocks 978,456, 978,542 and 978,653, and (its first version) 978,237, 978,245
       and 978,324. Its newest form (Espresso's "tags over groups", since December 2026) is read from the openings in blocks
       979,278, 980,725 and 981,138: the same table and signature checks, with a tag for each group of secrets picked.
     - Espresso PQSB (Legacy): its lock is written out in full on the chain, so it is seen from the moment it is made.
       Read from the vault made in block 978,535 (opened in block 978,560).
     - Fireblocks PQB: its lock is written out in full too. Read from the vaults made in blocks 978,393 and 978,560.
     - StarkWare QSB: its lock is written out in full too. Read from the vaults made in blocks 945,090, 949,973, 958,306
       (opened in block 964,199) and 977,737 (opened in block 978,411).
   What it says is which design a lock has. It does NOT say a lock is safe: these designs are new research that nobody outside
   has checked. A vault of a design it does not know, or of a known design with other settings, is not seen (it says nothing,
   never a guess). An opening is proven only when the coin it spends is locked to exactly that lock (confirm(), below).
   The same file is for the portal's pages, its GitHub jobs and the free Agent Blockhall MCP tool. Fetching is left to whoever
   uses it. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.QVault = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.2.0';

  // SHA-256, in plain JavaScript (so the same file works in a page, a job and the tool, with nothing to wait for)
  const K = new Uint32Array(64); (function () { let n = 0; for (let c = 2; n < 64; c++) { let p = true; for (let d = 2; d * d <= c; d++) if (c % d === 0) { p = false; break; } if (p) K[n++] = (Math.cbrt(c) % 1) * 4294967296; } })();
  function sha256(m) {
    const l = m.length, n = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(n), w = new Uint32Array(64), dv = new DataView(b.buffer);
    b.set(m); b[l] = 0x80; dv.setUint32(n - 8, Math.floor(l / 536870912)); dv.setUint32(n - 4, (l << 3) >>> 0);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    for (let o = 0; o < n; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
      for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) + w[i - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10))) >>> 0; }
      let a = h0, bb = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) { const t1 = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0, t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & bb) ^ (a & c) ^ (bb & c))) >>> 0; h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = bb; bb = a; a = (t1 + t2) >>> 0; }
      h0 = (h0 + a) >>> 0; h1 = (h1 + bb) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0; h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    const out = new Uint8Array(32), ov = new DataView(out.buffer); [h0, h1, h2, h3, h4, h5, h6, h7].forEach((v, i) => ov.setUint32(i * 4, v)); return out;
  }
  const hex = b => { let s = ''; for (let i = 0; i < b.length; i++) s += (b[i] < 16 ? '0' : '') + b[i].toString(16); return s; };
  const txidOf = core => hex(sha256(sha256(core)).reverse());

  const DESIGNS = {
    'espresso-pqsb-segwit': {name: 'Espresso PQSB (SegWit)', by: 'Espresso Systems', seen: 'only when the vault is opened: at rest the chain shows just the lock\'s fingerprint'},
    'espresso-pqsb-legacy': {name: 'Espresso PQSB (Legacy)', by: 'Espresso Systems', seen: 'from the moment it is made: its lock is written out in full on the chain'},
    'fireblocks-pqb': {name: 'Fireblocks PQB', by: 'Fireblocks', seen: 'from the moment it is made: its lock is written out in full on the chain'},
    'starkware-qsb': {name: 'StarkWare QSB', by: 'StarkWare', seen: 'from the moment it is made: its lock is written out in full on the chain'}
  };
  const NOTE = 'This says which design a lock has, from the chain\'s own bytes. It does not say the lock is safe: these designs are new research that nobody outside has checked.';

  // a script as a list of [opcode, pushed bytes or null]; null when a push runs off the end
  function ops(b) {
    const o = []; let p = 0;
    while (p < b.length) { const c = b[p++]; let l = -1;
      if (c >= 1 && c <= 75) l = c; else if (c === 76) { if (p >= b.length) return null; l = b[p++]; } else if (c === 77) { if (p + 2 > b.length) return null; l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) return null;
      if (l >= 0) { if (p + l > b.length) return null; o.push([c, b.subarray(p, p + l)]); p += l; } else o.push([c, null]); }
    return o;
  }
  const ROLL = 0x7a, PICK = 0x79, ADD = 0x93, MIN = 0xa3, H160 = 0xa9, RMD = 0xa6, EQV = 0x88, DROP2 = 0x6d, OVER = 0x78, OP3 = 0x53, CSV_ = 0xad, SIZE = 0x82, SEP = 0xab, CS = 0xac;
  // one signature check, exactly as the vaults on the chain write it:
  // OVER 3 PICK CHECKSIGVERIFY 3 PICK SIZE <1 byte> EQUALVERIFY OVER CHECKSIGVERIFY CODESEPARATOR CHECKSIGVERIFY CHECKSIGVERIFY
  const GROUP = [OVER, OP3, PICK, CSV_, OP3, PICK, SIZE, -1, EQV, OVER, CSV_, SEP, CSV_, CSV_];
  function pqsbSegwit(script) {
    if (!script || script.length < 600 || script.length > 10000) return null;
    const o = ops(script); if (!o) return null;
    return pqsbPlain(o) || pqsbTagged(o);
  }
  function pqsbPlain(o) {
    let i = 0, hashes = 0;
    while (i < o.length && o[i][1] && o[i][1].length === 20) { hashes++; i++; }   // 1. the table of hashed one-time secrets
    if (hashes < 40) return null;
    // 2. picking secrets out and checking each against its hash. One check, as the vaults on the chain write it:
    //    <place> ROLL-or-PICK [number ADD] ROLL <place> PICK-or-ROLL HASH160-or-RIPEMD160 EQUALVERIFY
    //    (the first version's last check holds its pick inside the table first: <place> ROLL <limit> MIN ROLL ...)
    const place = x => !!x && (x[1] ? x[1].length >= 1 && x[1].length <= 2 : x[0] === 0 || (x[0] >= 0x51 && x[0] <= 0x60)), is = (x, c) => !!x && x[0] === c && !x[1];
    let checks = 0;
    while (i < o.length && !is(o[i], DROP2)) {
      let j = i;
      if (!place(o[j++])) return null;
      if (!(is(o[j], ROLL) || is(o[j], PICK))) return null; j++;
      if (o[j] && !o[j][1] && o[j][0] >= 0x51 && o[j][0] <= 0x60 && is(o[j + 1], ADD)) j += 2;
      else if (place(o[j]) && is(o[j + 1], MIN)) j += 2;
      if (!is(o[j++], ROLL)) return null;
      if (!place(o[j++])) return null;
      if (!(is(o[j], PICK) || is(o[j], ROLL))) return null; j++;
      if (!(is(o[j], H160) || is(o[j], RMD))) return null; j++;
      if (!is(o[j++], EQV)) return null;
      checks++; i = j;
    }
    if (checks < 6) return null;
    let drops = 0; while (i < o.length && is(o[i], DROP2)) { drops++; i++; }       // 3. clearing the table away
    if (drops < 8) return null;
    let sigs = 0;                                                                 // 4. the signature checks that tie the opening to this one transaction
    for (;;) { let ok = i + GROUP.length <= o.length; for (let k = 0; ok && k < GROUP.length; k++) { const x = o[i + k]; ok = GROUP[k] === -1 ? !!x[1] && x[1].length === 1 : x[0] === GROUP[k] && !x[1]; } if (!ok) break; sigs++; i += GROUP.length; }
    if (sigs < 6) return null;
    if (i + 2 !== o.length || !o[i][1] || o[i][1].length !== 33 || !is(o[i + 1], CS)) return null;   // 5. one ordinary key and signature at the end
    return {design: 'espresso-pqsb-segwit', hashes, hashChecks: checks, signatureChecks: sigs};
  }
  // Espresso PQSB (SegWit), its newest form (23 Dec 2026): the table, the signature checks and the ending are the same; the secrets
  // are picked in groups of two or three, and each group is tied together by a tag, checked first. Every count must agree: a
  // signature check for each secret picked, and exactly the hashes left over cleared away. As the vaults on the chain write it:
  //    a group's tag:     (<place> ROLL) twice or three times, 2DUP SUB ABS or 3DUP SUB ADD/SUB, ROLL <place> ROLL RIPEMD160 EQUALVERIFY
  //    a pick of a group: ROLL <place> PICK HASH160 EQUALVERIFY
  //    a pick on its own: <place> ROLL ROLL <place> PICK HASH160 EQUALVERIFY
  function pqsbTagged(o) {
    const is = (x, c) => !!x && x[0] === c && !x[1], place = x => !!x && (x[1] ? x[1].length >= 1 && x[1].length <= 2 : x[0] === 0 || (x[0] >= 0x51 && x[0] <= 0x60));
    const line = (at, codes) => codes.every((c, k) => c === -1 ? place(o[at + k]) : is(o[at + k], c));
    let i = 0, hashes = 0; while (i < o.length && o[i][1] && o[i][1].length === 20) { hashes++; i++; }
    if (hashes < 40) return null;
    let tags = 0, picks = 0, due = 0;   // (due: picks a group's tag still owes)
    for (;;) {
      if (is(o[i], ROLL)) { if (!due || !line(i, [ROLL, -1, PICK, H160, EQV])) return null; i += 5; due--; picks++; continue; }
      if (!line(i, [-1, ROLL])) break;
      if (is(o[i + 2], ROLL)) { if (!line(i + 3, [-1, PICK, H160, EQV])) return null; i += 7; picks++; continue; }
      let g = 1; while (g < 4 && line(i + 2 * g, [-1, ROLL])) g++;
      i += 2 * g;
      if (g === 2 ? !line(i, [0x6e, 0x94, 0x90]) : g !== 3 || !(line(i, [0x6f, 0x94, ADD]) || line(i, [0x6f, 0x94, 0x94]))) return null;
      if (!line(i + 3, [ROLL, -1, ROLL, RMD, EQV])) return null;
      i += 8; tags++; due += g;
    }
    if (!tags || due || picks < 6) return null;
    const left = hashes - tags - picks; if (left < 0) return null;
    for (let k = 0; k < left >> 1; k++) if (!is(o[i++], DROP2)) return null;
    if (left & 1 && !is(o[i++], 0x75)) return null;
    for (let n = 0; n < picks; n++) { for (let k = 0; k < GROUP.length; k++) { const x = o[i + k]; if (!x || (GROUP[k] === -1 ? !x[1] || x[1].length !== 1 : x[0] !== GROUP[k] || x[1])) return null; } i += GROUP.length; }
    if (i + 2 !== o.length || !o[i][1] || o[i][1].length !== 33 || !is(o[i + 1], CS)) return null;
    return {design: 'espresso-pqsb-segwit', hashes, hashChecks: picks + tags, signatureChecks: picks, tags};
  }
  // StarkWare QSB, as the vaults on the chain write it. The pin: a fixed signature checked against a key the opening brings,
  // then that key's hash checked as a signature. Then two rounds, each: a table of hashed one-time secrets, as many tiny
  // 9-byte signatures, 9 picks from the table (up to 3 of the last with no hash to check), the round's key hashed and checked as
  // a signature, and a 10-of-10 signature check that ties the picks to this one transaction.
  // Two forms are on the chain: the key hashed once (blocks 949,973, 958,306 and 977,737) or twice (block 945,090). Round one
  // ends in CHECKMULTISIG in the three oldest and in CHECKMULTISIGVERIFY in the newest.
  // Read as a line of words: p20 is a 20-byte piece; the rest are opcodes, 7a ROLL, a3 MIN, 76 DUP, 93 ADD, a9 HASH160,
  // 88 EQUALVERIFY, a8 SHA256, ad CHECKSIGVERIFY, 5a the number 10, ae CHECKMULTISIG, af CHECKMULTISIGVERIFY.
  const QPICK = 'p2 7a p2|p1 a3 76 p2 93 7a p2 7a a9 88'.split(' '), QFREE = '7a p2 7a p2|p1 a3'.split(' ');
  const QEND1 = '7a p2 7a 76 a8 p2 7a ad 5a 51|52 7a'.split(' '), QEND2 = '7a p2 7a p2 7a 76 7b 63 a8 68 a8 p2 7a ad 5a 52 7a'.split(' ');
  function qsb(o) {
    const t = o.map(x => x[1] ? 'p' + x[1].length : x[0].toString(16)); let i = 0;
    const eat = list => { for (let k = 0; k < list.length; k++) { const w = list[k], v = t[i + k]; if (v === undefined || (w.indexOf('|') < 0 ? v !== w : w.split('|').indexOf(v) < 0)) return false; } i += list.length; return true; };
    const run = w => { let n = 0; while (t[i] === w) { n++; i++; } return n; };
    if (!eat(['p55|p56', '78', 'ad'])) return null;                               // the pin
    const twice = eat(['7c', '63', 'a8', '68', 'a8']); if (!twice && !eat(['a8'])) return null;
    if (!eat(['7c', 'ad'])) return null;
    let size = 0;
    for (let r = 0; r < 2; r++) {                                                 // the two rounds
      const n = run('p20'); if (n < 100 || n > 160 || run('p9') !== n || (r && n !== size)) return null; size = n;
      if (!eat(['0', 'p55|p56']) || !eat(QPICK)) return null;
      let picks = 1, free = 0; while (eat(['7a'].concat(QPICK))) picks++;
      while (eat(QFREE)) free++;
      if (picks + free !== 9 || free > 3 || !eat(twice ? QEND2 : QEND1)) return null;
      for (let k = 0; k < 9; k++) if (!eat(['p2', '7a'])) return null;
      if (!eat(['5a', r ? 'ae' : 'ae|af'])) return null;
    }
    if (i !== t.length) return null;
    for (const x of o) if (x[1] && x[1].length === 9) { const b = x[1]; if (b[0] !== 0x30 || b[1] !== 6 || b[2] !== 2 || b[3] !== 1 || b[5] !== 2 || b[6] !== 1) return null; }   // each tiny signature in its plain form
    return {design: 'starkware-qsb', hashes: 2 * size};
  }
  // two designs whose lock is written out in full have one exact form each (every opcode and every push size in order; for
  // Fireblocks PQB also every fixed value, since two vaults on the chain agree on all of them: only the 20-byte hashes differ)
  function form(o, fixed) { let s = ''; for (const x of o) s += x[1] ? 'p' + x[1].length + (fixed && x[1].length !== 20 ? ':' + hex(x[1]) : '') + ' ' : x[0].toString(16) + ' '; return hex(sha256(new TextEncoder().encode(s))); }
  const FORMS = {
    "4696:bb02e750aebb498965d2a2b532642b1ab5ae0f83e256cc7721d2e68a87a125fe":"fireblocks-pqb",
    "9987:d30ffd697da9e1ee7fdd4b1b24d865e6f6487b49e60001e03bef811973f4860f":"espresso-pqsb-legacy"
  };
  const FORM_SIZES = {}; for (const k in FORMS) FORM_SIZES[k.split(':')[0]] = true;
  function writtenOut(script) {
    if (!script || script.length < 600 || script.length > 10000) return null;
    const o = ops(script); if (!o) return null;
    const d = FORM_SIZES[script.length] ? FORMS[script.length + ':' + form(o, true)] || FORMS[script.length + ':' + form(o, false)] : null;
    if (!d) return qsb(o);
    let hashes = 0; for (const x of o) if (x[1] && x[1].length === 20) hashes++;
    return {design: d, hashes};
  }
  // which design is this lock? where: 'witness' (a lock shown when a coin is spent) or 'output' (a lock written out in an output)
  function lockDesign(script, where) {
    const r = where === 'witness' ? pqsbSegwit(script) : where === 'output' ? writtenOut(script) : pqsbSegwit(script) || writtenOut(script);
    return r ? Object.assign(r, {name: DESIGNS[r.design].name, lockBytes: script.length}) : null;
  }

  // one transaction's parts, from bytes X starting at p. core: the bytes its id is made from
  function readTx(X, p0) {
    let p = p0 || 0; const a = p;
    const vi = () => { const f = X[p++]; if (f < 253) return f; const n = f === 253 ? 2 : f === 254 ? 4 : 8; let v = 0; for (let i = 0; i < n; i++) v += X[p++] * 2 ** (8 * i); return v; };
    p += 4; let sw = 0; if (X[p] === 0 && X[p + 1] === 1) { sw = 1; p += 2; }
    const s = p, nin = vi(), ins = new Array(nin);
    for (let i = 0; i < nin; i++) { const at = p; p += 36; const l = vi(); ins[i] = {at, sig: [p, p + l], w: null}; p += l + 4; }
    const nout = vi(), outs = new Array(nout);
    for (let i = 0; i < nout; i++) { const vo = p; p += 8; const l = vi(); outs[i] = {vo, spk: [p, p + l]}; p += l; }
    const e = p;
    if (sw) for (let i = 0; i < nin; i++) { const n = vi(), w = new Array(n); for (let k = 0; k < n; k++) { const l = vi(); w[k] = [p, p + l]; p += l; } ins[i].w = w; }
    p += 4;
    if (p > X.length) throw new Error('not a whole transaction');
    return {a, s, e, end: p, ins, outs,
      id() { const c = new Uint8Array(4 + (e - s) + 4); c.set(X.subarray(a, a + 4)); c.set(X.subarray(s, e), 4); c.set(X.subarray(p - 4, p), 4 + e - s); return txidOf(c); },
      spends(i) { const at = ins[i].at; let v = 0; for (let k = 3; k >= 0; k--) v = v * 256 + X[at + 32 + k]; return {txid: hex(X.slice(at, at + 32).reverse()), vout: v}; },
      sats(i) { let v = 0; for (let k = 7; k >= 0; k--) v = v * 256 + X[outs[i].vo + k]; return v; }};
  }
  // a whole block (its raw bytes): every vault made in it, every vault opened in it, and every spend that may be opening a
  // written-out vault (that one needs the coin it spends looked up: see confirm). Also unknown: big locks of no design it knows
  // (a written-out lock of 600 bytes or more, or one shown by a spend with 30 or more unlocking pieces): never marked as a vault,
  // only listed, so a new design is noticed.
  function scanBlock(X) {
    if (!(X instanceof Uint8Array) || X.length < 81) throw new Error('not a block');
    let p = 80; const f = X[p++]; let ntx = f; if (f >= 253) { const n = f === 253 ? 2 : f === 254 ? 4 : 8; ntx = 0; for (let i = 0; i < n; i++) ntx += X[p++] * 2 ** (8 * i); }
    const made = [], opened = [], mayOpen = [], unknown = [];
    for (let t = 0; t < ntx && p < X.length; t++) {
      const T = readTx(X, p); p = T.end; if (!t) continue;
      let id = null; const txid = () => id || (id = T.id());
      T.outs.forEach((o, i) => { const l = o.spk[1] - o.spk[0]; if (l < 600 || X[o.spk[0]] === 0x6a) return; const d = lockDesign(X.subarray(o.spk[0], o.spk[1]), 'output'); if (d) made.push(Object.assign({tx: txid(), n: t, output: i, sats: T.sats(i), inputs: T.ins.map((_, k) => T.spends(k))}, d)); else unknown.push({tx: txid(), n: t, output: i, lockBytes: l, what: 'a written-out lock of no known design'}); });
      T.ins.forEach((x, i) => {
        const sl = x.sig[1] - x.sig[0];
        if (x.w && x.w.length >= 3 && !sl) {
          const lw = x.w[x.w.length - 1]; if (lw[1] - lw[0] < 600) return;
          const lock = X.subarray(lw[0], lw[1]), d = lockDesign(lock, 'witness');
          if (d) opened.push(Object.assign({tx: txid(), n: t, input: i, spends: T.spends(i), lockSha256: hex(sha256(lock)), proven: false}, d));
          else if (x.w.length >= 30 && !(lw[1] - lw[0] >= 33 && (lw[1] - lw[0] - 33) % 32 === 0 && (X[lw[0]] & 0xfe) === 0xc0)) unknown.push({tx: txid(), n: t, input: i, lockBytes: lw[1] - lw[0], what: 'a lock of no known design, shown by a spend with ' + x.w.length + ' unlocking pieces'});
        } else if ((!x.w || !x.w.length) && sl >= 600) {
          const o = ops(X.subarray(x.sig[0], x.sig[1])); if (!o || o.length < 30 || o.some(q => !q[1] && q[0] !== 0 && !(q[0] >= 0x4f && q[0] <= 0x60))) return;
          mayOpen.push({tx: txid(), n: t, input: i, spends: T.spends(i), unlockBytes: sl});
        }
      });
    }
    return {made, opened, mayOpen, unknown, note: NOTE};
  }
  // an opening, checked against the chain. ev: one entry of opened or mayOpen; prevTx: the raw bytes of the transaction that made
  // the coin it spends. Proven only when that transaction is the one named, and the coin is locked to exactly this lock
  // (its fingerprint, for a SegWit vault) or by a written-out lock of a known design.
  function confirm(ev, prevTx) {
    const T = readTx(prevTx, 0);
    if (T.id() !== ev.spends.txid) return {proven: false, why: 'that is not the transaction this opening spends from'};
    const o = T.outs[ev.spends.vout]; if (!o) return {proven: false, why: 'that transaction has no such output'};
    const spk = prevTx.subarray(o.spk[0], o.spk[1]), sats = T.sats(ev.spends.vout);
    if (ev.lockSha256) {
      const ok = spk.length === 34 && spk[0] === 0 && spk[1] === 32 && hex(spk.subarray(2)) === ev.lockSha256;
      return ok ? {proven: true, design: ev.design, name: ev.name, sats} : {proven: false, why: 'the coin it spends is not locked to this lock\'s fingerprint'};
    }
    const d = lockDesign(spk, 'output');
    return d ? Object.assign({proven: true, sats}, d) : {proven: false, why: 'the coin it spends was not behind a written-out lock of a known design'};
  }

  return {VERSION, DESIGNS, NOTE, lockDesign, scanBlock, confirm, readTx, sha256, hex};
});
