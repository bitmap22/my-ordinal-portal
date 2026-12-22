'use strict';
const {start, say} = require('./lib.js');
(async () => {
  const T = await start('https://ordportal.com/block-cube.html#art');
  await T.until(() => !![...document.querySelectorAll('button.ab.xr')].length, 60000); await T.w(15000); await T.shot('cube-0-art-on-screen');
  await T.ev(() => { [...document.querySelectorAll('button.ab.xr')].find(b => b.textContent === (window.__mode || 'VR')).click(); }); await T.w(9000); await T.shot('cube-1-art-vr');
  for (const [y, n] of [[1.2, 'left'], [-1.2, 'right'], [3.14, 'behind']]) { await T.ev(y => window.__xr.quaternion.set(0, Math.sin(y / 2), 0, Math.cos(y / 2)), y); await T.w(1500); await T.shot('cube-1-art-vr-' + n); } await T.ahead(); await T.w(800);
  say('panels', await T.ev(() => { try { return ART.vr.state ? ART.vr.state() : Object.keys(ART.vr); } catch (e) { return String(e); } }));
  const aimRoom = async P => T.ev(P => { const c = window.__xr.controllers.right, p = c.position, d = [P[0] - p.x, P[1] - p.y, P[2] - p.z], yaw = Math.atan2(-d[0], -d[2]), pit = Math.atan2(d[1], Math.hypot(d[0], d[2])), cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pit / 2), sp = Math.sin(pit / 2); c.quaternion.set(cy * sp, sy * cp, -sy * sp, cy * cp); }, P);
  // tap a picture in front
  for (const [P, n] of [[[0, 1.6, -2.5], 'middle'], [[.9, 1.9, -2.5], 'upper-right']]) { await aimRoom(P); await T.w(1200); await T.shot('cube-2-art-pointing-' + n); await T.pull(); await T.w(4500); await T.shot('cube-2-art-picked-' + n); }
  // the cube
  const ok = await T.ev(() => { try { const b = window.__xr; return typeof ART.vr.cube; } catch (e) { return String(e); } }); say('cube fn', ok);
  await T.ev(() => { const s = null; });
  await T.done();
})().catch(e => { console.error(e); process.exit(1); });
