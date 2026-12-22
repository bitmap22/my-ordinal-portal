'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/block-cube.html');
  if (!await T.hall(775026)) { await T.shot('sound-0-failed'); return T.done(); }
  await T.vr(); await T.w(2500); await T.shot('sound-1-first-look');
  const K = await T.ev(() => { const I = room.rooms[1].plan.items.filter(x => x.t && !x.gone && x.t.id), low = x => Math.abs((x.c || x.w)[1] - 1.3), pick = f => { const L = I.filter(f).sort((a, b) => low(a) - low(b)); return L[0] && L[0].t.id; };
    const cts = {}; for (const x of I) for (const e of x.t.ins || []) { const c = (e.ct || '').split(';')[0]; cts[c] = (cts[c] || 0) + 1; }
    return {snd: pick(x => (x.t.ins || []).some(e => /^audio\//.test(e.ct || ''))), vid: pick(x => (x.t.ins || []).some(e => /^video\//.test(e.ct || ''))), htm: pick(x => (x.t.ins || []).some(e => /html/.test(e.ct || ''))), svg: pick(x => (x.t.ins || []).some(e => /svg/.test(e.ct || ''))), gif: pick(x => (x.t.ins || []).some(e => /gif/.test(e.ct || ''))), cts}; });
  say('parcels', K);
  for (const [k, n] of [['snd', 'sound'], ['vid', 'video'], ['htm', 'web-page'], ['gif', 'moving-picture'], ['svg', 'drawing']]) { if (!K[k]) continue; await T.take(K[k], 'sound-2-' + n); await T.w(4000); await T.ahead(); await T.w(800); await T.shot('sound-2-' + n + '-b-held'); 
    say(n, await T.ev(() => ({st: HX.panels.map(p => p.kind), buttons: HX.hold && hxButtons(HX.hold).map(b => b.words), screenButtons: [...document.querySelectorAll('#card button')].filter(b => getComputedStyle(b).display !== 'none').map(b => b.textContent.trim().slice(0, 40)), playing: [...document.querySelectorAll('audio,video')].map(a => [a.tagName, !a.paused, a.currentTime])})));
    if (await T.btn('PUT IT BACK')) await T.w(1200); await T.ahead(); }
  await T.done();
})().catch(e => { console.error(e); process.exit(1); });
