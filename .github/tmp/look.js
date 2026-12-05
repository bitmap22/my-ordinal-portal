// TEMPORARY, read-only: what is in block 978,903 (and the blocks round it)? Read from the blocks' own bytes. Removed afterwards.
const A = 'https://mempool.space/api', B = 'https://blockstream.info/api';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(u, as) { for (let k = 0; k < 5; k++) { try { const r = await fetch(u, {headers: {'user-agent': 'ordportal-quantum-vault-read'}}); if (r.status === 404) return null; if (r.ok) return as === 'bytes' ? new Uint8Array(await r.arrayBuffer()) : (await r.text()).trim(); } catch (e) {} await sleep(1500 * (k + 1)); } return undefined; }
const QV = require('../../agent-blockhall-mcp/server/vault.js');
const hex = QV.hex;
function ops(b) { const o = []; let p = 0; while (p < b.length) { const c = b[p++]; let l = -1; if (c >= 1 && c <= 75) l = c; else if (c === 76) { l = b[p++]; } else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) { l = (b[p] | b[p + 1] << 8 | b[p + 2] << 16 | b[p + 3] << 24) >>> 0; p += 4; } if (l >= 0) { if (p + l > b.length) return null; o.push([c, b.subarray(p, p + l)]); p += l; } else o.push([c, null]); } return o; }
const kind = spk => { const l = spk.length; if (l === 22 && spk[0] === 0 && spk[1] === 20) return 'p2wpkh'; if (l === 34 && spk[0] === 0 && spk[1] === 32) return 'p2wsh'; if (l === 34 && spk[0] === 0x51 && spk[1] === 32) return 'p2tr'; if (l === 25 && spk[0] === 0x76) return 'p2pkh'; if (l === 23 && spk[0] === 0xa9) return 'p2sh'; if (spk[0] === 0x6a) return 'opreturn' + (spk[1] === 0x5d ? '-rune' : ''); if (l === 4 && spk[0] === 0x51 && spk[1] === 2) return 'anchor'; return 'bare' + l; };
function profile(X, h) {
  let p = 80; const f = X[p++]; let ntx = f; if (f >= 253) { const n = f === 253 ? 2 : 4; ntx = 0; for (let i = 0; i < n; i++) ntx += X[p++] * 2 ** (8 * i); }
  const rows = [], count = {}, ctype = {}, bump = (o, k, n) => { o[k] = (o[k] || 0) + (n || 1); };
  let insc = 0;
  for (let t = 0; t < ntx; t++) {
    const T = QV.readTx(X, p), size = T.end - p; p = T.end;
    const row = {n: t, id: null, size, ins: T.ins.length, outs: T.outs.length, notes: []}; const outk = {};
    T.outs.forEach((o, i) => { const spk = X.subarray(o.spk[0], o.spk[1]), k = kind(spk); bump(outk, k); bump(count, 'out:' + (k.startsWith('bare') ? 'bare' : k)); if (k.startsWith('bare') && spk.length >= 60) row.notes.push('bare output ' + spk.length + 'B starting ' + hex(spk.subarray(0, 12))); if (k.startsWith('opreturn') && spk.length > 83) row.notes.push('big OP_RETURN ' + spk.length + 'B'); });
    let wbytes = 0, maxItems = 0, big = 0, tins = 0;
    T.ins.forEach((x, i) => { const sl = x.sig[1] - x.sig[0]; if (sl >= 300) row.notes.push('input ' + i + ' scriptSig ' + sl + 'B');
      if (!x.w || !x.w.length) return; maxItems = Math.max(maxItems, x.w.length);
      for (const w of x.w) wbytes += w[1] - w[0];
      const last = x.w[x.w.length - 1], ll = last[1] - last[0];
      const annex = X[last[0]] === 0x50 && x.w.length >= 2;
      // taproot script path: second to last is the script, last is the control block (33 + 32k, first byte c0/c1)
      const cb = ll >= 33 && (ll - 33) % 32 === 0 && (X[last[0]] & 0xfe) === 0xc0 && x.w.length >= 2;
      const scr = cb ? x.w[x.w.length - 2] : last, s = X.subarray(scr[0], scr[1]);
      if (cb) { tins++; let at = -1; for (let q = 0; q + 6 <= s.length; q++) if (s[q] === 0 && s[q + 1] === 0x63 && s[q + 2] === 3 && s[q + 3] === 0x6f && s[q + 4] === 0x72 && s[q + 5] === 0x64) { at = q; insc++; row.insc = (row.insc || 0) + 1; let ct = '?'; if (s[q + 6] === 1 && s[q + 7] === 1) { const l = s[q + 8]; ct = Buffer.from(s.subarray(q + 9, q + 9 + l)).toString('latin1').split(';')[0]; } else if (s[q + 6] === 0x51) { const l = s[q + 7]; ct = Buffer.from(s.subarray(q + 8, q + 8 + l)).toString('latin1').split(';')[0]; } bump(ctype, ct); q += 6; }
        if (at < 0 && s.length >= 200) { big++; row.notes.push('input ' + i + ' taproot script ' + s.length + 'B, ' + x.w.length + ' pieces, starts ' + hex(s.subarray(0, 10))); } }
      else if (!cb && ll >= 200 && x.w.length >= 3) { const o = ops(s), d = QV.lockDesign(s, 'witness'); const cnt = {}; if (o) for (const y of o) bump(cnt, y[1] ? 'p' + y[1].length : y[0].toString(16)); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 7).map(e => e[0] + 'x' + e[1]).join(' ');
        row.notes.push('input ' + i + ' witness script ' + ll + 'B, ' + x.w.length + ' pieces' + (d ? ' = ' + d.name : ' [' + top + ']') + ' spends ' + T.spends(i).txid.slice(0, 10) + ':' + T.spends(i).vout); } });
    row.wbytes = wbytes; row.maxItems = maxItems; row.outk = outk; row.T = T; row.at = p - size;
    if (row.notes.length || row.insc) row.id = T.id();
    rows.push(row);
  }
  console.log('PROFILE block ' + h + ': ' + ntx + ' txs, ' + X.length + ' bytes; inscriptions ' + insc + ' ' + JSON.stringify(ctype) + '; outputs ' + JSON.stringify(count));
  const noted = rows.filter(r => r.notes.length);
  console.log('PROFILE txs with something unusual: ' + noted.length);
  // group the unusual ones by what they are, so a crowd of the same kind shows as one line
  const groups = {}; for (const r of noted) { const key = r.notes.map(n => n.replace(/input \d+ /, 'input N ').replace(/spends .*/, '').replace(/starts .*/, '').replace(/starting .*/, '')).join(' | ') + ' ; ins=' + r.ins + ' outs=' + r.outs + ' ' + JSON.stringify(r.outk); (groups[key] = groups[key] || []).push(r); }
  for (const [k, L] of Object.entries(groups).sort((a, b) => b[1].length - a[1].length).slice(0, 40)) console.log('GROUP x' + L.length + ' (tx #' + L.slice(0, 6).map(r => r.n).join(',#') + (L.length > 6 ? ',…' : '') + ') size ' + L[0].size + 'B: ' + k + ' e.g. ' + L[0].id + ' :: ' + L[0].notes.join(' | ').slice(0, 400));
  const bigs = rows.slice(1).sort((a, b) => b.size - a.size).slice(0, 12); for (const r of bigs) console.log('BIG tx #' + r.n + ' ' + (r.id || r.T.id()) + ' ' + r.size + 'B ins=' + r.ins + ' outs=' + r.outs + ' insc=' + (r.insc || 0) + ' maxPieces=' + r.maxItems + ' ' + JSON.stringify(r.outk) + ' ' + r.notes.join(' | ').slice(0, 300));
  const many = rows.slice(1).filter(r => r.ins >= 50 || r.outs >= 100).slice(0, 10); for (const r of many) console.log('MANY tx #' + r.n + ' ' + r.T.id() + ' ins=' + r.ins + ' outs=' + r.outs + ' ' + JSON.stringify(r.outk));
  const cb = rows[0].T, sig = X.subarray(cb.ins[0].sig[0], cb.ins[0].sig[1]); console.log('COINBASE text: ' + Buffer.from(sig).toString('latin1').replace(/[^\x20-\x7e]/g, '.').slice(0, 120));
}
(async () => {
  console.log('READER ' + QV.VERSION);
  const tip = +(await get(A + '/blocks/tip/height')); console.log('TIP ' + tip);
  for (let h = 978899; h <= Math.min(tip, 978915); h++) {
    const [ha, hb] = [await get(A + '/block-height/' + h), await get(B + '/block-height/' + h)]; if (!ha) { console.log('BLOCK ' + h + ' could not be read'); continue; }
    const X = await get(A + '/block/' + ha + '/raw', 'bytes'); if (!X) { console.log('BLOCK ' + h + ' bytes could not be read'); continue; }
    const R = QV.scanBlock(X);
    console.log('BLOCK ' + h + ' idsAgree=' + (hb ? ha === hb : null) + ' bytes=' + X.length + ' made=' + R.made.length + ' opened=' + R.opened.length + ' mayOpen=' + R.mayOpen.length + ' unknown=' + R.unknown.length);
    for (const m of R.made) console.log('  MADE #' + m.n + ' ' + m.tx + ':' + m.output + ' ' + m.design + ' sats=' + m.sats);
    for (const ev of R.opened.concat(R.mayOpen)) { const hx = await get(A + '/tx/' + ev.spends.txid + '/hex'); let c; try { c = hx ? QV.confirm(ev, Uint8Array.from(Buffer.from(hx, 'hex'))) : {proven: false, why: 'could not be read'}; } catch (e) { c = {proven: false, why: e.message}; }
      console.log('  ' + (ev.lockSha256 ? 'OPENED #' : 'MAY-OPEN #') + ev.n + ' ' + ev.tx + ' input ' + ev.input + ' spends ' + ev.spends.txid + ':' + ev.spends.vout + (ev.design ? ' ' + ev.design + ' lockBytes=' + ev.lockBytes : ' unlockBytes=' + ev.unlockBytes) + ' => ' + JSON.stringify(c)); }
    for (const u of R.unknown) console.log('  UNKNOWN #' + u.n + ' ' + u.tx + ' ' + (u.output !== undefined ? 'output ' + u.output : 'input ' + u.input) + ' lockBytes=' + u.lockBytes + ' ' + u.what);
    if (h >= 978902 && h <= 978904) profile(X, h);
  }
  console.log('DONE');
})().catch(e => { console.log('ERR ' + (e && e.stack || e)); process.exit(1); });
