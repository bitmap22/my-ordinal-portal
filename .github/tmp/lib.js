// Throwaway test help (22 Dec 2026): Agent Blockhall in Meta's Quest 3 emulator (IWER, MIT licence, from npm), driven as a visitor would. Read-only.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const IWER = fs.readFileSync(require.resolve('iwer/build/iwer.min.js'), 'utf8');
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
const AIM = async ([tgt, hand]) => {
  const c = window.__xr.controllers[hand || 'right'], N = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, toL = v => hxRot(-HX.o.yaw, v[0], v[2]);
  for (let k = 0; k < 4; k++) {
    const p = c.position, W = hxRot(HX.o.yaw, p.x, p.z), e = [HX.o.x + W[0], p.y + hxLift(), HX.o.z + W[1]], d = N([tgt[0] - e[0], tgt[1] - e[1], tgt[2] - e[2]]), L = toL(d), yaw = Math.atan2(-L[0], -L[1]), pit = Math.asin(Math.max(-1, Math.min(1, d[1])));
    const cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pit / 2), sp = Math.sin(pit / 2); c.quaternion.set(cy * sp, sy * cp, -sy * sp, cy * cp);
    await new Promise(r => setTimeout(r, 500)); const R = HX.ray; if (!R) continue; const w = N([tgt[0] - R.e[0], tgt[1] - R.e[1], tgt[2] - R.e[2]]); if (w[0] * R.d[0] + w[1] * R.d[1] + w[2] * R.d[2] > .9997) return k;
  } return 'aimed';
};
const HEAD = tgt => { const h = window.__xr, v = room.view.eye, d = [tgt[0] - v[0], tgt[1] - v[1], tgt[2] - v[2]], L = hxRot(-HX.o.yaw, d[0], d[2]), yaw = Math.atan2(-L[0], -L[1]), pit = Math.atan2(d[1], Math.hypot(d[0], d[2])), cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pit / 2), sp = Math.sin(pit / 2); h.quaternion.set(cy * sp, sy * cp, -sy * sp, cy * cp); };
const BTN = w => { const pn = HX.panels.find(q => q.kind === 'btns'); if (!pn || !HX.hold) return null; const L = hxButtons(HX.hold), i = L.findIndex(b => b.words.includes(w)); if (i < 0) return {none: L.map(b => b.words)}; const Hc = 44 + Math.ceil(L.length / 2) * 94, u = (44 + (i % 2) * 478 + 229) / 1024, v = (22 + Math.floor(i / 2) * 94 + 39) / Hc; return [0, 1, 2].map(a => pn.P[a] + pn.X[a] * (u - .5) * pn.w + pn.Y[a] * (.5 - v) * pn.h); };
const PGB = re => { const G = HX.pg, pn = HX.panels.find(q => q.kind === 'pg'); if (!G || !pn) return null; const Hc = pn.h / pn.w * 1024, H = (G.hits || []).find(h => h.text != null && new RegExp(re).test(h.text)); if (!H) return null; const u = (H.x0 + H.x1) / 2048, v = (H.y0 + H.y1) / 2 / Hc; return [0, 1, 2].map(a => pn.P[a] + pn.X[a] * (u - .5) * pn.w + pn.Y[a] * (.5 - v) * pn.h); };
async function start(url, opt = {}) {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']});
  const cx = await b.newContext({viewport: {width: 1000, height: 1000}});
  if (opt.route) await opt.route(cx);
  await cx.addInitScript(IWER + `\n;window.__xr = new IWER.XRDevice(IWER.metaQuest3); window.__xr.installRuntime({forceInstall: true}); window.__xr.position.set(0, 1.62, 0); window.__xr.stereoEnabled = false; window.__xr.fovy = 1.62; window.__xr.controllers.right.position.set(.2, 1.3, -.3); window.__xr.controllers.left.position.set(-.2, .95, -.2); try { localStorage.setItem('skipgc', 't'); } catch (e) {}`);
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = [], t0 = Date.now();
  pg.on('pageerror', e => errs.push(String(e).slice(0, 220))); pg.on('console', m => { if (m.type() === 'error' && errs.length < 30 && !/Failed to load resource|net::ERR/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
  const T = {b, cx, pg, errs, say, w: ms => pg.waitForTimeout(ms),
    async shot(n, q = 62) { try { await pg.evaluate(() => { if (document.getElementById('__hide')) return; const inVR = (typeof HX !== 'undefined' && HX.s) || (typeof ART !== 'undefined' && window.__xr.activeSession); if (!inVR) return; const st = document.createElement('style'); st.id = '__hide'; st.textContent = '#top,#tools,#card,#tm,#ti,#tsr,#feed,#th,#hv,#rs,#emt,.ab,#bar,#hud,button,#cn,#cr{visibility:hidden!important}'; document.head.appendChild(st); }).catch(() => {}); const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: q}); const d = r.data; if (process.env.SHOTS) { fs.writeFileSync(path.join(process.env.SHOTS, n + '.jpg'), Buffer.from(d, 'base64')); return; } const N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + n + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } catch (e) { say('shot failed ' + n, String(e).slice(0, 120)); } },
    async until(f, ms = 60000, a) { const s = Date.now(); while (Date.now() - s < ms) { try { if (await pg.evaluate(f, a)) return true; } catch (e) {} await pg.waitForTimeout(400); } return false; },
    ev: (f, a) => pg.evaluate(f, a),
    async pull(hand = 'right') { await pg.evaluate(h => window.__xr.controllers[h].updateButtonValue('trigger', 1), hand); await pg.waitForTimeout(500); await pg.evaluate(h => window.__xr.controllers[h].updateButtonValue('trigger', 0), hand); await pg.waitForTimeout(900); },
    async stick(hand, x, y, ms) { await pg.evaluate(([h, x, y]) => { const c = window.__xr.controllers[h]; c.updateAxes('thumbstick', x, y); }, [hand, x, y]); await pg.waitForTimeout(ms); await pg.evaluate(h => window.__xr.controllers[h].updateAxes('thumbstick', 0, 0), hand); await pg.waitForTimeout(600); },
    aim: (P, hand) => pg.evaluate(AIM, [P, hand]), head: P => pg.evaluate(HEAD, P), ahead: () => pg.evaluate(() => window.__xr.quaternion.set(0, 0, 0, 1)),
    async btn(w) { const P = await pg.evaluate(BTN, w); if (!Array.isArray(P)) { say('no button ' + w, P); return false; } await T.aim(P); await T.pull(); return true; },
    async page(re) { const P = await pg.evaluate(PGB, re); if (!P) { say('no page button ' + re, await pg.evaluate(() => HX.pg && (HX.pg.hits || []).filter(h => h.text).map(h => h.text).slice(0, 30))); return false; } await T.aim(P); await T.pull(); return true; },
    st: () => pg.evaluate(() => ({at: room && room.at && (room.at.common ? 'common' : room.at.gal ? 'gallery' : room.at.h), p: room && [room.p.x, room.p.z, room.p.yaw].map(v => +v.toFixed(2)), held: !!(room && room.held), panels: HX.panels.map(p => p.kind), out: CUBEVR.outInfo && (CUBEVR.outInfo() || {}).kind || null, hov: HX.hov ? (HX.hov.it ? 'parcel' : HX.hov.sign ? 'sign' : 'bm') : null, use: HX.useW || null, mdl: HX.mdlSt && HX.mdlSt.line})),
    async hall(h) { await T.until(() => typeof tipH !== 'undefined' && tipH > 0 && typeof roomEnter === 'function' && window.agent, 90000); const s = Date.now(); await pg.evaluate(h => { roomEnter(h); }, h); const ok = await T.until(h => room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === h && !document.getElementById('rf').classList.contains('on'), 180000, h); say('hall ' + h, {ok, s: Math.round((Date.now() - s) / 1000)}); return ok; },
    async vr(ar) { await pg.evaluate(ar => { document.getElementById(ar ? 'tar' : 'tvr').click(); }, !!ar); const ok = await T.until(() => HX.s && HX.o && HX.o.x != null, 40000); say(ar ? 'AR on' : 'VR on', ok); await pg.waitForTimeout(1500); return ok; },
    // stand d metres in front of a parcel, facing it
    async by(it, d = .9) { await pg.evaluate(([id, d]) => { const it = room.rooms[1].plan.items.find(x => x.t && x.t.id === id), c = it.c || it.w, sx = Math.sign(c[0]) || 1, X = c[0] - sx * d, Z = c[2]; HX.o.x += X - room.p.x; HX.o.z += Z - room.p.z; HX.o.yaw = sx > 0 ? -Math.PI / 2 : Math.PI / 2; window.__xr.quaternion.set(0, 0, 0, 1); }, [it, d]); await pg.waitForTimeout(1200); },
    pos: id => pg.evaluate(id => { const it = room.rooms[1].plan.items.find(x => x.t && x.t.id === id); return it && Array.from(it.c || it.w); }, id),
    async take(id, n) { await T.by(id); const P = await T.pos(id); await T.head(P); await T.aim(P); if (n) await T.shot(n + '-a-pointing'); const hv = await T.st(); await T.pull(); await pg.waitForTimeout(3500); say('took ' + (n || id.slice(0, 8)), {before: hv.hov, after: await T.st()}); },
    async done() { say('errors', errs); say('seconds', Math.round((Date.now() - t0) / 1000)); await b.close(); }};
  await pg.goto(url, {waitUntil: 'domcontentloaded', timeout: 120000});
  return T;
}
module.exports = {start, say};
