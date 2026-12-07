// Throwaway (read-only), the full test of 7 Dec 2026, run again: VR step 2 on the changed test hall page (served in place of the test page; everything else live), in Meta's
// Quest 3 emulator (IWER, MIT licence, from npm), in block 978,965's hall: point at a parcel and hold it (a file of moves alone: our
// model plays it), the floating tablet and its buttons, put it back; a picture: hold it, VIEW BIG; the bitmap sign. Nothing changed.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const H = 978965, TX = '7f09cc53395450a2a110393a656c4e4919c58c87748ce82805d28fdb75b61974', ID = TX + 'i0';
const PAGE = path.join(__dirname, 'bc-vr.html'), IWER = fs.readFileSync(require.resolve('iwer/build/iwer.min.js'), 'utf8');
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
const limit = (p, ms, what) => Promise.race([p, new Promise(r => setTimeout(() => r({timedOut: what}), ms))]);
const AIM = async (tgt) => {   // turn the right hand until the page's own ray (from where the emulator puts the hand's ray) points at tgt
  const c = window.__xr.controllers.right, toL = v => { const a = -HX.o.yaw, cs = Math.cos(a), sn = Math.sin(a); return [cs * v[0] + sn * v[2], v[1], -sn * v[0] + cs * v[2]]; };
  const N = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return v.map(x => x / l); };
  for (let k = 0; k < 5; k++) {
    await new Promise(r => setTimeout(r, 1500));
    const R = HX.ray; if (!R) continue;
    const want = N([tgt[0] - R.e[0], tgt[1] - R.e[1], tgt[2] - R.e[2]]), a = N(toL(R.d)), b = N(toL(want));
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (dot > .99995) return k;
    const ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + dot, n = Math.hypot(ax[0], ax[1], ax[2], w), q = [ax[0] / n, ax[1] / n, ax[2] / n, w / n];
    const p = [c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w];   // q then p: q * p
    c.quaternion.set(q[3] * p[0] + q[0] * p[3] + q[1] * p[2] - q[2] * p[1], q[3] * p[1] - q[0] * p[2] + q[1] * p[3] + q[2] * p[0], q[3] * p[2] + q[0] * p[1] - q[1] * p[0] + q[2] * p[3], q[3] * p[3] - q[0] * p[0] - q[1] * p[1] - q[2] * p[2]);
  }
  return 'aimed';
};
const BTN = (i) => { const pn = HX.panels.find(q => q.kind === 'btns'); if (!pn) return null; const n = window.__btnN || 8, W = 1024, bw = (W - 88 - 20) / 2, bh = 78, gy = 16, Hc = 44 + Math.ceil(n / 2) * (bh + gy);
  const u = (44 + (i % 2) * (bw + 20) + bw / 2) / W, v = (22 + Math.floor(i / 2) * (bh + gy) + bh / 2) / Hc; return [0, 1, 2].map(a => pn.P[a] + pn.X[a] * (u - .5) * pn.w + pn.Y[a] * (.5 - v) * pn.h); };
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 960, height: 540}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.route(u => u.href.startsWith('https://ordportal.com/test/block-cube.html'), r => r.fulfill({path: PAGE, contentType: 'text/html; charset=utf-8'}));
  await cx.addInitScript(IWER + '\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = true;');
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async name => { try { await pg.evaluate(() => { for (const id of ['top', 'tools', 'tm', 'ti', 'tsr', 'feed', 'card']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } }); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 72}); { const d = r.data, N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + name + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } } catch (e) {} };
  const trig = async () => { await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 1)); await pg.waitForTimeout(1500); await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 0)); await pg.waitForTimeout(2500); };
  const vr = () => pg.evaluate(() => ({held: room.held ? (room.held.it.t.id || '').slice(0, 12) : null, hold: !!HX.hold, mv: HX.mv ? {moves: HX.mv.clips.length, at: HX.mv.lbl} : null, big: HX.big, line: HX.mdlSt && HX.mdlSt.line, panels: HX.panels.map(p => p.kind), out: CUBEVR.outInfo ? CUBEVR.outInfo() : null, err: window.__bcFrameErr || null}));
  const t0 = Date.now();
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  await limit(pg.evaluate(async h => { try { await window.agent.block({height: h}); } catch (e) {} }, H), 60000);
  let st = null; for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); st = await pg.evaluate(tx => { const t = cur && cur.height === 978965 && cur.txs ? cur.txs.find(x => x.id === tx) : null; return t ? {word: !!t.word, mdl: !!t.mdl} : null; }, TX); if (st && st.word) break; }
  say('the moves file in the block', st);
  // ordinals.com turns GitHub's machines away: the file is answered with the block's own copy of it (read from the chain by the page)
  const b64 = await pg.evaluate(tx => { const t = cur.txs.find(x => x.id === tx); const u = t && t.mdl; if (!u) return null; let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, TX);
  if (b64) { const BODY = Buffer.from(b64, 'base64'); await cx.route(u => u.pathname.endsWith(ID), route => { const rq = route.request(), H2 = {'access-control-allow-origin': '*'}; if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H2});
    if (new URL(rq.url()).pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H2), body: JSON.stringify({id: ID, number: 1, content_type: 'model/gltf-binary', content_length: BODY.length, height: 978965})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary'}, H2), body: BODY}); }); }
  say('walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, H), 150000, 'walkIn'));
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => { try { return room.rooms.every(R => R && R.ready) && room.rooms[1].h === 978965; } catch (e) { return false; } })) break; }
  await pg.click('#tvr');
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  // stand 1.6 m from the moves file's parcel, facing it
  const it = await pg.evaluate(tx => { const it = room.rooms[1].plan.items.find(x => x.t.id === tx); if (!it) return null; const s = Math.sign(it.w[0]) || 1, want = [it.w[0] - s * 1.6, it.w[2]], yaw = -s * Math.PI / 2;
    HX.o.yaw += yaw - room.p.yaw; HX.o.x += want[0] - room.p.x; HX.o.z += want[1] - room.p.z; return it.w; }, TX);
  say('the parcel', it); await pg.waitForTimeout(4000);
  await pg.evaluate(() => window.__xr.controllers.right.position.set(.18, 1.25, -.2));
  const aimed = await pg.evaluate(AIM, it); await pg.waitForTimeout(4000);
  say('pointing at it', await pg.evaluate(a => ({aimed: a, ray: HX.ray && [HX.ray.e.map(v => +v.toFixed(2)), HX.ray.d.map(v => +v.toFixed(3))], hov: HX.hov && HX.hov.it ? (HX.hov.it.t.id || '').slice(0, 12) : HX.hov, label: HX.panels.some(p => p.kind === 'hov'), err: window.__bcFrameErr || null}), aimed));
  await shot('1-pointing-at-a-parcel');
  await trig();
  for (let i = 0; i < 30; i++) { await pg.waitForTimeout(2000); const s = await vr(); if (s.mv || (s.line && /could not|no shape|hidden/.test(s.line))) break; }
  await pg.waitForTimeout(3000);
  say('held: the moves file', await vr());
  say('the tablet’s buttons', await pg.evaluate(() => hxButtons(HX.hold || {t: {}}).map(b => b.words)));
  await pg.evaluate(() => window.__xr.position.set(0, 1.62, .9)); await pg.waitForTimeout(3000);   // (a step back, to see it all)
  await shot('2-holding-the-moves-file');
  // a button on the tablet, found by its words, pointed at and pressed
  const press = async (re, name) => {
    const bt = await pg.evaluate(() => hxButtons(HX.hold || {t: {}}).map(b => b.words)), i = bt.findIndex(w => re.test(w));
    if (i < 0) { say(name + ': no such button', bt); return false; }
    await pg.evaluate(n => { window.__btnN = n; }, bt.length);
    const at = await pg.evaluate(BTN, i), aimed = await pg.evaluate(AIM, at); await pg.waitForTimeout(1500);
    say(name + ': pointing', await pg.evaluate(a => ({aimed: a, on: HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(3), +HX.hovPn.v.toFixed(3)] : null}), aimed));
    await trig(); return true;
  };
  if (await press(/^VIEW BIG/, 'VIEW BIG (the moves)')) { await pg.waitForTimeout(3000);
    say('after VIEW BIG: our model', await pg.evaluate(() => { const M = HX.mv, e = room.view.eye; return M && {big: HX.big, k: M.k, at: M.at.map(v => +v.toFixed(2)), away: +Math.hypot(M.at[0] - e[0], M.at[2] - e[2]).toFixed(2), floor: hxSpot(room.rooms[1], M.at[0], M.at[2]), label: HX.panels.some(p => p.kind === 'mvl')}; }));
    await shot('3-the-moves-life-size'); }
  if (await press(/^VIEW SMALL/, 'VIEW SMALL')) { await pg.waitForTimeout(2500); say('after VIEW SMALL', await pg.evaluate(() => HX.mv && {big: HX.big, k: HX.mv.k})); }
  if (await press(/^PUT IT BACK/, 'PUT IT BACK')) say('after PUT IT BACK', await vr());
  // a picture near you: hold it, VIEW BIG
  const pic = await pg.evaluate(() => { const C = room.rooms[1], p = room.p, L = C.plan.items.filter(x => !x.gone && artPic(x.t) && x.t.artR && Math.abs(x.w[2] - p.z) < 6).sort((a, b) => Math.hypot(a.w[0] - p.x, a.w[2] - p.z) - Math.hypot(b.w[0] - p.x, b.w[2] - p.z)); return L[0] ? L[0].w : null; });
  say('a picture parcel near', pic);
  if (pic) {
    await pg.evaluate(AIM, pic); await pg.waitForTimeout(2000); await trig(); await pg.waitForTimeout(4000);
    say('held: a picture', await vr());
    if (await press(/^VIEW BIG/, 'VIEW BIG (the picture)')) { await pg.waitForTimeout(6000); say('after VIEW BIG', await vr()); await shot('4-the-picture-big'); }
    await pg.evaluate(() => window.__xr.controllers.right.quaternion.set(0.38, 0, 0, 0.92)); await pg.waitForTimeout(1500); await trig();   // (the trigger at the ceiling: the big picture goes)
    say('after a pull at nothing', await vr());
    await trig(); say('after another', await vr());   // (and again: it goes back)
  }
  // the door's number sign ahead: its number pad
  const C1 = await pg.evaluate(() => { const C = room.rooms[1]; HX.o.yaw += 0 - room.p.yaw; HX.o.x += 0 - room.p.x; HX.o.z += (C.z0 - C.L + 6) - room.p.z; return {z: C.z0 - C.L + .03, bmS: !!C.bmS}; });
  await pg.waitForTimeout(3000);
  await pg.evaluate(AIM, await pg.evaluate(z => [0, DOORH + .42, z], C1.z)); await pg.waitForTimeout(1500);
  say('pointing at the door’s number', await pg.evaluate(() => HX.hov));
  await trig(); await pg.waitForTimeout(1500);
  say('its number pad', await pg.evaluate(() => ({kp: !!HX.kp, panels: HX.panels.map(p => p.kind)})));
  await shot('5-the-door-number-pad');
  await pg.evaluate(() => window.__xr.controllers.right.quaternion.set(-0.3, 0, 0, 0.95)); await pg.waitForTimeout(1500); await trig();   // (at the floor: the pad goes)
  say('after a pull beside it', await pg.evaluate(() => ({kp: !!HX.kp, panels: HX.panels.map(p => p.kind)})));
  // the bitmap sign: as the chain says (GitHub's machines are often turned away by ordinals.com: then, for this check alone, one made-up
  // thing "built on it", so the trigger has something to show; never published)
  if (C1.bmS) {
    const real = await pg.evaluate(h => { const W = BW.get(h); return W ? {done: W.done, state: W.state, built: W.built.length, error: W.error || null} : null; }, H);
    say('the bitmap, as read', real);
    if (!real || !real.done || !real.built) { await pg.evaluate(h => { const W = BW.get(h) || {h, kids: 0, more: false, parcels: 0, models: 0}; Object.assign(W, {done: true, at: Date.now(), state: 'claimed', id: W.id || 'made-up-for-this-check', num: W.num || 1, made: W.made || h, built: [{id: 'made-up-for-this-check-i0', num: 2, h, how: 'child', ct: 'text/plain'}], kids: 1}); BW.set(h, W); }, H); say('made up for this check alone', true); }
    await pg.evaluate(AIM, await pg.evaluate(z => [0, BMS_Y, z], C1.z)); await pg.waitForTimeout(1500);
    say('pointing at the bitmap sign', await pg.evaluate(() => HX.hov));
    await trig(); await pg.waitForTimeout(2000);
    say('the bitmap sign', await vr()); await shot('6-the-bitmap-sign-card');
  }
  await pg.evaluate(async () => { try { await HX.s.end(); } catch (e) {} }); await pg.waitForTimeout(3000);
  say('out of VR', await pg.evaluate(() => ({on: !!HX.s, scale: true, paused, held: !!room.held})));
  say('page errors, seconds', [errs.slice(0, 6), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
