// Throwaway (read-only), the full test of 7 Dec 2026: the TEST hall page with its fixes, in Meta's Quest 3 emulator (IWER, MIT licence,
// from npm), in block 978,965's hall: a long card read to its end with MORE, the settings page and VIEW BIG beside the tablet (nothing
// covered), the screen's short messages in the headset. Nothing changed anywhere.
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
  await pg.click('#tvr', {timeout: 180000});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  await pg.evaluate(() => window.__xr.controllers.right.position.set(.2, 1.3, -.25));
  const lookAt = (T) => pg.evaluate(T => { const e = room.view.eye, yaw = Math.atan2(-(T[0] - e[0]), -(T[2] - e[2])) - HX.o.yaw, d = Math.hypot(T[0] - e[0], T[2] - e[2]), pitch = Math.atan2(T[1] - e[1], d);
    const q = [Math.cos(yaw / 2), Math.sin(yaw / 2)], r = [Math.cos(pitch / 2), Math.sin(pitch / 2)]; window.__xr.quaternion.set(r[1] * q[0], q[1] * r[0], -q[1] * r[1], q[0] * r[0]); }, T);
  const straight = () => pg.evaluate(() => window.__xr.quaternion.set(0, 0, 0, 1));
  // how much of your view each panel takes (left, right, bottom, top, in radians from straight ahead), and whether two of them overlap
  const VIEWS = () => { const e = room.view.eye, v = room.view, f = nrm([v.dir[0], 0, v.dir[2]]), r = [-f[2], 0, f[0]], o = {};
    for (const pn of HX.panels) { if (!pn.P || pn.kind === 'hm') continue; const pts = [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]].map(([a, b]) => [0, 1, 2].map(i => pn.P[i] + pn.X[i] * a * pn.w + pn.Y[i] * b * pn.h));
      const hs = pts.map(p => { const d = sub(p, e); return Math.atan2(d[0] * r[0] + d[2] * r[2], d[0] * f[0] + d[2] * f[2]); }), vs = pts.map(p => { const d = sub(p, e); return Math.atan2(d[1], Math.hypot(d[0], d[2])); });
      o[pn.kind] = [Math.min(...hs), Math.max(...hs), Math.min(...vs), Math.max(...vs)].map(x => +x.toFixed(3)); }
    const ks = Object.keys(o), hit = []; for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const A = o[ks[i]], B = o[ks[j]]; if (A[0] < B[1] && B[0] < A[1] && A[2] < B[3] && B[2] < A[3]) hit.push(ks[i] + '+' + ks[j]); }
    return {views: o, overlaps: hit}; };
  const tabPress = async (re, name) => {   // a tablet button, pointed at and pulled, as a person does
    for (let tries = 0; tries < 3; tries++) {
      const bt = await pg.evaluate(() => hxButtons(HX.hold || {t: {}}).map(b => b.words)), i = bt.findIndex(w => re.test(w));
      if (i < 0) { say(name + ': no such button', bt); return false; }
      await pg.evaluate(n => { window.__btnN = n; }, bt.length);
      const at = await pg.evaluate(BTN, i), aimed = await pg.evaluate(AIM, at); await pg.waitForTimeout(1200);
      const on = await pg.evaluate(() => HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(3), +HX.hovPn.v.toFixed(3)] : null);
      if (!on || on[0] !== 'btns') { say(name + ': not on it yet', {aimed, on}); continue; }
      say(name + ': pointing', {aimed, on}); await trig(); return true;
    }
    return false;
  };
  const card = () => pg.evaluate(() => { const H = HX.hold; return H && {page: H.pgN, pages: H.pages, buttons: hxButtons(H).map(b => b.words), rows: [...document.getElementById('cr').children].length}; });
  // 1. the parcel with the longest card near you, held like a person
  const it = await pg.evaluate(() => { const C = room.rooms[1], p = room.p; const L = C.plan.items.filter(x => !x.gone && x.t && Math.abs(x.w[2] - p.z) < 5 && Math.abs(x.w[0] - p.x) < 4 && x.w[1] < 2); L.sort((a, b) => ((b.t.vin || b.t.ins || []).length + (b.t.vout || b.t.outs || []).length) - ((a.t.vin || a.t.ins || []).length + (a.t.vout || a.t.outs || []).length)); return L[0] ? L[0].w : null; });
  say('a parcel near you', it);
  await standBy([it[0], 0, it[2]], 1.3, it[0] > 0 ? -1 : 1); await pg.waitForTimeout(2500);
  { const k = await pg.evaluate(AIM, it); await pg.waitForTimeout(600); await trig(); }
  for (let i = 0; i < 14; i++) { await pg.waitForTimeout(1500); const c = await card(); if (c && c.pages > 1 && await pg.evaluate(() => /confirmed|checked/i.test(document.getElementById('cr').textContent))) break; }
  await pg.waitForTimeout(2000);
  say('held, its card', await card());
  const P = await pg.evaluate(() => HX.hold && HX.hold.P);
  if (P) { await lookAt([P[0], P[1] + .25, P[2]]); await pg.waitForTimeout(2500); await shot('1-the-card-first-12'); }
  if (await tabPress(/^MORE/, 'MORE')) { await pg.waitForTimeout(2000); say('after MORE', await card()); if (P) await shot('2-the-card-the-rest'); }
  { const c = await card(); if (c && c.page > 0) { const re = c.page + 1 < c.pages ? /^MORE/ : /^LESS/; if (await tabPress(re, c.page + 1 < c.pages ? 'MORE again' : 'LESS')) { await pg.waitForTimeout(2000); say('after that', await card()); } } }
  await straight(); await pg.waitForTimeout(1500);
  // 2. the hand menu's settings page while holding: beside the tablet?
  await pg.evaluate(() => { const l = window.__xr.controllers.left; l.position.set(-.12, 1.28, -.32); const p = l.position, d = [0 - p.x, 1.62 - p.y, 0 - p.z], L = Math.hypot(...d), b = d.map(v => v / L), a = [1, 0, 0];
    const ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), n = Math.hypot(ax[0], ax[1], ax[2], w); l.quaternion.set(ax[0] / n, ax[1] / n, ax[2] / n, w / n); });
  await pg.waitForTimeout(1500);
  const hm = await pg.evaluate(() => { const L = ['sr', 'map'].concat(crew.on ? ['pp', 'ch', 'em'] : [], ['snd'], window.FamilyGuard ? ['fam'] : [], ['set', 'ci', 'cube'], $gub.classList.contains('on') ? ['gu'] : []); return [L.indexOf('set'), L.length]; });
  { const uv = await pg.evaluate(HMB, hm), at = await pg.evaluate(ON, ['hm', uv[0], uv[1]]), k = await pg.evaluate(AIM, at); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(2000); }
  await pg.evaluate(() => window.__xr.controllers.left.quaternion.set(0, 0, 0, 1)); await pg.waitForTimeout(1200);
  say('settings open while holding', await pg.evaluate(VIEWS));
  await shot('3-settings-beside-the-tablet');
  // 3. put it back, pick up another with the page still open: the page steps aside again
  await tabPress(/^PUT IT BACK/, 'PUT IT BACK'); await pg.waitForTimeout(1500);
  const it2 = await pg.evaluate(() => { const C = room.rooms[1], v = room.view, e = v.eye, f = nrm([v.dir[0], 0, v.dir[2]]), r = [-f[2], 0, f[0]];   // (one ahead of you and to your right: the page is on your left)
    const L = C.plan.items.filter(x => { if (x.gone || !x.t || x.w[1] > 2.2) return false; const d = sub(x.w, e), fw = d[0] * f[0] + d[2] * f[2], sd = d[0] * r[0] + d[2] * r[2]; return fw > .4 && fw < 2.4 && sd > -.05 && sd < .6; })
      .sort((a, b) => Math.hypot(a.w[0] - e[0], a.w[2] - e[2]) - Math.hypot(b.w[0] - e[0], b.w[2] - e[2])); return L[0] ? L[0].w : null; });
  say('another parcel, ahead and to the right', it2);
  if (it2) { const k = await pg.evaluate(AIM, it2); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(5000);
    say('holding another, the page still open', await pg.evaluate(() => ({holding: !!HX.hold, page: !!HX.pg})));
    say('their places now', await pg.evaluate(VIEWS)); await shot('4-another-held-page-still-open'); }
  // close the page (its ✕), put it back
  if (await pg.evaluate(() => !!HX.pg)) await pressPg('^✕$', 'the page’s ✕');
  await pg.waitForTimeout(1200); if (await pg.evaluate(() => !!HX.hold)) await tabPress(/^PUT IT BACK/, 'PUT IT BACK');
  // 4. a picture: VIEW BIG beside the tablet
  const pic = await pg.evaluate(() => { const C = room.rooms[1], p = room.p, L = C.plan.items.filter(x => !x.gone && artPic(x.t) && x.t.artR).sort((a, b) => Math.hypot(a.w[0] - p.x, a.w[2] - p.z) - Math.hypot(b.w[0] - p.x, b.w[2] - p.z)); return L[0] ? L[0].w : null; });
  say('a picture parcel', pic);
  if (pic) { await standBy([pic[0], 0, pic[2]], 1.2, pic[0] > 0 ? -1 : 1); await pg.waitForTimeout(2500);
    const k = await pg.evaluate(AIM, pic); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(6000);
    if (await tabPress(/^VIEW BIG/, 'VIEW BIG')) { await pg.waitForTimeout(6000); say('VIEW BIG beside the tablet', await pg.evaluate(VIEWS)); await straight(); await pg.waitForTimeout(1500); await shot('5-the-picture-big-beside-the-tablet'); } }
  // 5. the screen's short messages, in the headset: the page's own note and the garden and club's message box, as the page shows them
  if (await pg.evaluate(() => HX.big)) { await tabPress(/^VIEW SMALL/, 'VIEW SMALL'); await pg.waitForTimeout(1500); }
  if (await pg.evaluate(() => !!HX.hold)) { await tabPress(/^PUT IT BACK/, 'PUT IT BACK'); await pg.waitForTimeout(1500); }
  await pg.evaluate(() => note('found it: transaction 768 in block 978,965', 25)); await pg.waitForTimeout(1500);   // (the page's own message, held 25 seconds here so the slow test can look at it)
  say('a note in the headset', await pg.evaluate(() => ({msg: HX.msg && HX.msg.t, panel: HX.panels.some(p => p.kind === 'msg'), last: HX.panels.length && HX.panels[HX.panels.length - 1].kind})));
  await pg.waitForTimeout(5000); await shot('6-a-message-in-the-headset');
  await pg.evaluate(() => window.__xr.quaternion.set(0, Math.sin(-.6), 0, Math.cos(-.6))); await pg.waitForTimeout(2500);
  say('turned away: it comes back in front', await pg.evaluate(() => { const M = HX.msg, e = room.view.eye, v = room.view, f = nrm([v.dir[0], 0, v.dir[2]]); if (!M) return null; const d = nrm([M.A[0] - e[0], 0, M.A[2] - e[2]]); return +(d[0] * f[0] + d[2] * f[2]).toFixed(2); }));
  await pg.waitForTimeout(4000); await shot('7-turned-away-the-message-came-along'); await straight();
  await pg.evaluate(() => { noteMsg = null; }); await pg.waitForTimeout(2500);
  say('gone after its time', await pg.evaluate(() => ({msg: HX.msg && HX.msg.t, panel: HX.panels.some(p => p.kind === 'msg')})));
  try { await pg.evaluate(() => HX.s && HX.s.end()); } catch (e) {}
  await pg.waitForTimeout(2000);
  say('page errors, seconds', [errs, Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
