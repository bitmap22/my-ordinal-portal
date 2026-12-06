// Throwaway (read-only): the changed test hall page (served in place of the test page; everything else live) in Meta's Quest 3
// emulator (IWER, MIT licence, from npm), in a real busy block hall: into VR, walk with the left stick through a doorway, point
// and teleport through the next doorway, turn, and out again. Pictures of both eyes. Nothing is changed anywhere.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const H = 979001, PAGE = path.join(__dirname, 'bc-vr.html'), IWER = fs.readFileSync(require.resolve('iwer/build/iwer.min.js'), 'utf8');
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
const limit = (p, ms, what) => Promise.race([p, new Promise(r => setTimeout(() => r({timedOut: what}), ms))]);
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 960, height: 540}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.route(u => u.href.startsWith('https://ordportal.com/test/block-cube.html'), r => r.fulfill({path: PAGE, contentType: 'text/html; charset=utf-8'}));
  await cx.addInitScript(IWER + '\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = true;');
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async name => { try { await pg.evaluate(() => { for (const id of ['top', 'tools', 'tm', 'ti', 'tsr', 'feed']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } }); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 70}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) {} };
  const st = () => pg.evaluate(() => { try { return {on: !!HX.s, at: room.at && room.at.h, rooms: room.rooms.map(R => R ? [R.h, !!R.ready] : null), x: Math.round(room.p.x * 100) / 100, z: Math.round(room.p.z * 100) / 100, yaw: Math.round(room.p.yaw * 100) / 100, toDoor: Math.round((room.p.z - (room.at.z0 - room.at.L)) * 100) / 100, err: window.__bcFrameErr || null}; } catch (e) { return String(e); } });
  const t0 = Date.now();
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  say('can do VR here (the emulator)', await pg.evaluate(() => ({ok: HX.ok, button: getComputedStyle(document.getElementById('tvr')).display})));
  say('walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, H), 150000, 'walkIn'));
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => { try { return room.rooms.every(R => R && R.ready); } catch (e) { return false; } })) break; }
  await pg.evaluate(() => { const C = room.rooms[1]; room.p.x = 0; room.p.z = C.z0 - C.L + 5; room.p.vx = room.p.vz = 0; room.p.yaw = 0; room.p.pitch = 0; });
  await pg.waitForTimeout(3000);
  say('button shows in the hall', await pg.evaluate(() => getComputedStyle(document.getElementById('tvr')).display));
  await pg.click('#tvr');
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s)) break; }
  await pg.waitForTimeout(6000);
  say('in VR, 5 m from the door ahead', await st()); await shot('1-in-VR');
  say('agent vr()', await pg.evaluate(async () => { try { return await window.agent.vr(); } catch (e) { return String(e); } }));
  // the left stick forward until through the doorway
  const h0 = await pg.evaluate(() => room.at.h);
  await pg.evaluate(() => window.__xr.controllers.left.updateAxes('thumbstick', 0, -1));
  let crossed = null; for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); const s = await st(); if (s && s.at !== h0) { crossed = {afterS: i + 1, s}; break; } }
  await pg.evaluate(() => window.__xr.controllers.left.updateAxes('thumbstick', 0, 0));
  say('walked through the doorway with the left stick', crossed);
  await pg.waitForTimeout(4000); await shot('2-through-the-doorway');
  // on down the hall (as if walked: the hall's origin moved, the way your own steps move it), to 3 m from the next door; then
  // point through that doorway and let go
  await pg.evaluate(() => { const C = room.at, want = C.z0 - C.L + 3; HX.o.z += want - room.p.z; HX.o.x -= room.p.x; });
  await pg.waitForTimeout(5000);
  say('near the next door', await st());
  const h1 = await pg.evaluate(() => room.at.h);
  await pg.evaluate(() => { const c = window.__xr.controllers.right, a = -0.24; c.position.set(.15, 1.25, -.25); c.quaternion.set(Math.sin(a / 2), 0, 0, Math.cos(a / 2)); c.updateAxes('thumbstick', 0, -1); });
  await pg.waitForTimeout(4000);
  say('pointing through the doorway', await pg.evaluate(() => HX.tp ? {ok: HX.tp.ok, cross: HX.tp.cross, to: HX.tp.to && HX.tp.to.map(v => Math.round(v * 100) / 100)} : null));
  await shot('3-pointing-through-the-doorway');
  await pg.evaluate(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, 0));
  await pg.waitForTimeout(4000);
  const s4 = await st(); say('after letting go', Object.assign({movedHall: s4.at !== h1}, s4)); await shot('4-after-the-teleport');
  // a flick right, then out of the headset
  await pg.evaluate(() => window.__xr.controllers.right.updateAxes('thumbstick', 1, 0)); await pg.waitForTimeout(2500);
  await pg.evaluate(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, 0)); await pg.waitForTimeout(2500);
  say('after a flick right', await st());
  await pg.evaluate(async () => { try { await HX.s.end(); } catch (e) {} }); await pg.waitForTimeout(5000);
  say('out of VR', Object.assign(await st(), {paused: await pg.evaluate(() => paused)})); await shot('5-back-on-the-screen');
  say('page errors, seconds', [errs.slice(0, 5), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
