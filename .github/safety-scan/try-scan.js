'use strict';   // TEMPORARY: the whole new scan on real blocks; prints each result (packed), saves nothing
const S = require('./scan.js'), zlib = require('zlib');
(async () => {
  for (const h of process.argv[2].split(',').map(Number)) {
    const t = Date.now();
    try { const R = await S.btcBlock(h), tally = {}; for (const f of R.found) for (const k of f.kinds) tally[k] = (tally[k] || 0) + 1;
      console.log('BLOCK', h, Math.round((Date.now() - t) / 1000) + 's', 'inscriptions', R.inscriptions, 'pictures', R.pictures, 'messages', R.messages, 'not looked', R.notLooked, JSON.stringify(R.notLookedWhy), 'words', JSON.stringify(R.wordsInPictures), 'asked', R.askedOrdinals, 'not answered', R.notAnswered || 0, JSON.stringify(tally));
      for (const f of R.found) console.log('  FOUND', h, f.id.slice(0, 12), f.contentType || (f.message ? 'message' : 'delegate'), f.danger ? 'DANGER' : '', f.finds.map(x => x.kind + ': ' + x.what + (x.score ? ' ' + x.score : '')).join(' ; ').slice(0, 300));
      console.log('DATA', h, zlib.gzipSync(JSON.stringify(Object.assign({chain: 'Bitcoin'}, R, {tally, scannedAt: new Date().toISOString().replace(/\.\d+Z$/, 'Z')}))).toString('base64')); }
    catch (e) { console.log('BLOCK', h, 'failed', String(e && e.message || e)); }
  }
  await S.stop(); process.exit(0);
})();
