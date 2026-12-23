'use strict';   // TEMPORARY: what the reader makes of real blocks: their messages (OP_RETURN), rune names and token names, and why loaded files were not read
const path = require('path'), S = require('./scan.js'), SRV = path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server'), BM = require(path.join(SRV, 'manifest.js')), SR = require(path.join(SRV, 'safety.js')), RM = require(path.join(SRV, 'recursion.js'));
const SITES = ['https://mempool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'], UA = {'User-Agent': 'agent-blockhall-mcp/safety-scan-try (+https://ordportal.com/safety-scan.html)'}, sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(p, i) { for (let k = 0; k < 6; k++) { const s = SITES[(i + k) % SITES.length]; try { const r = await fetch(s + p, {headers: UA, signal: AbortSignal.timeout(120000)}); if (r.ok) return r; } catch (e) {} await sleep(1500 * (k + 1)); } throw new Error('no answer ' + p); }
const n1 = s => String(s).replace(/\s+/g, ' ').slice(0, 260);
(async () => {
  const B = require('./try-blocks.json'); let i = 0; const tot = {blocks: 0, msgs: 0, runes: 0, urls: 0}, seen = new Set(), dom = {}, ty = {};
  for (const h of B.random.concat(B.words, B.old)) {
    i++; let X, scan; const bodies = [];
    try { const hash = (await (await get('/api/block-height/' + h, i)).text()).trim(); X = new Uint8Array(await (await get('/api/block/' + hash + '/raw', i)).arrayBuffer()); scan = BM.scanBlock(X, h, {onBody: (n, index, t, pieces, enc, more) => bodies.push({n, index, ty: t, pieces, enc, more: more || {}})}); } catch (e) { console.log('block', h, 'not read', n1(e.message)); continue; }
    tot.blocks++;
    for (const r of scan.txs) {
      if (r.message) { tot.msgs++; const u = r.message.match(/(?:https?:\/\/|www\.)[^\s"'<>]+/gi); if (u) { tot.urls++; for (const x of u) { const d = x.replace(/^https?:\/\//i, '').split(/[/?#]/)[0].toLowerCase(); dom[d] = (dom[d] || 0) + 1; } }
        const f = SR.read('text/plain', r.message, r.txid), key = n1(r.message).replace(/\d+/g, '#').slice(0, 60); if ((f.length || u) && !seen.has(key)) { seen.add(key); console.log('MSG', h, r.txid.slice(0, 12), f.map(x => x.kind + ':' + x.what).join(' ; ') || '-', '<<' + n1(r.message) + '>>'); } }
      if (r.rune && r.rune.etched && !r.rune.reserved) { tot.runes++; const nm = r.rune.etched, f = SR.read('text/plain', nm.replace(/•/g, ' '), r.txid).concat(SR.read('text/plain', nm.replace(/•/g, ''), r.txid)); if (f.length) console.log('RUNE', h, nm, f.map(x => x.kind).join()); }
    }
    for (const b of bodies) { const k = (b.ty || 'none'); ty[k] = (ty[k] || 0) + 1; }
    if ([981118, 981096, 981120, 981092, 981226, 980803, 980807, 980846, 980850, 979753, 981214].includes(h)) {
      let shown = 0; for (const b of bodies) { if (shown > 3) break; let buf = Buffer.concat(b.pieces.map(p => Buffer.from(p.buffer, p.byteOffset, p.length))); if (b.enc) { const u = S.unpack(buf, b.more.encoding || ''); if (!u.buf) continue; buf = u.buf; } if (!/html|javascript|svg|json|text/.test(b.ty)) continue; const t = SR.decode(buf, b.more.type || b.ty).text, L = RM.scan(t), ids = [...new Set(L.loads.concat(L.named))]; if (!ids.length) continue; shown++; const inHere = ids.filter(x => scan.txs.some(r => x.startsWith(r.txid))).length; console.log('LOADS', h, scan.txs[b.n].txid.slice(0, 12) + 'i' + b.index, b.ty, buf.length, 'loads', L.loads.length, 'named', L.named.length, 'in this block', inHere, '<<' + n1(t).slice(0, 200) + '>>'); }
    }
  }
  console.log('TOTAL', JSON.stringify(tot)); console.log('DOMAINS', JSON.stringify(Object.entries(dom).sort((a, b) => b[1] - a[1]).slice(0, 60))); console.log('TYPES', JSON.stringify(Object.entries(ty).sort((a, b) => b[1] - a[1]).slice(0, 60)));
})();
