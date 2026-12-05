#!/usr/bin/env node
/* A try-out, not part of the portal: reads real Bitcoin blocks with the old reader (the one live on main) and the new one, and
   prints what each finds, so the new rules can be checked for false alarms on real inscriptions before anything goes live.
   It saves nothing and changes nothing. Removed before the change is merged.
   Usage: node try.js <folder with the old server files> <block heights, comma separated>
   © 2026 bitmap22. All rights reserved. */
'use strict';
const path = require('path'), zlib = require('zlib');
const SRV = path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server');
const BM = require(path.join(SRV, 'manifest.js')), NEW = require(path.join(SRV, 'safety.js')), OLD = process.argv.includes('--full') ? null : require(path.join(path.resolve(process.argv[2]), 'safety.js'));   // (the old reader is only needed to compare)
const heights = String(process.argv[3] || '').split(',').map(Number).filter(Boolean);
const MIRRORS = ['https://mempool.space', 'https://blockstream.info', 'https://ordpool.space'], sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(p, bin) { let err; for (let round = 0; round < 3; round++) { for (const m of MIRRORS) { try { const r = await fetch(m + p, {headers: {'User-Agent': 'agent-blockhall-mcp/safety-scan-tryout (+https://ordportal.com/safety-scan.html)'}, signal: AbortSignal.timeout(90000)}); if (!r.ok) throw new Error('http ' + r.status); return bin ? new Uint8Array(await r.arrayBuffer()) : (await r.text()).trim(); } catch (e) { err = e; } } await sleep(4000); } throw err; }
const PIC = /^image\/(png|jpeg|jpg|webp|gif|avif|bmp|tiff)$/;
const census = {}, encs = {}, tallyN = {}, tallyO = {}, ex = {}; let ins = 0, delegates = 0, withMeta = 0, withProps = 0, untyped = 0, untypedWordy = 0, tNew = 0, tOld = 0, cut = 0, packed = 0, charset = {}, picNotes = 0, slow = [];
const key = f => f.kind + ' | ' + f.what.replace(/\d[\d,]*/g, 'N');
const note = (k, id, f, src) => { tallyN[k] = (tallyN[k] || 0) + 1; if (!src.has(k)) (ex[k] = ex[k] || []).length < 4 && ex[k].push(id.slice(0, 12) + '…' + id.slice(-3) + ' «' + String((f.sample || {}).untrusted || '').replace(/\s+/g, ' ').slice(0, 110) + '»'); };
// --full: the whole new scan (pictures, delegates, loaded files and all) on the given blocks, one by one, saving nothing
if (process.argv.includes('--full')) {
  const {btcBlock} = require('./scan.js');
  (async () => {
    for (const h of heights) {
      const t = Date.now(); let R; try { R = await btcBlock(h); } catch (e) { console.log('block ' + h + ' not read: ' + String(e.message || e)); continue; }
      const tally = {}; for (const f of R.found) for (const k of f.kinds) tally[k] = (tally[k] || 0) + 1;
      console.log('\nblock ' + h + ': ' + R.inscriptions + ' inscriptions, ' + Math.round((Date.now() - t) / 1000) + ' s; pictures ' + R.pictures + ', films ' + R.films + ', models ' + R.models + ', sounds ' + R.sounds + ', text ' + R.text + '; not looked ' + R.notLooked + ' ' + JSON.stringify(R.notLookedWhy) + (R.timeUp ? ' (TIME UP)' : '') + '; asked ordinals.com ' + R.askedOrdinals + '; marked ' + R.found.length + ' ' + JSON.stringify(tally));
      const whats = {}; for (const f of R.found) for (const x of f.finds) { const k = x.kind + ' | ' + x.what.replace(/\d[\d,.]*/g, 'N'); (whats[k] = whats[k] || []).push(f.id.slice(0, 10) + (f.delegateOf ? ' (delegate)' : '') + ' ' + (f.contentType || '-') + (x.sample ? ' «' + String(x.sample.untrusted).replace(/\s+/g, ' ').slice(0, 90) + '»' : '')); }
      for (const [k, v] of Object.entries(whats).sort((a, b) => b[1].length - a[1].length)) { console.log(String(v.length).padStart(6) + '  ' + k); for (const e of v.slice(0, 2)) console.log('            ' + e); }
    }
  })().catch(e => { console.log('stopped: ' + (e && e.stack || e)); process.exit(1); });
} else (async () => {
  for (const h of heights) {
    let X, hash; try { hash = await get('/api/block-height/' + h); X = await get('/api/block/' + hash + '/raw', true); } catch (e) { console.log('block ' + h + ' not read: ' + e.message); continue; }
    const bodies = []; const scan = BM.scanBlock(X, h, {onBody: (n, index, ty, pieces, enc, more) => bodies.push({n, index, ty, pieces, enc, more})});
    let nb = 0, marksN = 0, marksO = 0; const t0 = Date.now();
    for (const b of bodies) {
      ins++; nb++; const id = scan.txs[b.n].txid + 'i' + b.index, more = b.more;
      let buf = Buffer.concat(b.pieces.map(p => Buffer.from(p.buffer, p.byteOffset, p.length)));
      const ty = b.ty === 'delegate' ? '(delegate)' : b.ty || '(no type)'; census[ty] = census[ty] || [0, 0]; census[ty][0]++; census[ty][1] += buf.length;
      if (more.delegateOf) delegates++; if (more.metadata.length) withMeta++; if (more.properties.length) withProps++;
      const cs = /charset\s*=\s*["']?([\w.:-]+)/i.exec(more.type || ''); if (cs) charset[cs[1].toLowerCase()] = (charset[cs[1].toLowerCase()] || 0) + 1;
      let oldBuf = buf, opened = true;
      if (b.enc) { const name = more.encoding || '(empty)'; encs[name] = (encs[name] || 0) + 1; try { oldBuf = zlib.brotliDecompressSync(buf, {maxOutputLength: 8e6}); } catch (e) { oldBuf = null; }
        try { buf = /^(br)?$/.test(more.encoding) ? zlib.brotliDecompressSync(buf, {maxOutputLength: 8e6}) : /gzip/.test(more.encoding) ? zlib.gunzipSync(buf, {maxOutputLength: 8e6}) : more.encoding === 'deflate' ? zlib.inflateSync(buf, {maxOutputLength: 8e6}) : null; } catch (e) { buf = null; } if (!buf) opened = false; }
      // the old way: only files with a type that says text, taken for UTF-8, the first 300,000 letters
      let of = []; if (oldBuf && b.ty && b.ty !== 'delegate' && OLD.isText(b.ty)) { const a = Date.now(); try { of = OLD.read(b.ty, oldBuf.toString('utf8'), id); } catch (e) {} tOld += Date.now() - a; }
      const on = new Set(of.map(key)); for (const k of on) tallyO[k] = (tallyO[k] || 0) + 1; if (of.length) marksO++;
      // the new way
      let nf = []; const a = Date.now();
      try {
        if (opened && buf.length && b.ty !== 'delegate') {
          if (!b.ty) { untyped++; if (NEW.wordy(buf)) untypedWordy++; }
          if (PIC.test(b.ty)) { const P = NEW.readPicture(b.ty, buf); if (P.finds.length) picNotes++; nf.push(...P.finds); if (!NEW.picKind(buf) && NEW.wordy(buf)) nf.push(...NEW.read('text/plain', NEW.decode(buf, more.type).text, id)); }
          else if (!/^(video|audio|model)\//.test(b.ty) && b.ty !== 'application/pdf' && (NEW.isText(b.ty) || NEW.wordy(buf))) { const got = NEW.read(b.ty || 'text/plain', NEW.decode(buf, more.type || b.ty).text, id); if (got.cut) cut++; packed += got.packed || 0; nf.push(...got); }
        }
        if (more.metadata.length) for (const f of NEW.read('text/plain', NEW.cborWords(Buffer.concat(more.metadata.map(p => Buffer.from(p.buffer, p.byteOffset, p.length)))), id)) { f.what += ' (written in the inscription\'s metadata)'; nf.push(f); }
      } catch (e) { console.log('  error on ' + id + ': ' + String(e).slice(0, 200)); }
      const dn = Date.now() - a; tNew += dn; if (dn > 800) slow.push(dn + ' ms ' + ty + ' ' + (buf ? buf.length : 0) + ' bytes ' + id.slice(0, 10));
      const seen = new Set(); for (const f of nf) { const k = key(f); if (seen.has(k)) continue; seen.add(k); note(k, id, f, on); } if (nf.length) marksN++;
    }
    console.log('block ' + h + ': ' + nb + ' inscriptions, marked old ' + marksO + ' new ' + marksN + ', ' + (Date.now() - t0) + ' ms');
    await sleep(700);
  }
  console.log('\n=== ' + heights.length + ' blocks, ' + ins + ' inscriptions. Reader time: new ' + tNew + ' ms, old ' + tOld + ' ms. Cut short: ' + cut + '. Packed pieces not opened: ' + packed);
  console.log('delegates ' + delegates + ', with metadata ' + withMeta + ', with properties ' + withProps + ', no type ' + untyped + ' (of them words: ' + untypedWordy + '), pictures with marked notes ' + picNotes);
  console.log('packings: ' + JSON.stringify(encs) + '  charsets: ' + JSON.stringify(charset));
  console.log('types: ' + Object.entries(census).sort((a, b) => b[1][0] - a[1][0]).slice(0, 40).map(([t, [n, by]]) => String(t).slice(0, 40) + ' ' + n + ' (' + Math.round(by / 1000) + ' KB)').join(' | '));
  console.log('\n--- findings: new count (old count)  kind | what, with up to 4 examples the old reader did not have');
  for (const k of [...new Set([...Object.keys(tallyN), ...Object.keys(tallyO)])].sort((a, b) => (tallyN[b] || 0) - (tallyN[a] || 0))) { console.log(String(tallyN[k] || 0).padStart(5) + ' (' + (tallyO[k] || 0) + ')  ' + k); for (const e of ex[k] || []) console.log('            ' + e); }
  if (slow.length) console.log('\nslow files: ' + slow.slice(0, 12).join(' | '));
})().catch(e => { console.log('stopped: ' + (e && e.stack || e)); process.exit(1); });
