// Throwaway (read-only), 8 Dec 2026: the parent shield on the TEST hall page, in block 978,965's hall, switched with a person's own clicks:
// pictures hidden at once when it is on and shown again at once when it is off (the shelves, the tablet, VIEW BIG), its green and red,
// no fetching while switching; then in Meta's Quest 3 emulator (IWER, MIT licence, from npm), a picture held and VIEW BIG. Nothing changed.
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
  const shot2 = async n => { try { const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 70}); const d = r.data, N = Math.ceil(d.length / 20000); for (let i = 0; i < N; i++) console.log('SHOTP ' + n + ' ' + i + ' ' + N + ' ' + d.slice(i * 20000, (i + 1) * 20000)); } catch (e) { say('shot failed', String(e)); } };
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur && tipH > 0)) break; }
  say('walk in', await limit(pg.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, 978965), 150000, 'walkIn'));
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => { try { return room.rooms[1].ready && room.rooms[1].h === 978965 && room.rooms[1].plan.items.filter(x => x.t && artPic(x.t) && x.t.artR).length > 20; } catch (e) { return false; } })) break; }
  await pg.waitForTimeout(4000);
  await pg.evaluate(() => { room.p.x = -2.05; room.p.z = -1.89; room.p.yaw = Math.PI / 2; room.p.pitch = -.05; });
  await pg.waitForTimeout(3000);
  const col = () => pg.evaluate(() => { const e = document.getElementById('tf'), cs = getComputedStyle(e); return {familyMode: FamilyGuard.strict(), green: e.classList.contains('on'), colour: cs.color, pressed: e.getAttribute('aria-pressed')}; });
  const tab = () => pg.evaluate(() => { const im = document.querySelector('#cp img'); return im ? {hidden: im.classList.contains('fg-hold') || im.classList.contains('fg-wait'), note: (im._fgNote && im._fgNote.textContent || '').replace(/\s+/g, ' ').slice(0, 70)} : 'no picture on the tablet'; });
  const onScreen = () => pg.evaluate(() => [...FG_ON_SCREEN.keys()].filter(e => e.isConnected).map(e => (e.id || e.className || e.tagName).toString().slice(0, 30) + ': ' + (e.classList.contains('fg-hold') || e.classList.contains('fg-wait') ? 'hidden' : 'shown')));
  const shield = async (what) => { const b = await pg.evaluate(() => { const r = document.getElementById('tf').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await pg.mouse.click(b[0], b[1]); await pg.waitForTimeout(6000); say(what, await col()); };   // (a person's own click where the button is: this machine draws too slowly for the usual wait)
  await pg.evaluate(() => { performance.setResourceTimingBufferSize(5000); performance.clearResourceTimings(); window.__calls = []; const f0 = window.fetch; window.fetch = function (u) { const s = String(u && u.url || u); window.__calls.push(s.replace(/^https?:\/\//, '').slice(0, 90) + ' <- ' + (new Error().stack || '').split('\n').slice(2, 4).map(l => l.trim().replace(/https:\/\/ordportal\.com\/test\/block-cube\.html[^:]*/, 'bc')).join(' | ').slice(0, 160)); return f0.apply(this, arguments); }; });
  say('the shield before', await col());
  // 1. bitmap22's case: the shield on, a picture picked up, the shield off
  await shield('the shield, pressed on'); await shot2('1-shield-on-the-shelves');
  const pic = await pg.evaluate(() => { const C = room.rooms[1], p = room.p, L = C.plan.items.filter(x => !x.gone && x.t && artPic(x.t) && x.t.artR).sort((a, b) => Math.hypot(a.w[0] - p.x, a.w[2] - p.z) - Math.hypot(b.w[0] - p.x, b.w[2] - p.z)); if (!L[0]) return null; rmHold(L[0]); return L[0].t.id.slice(0, 12); });
  say('picked up (as clicking it does)', pic); await pg.waitForTimeout(5000);
  say('its tablet picture, picked up with the shield on', await tab()); await shot2('2-picked-up-with-the-shield-on');
  await shield('the shield, pressed off'); say('its tablet picture now', await tab()); await shot2('3-the-shield-off-the-picture-shows');
  // 2. the picture showing on the tablet, the shield pressed on
  await shield('the shield, pressed on again'); say('its tablet picture now', await tab()); await shot2('4-the-shield-on-the-picture-hides');
  await shield('the shield, pressed off again'); say('its tablet picture now', await tab());
  // 3. VIEW BIG on the screen, switched
  try { const vb = await pg.evaluate(() => { const e = document.getElementById('cvw'); if (!e || getComputedStyle(e).display === 'none') return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); if (!vb) throw new Error('no VIEW BIG button'); await pg.mouse.click(vb[0], vb[1]); await pg.waitForTimeout(4000); say('VIEW BIG open: what the Family Guard holds on screen', await onScreen()); await shot2('5-view-big-shield-off');
    try { await shield('the shield, pressed on with VIEW BIG open'); say('on screen now', await onScreen()); await shot2('6-view-big-shield-on'); await shield('the shield, pressed off with VIEW BIG open'); say('on screen now', await onScreen()); await shot2('7-view-big-shield-off-again'); }
    catch (e) { say('the shield could not be pressed with VIEW BIG open', String(e).slice(0, 200)); }
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(1500); } catch (e) { say('VIEW BIG', String(e).slice(0, 200)); }
  // 4. six quick presses: shelves back after it, nothing fetched for it
  for (let i = 0; i < 6; i++) { const b = await pg.evaluate(() => { const r = document.getElementById('tf').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await pg.mouse.click(b[0], b[1]); await pg.waitForTimeout(700); }
  await pg.waitForTimeout(4000); say('after six quick presses', await col()); say('its tablet picture', await tab()); await shot2('8-after-six-quick-presses');
  say('fetches while switching (all of them, with what asked)', await pg.evaluate(() => window.__calls));
  // 5. in a headset: a picture held, VIEW BIG, then the switch (the switch's own code there is the hand menu's, a person's own trigger)
  try { await pg.evaluate(() => { try { rmPut(); } catch (e) {} }); await pg.evaluate(() => hxStart()); for (let i = 0; i < 30; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
    await pg.evaluate(() => { const C = room.rooms[1], p = room.p, L = C.plan.items.filter(x => !x.gone && x.t && artPic(x.t) && x.t.artR).sort((a, b) => Math.hypot(a.w[0] - p.x, a.w[2] - p.z) - Math.hypot(b.w[0] - p.x, b.w[2] - p.z)); hxHold(L[0]); });
    await pg.waitForTimeout(4000); await pg.evaluate(() => hxBig(true)); await pg.waitForTimeout(5000);
    const vr = () => pg.evaluate(() => ({familyMode: FamilyGuard.strict(), holding: !!HX.hold, big: HX.big, panels: HX.panels.map(q => q.kind), out: CUBEVR.outInfo && (CUBEVR.outInfo() || {}).kind}));
    say('headset: holding a picture, VIEW BIG', await vr()); await shot('9-headset-view-big-before');
    await pg.evaluate(() => { FamilyGuard.setStrict(!FamilyGuard.strict()); hxFamAgain(); }); await pg.waitForTimeout(5000); say('headset: switched on', await vr()); await shot('10-headset-view-big-family-on');
    await pg.evaluate(() => { FamilyGuard.setStrict(!FamilyGuard.strict()); hxFamAgain(); }); await pg.waitForTimeout(5000); say('headset: switched off', await vr()); await shot('11-headset-view-big-family-off');
    await pg.evaluate(() => { hxBig(false); const l = window.__xr.controllers.left; l.position.set(-.12, 1.28, -.32); }); await pg.waitForTimeout(500);
    await pg.evaluate(() => hxHmShow()); await pg.waitForTimeout(2500); say('headset: the hand menu', await pg.evaluate(() => HX.panels.map(q => q.kind)));
    await pg.evaluate(() => HX.s && HX.s.end()); } catch (e) { say('headset part', String(e).slice(0, 300)); }
  await pg.waitForTimeout(2000);
  say('page errors, seconds', [errs, Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
