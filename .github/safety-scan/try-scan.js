'use strict';   // TEMPORARY: the whole new scan on real blocks; prints each result (packed), saves nothing
const S = require('./scan.js'), zlib = require('zlib');
const realFetch = globalThis.fetch, said = {};
globalThis.fetch = async (u, o) => { let r; const host = new URL(u).host; try { r = await realFetch(u, o); } catch (e) { said[host + ' error ' + String(e && (e.cause && e.cause.code || e.name))] = (said[host + ' error ' + String(e && (e.cause && e.cause.code || e.name))] || 0) + 1; throw e; }
  const k = host + ' ' + r.status; said[k] = (said[k] || 0) + 1; if (host === 'ordinals.com' && !r.ok && said[k] <= 12) console.log('  NOT OK', r.status, u.slice(-68), r.headers.get('retry-after') || '', r.headers.get('server') || ''); return r; };
(async () => {
  // a file read from Bitcoin against the same file from ordinals.com: must be the same bytes and type
  let same = 0, differ = 0, no = 0; for (const id of (process.env.CMP || '').split(',').filter(Boolean)) { try { const c = await S.chainFile(id), r = await realFetch('https://ordinals.com/content/' + id); if (!r.ok) { no++; continue; } const b = Buffer.from(await r.arrayBuffer()); if (c.buf && c.buf.equals(b)) same++; else { differ++; console.log('DIFFER', id, c.buf ? c.buf.length : JSON.stringify(c), b.length); } } catch (e) { no++; console.log('CMP', id, e.message); } }
  console.log('CMP same', same, 'differ', differ, 'not compared', no);
  for (const h of process.argv[2].split(',').map(Number)) {
    const t = Date.now();
    try { const R = await S.btcBlock(h), tally = {}; for (const f of R.found) for (const k of f.kinds) tally[k] = (tally[k] || 0) + 1;
      console.log('BLOCK', h, Math.round((Date.now() - t) / 1000) + 's', 'inscriptions', R.inscriptions, 'pictures', R.pictures, 'messages', R.messages, 'not looked', R.notLooked, JSON.stringify(R.notLookedWhy), 'words', JSON.stringify(R.wordsInPictures), 'asked', R.askedOrdinals, 'not answered', R.notAnswered || 0, JSON.stringify(tally));
      for (const f of R.found) console.log('  FOUND', h, f.id.slice(0, 12), f.contentType || (f.message ? 'message' : 'delegate'), f.danger ? 'DANGER' : '', f.finds.map(x => x.kind + ': ' + x.what + (x.score ? ' ' + x.score : '')).join(' ; ').slice(0, 300));
      console.log('DATA', h, zlib.gzipSync(JSON.stringify(Object.assign({chain: 'Bitcoin'}, R, {tally, scannedAt: new Date().toISOString().replace(/\.\d+Z$/, 'Z')}))).toString('base64')); }
    catch (e) { console.log('BLOCK', h, 'failed', String(e && e.message || e)); }
  }
  console.log('SAID', JSON.stringify(said)); await S.stop(); process.exit(0);
})();
