'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/block-cube.html');
  if (!await T.hall(978903)) { await T.shot('halls-0-failed'); return T.done(); }
  await T.vr(); await T.w(3000); await T.shot('halls-1-first-look');
  const K = await T.ev(() => { const I = room.rooms[1].plan.items.filter(x => x.t && !x.gone && x.t.id), low = x => Math.abs((x.c || x.w)[1] - 1.3), pick = f => { const L = I.filter(f).sort((a, b) => low(a) - low(b)); return L[0] && L[0].t.id; };
    return {pic: pick(x => artPic(x.t)), mdl: pick(x => (x.t.ins || []).some(e => /^model\//.test(e.ct || ''))), mdl2: I.filter(x => (x.t.ins || []).some(e => /^model\//.test(e.ct || ''))).slice(-1).map(x => x.t.id)[0], word: pick(x => tileWord(x.t) && !artPic(x.t) && (x.t.ins || []).some(e => /^text/.test(e.ct || ''))), plain: pick(x => !tileWord(x.t) && !artPic(x.t) && !(x.t.ins || []).length), n: I.length}; });
  say('parcels', K);
  for (const [k, n] of [['pic', 'picture'], ['mdl', 'model'], ['word', 'text'], ['plain', 'plain']]) {
    if (!K[k]) continue; await T.take(K[k], 'halls-2-' + n); await T.shot('halls-2-' + n + '-b-held'); await T.w(5000);
    const c = await T.ev(() => { const pn = HX.panels.find(q => q.kind === 'card'); return pn && HX.hold ? [(pn.P[0] + HX.hold.P[0]) / 2, (pn.P[1] + HX.hold.P[1]) / 2, (pn.P[2] + HX.hold.P[2]) / 2] : null; }); if (c) { await T.head(c); await T.w(1500); await T.shot('halls-2-' + n + '-c-looking-at-it'); }
    if (k === 'pic' || k === 'mdl') { if (await T.btn('VIEW BIG')) { await T.w(3500); await T.ahead(); await T.w(1000); await T.shot('halls-2-' + n + '-d-view-big'); } }
    say(n + ' buttons', await T.ev(() => HX.hold ? hxButtons(HX.hold).map(b => b.words) : null)); await T.btn('PUT IT BACK'); await T.w(1500); await T.ahead();
  }
  // where you can go: the ring, and the door's number
  await T.ev(() => { HX.o.x += -room.p.x; HX.o.z += (room.rooms[1].z0 - 6) - room.p.z; HX.o.yaw = 0; window.__xr.quaternion.set(0, 0, 0, 1); }); await T.w(1500); await T.shot('halls-3-down-the-hall');
  const F = await T.ev(() => [0.4, 0, room.p.z - 4]); await T.aim(F); await T.ev(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, -1)); await T.w(1500); await T.shot('halls-3-teleport'); await T.ev(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, 0)); await T.w(1500); say('teleported', await T.st());
  const S = await T.ev(() => { const C = room.rooms[1]; HX.o.z += (C.z0 - C.L + 3) - room.p.z; HX.o.x += -room.p.x; return [0, DOORH + .42, C.z0 - C.L + .03]; }); await T.w(1200); await T.head(S); await T.aim(S); await T.shot('halls-4-door-sign'); await T.pull(); await T.ahead(); await T.w(1200); await T.shot('halls-4-door-keypad'); await T.ev(() => { hxKpKey('CLOSE'); });
  // the hand menu
  await T.ev(() => { const l = window.__xr.controllers.left; l.position.set(-.16, 1.3, -.42); for (let k = 0; k < 1; k++) { const h = Math.SQRT1_2; l.quaternion.set(0, -h, 0, h); } }); await T.w(1500); say('menu up?', await T.ev(() => [HX.hm, HX.panels.map(p => p.kind)])); await T.shot('halls-5-hand-menu');
  for (const [id, n] of [['sr', 'search'], ['map', 'map'], ['set', 'settings'], ['ci', 'i-list']]) { await T.ev(id => hxPgOpen(id), id); await T.w(2500); await T.shot('halls-6-' + n); }
  await T.ev(() => hxPgClose()); say('end', await T.st()); await T.done();
})().catch(e => { console.error(e); process.exit(1); });
