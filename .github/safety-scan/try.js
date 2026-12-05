#!/usr/bin/env node
/* A try-out, not part of the portal: runs the whole new scan on given real blocks, one by one, and prints what it finds and how
   long it takes. It saves nothing and changes nothing. Removed before the change is merged. © 2026 bitmap22. All rights reserved. */
'use strict';
const {btcBlock, stop} = require('./scan.js');
const heights = String(process.argv[2] || '').split(',').map(Number).filter(Boolean);
(async () => {
  const tot = {ins: 0, pics: 0, read: 0, notRead: 0, qr: 0, asked: 0, ms: 0}, all = {};
  for (const h of heights) {
    const t = Date.now(); let R; try { R = await btcBlock(h); } catch (e) { console.log('block ' + h + ' not read: ' + String(e.message || e)); continue; }
    const tally = {}; for (const f of R.found) for (const k of f.kinds) tally[k] = (tally[k] || 0) + 1; const ms = Date.now() - t;
    tot.ins += R.inscriptions; tot.pics += R.pictures; tot.read += R.wordsInPictures.read; tot.notRead += R.wordsInPictures.notRead; tot.qr += R.wordsInPictures.qrCodes; tot.asked += R.askedOrdinals; tot.ms += ms;
    console.log('\nblock ' + h + ': ' + R.inscriptions + ' inscriptions, ' + Math.round(ms / 1000) + ' s; pictures ' + R.pictures + ', films ' + R.films + ', models ' + R.models + ', sounds ' + R.sounds + ', text ' + R.text + '; words in pictures ' + JSON.stringify(R.wordsInPictures) + '; not looked ' + R.notLooked + ' ' + JSON.stringify(R.notLookedWhy) + (R.timeUp ? ' (TIME UP)' : '') + '; asked ordinals.com ' + R.askedOrdinals + ', remembered ' + R.remembered + '; marked ' + R.found.length + ' ' + JSON.stringify(tally));
    const whats = {}; for (const f of R.found) for (const x of f.finds) { const k = x.kind + ' | ' + x.what.replace(/\d[\d,.]*/g, 'N'); (whats[k] = whats[k] || []).push(f.id.slice(0, 10) + (f.delegateOf ? ' (delegate)' : '') + ' ' + (f.contentType || '-') + (x.sample ? ' «' + String(x.sample.untrusted).replace(/\s+/g, ' ').slice(0, 90) + '»' : '')); all[k] = (all[k] || 0) + 1; }
    for (const [k, v] of Object.entries(whats).sort((a, b) => b[1].length - a[1].length)) { console.log(String(v.length).padStart(6) + '  ' + k); for (const e of v.slice(0, 2)) console.log('            ' + e); }
  }
  console.log('\n=== ' + heights.length + ' blocks: ' + JSON.stringify(tot));
  for (const [k, v] of Object.entries(all).sort((a, b) => b[1] - a[1])) console.log(String(v).padStart(6) + '  ' + k);
  await stop();
})().catch(e => { console.log('stopped: ' + (e && e.stack || e)); process.exit(1); });
