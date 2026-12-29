/* Daily Data's catch-up with ord, by bitmap22 (29 Dec 2026): the saved blocks whose inscriptions had no second check (ordinals.com
   gave GitHub's computers no list) are read again from their own bytes and checked with ord (ord.js). Only that check is filled in:
   nothing else saved about a block is touched, and a block that has the check is left alone. Most nights there is nothing to do.
   A block where the portal's reader saw no inscription is checked too: when ord sees none either, its pair is 0 of 0.
   Usage: node ord-fill.js <data folder> [minutes]   (it stops starting new blocks after that long, and goes on the next night)
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path'), BD = require('./build-day.js'), {ORD, BM} = BD;
const ROBOT = /asked GitHub's computer to show it is a person/;
// one block: the pair the Block Manifest makes, [agreed, of, listed], and how many of its transactions differ
async function check(b, bytesOf) {
  const bytes = await bytesOf(b), scan = BM.scanBlock(bytes, b.height);
  if (scan.hash !== b.hash) throw new Error('the bytes are not block ' + b.hash);
  const ids = ORD.idsOf(bytes, scan), C = BM.buildManifest({height: b.height, scan, hash: b.hash, summary: [], tags: null, ordIds: ids, ordSite: ORD.name}).checked.inscriptions;
  return [C.agreed, C.of, C.listed];
}
async function fill(out, minutes, bytesOf) {
  if (!ORD.ready) { console.log('ord is not here, so nothing is filled in.'); return {done: 0}; }
  const ip = path.join(out, 'index.json'), index = JSON.parse(fs.readFileSync(ip, 'utf8')), end = Date.now() + minutes * 60000; let done = 0, left = 0, failed = 0, differ = 0;
  for (const D of index.days.slice().sort((a, b) => a.day < b.day ? -1 : 1)) {   // (the oldest first: it is the next to go)
    const f = path.join(out, 'days', D.day + '.json'), d = JSON.parse(fs.readFileSync(f, 'utf8'));
    const todo = d.blocks.filter(b => b.checked && !b.checked.inscriptions); let n = 0;   // (also a block where the portal's reader saw no inscription: ord is the one to say whether it missed any)
    for (const b of todo) {
      if (Date.now() > end) { left++; continue; }
      try { const c = await check(b, bytesOf); b.checked.inscriptions = c; b.sources = Object.assign({}, b.sources, {inscriptions: ORD.name}); const x = c[1] - c[0]; if (x) { b.checked.differences += x; d.totals.checked.differences += x; differ += x; console.log('  ' + b.height + ': ' + x + ' transactions differ from ord'); } n++; }
      catch (e) { failed++; console.log('  ' + b.height + ': not checked (' + String(e.message).slice(0, 160) + ')'); }
    }
    if (!n) continue;
    const K = d.totals.checked; BD.inscriptionChecks(K, d.blocks); d.totals.notes = D.notes = BD.notesOf(K, (d.totals.notes || []).some(t => ROBOT.test(t)));
    d.what = BD.WHAT; d.checkedWithOrd = {at: new Date().toISOString().replace(/\.\d{3}/, ''), blocks: (d.checkedWithOrd ? d.checkedWithOrd.blocks : 0) + n, what: 'blocks of this day whose inscriptions were checked with ord after the day was made'};
    const cf = path.join(out, 'days', D.day + '.csv'); fs.writeFileSync(cf, BD.csvOf(D.day, d.blocks, fs.readFileSync(cf, 'utf8'))); fs.writeFileSync(f, JSON.stringify(d));
    index.updated = d.checkedWithOrd.at; fs.writeFileSync(ip, JSON.stringify(index, null, 1)); done += n;   // (each day is saved whole before the next, so a stop loses nothing)
    console.log(D.day + ': ' + n + ' of ' + todo.length + ' blocks checked with ord; the day now has ' + (K.inscriptions || ['none']).join(' of ') + ', ' + K.inscriptionsNotChecked + ' blocks not checked');
  }
  console.log('Checked with ord: ' + done + ' blocks, ' + differ + ' differences, ' + failed + ' failed, ' + left + ' left for the next night.');
  return {done, differ, failed, left};
}
module.exports = {fill};
if (require.main === module) fill(process.argv[2] || 'data', +process.argv[3] || 20, async b => (await BD.rawBlockOf(b.height, b.hash)).bytes).catch(e => { console.error(e); process.exit(1); });
