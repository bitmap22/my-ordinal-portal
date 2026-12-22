'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/block-cube.html');
  if (!await T.hall(767430)) return T.done(); await T.ev(() => { document.body.style.background = 'linear-gradient(#c9b8a0,#b59f83 58%,#7d6248 58%,#8d7154)'; document.documentElement.style.background = 'none'; });
  await T.vr(true); await T.w(3000); await T.shot('ar-1-first-look');
  await T.ev(() => { const C = room.rooms[1], I = C.ins0; if (I) { HX.o.x += 1.6 - room.p.x; HX.o.z += (I.w[2]) - room.p.z; HX.o.yaw = Math.PI / 2; } }); await T.w(2500); await T.shot('ar-2-inscription-0'); say('st', await T.st());
  const id = await T.ev(() => { const I = room.rooms[1].plan.items.filter(x => x.t && !x.gone && x.t.id).sort((a, b) => Math.abs((a.c || a.w)[1] - 1.3) - Math.abs((b.c || b.w)[1] - 1.3)); return I[0].t.id; }); await T.take(id, 'ar-3-parcel'); await T.ahead(); await T.w(1500); await T.shot('ar-3-parcel-held'); 
  await T.ev(() => { rmPut(); srTravel(COMMON); }); await T.until(() => room && room.at && room.at.common && !document.getElementById('rf').classList.contains('on'), 90000); await T.w(5000); await T.shot('ar-4-common-room'); say('st', await T.st()); await T.done();
})().catch(e => { console.error(e); process.exit(1); });
