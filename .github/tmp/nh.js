'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/test/block-cube.html'); T.say('page', await T.ev(() => typeof XRH));
  const H = +(process.env.BLOCK || 978903); if (!await T.hall(H)) return T.done(); await T.w(8000); await T.vr();
  const I = [0, 0, 0, 1], set = (h, P, q) => T.ev(([h, P, q]) => { const c = window.__xr.controllers[h]; c.position.set(...P); if (q) c.quaternion.set(...q); }, [h, P, q]), btn = (h, b, v) => T.ev(([h, b, v]) => window.__xr.controllers[h].updateButtonValue(b, v), [h, b, v]);
  const qe = (x, y, z) => { const cx = Math.cos(x/2), sx = Math.sin(x/2), cy = Math.cos(y/2), sy = Math.sin(y/2), cz = Math.cos(z/2), sz = Math.sin(z/2); return [sx*cy*cz + cx*sy*sz, cx*sy*cz - sx*cy*sz, cx*cy*sz - sx*sy*cz, cx*cy*cz + sx*sy*sz]; };
  const pick = f => T.ev(f => { const L = room.rooms[1].plan.items.filter(x => x.t && x.t.id && !x.gone), g = {mdl: x => x.t.mdl && x.t.art && !x.t.vox, pic: x => x.t.art && !x.t.art.mdl && !x.t.art.spl && artPic(x.t), vox: x => x.t.vox, spl: x => x.t.spl}[f], M = L.filter(g).sort((a, b) => Math.abs((a.c || a.w)[1] - 1.4) - Math.abs((b.c || b.w)[1] - 1.4)); return M.map(x => x.t.id); }, f);
  const room3 = P => T.ev(P => { const o = HX.o, L = hxRot(-o.yaw, P[0] - o.x, P[2] - o.z); return [L[0], P[1] - hxLift(), L[1]]; }, P), pose = () => T.ev(() => CUBEVR.pose());
  for (const k of (process.env.KINDS || 'pic,mdl,vox,spl').split(',')) {
    const ids = await pick(k); say(k, ids.length); if (!ids.length) continue; const id = ids[0];
    await T.by(id, 1.5); let P = await T.pos(id); await T.head(P); await set('right', [.2, 1.3, -.3], I); await set('left', [-.22, 1.12, -.3], qe(.2, -.1, 0)); await T.aim(P); await T.shot('nh-' + k + '-0-pointing'); await T.pull(); const ok = k === 'pic' || await T.until(() => CUBEVR.outInfo() && CUBEVR.outInfo().kind !== 'parcel', 150000); await T.ahead(); await T.w(2500); await T.shot('nh-' + k + '-1-out'); say(k + ' out', {ok, o: await T.ev(() => CUBEVR.outInfo()), m: await T.ev(() => HX.mdlSt)});
    const M = await pose(); if (!M) continue; const a = await room3(M.P); await set('right', [a[0] + .12, a[1], a[2] + .1], qe(.2, .5, 0)); await T.w(700); await btn('right', 'squeeze', 1); await T.w(900); await set('right', [.12, 1.42, -.45], qe(.5, .9, .3)); await T.w(1500); await T.shot('nh-' + k + '-2-in-hand');
    await set('left', [-.08, 1.4, -.45], qe(.3, -.5, 0)); await T.w(500); await btn('left', 'squeeze', 1); await T.w(700); await set('left', [-.3, 1.42, -.45], qe(.3, -.5, 0)); await set('right', [.3, 1.48, -.45], qe(.5, .6, .3)); await T.w(1500); await T.shot('nh-' + k + '-3-stretched'); say(k + ' size', (await pose()).k); await btn('left', 'squeeze', 0); await btn('right', 'squeeze', 0); await T.w(600); await T.ev(() => hxPutBack()); await T.w(1500);
  }
  await T.done();
})().catch(e => { console.error(e); process.exit(1); });
