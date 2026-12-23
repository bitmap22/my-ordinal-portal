'use strict';   // TEMPORARY: the live reader against the new one, on the same real blocks (words, code, metadata, messages). Prints only where they differ
const path = require('path'), S = require('./scan.js'), SRV = path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server'), BM = require(path.join(SRV, 'manifest.js')), NEW = require(path.join(SRV, 'safety.js')), OLD = require('./old/safety.js');
const SITES = ['https://mempool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'], UA = {'User-Agent': 'agent-blockhall-mcp/safety-scan-try (+https://ordportal.com/safety-scan.html)'}, sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(p, i) { for (let k = 0; k < 6; k++) { const s = SITES[(i + k) % SITES.length]; try { const r = await fetch(s + p, {headers: UA, signal: AbortSignal.timeout(120000)}); if (r.ok) return r; } catch (e) {} await sleep(1500 * (k + 1)); } throw new Error('no answer ' + p); }
const n1 = (s, n) => String(s || '').replace(/\s+/g, ' ').slice(0, n || 110), part = +process.argv[2], parts = +process.argv[3];
(async () => {
  const B = require('./try-blocks.json'), all = [...new Set(B.words.concat(B.random, B.old, B.more))].filter((h, i) => i % parts === part), sum = {blocks: 0, texts: 0, messages: 0, oldMarked: 0, newMarked: 0, oldMs: 0, newMs: 0, danger: 0}, tally = {old: {}, new: {}}, seen = new Map(); let i = part;
  const say = (tag, h, id, f, ty) => { const w = f.what.replace(/\d[\d,. x]*/g, '#').replace(/ \((in a|disguised|hidden|written)[^)]*\)/g, ''), k = tag + '|' + f.kind + '|' + w, n = (seen.get(k) || 0) + 1; seen.set(k, n); if (n <= 10) console.log(tag, h, id.slice(0, 12), ty, f.danger ? 'DANGER' : '', f.kind + ': ' + n1(f.what, 150), '<<' + n1(f.sample && f.sample.untrusted) + '>>'); };
  for (const h of all) {
    i++; let X, scan; const bodies = [];
    try { const hash = (await (await get('/api/block-height/' + h, i)).text()).trim(); X = new Uint8Array(await (await get('/api/block/' + hash + '/raw', i)).arrayBuffer()); scan = BM.scanBlock(X, h, {onBody: (n, index, t, pieces, enc, more) => bodies.push({n, index, ty: t, pieces, enc, more: more || {}})}); } catch (e) { console.log('block', h, 'not read', n1(e.message)); continue; }
    sum.blocks++; const jobs = [];
    for (const b of bodies) {
      const id = scan.txs[b.n].txid + 'i' + b.index; let buf = Buffer.concat(b.pieces.map(p => Buffer.from(p.buffer, p.byteOffset, p.length))); if (b.enc) { const u = S.unpack(buf, b.more.encoding || ''); if (!u.buf) buf = Buffer.alloc(0); else buf = u.buf; }
      if (buf.length && b.ty !== 'delegate' && !/^(image\/(png|jpeg|jpg|webp|gif|avif)|video|audio|model)/.test(b.ty)) { if (NEW.isText(b.ty) || NEW.wordy(buf)) jobs.push([id, b.ty || 'text/plain', NEW.decode(buf, b.more.type || b.ty).text, false]); else jobs.push([id, 'text/plain', NEW.stringsIn(buf), false]); }
      if (b.more.metadata && b.more.metadata.length) jobs.push([id + ' (metadata)', 'text/plain', NEW.cborWords(Buffer.concat(b.more.metadata.map(p => Buffer.from(p.buffer, p.byteOffset, p.length)))), true]);
      if (b.more.properties && b.more.properties.length && b.more.propertyEncoding !== 'br') jobs.push([id + ' (properties)', 'text/plain', NEW.cborWords(Buffer.concat(b.more.properties.map(p => Buffer.from(p.buffer, p.byteOffset, p.length)))), true]);
    }
    for (const r of scan.txs) if (r && r.message) { sum.messages++; jobs.push([r.txid, 'message', r.message, false]); }
    for (const [id, ty, text, side] of jobs) {
      if (!text) continue; sum.texts++; const msg = ty === 'message', t = msg ? 'text/plain' : ty;
      let t1 = Date.now(); const o = msg ? [] : OLD.read(t, text, id); sum.oldMs += Date.now() - t1; t1 = Date.now(); const n = NEW.read(t, text, id, {side, message: msg}); sum.newMs += Date.now() - t1; if (Date.now() - t1 > 5000) console.log('SLOW', h, id, ty, text.length, Date.now() - t1 + 'ms');
      const ko = new Set(o.map(f => f.kind)), kn = new Set(n.map(f => f.kind)); if (ko.size) sum.oldMarked++; if (kn.size) sum.newMarked++; if (n.some(f => f.danger)) sum.danger++;
      for (const k of ko) tally.old[k] = (tally.old[k] || 0) + 1; for (const k of kn) tally.new[k] = (tally.new[k] || 0) + 1;
      const wo = new Set(o.map(f => f.what)), wn = new Set(n.map(f => f.what)); for (const f of o) if (!wn.has(f.what)) say('GONE', h, id, f, ty); for (const f of n) if (!wo.has(f.what) || f.danger) say('NEW', h, id, f, ty); else say('KEPT', h, id, f, ty);
    }
  }
  console.log('SUM', JSON.stringify(sum), JSON.stringify(tally)); console.log('COUNTS', JSON.stringify([...seen].sort((a, b) => b[1] - a[1])));
})();
