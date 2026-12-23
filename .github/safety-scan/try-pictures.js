'use strict';   // TEMPORARY: takes the pictures out of real blocks and scores each with the picture checkers of NSFWJS
const fs = require('fs'), path = require('path'), crypto = require('crypto'), OUT = process.argv[2]; fs.mkdirSync(OUT, {recursive: true});
const LEAN = process.argv[3] === 'lean', S = require('./scan.js'), SRV = path.join(__dirname, '..', '..', 'agent-blockhall-mcp', 'server'), BM = require(path.join(SRV, 'manifest.js')), zlib = require('zlib'), sharp = require('sharp');
const tf = require('@tensorflow/tfjs'); require('@tensorflow/tfjs-backend-wasm'); const nsfw = require('nsfwjs');
const SITES = ['https://mempool.space', 'https://mempool.fra.mempool.space', 'https://blockstream.info'], UA = {'User-Agent': 'agent-blockhall-mcp/safety-scan-try (+https://ordportal.com/safety-scan.html)'}, sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(p, i) { for (let k = 0; k < 6; k++) { const s = SITES[(i + k) % SITES.length]; try { const r = await fetch(s + p, {headers: UA, signal: AbortSignal.timeout(120000)}); if (r.ok) return r; } catch (e) {} await sleep(1500 * (k + 1)); } throw new Error('no answer ' + p); }
(async () => {
  await tf.setBackend('wasm'); await tf.ready();
  const M = LEAN ? {} : {m2: await nsfw.load('MobileNetV2'), mid: await nsfw.load('MobileNetV2Mid'), inc: await nsfw.load('InceptionV3')}, B = require('./try-blocks.json'), seen = new Set(), rows = []; let n = 0, i = 0, ms = 0;
  const px = {m2: 224, mid: 224, inc: 299};
  const [sh, of] = (process.env.SHARD || '0/1').split('/').map(Number);
  for (const h of B.month.concat(B.old).filter((_, q) => q % of === sh)) {
    i++; let X, scan; const bodies = [];
    try { const hash = (await (await get('/api/block-height/' + h, i)).text()).trim(); X = new Uint8Array(await (await get('/api/block/' + hash + '/raw', i)).arrayBuffer()); scan = BM.scanBlock(X, h, {onBody: (n, index, ty, pieces, enc, more) => bodies.push({n, index, ty, pieces, enc, more: more || {}})}); } catch (e) { console.log('block', h, 'not read', String(e.message)); continue; }
    let c = 0;
    for (const b of bodies) {
      if (!/^image\/(png|jpeg|jpg|webp|gif|avif)$/.test(b.ty)) continue; if (!LEAN && B.old.includes(h) && c > 160) break; if (LEAN && c >= (B.old.includes(h) ? 90 : 14) && B.flagged[scan.txs[b.n].txid + 'i' + b.index] == null) continue;
      let buf = Buffer.concat(b.pieces.map(p => Buffer.from(p.buffer, p.byteOffset, p.length))); if (b.enc) { const u = S.unpack(buf, b.more.encoding || ''); if (!u.buf) continue; buf = u.buf; }
      const sha = crypto.createHash('sha1').update(buf).digest('hex'); if (seen.has(sha)) continue; seen.add(sha);
      const id = scan.txs[b.n].txid + 'i' + b.index; let meta; try { meta = await sharp(buf, {limitInputPixels: 1e8}).metadata(); } catch (e) { continue; } if ((meta.width || 0) < 48 || (meta.height || 0) < 48) continue; c++; n++;
      const row = {id, h, w: meta.width, H: meta.pageHeight || meta.height};
      try {
        if (process.env.FINAL) { await S.checker(); const t = Date.now(), L = await S.lookPicture(buf, b.ty), y = L.finds.some(f => f.kind === 'adult'); row.was = B.flagged[id] || 0; row.yes = y; row.score = L.score; ms += Date.now() - t; if (y || row.was) console.log('FINAL ' + JSON.stringify(row)); continue; }
        if (LEAN) row.now = B.flagged[id] || 0; else { await S.checker(); row.now = +((await S.lookPicture(buf, b.ty)).score || 0).toFixed(3); }
        for (const k in M) { const raw = await sharp(buf, {limitInputPixels: 1e8}).resize(px[k], px[k], {fit: 'fill'}).flatten({background: '#000'}).removeAlpha().raw().toBuffer(), x = tf.tensor3d(new Uint8Array(raw), [px[k], px[k], 3], 'int32'), p = await M[k].classify(x); x.dispose(); row[k] = Object.fromEntries(p.map(q => [q.className[0] + q.className[1], +q.probability.toFixed(3)])); }
        await sharp(buf, {limitInputPixels: 1e8}).flatten({background: '#000'}).resize(448, 448, {fit: 'inside', withoutEnlargement: true}).png().toFile(path.join(OUT, id + '.png')); rows.push(row);
      } catch (e) {}
    }
    if (i % 20 === 0) console.log('blocks', i, 'pictures', n);
  }
  if (process.env.FINAL) { console.log('FINALDONE pictures', n, 'seconds looking', Math.round(ms / 1000)); process.exit(0); }
  fs.writeFileSync(path.join(OUT, 'rows.json'), JSON.stringify(rows)); console.log('pictures', rows.length); process.exit(0);
})();
