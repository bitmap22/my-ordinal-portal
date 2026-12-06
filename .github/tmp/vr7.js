// Throwaway (read-only): VR step 5 on the changed test hall page (served in place of the test page, with the new vendor/pdfjs; everything
// else live), in Meta's Quest 3 emulator (IWER, MIT licence, from npm), in block 0's hall: the gifts to Satoshi that hold an inscription,
// runes or words (as a person paging through them would find them), with Family mode off and on. Nothing changed anywhere.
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
  say('walk in', await limit(pg.evaluate(async () => { try { const v = await window.agent.walkIn({height: 0}); return v && v.ok; } catch (e) { return String(e); } }), 150000, 'walkIn'));
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => { try { return room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 0; } catch (e) { return false; } })) break; }
  await pg.evaluate(() => { hxStart(); });
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(500); if (await pg.evaluate(() => !!HX.s && HX.o && HX.o.x != null)) break; }
  await pg.evaluate(() => { window.__xr.controllers.right.position.set(.2, 1.3, -.25); hxPgOpen('gf'); });
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => HX.pg && HX.pg.g && HX.pg.g.list.length)) break; }
  // page through (as OLDER ▶ does) until gifts holding an inscription, runes and words have turned up (at most 6 pages of them)
  const kinds = () => pg.evaluate(() => { const g = HX.pg.g, f = (p) => g.list.findIndex(gi => gi.some(p)); return {n: g.list.length, ins: f(c => c.id), rune: f(c => c.word && c.word.k === 'rune'), msg: f(c => c.word && c.word.k === 'msg'), more: g.st.more}; });
  let K = await kinds();
  for (let k = 0; k < 6 && (K.ins < 0 || K.rune < 0 || K.msg < 0) && K.more; k++) { await pg.evaluate(() => { HX.pg.g.i = HX.pg.g.list.length - 1; return hxGiftMore(true); }); for (let i = 0; i < 30; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !HX.pg.g.busy)) break; } K = await kinds(); }
  say('found', K);
  const look = async (i, name) => { if (i < 0) { say(name, 'none in the gifts read'); return; } await pg.evaluate(j => { HX.pg.g.i = j; hxPgDraw(); }, i); await pg.waitForTimeout(9000); await pg.evaluate(() => hxPgDraw()); await pg.waitForTimeout(800);
    say(name, await pg.evaluate(() => { const g = HX.pg.g, gi = g.list[g.i]; return {i: g.i, rows: gi[0].rows.map(r => r[0] + ': ' + String(r[1]).slice(0, 50)), cards: gi.map(c => c.id ? (x => x && {id: c.id.slice(0, 12), st: x.st, ct: x.ct, n: x.n, v: x.v})(HXG.get(c.id)) : c.word && {k: c.word.k, a: String(c.word.a || c.word.m || '').slice(0, 60)}), buttons: (HX.pg.hits || []).filter(h => h.text).map(h => h.text).slice(0, 10)}; }));
    await shot(name.replace(/\W+/g, '-')); };
  await look(K.ins, 'a gift holding an inscription');
  await look(K.rune, 'a gift with runes');
  await look(K.msg, 'a gift with words written into it');
  // Family mode on: the inscription's picture or words hidden until you choose (SHOW IT takes only your own press)
  if (K.ins >= 0) {
    await pg.evaluate(() => { try { FamilyGuard.setStrict(true); } catch (e) {} });
    await look(K.ins, 'Family mode on');
    const uv = await pg.evaluate(PGB, '^SHOW IT$');
    if (uv) { const pt = await pg.evaluate(ON, ['pg', uv[0], uv[1]]), k = await pg.evaluate(AIM, pt); await pg.waitForTimeout(600); await trig(); await pg.waitForTimeout(1500);
      say('after SHOW IT (the trigger, a person\'s own press)', await pg.evaluate(a => ({aimed: a, shown: [...HX.gShown].map(x => x.slice(0, 12))}), k)); await shot('family-mode-shown'); }
    await pg.evaluate(() => { try { FamilyGuard.setStrict(false); } catch (e) {} });
  }
  say('page errors, seconds', [errs.slice(0, 10), Math.round((Date.now() - t0) / 1000)]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
