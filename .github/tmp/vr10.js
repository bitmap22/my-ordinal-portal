// Throwaway (read-only), the full test of 7 Dec 2026: the live hall page in Meta's Quest 3 emulator (IWER, MIT licence, from npm), in
// block 978,965's hall: a plain parcel held (the coinbase: is its box seen?), a picture held; the hand menu's page while holding (do they
// overlap?); through the doorway by teleport; AR while holding a picture, VIEW BIG. Nothing changed anywhere.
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
  // the coinbase: a plain parcel (no inscription), standing near it, held like a person (point and pull)
  const cb = await pg.evaluate(() => { const R = room.rooms[1]; const it = R.plan.items.find(q => q.t && q.t.idx === 0); return it && {w: it.w, e: it.e, k: TYPES[it.k] && TYPES[it.k].lin}; });
  say('the coinbase parcel', cb);
  if (cb) { await standBy([cb.w[0], 0, cb.w[2]], 1.4, cb.w[0] > 0 ? -1 : 1); await pg.waitForTimeout(2500);
    const k = await pg.evaluate(AIM, cb.w); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(4000);
    const h = await pg.evaluate(() => ({holding: !!HX.hold, P: HX.hold && HX.hold.P.map(v => +v.toFixed(2)), eye: room.view.eye.map(v => +v.toFixed(2)), panels: HX.panels.map(p => p.kind)}));
    say('held the coinbase', [k, h]);
    if (h.P) { await lookAt(h.P); await pg.waitForTimeout(2500); await shot('1-the-coinbase-held-looking-at-it'); await straight(); }
    // the hand menu's settings page while holding (overlap?)
    await pg.evaluate(() => { const l = window.__xr.controllers.left; l.position.set(-.12, 1.28, -.32); const p = l.position, d = [0 - p.x, 1.62 - p.y, 0 - p.z], L = Math.hypot(...d), b = d.map(v => v / L), a = [1, 0, 0];
      const ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), n = Math.hypot(ax[0], ax[1], ax[2], w); l.quaternion.set(ax[0] / n, ax[1] / n, ax[2] / n, w / n); });
    await pg.waitForTimeout(1500);
    const n = await pg.evaluate(() => 2 + (crew.on ? 3 : 0) + 1 + (window.FamilyGuard ? 1 : 0) + 3);
    const si = await pg.evaluate(() => 3 + (crew.on ? 3 : 0) + (window.FamilyGuard ? 1 : 0));
    const uv = await pg.evaluate(HMB, [si, n]); const at = await pg.evaluate(ON, ['hm', uv[0], uv[1]]); const k2 = await pg.evaluate(AIM, at); await pg.waitForTimeout(500); await trig(); await pg.waitForTimeout(1500);
    await pg.evaluate(() => window.__xr.controllers.left.quaternion.set(0, 0, 0, 1)); await pg.waitForTimeout(800);
    const ov = await pg.evaluate(() => { const L = HX.panels.filter(p => p.P && !p.noHit).map(p => ({k: p.kind, P: p.P, w: p.w, h: p.h, X: p.X, Y: p.Y})); const out = [];
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], d = [0, 1, 2].map(q => b.P[q] - a.P[q]), along = (v, X) => v[0] * X[0] + v[1] * X[1] + v[2] * X[2];
        const dx = Math.abs(along(d, a.X)), dy = Math.abs(along(d, a.Y)), dz = Math.abs(d[0] * (a.X[1] * a.Y[2] - a.X[2] * a.Y[1]) + d[1] * (a.X[2] * a.Y[0] - a.X[0] * a.Y[2]) + d[2] * (a.X[0] * a.Y[1] - a.X[1] * a.Y[0]));
        if (dx < (a.w + b.w) / 2 && dy < (a.h + b.h) / 2 && dz < .25) out.push([a.k, b.k, +dx.toFixed(2), +dy.toFixed(2), +dz.toFixed(2)]); }
      return {page: HX.pg && HX.pg.id, panels: L.map(p => p.k), overlapping: out}; });
    say('holding + the settings page', [k2, ov]);
    await shot('2-holding-and-the-settings-page');
    await pg.evaluate(() => { if (HX.pg) hxPgClose(); try { hxPutBack(); } catch (e) {} }); await pg.waitForTimeout(1500);
  }
  // through the doorway by teleport (the hall ahead)
  const door = await pg.evaluate(() => { const R = room.rooms[1]; return {z: R.z0 - R.L, h: R.h}; });
  await pg.evaluate(z => { HX.o.x += 0 - room.p.x; HX.o.z += (z + 2.2) - room.p.z; HX.o.yaw += 0 - room.p.yaw; }, door.z); await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const c = window.__xr.controllers.right, a = -0.24; c.position.set(.15, 1.25, -.25); c.quaternion.set(Math.sin(a / 2), 0, 0, Math.cos(a / 2)); c.updateAxes('thumbstick', 0, -1); });
  await pg.waitForTimeout(3000);
  const tp = await pg.evaluate(() => HX.tp && {ok: HX.tp.ok, to: HX.tp.to && HX.tp.to.map(v => +v.toFixed(2)), cross: HX.tp.cross});
  await pg.evaluate(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, 0)); await pg.waitForTimeout(3500);
  say('teleport through the doorway', [tp, await pg.evaluate(h => ({was: h, now: room.at && room.at.h}), door.h)]);
  await pg.evaluate(() => { const c = window.__xr.controllers.right; c.position.set(.2, 1.3, -.25); c.quaternion.set(0, 0, 0, 1); });
  // AR, holding a picture, VIEW BIG
  await pg.evaluate(() => { try { HX.s.end(); } catch (e) {} }); await pg.waitForTimeout(2000);
  await pg.evaluate(() => { document.documentElement.style.background = '#ff00ff'; document.body.style.background = '#ff00ff'; hxStart(true); });
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  await pg.evaluate(() => window.__xr.controllers.right.position.set(.2, 1.3, -.25));
  const pic = await pg.evaluate(() => { const R = room.rooms[1], p = room.p; let best = null, bd = 99; for (const it of R.plan.items) { if (!it.t || !it.t.artR || it.gone) continue; const d = Math.hypot(it.w[0] - p.x, it.w[2] - p.z); if (d < bd) { bd = d; best = it.w; } } return best; });
  say('AR: a picture parcel', [pic, await pg.evaluate(() => ({ar: HX.ar, see: hxSee(), at: room.at && room.at.h}))]);
  if (pic) { await standBy([pic[0], 0, pic[2]], 1.3, pic[0] > 0 ? -1 : 1); await pg.waitForTimeout(2500); const k = await pg.evaluate(AIM, pic); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(5000);
    const h = await pg.evaluate(() => ({holding: !!HX.hold, P: HX.hold && HX.hold.P, btns: HX.s ? hxButtons(HX.hold || {t: {}}).map(b => b.words) : []}));
    say('AR: holding a picture', [k, {holding: h.holding, btns: h.btns}]);
    if (h.P) { await lookAt(h.P); await pg.waitForTimeout(2500); await shot('3-AR-holding-a-picture'); await straight(); }
    const vb = await pg.evaluate(PGB, '^VIEW BIG'); 
    const bi = h.btns.findIndex(w => /^VIEW BIG/.test(w));
    if (bi >= 0) { const at = await pg.evaluate(BTN, bi); if (at) { const k3 = await pg.evaluate(AIM, at); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(5000); say('AR: VIEW BIG', [k3, await pg.evaluate(() => ({big: !!HX.big}))]); const P = await pg.evaluate(() => { const pn = HX.panels.find(q => q.kind === 'big'); return pn ? pn.P : null; }); if (P) await lookAt(P); await pg.waitForTimeout(2500); await shot('4-AR-view-big'); await straight(); } }
  }
  say('page errors, seconds', [errs.slice(0, 10), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
