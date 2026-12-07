// Throwaway (read-only), the full test of 7 Dec 2026: the live hall page in Meta's Quest 3 emulator (IWER, MIT licence, from npm), in
// block 978,965's hall: one parcel of each kind held, what the screen's card shows beside what the headset's tablet shows; a picture held
// like a person and VIEW BIG pressed once it has loaded. Nothing changed anywhere.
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
const ON = ([kind, u, v]) => { const pn = HX.panels.find(q => q.kind === kind); if (!pn) return null; return [0, 1, 2].map(a => pn.P[a] + pn.X[a] * (u - .5) * pn.w + pn.Y[a] * (.5 - v) * pn.h); };
const HMB = ([i, n]) => { const W = 1024, bw = 458, bh = 112, gy = 16, Hc = 44 + Math.ceil(n / 2) * (bh + gy), wide = i === n - 1 && n % 2, bwi = wide ? 2 * bw + 20 : bw;
  return [(44 + (i % 2) * (bw + 20) + bwi / 2) / W, (22 + Math.floor(i / 2) * (bh + gy) + bh / 2) / Hc]; };
const PGB = (re) => { const G = HX.pg, pn = HX.panels.find(q => q.kind === 'pg'); if (!G || !pn) return null; const Hc = pn.h / pn.w * 1024, H = (G.hits || []).find(h => h.text != null && new RegExp(re).test(h.text)); if (!H) return null;
  return [(H.x0 + H.x1) / 2 / 1024, (H.y0 + H.y1) / 2 / Hc]; };
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 960, height: 540}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.route(u => u.href.startsWith('https://ordportal.com/test/block-cube.html'), r => r.fulfill({path: PAGE, contentType: 'text/html; charset=utf-8'}));
  await cx.route(u => u.href.startsWith('https://ordportal.com/vendor/pdfjs/'), r => { const f = new URL(r.request().url()).pathname.split('/').pop(); return r.fulfill({path: path.join(__dirname, 'pdfjs', f), contentType: 'text/javascript'}); });
  await cx.addInitScript(IWER + '\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = true;');
  const t0 = Date.now(), errs = [], H = 0;
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg);
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  pg.on('console', m => { const t = m.text(); if (/pdf|Warning|warn/i.test(t) && errs.length < 12) errs.push('console: ' + t.slice(0, 160)); });
  const shot = async n => { try { await pg.evaluate(() => { for (const id of ['top', 'tools', 'tm', 'ti', 'tsr', 'feed', 'card', 'clw', 'cmd']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } }); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 60}); const d = r.data, N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + n + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } catch (e) { say('shot failed', String(e).slice(0, 120)); } };
  const trig = async () => { await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 1)); await pg.waitForTimeout(900); await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 0)); await pg.waitForTimeout(1500); };
  const pressPg = async (re, name) => { const uv = await pg.evaluate(PGB, re); if (!uv) { say(name + ': no such button', re); return false; } const pt = await pg.evaluate(ON, ['pg', uv[0], uv[1]]), k = await pg.evaluate(AIM, pt); await pg.waitForTimeout(600);
    say(name + ': pointing', await pg.evaluate(a => ({aimed: a, on: HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(2), +HX.hovPn.v.toFixed(2)] : null}), k)); await trig(); return true; };
  // stand d metres from a point (on the floor), facing it, the right hand a little ahead
  const standBy = (pt, d, side) => pg.evaluate(([P, D, S]) => { const dx = S ? Math.sign(S) : 0, dz = S ? 0 : 1, want = [P[0] + dx * D, P[2] + dz * D]; HX.o.x += want[0] - room.p.x; HX.o.z += want[1] - room.p.z; HX.o.yaw += Math.atan2(-(P[0] - want[0]), -(P[2] - want[1])) - room.p.yaw; window.__xr.controllers.right.position.set(.2, 1.3, -.25); return want; }, [pt, d, side || 0]);
  const use = async (pt, name) => { const k = await pg.evaluate(AIM, pt); await pg.waitForTimeout(700); say(name + ': the words', await pg.evaluate(a => ({aimed: a, words: HX.useW || null}), k)); await trig(); await pg.waitForTimeout(800); };
  const page = () => pg.evaluate(() => HX.pg && {id: HX.pg.id, buttons: (HX.pg.hits || []).filter(h => h.text).map(h => h.text).slice(0, 12)});
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur && tipH > 0)) break; }
  const HB = 978965;
  say('walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, HB), 150000, 'walkIn'));
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => { try { return room.rooms.every(R => !R || R.ready) && room.rooms[1].ready && room.rooms[1].h === 978965; } catch (e) { return false; } })) break; }
  await pg.waitForTimeout(3000);
  await pg.evaluate(() => { hxStart(); });
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  await pg.evaluate(() => window.__xr.controllers.right.position.set(.2, 1.3, -.25));
  const lookAt = (T) => pg.evaluate(T => { const e = room.view.eye, yaw = Math.atan2(-(T[0] - e[0]), -(T[2] - e[2])) - HX.o.yaw, d = Math.hypot(T[0] - e[0], T[2] - e[2]), pitch = Math.atan2(T[1] - e[1], d);
    const q = [Math.cos(yaw / 2), Math.sin(yaw / 2)], r = [Math.cos(pitch / 2), Math.sin(pitch / 2)]; window.__xr.quaternion.set(r[1] * q[0], q[1] * r[0], -q[1] * r[1], q[0] * r[0]); }, T);
  const straight = () => pg.evaluate(() => window.__xr.quaternion.set(0, 0, 0, 1));
  // one parcel of each kind (and the one with the most ins and outs), each held in turn: the screen's card beside the tablet
  const picks = await pg.evaluate(() => { const R = room.rooms[1], seen = new Map(); let most = null;
    for (const it of R.plan.items) { if (!it.t || it.gone) continue; const k = (TYPES[it.k] && TYPES[it.k].lin) || String(it.k), key = k + (artPic(it.t) ? ' (picture)' : '');
      if (!seen.has(key)) seen.set(key, R.plan.items.indexOf(it));
      const n = (it.t.vin ? it.t.vin.length : it.t.ins ? it.t.ins.length : 0) + (it.t.vout ? it.t.vout.length : it.t.outs ? it.t.outs.length : 0); if (!most || n > most[1]) most = [R.plan.items.indexOf(it), n]; }
    const L = [...seen.entries()].slice(0, 14); if (most) L.push(['the most ins and outs (' + most[1] + ')', most[0]]); return L; });
  say('kinds in the hall', picks.map(p => p[0]));
  const shotFor = {};
  for (const [kind, ix] of picks) {
    await pg.evaluate(i => { hxLetGo(); try { rmPut(); } catch (e) {} const it = room.rooms[1].plan.items[i]; hxHold(it); }, ix);
    for (let i = 0; i < 12; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => [...document.getElementById('cr').children].some(r => /checked|second|agrees|matches/i.test(r.textContent)))) break; }
    await pg.waitForTimeout(1500);
    const r = await pg.evaluate(() => { const cr = document.getElementById('cr'), F = [];
      for (const row of cr.children) { const q = [...row.children].map(e => (e.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean); if (q.length) F.push(q.length > 1 ? [q[0], q.slice(1).join(' ')] : ['', q[0]]); }
      const S = HX.mdlSt; if (S && S.line) F.unshift(['3D model', S.line]);
      const cp = document.getElementById('cp'), ct = document.getElementById('ct');
      return {title: (document.getElementById('cn').textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80), rows: F.length, onTablet: Math.min(12, F.length), cut: F.slice(12).map(f => (f[0] + ': ' + f[1]).slice(0, 90)),
        id: (ct.textContent || '').slice(0, 20), preview: cp.style.display === 'block' ? {img: !!cp.querySelector('img'), canvas: !!cp.querySelector('canvas'), frame: !!cp.querySelector('iframe'), words: (cp.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 140)} : null,
        buttons: hxButtons(HX.hold || {t: {}}).map(b => b.words), screenButtons: ['cvw', 'cgal', 'cbg', 'ccl', 'ctck', 'cshw', 'cfol', 'cunt', 'cs', 'cm'].filter(id => { const e = document.getElementById(id); return e && getComputedStyle(e).display !== 'none'; }) }; });
    say('held: ' + kind, r);
    if ((r.cut.length && !shotFor.cut) || (r.preview && r.preview.words && !r.preview.img && !shotFor.words)) {
      const P = await pg.evaluate(() => HX.hold && HX.hold.P); if (P) { await lookAt([P[0], P[1] + .2, P[2]]); await pg.waitForTimeout(3000); const nm = r.cut.length && !shotFor.cut ? 'cut' : 'words'; shotFor[nm] = 1; await shot((nm === 'cut' ? '1-rows-past-12' : '2-a-text-held') + '-' + kind.replace(/[^a-z0-9]+/gi, '-').slice(0, 30)); await straight(); }
    }
  }
  await pg.evaluate(() => { hxLetGo(); try { rmPut(); } catch (e) {} });
  // a picture held like a person, its picture loaded, VIEW BIG pressed
  const pic = await pg.evaluate(() => { const C = room.rooms[1], p = room.p, L = C.plan.items.filter(x => !x.gone && artPic(x.t) && x.t.artR).sort((a, b) => Math.hypot(a.w[0] - p.x, a.w[2] - p.z) - Math.hypot(b.w[0] - p.x, b.w[2] - p.z)); return L[0] ? L[0].w : null; });
  say('a picture parcel', pic);
  if (pic) {
    await standBy([pic[0], 0, pic[2]], 1.2, pic[0] > 0 ? -1 : 1); await pg.waitForTimeout(2500);
    const k = await pg.evaluate(AIM, pic); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(6000);
    say('held the picture', [k, await pg.evaluate(() => ({holding: !!HX.hold, art: !!(HX.hold && HX.hold.t.artR), buttons: hxButtons(HX.hold || {t: {}}).map(b => b.words), panels: HX.panels.map(p => p.kind)}))]);
    for (let tries = 0; tries < 2; tries++) {
      const bt = await pg.evaluate(() => hxButtons(HX.hold || {t: {}}).map(b => b.words)), i = bt.findIndex(w => /^VIEW BIG/.test(w));
      if (i < 0) { say('VIEW BIG: no such button', bt); break; }
      await pg.evaluate(n => { window.__btnN = n; }, bt.length);
      const at = await pg.evaluate(BTN, i), aimed = await pg.evaluate(AIM, at); await pg.waitForTimeout(1500);
      const on = await pg.evaluate(() => HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(3), +HX.hovPn.v.toFixed(3)] : null);
      say('VIEW BIG: pointing (try ' + (tries + 1) + ')', {aimed, on, btnsAt: at && at.map(v => +v.toFixed(2)), panel: await pg.evaluate(() => { const pn = HX.panels.find(q => q.kind === 'btns'); return pn && {P: pn.P.map(v => +v.toFixed(2)), w: +pn.w.toFixed(2), h: +pn.h.toFixed(2)}; })});
      if (!on || on[0] !== 'btns') continue;
      await trig(); await pg.waitForTimeout(6000);
      say('after VIEW BIG', await pg.evaluate(() => ({big: HX.big, holding: !!HX.hold, panels: HX.panels.map(p => p.kind)})));
      await shot('3-the-picture-big'); break;
    }
  }
  try { await pg.evaluate(() => HX.s && HX.s.end()); } catch (e) {}
  await pg.waitForTimeout(2000);
  say('page errors, seconds', [errs, Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
