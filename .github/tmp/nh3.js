'use strict';
const {start, say} = require('./lib.js');
(async () => {
  for (const pg of ['test/block-cube.html']) {
    const T = await start('https://ordportal.com/' + pg); if (!await T.hall(978903)) return T.done(); await T.w(4000); await T.vr(); await T.w(1500);
    const st = () => T.ev(() => ({mode, want, cur: cur && cur.height, loading, room: !!room, live: shown.length && !!shown[0].live, nShown: shown.length, nInst, instLive: inst.length && !!inst[0].live, artH: ART.info().block, vr: ART.info().headsetView}));
    say(pg + ' before', await st()); await T.ev(() => hxCube()); for (let i = 0; i < 14; i++) { await T.w(3000); if (i === 2) await T.shot('nh3-opening'); say(pg + ' ' + (i + 1) * 3 + 's', await st()); } await T.shot('nh3-' + (pg[0] === 't' ? 'test' : 'live')); await T.b.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
