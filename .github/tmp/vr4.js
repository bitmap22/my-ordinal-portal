// Throwaway (read-only), the full test of 7 Dec 2026, run again: VR step 2 on the changed test hall page (served in place of the test page; everything else live), in Meta's
// Quest 3 emulator (IWER, MIT licence, from npm). Block 978,965's hall: a picture held, VIEW BIG, the trigger at nothing. Block
// 978,903's hall: a real 3D model held (its file answered with the block's own copy, read from the chain by the page: ordinals.com
// turns GitHub's machines away), VIEW BIG, VIEW SMALL, PUT IT BACK. Nothing changed anywhere.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const PAGE = path.join(__dirname, 'bc-vr.html'), IWER = fs.readFileSync(require.resolve('iwer/build/iwer.min.js'), 'utf8');
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
const limit = (p, ms, what) => Promise.race([p, new Promise(r => setTimeout(() => r({timedOut: what}), ms))]);
const AIM = async (tgt) => {   // turn the right hand until the page's own ray points at tgt
  const c = window.__xr.controllers.right, toL = v => { const a = -HX.o.yaw, cs = Math.cos(a), sn = Math.sin(a); return [cs * v[0] + sn * v[2], v[1], -sn * v[0] + cs * v[2]]; };
  const N = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return v.map(x => x / l); };
  for (let k = 0; k < 5; k++) {
    await new Promise(r => setTimeout(r, 1500));
    const R = HX.ray; if (!R) continue;
    const want = N([tgt[0] - R.e[0], tgt[1] - R.e[1], tgt[2] - R.e[2]]), a = N(toL(R.d)), b = N(toL(want));
    const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; if (dot > .99995) return k;
    const ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + dot, n = Math.hypot(ax[0], ax[1], ax[2], w), q = [ax[0] / n, ax[1] / n, ax[2] / n, w / n];
    const p = [c.quaternion.x, c.quaternion.y, c.quaternion.z, c.quaternion.w];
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
  const MODELS = new Map(), idOf = u => (u.pathname.match(/[0-9a-f]{64}i\d+/) || [])[0];
  await cx.route(u => MODELS.has(idOf(u)), route => { const rq = route.request(), ID = idOf(new URL(rq.url())), M = MODELS.get(ID), H2 = {'access-control-allow-origin': '*'};
    if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H2});
    if (new URL(rq.url()).pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H2), body: JSON.stringify({id: ID, number: 1, content_type: 'model/gltf-binary', content_length: M.length, height: M.h})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary'}, H2), body: rq.method() === 'HEAD' ? '' : M}); });
  await cx.addInitScript(IWER + '\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = true;');
  const t0 = Date.now(), errs = [];
  const hall = async (H, name, fn) => {
    const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg);
    pg.on('pageerror', e => errs.push(name + ': ' + String(e).slice(0, 200)));
    const shot = async n => { try { await pg.evaluate(() => { for (const id of ['top', 'tools', 'tm', 'ti', 'tsr', 'feed', 'card']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } }); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 72}); { const d = r.data, N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + n + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } } catch (e) {} };
    const trig = async () => { await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 1)); await pg.waitForTimeout(1500); await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 0)); await pg.waitForTimeout(2500); };
    const where = () => pg.evaluate(() => { const e = room.view.eye, R = room.rooms[1], H = HX.hold, o = CUBEVR.outInfo ? CUBEVR.outInfo() : null, big = HX.panels.find(p => p.kind === 'big'), M = HX.mv;
      const far = a => +Math.hypot(a[0] - e[0], a[2] - e[2]).toFixed(2), fromShelf = a => +(RW / 2 - DEEP - Math.abs(a[0])).toFixed(2);
      return {held: H && {away: far(H.P), fromShelf: fromShelf(H.P)}, out: o && o.kind === 'model' ? {size: o.size, away: far(o.at), fromShelf: fromShelf(o.at), clear: hxRoomFor(R, o.at[0], o.at[2], o.size / 2)} : null,
        big: big && {away: far(big.P), w: +big.w.toFixed(2), fromShelf: fromShelf(big.P)}, figure: M && {k: M.k, away: far(M.at), fromShelf: fromShelf(M.at), clear: hxRoomFor(R, M.at[0], M.at[2], .55)}, you: {fromShelf: fromShelf(e)}}; });
    const vr = () => pg.evaluate(() => ({held: room.held ? (room.held.it.t.id || '').slice(0, 12) : null, hold: !!HX.hold, big: HX.big, line: HX.mdlSt && HX.mdlSt.line, panels: HX.panels.map(p => p.kind), out: CUBEVR.outInfo ? CUBEVR.outInfo() : null, err: window.__bcFrameErr || null}));
    const press = async (re, what) => {
      const bt = await pg.evaluate(() => hxButtons(HX.hold || {t: {}}).map(b => b.words)), i = bt.findIndex(w => re.test(w));
      if (i < 0) { say(what + ': no such button', bt); return false; }
      await pg.evaluate(n => { window.__btnN = n; }, bt.length);
      const at = await pg.evaluate(BTN, i), aimed = await pg.evaluate(AIM, at); await pg.waitForTimeout(1500);
      say(what + ': pointing', await pg.evaluate(a => ({aimed: a, on: HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(3), +HX.hovPn.v.toFixed(3)] : null}), aimed));
      await trig(); return true;
    };
    // stand 1.6 m from a parcel, facing it, the right hand a little ahead of you
    const standBy = (it, dist = 1.6) => pg.evaluate(([w, D]) => { const s = Math.sign(w[0]) || 1; HX.o.yaw += -s * Math.PI / 2 - room.p.yaw; HX.o.x += w[0] - s * D - room.p.x; HX.o.z += w[2] - room.p.z; window.__xr.controllers.right.position.set(.18, 1.25, -.2); return true; }, [it, dist]);
    await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
    for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
    await limit(pg.evaluate(async h => { try { await window.agent.block({height: h}); } catch (e) {} }, H), 60000);
    for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(h => !!(cur && cur.height === h && cur.txs && cur.txs.length), H)) break; }
    say(name + ': walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, H), 150000, 'walkIn'));
    for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(h => { try { return room.rooms.every(R => R && R.ready) && room.rooms[1].h === h; } catch (e) { return false; } }, H)) break; }
    await pg.click('#tvr');
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
    try { await fn({pg, shot, trig, vr, press, standBy, where}); } catch (e) { say(name + ': stopped', String(e).slice(0, 300)); }
    await pg.evaluate(async () => { try { await HX.s.end(); } catch (e) {} }); await pg.waitForTimeout(2000);
    say(name + ': out of VR', await pg.evaluate(() => ({on: !!HX.s, paused, held: !!room.held})));
    await pg.close();
  };
  await hall(978903, 'a 3D model', async ({pg, shot, trig, vr, press, standBy, where}) => {
    const L = await pg.evaluate(() => room.rooms[1].plan.items.filter(x => !x.gone && x.t.mdl && x.w[1] > .8 && x.w[1] < 2.4).map(x => ({id: x.t.id, w: x.w, n: x.t.mdl.length})));
    say('3D model parcels with their file read from the chain', L.length); if (!L.length) return;
    const it = L.sort((a, b) => a.n - b.n)[0], b64 = await pg.evaluate(tx => { const u = cur.txs.find(x => x.id === tx).mdl; let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, it.id);
    MODELS.set(it.id + 'i0', Object.assign(Buffer.from(b64, 'base64'), {h: 978903}));
    const hold = async () => {
      await pg.evaluate(AIM, it.w); await pg.waitForTimeout(1500); await trig();
      let s = null; for (let i = 0; i < 25; i++) { await pg.waitForTimeout(2000); s = await vr(); if ((s.out && s.out.kind === 'model') || (s.line && /hidden|could not|no shape|not a 3D/.test(s.line))) break; }
      if (s && s.line && /hidden: it could not be checked|Family mode/.test(s.line)) {   // (as SHOW IT on its card does, a person's own press)
        await pg.evaluate(() => { const S = HX.mdlSt; if (S && S.id) { ART.vr.allow(S.id); hxModel(HX.hold.t, true); } });
        for (let i = 0; i < 15; i++) { await pg.waitForTimeout(2000); s = await vr(); if (s.out && s.out.kind === 'model') break; }
      }
      await pg.waitForTimeout(2000); return s;
    };
    for (const [dist, turn, name] of [[1.6, 0, 'a-step-back'], [.9, 0, 'close-to-the-shelf'], [.9, 1, 'close-to-the-shelf-looking-along-it']]) {
      await standBy(it.w, dist); await pg.waitForTimeout(3000);
      const s = await hold(); say(name + ': held', [s && s.out && s.out.kind, await where()]);
      if (turn) { await pg.evaluate(() => { HX.o.yaw += Math.PI / 2; }); await pg.waitForTimeout(2500); }   // (you turn to look along the shelf)
      if (await press(/^VIEW BIG/, name + ': VIEW BIG')) { await pg.waitForTimeout(4000); say(name + ': big', await where()); await shot(name); }
      await press(/^PUT IT BACK/, name + ': PUT IT BACK'); await pg.waitForTimeout(1000); say(name + ': put back', (await vr()).held);
      if (turn) await pg.evaluate(() => { HX.o.yaw -= Math.PI / 2; });
    }
  });
  say('page errors, seconds', [errs.slice(0, 6), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
