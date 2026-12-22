'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/block-cube.html');
  if (!await T.hall(980900)) return T.done(); await T.vr(); await T.w(1500); await T.shot('cube2-0-hall');
  await T.ev(() => hxCube()); await T.w(12000); await T.shot('cube2-1-cube'); 
  const aimRoom = async P => T.ev(P => { const c = window.__xr.controllers.right, p = c.position, d = [P[0] - p.x, P[1] - p.y, P[2] - p.z], yaw = Math.atan2(-d[0], -d[2]), pit = Math.atan2(d[1], Math.hypot(d[0], d[2])), cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pit / 2), sp = Math.sin(pit / 2); c.quaternion.set(cy * sp, sy * cp, -sy * sp, cy * cp); }, P);
  for (const [y, n] of [[.9, 'left'], [-.9, 'right']]) { await T.ev(y => window.__xr.quaternion.set(0, Math.sin(y / 2), 0, Math.cos(y / 2)), y); await T.w(1500); await T.shot('cube2-1-cube-' + n); } await T.ahead();
  await T.ev(() => { const q = -.22; window.__xr.quaternion.set(Math.sin(q / 2), 0, 0, Math.cos(q / 2)); }); await T.w(1200); await T.shot('cube2-1-cube-down'); await T.ahead();
  await aimRoom([0, .95, -2.2]); await T.w(1200); await T.shot('cube2-2-pointing'); await T.pull(); await T.w(5000); await T.shot('cube2-2-picked'); say('out', await T.ev(() => CUBEVR.outInfo()));
  await T.stick('right', .9, 0, 2500); await T.shot('cube2-3-turned'); await T.done();
})().catch(e => { console.error(e); process.exit(1); });
