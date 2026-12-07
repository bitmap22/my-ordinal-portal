// Throwaway (read-only), the full test of 7 Dec 2026, run again: VR step 3 on the changed test hall page (served in place of the test page; everything else live), in Meta's
// Quest 3 emulator (IWER, MIT licence, from npm), in block 978,965's hall: the menu over the left hand; the map (step, zoom, WALK IN to
// the next block); the tablet's search (type, FIND, GO back); the i list; back to the cube. Nothing changed anywhere.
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
  await cx.addInitScript(IWER + '\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = true;');
  const t0 = Date.now(), errs = [], H = 978965;
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg);
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const shot = async n => { try { await pg.evaluate(() => { for (const id of ['top', 'tools', 'tm', 'ti', 'tsr', 'feed', 'card']) { const e = document.getElementById(id); if (e) e.style.visibility = 'hidden'; } }); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 72}); { const d = r.data, N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + n + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } } catch (e) {} };
  const trig = async () => { await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 1)); await pg.waitForTimeout(900); await pg.evaluate(() => window.__xr.controllers.right.updateButtonValue('trigger', 0)); await pg.waitForTimeout(1500); };
  const at = () => pg.evaluate(() => ({at: room && room.at ? (room.at.common ? 'common' : room.at.h) : null, ready: !!(room && room.rooms[1] && room.rooms[1].ready), p: room ? [+room.p.x.toFixed(2), +room.p.z.toFixed(2)] : null,
    eye: room && room.view ? [+room.view.eye[0].toFixed(2), +room.view.eye[2].toFixed(2)] : null, menu: !!HX.hm, page: HX.pg && HX.pg.id, err: window.__bcFrameErr || null}));
  const pressHm = async (i, n, name) => { const uv = await pg.evaluate(HMB, [i, n]), pt = await pg.evaluate(ON, ['hm', uv[0], uv[1]]), k = await pg.evaluate(AIM, pt); await pg.waitForTimeout(600);
    say(name + ': pointing', await pg.evaluate(a => ({aimed: a, on: HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(2), +HX.hovPn.v.toFixed(2)] : null}), k)); await trig(); };
  const pressPg = async (re, name) => { const uv = await pg.evaluate(PGB, re); if (!uv) { say(name + ': no such button', re); return false; } const pt = await pg.evaluate(ON, ['pg', uv[0], uv[1]]), k = await pg.evaluate(AIM, pt); await pg.waitForTimeout(600);
    say(name + ': pointing', await pg.evaluate(a => ({aimed: a, on: HX.hovPn ? [HX.hovPn.pn.kind, +HX.hovPn.u.toFixed(2), +HX.hovPn.v.toFixed(2)] : null}), k)); await trig(); return true; };
  const palmUp = () => pg.evaluate(() => { const l = window.__xr.controllers.left, p = l.position, d = [0 - p.x, 1.62 - p.y, 0 - p.z], L = Math.hypot(...d), b = d.map(v => v / L), a = [1, 0, 0];
    const ax = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], w = 1 + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), n = Math.hypot(ax[0], ax[1], ax[2], w); l.quaternion.set(ax[0] / n, ax[1] / n, ax[2] / n, w / n); });
  const ready = async h => { for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(h => { try { return room.rooms.every(R => R && R.ready) && room.rooms[1].h === h; } catch (e) { return false; } }, h)) return true; } return false; };
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur && tipH > 0)) break; }
  await limit(pg.evaluate(async h => { try { await window.agent.block({height: h}); } catch (e) {} }, H), 60000);
  say('walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, H), 150000, 'walkIn'));
  say('the hall built', await ready(H));
  await pg.click('#tvr', {timeout: 180000});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  await pg.evaluate(() => { window.__xr.controllers.right.position.set(.2, 1.3, -.25); window.__xr.controllers.left.position.set(-.12, 1.28, -.32); });
  await pg.waitForTimeout(1500); await palmUp(); await pg.waitForTimeout(1500);
  const n = await pg.evaluate(() => window.FamilyGuard ? 7 : 6);
  say('palm up', [n, await at()]); await shot('1-the-menu-over-the-left-hand');
  // the map: step to the next block, zoom, WALK IN
  await pressHm(1, n, 'THE MAP'); await pg.waitForTimeout(2500);
  say('the map', await pg.evaluate(() => HX.pg && HX.pg.mp && {here: HX.pg.mp.here, sel: HX.pg.mp.sel, marks: HALLMAP.marks.length, tip: tipH}));
  await shot('2-the-map');
  await pressPg('^\\+1$', '+1'); await pressPg('^ZOOM \\+$', 'ZOOM +'); await pressPg('^ZOOM \\+$', 'ZOOM + again');
  say('picked', await pg.evaluate(() => HX.pg && HX.pg.mp)); await shot('3-the-map-zoomed-in');
  await pressPg('^WALK IN$', 'WALK IN'); say('walking in to the next block', await ready(H + 1)); await pg.waitForTimeout(3000);
  say('in the next block', await at()); await shot('4-in-the-next-block');
  // a step with the left stick: you move in the new hall, from where the hall put you
  await pg.evaluate(() => { const l = window.__xr.controllers.left; l.updateAxes('thumbstick', 0, -1); }); await pg.waitForTimeout(1200); await pg.evaluate(() => window.__xr.controllers.left.updateAxes('thumbstick', 0, 0)); await pg.waitForTimeout(800);
  say('after a step', await at());
  // the tablet's search: type the block before, FIND, GO
  await palmUp(); await pg.waitForTimeout(1200);
  await pressHm(0, n, 'SEARCH'); await pg.waitForTimeout(1500);
  for (const ch of String(H)) await pressPg('^' + ch + '$', 'key ' + ch);
  say('typed', await pg.evaluate(() => HX.pg && HX.pg.q));
  await pressPg('^FIND$', 'FIND'); await pg.waitForTimeout(4000);
  say('found', await pg.evaluate(() => HX.pg && (HX.pg.res || []).map(x => [x.title || x.text, x.btn || ''])));
  await shot('5-the-tablet-found-it');
  await pressPg('^GO$', 'GO'); say('back to the first block', await ready(H)); await pg.waitForTimeout(3000); say('there', await at());
  // the i list: its second page, then HOW TO
  await palmUp(); await pg.waitForTimeout(1200); await pressHm(n - 2, n, 'THE i LIST'); await pg.waitForTimeout(1500);
  await pressPg('▶', 'next page'); await pressPg('^HOW TO$', 'HOW TO'); say('the i list', await pg.evaluate(() => HX.pg && [HX.pg.id, HX.pg.tab, HX.pg.n, HX.pg.np]));
  await shot('6-the-i-list-how-to');
  // back to the cube, still in the headset
  await pressHm(n - 1, n, 'BACK TO THE CUBE'); await pg.waitForTimeout(5000);
  say('the cube', await pg.evaluate(() => ({hall: !!HX.s, room: !!room, art: ART.info().headset, view: ART.info().headsetView, block: ART.info().block, cube: cur && cur.height})));
  await shot('7-the-cube-in-the-headset');
  await pg.evaluate(async () => { try { const X = ART.info(); } catch (e) {} });
  say('page errors, seconds', [errs.slice(0, 6), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
