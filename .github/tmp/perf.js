// Throwaway (read-only): what each picture of Agent Blockhall asks of the graphics card, in five places, on ordportal.com.
// GitHub's machines have no graphics card (pictures are drawn in software), so speeds here mean little; the counts don't
// depend on the machine: draws, triangles, passes, uploads, read-backs, and the page's own code time per picture.
'use strict';
const {chromium} = require('playwright-core');
const H = 978965, TX = '7f09cc53395450a2a110393a656c4e4919c58c87748ce82805d28fdb75b61974', ID = TX + 'i0';
const INIT = `(() => {
  const C = window.__perf = {cur: null, frames: [], ts: -1, cb: 0, long: [], t0: performance.now()};
  const blank = () => ({draw: 0, tri: 0, inst: 0, prog: 0, fb: 0, clear: 0, tex: 0, texKB: 0, buf: 0, bufKB: 0, rp: 0, sync: 0, cbMs: 0});
  C.cur = blank();
  const end = ts => { if (C.ts >= 0) { C.cur.at = C.ts; C.frames.push(C.cur); if (C.frames.length > 400) C.frames.shift(); } C.cur = blank(); C.ts = ts; };
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => raf(ts => { if (ts !== C.ts) end(ts); const t0 = performance.now(); try { cb(ts); } finally { C.cur.cbMs += performance.now() - t0; } });
  for (const K of [WebGL2RenderingContext, WebGLRenderingContext]) {
    const P = K.prototype, w = (n, f) => { const o = P[n]; if (!o) return; P[n] = function (...a) { try { f(a); } catch (e) {} return o.apply(this, a); }; };
    const tri = (mode, n) => mode === 4 ? n / 3 : mode === 5 || mode === 6 ? Math.max(0, n - 2) : 0;
    w('drawArrays', a => { C.cur.draw++; C.cur.tri += tri(a[0], a[2]); });
    w('drawElements', a => { C.cur.draw++; C.cur.tri += tri(a[0], a[1]); });
    w('drawArraysInstanced', a => { C.cur.draw++; C.cur.inst++; C.cur.tri += tri(a[0], a[2]) * a[3]; });
    w('drawElementsInstanced', a => { C.cur.draw++; C.cur.inst++; C.cur.tri += tri(a[0], a[1]) * a[4]; });
    w('useProgram', () => C.cur.prog++);
    w('bindFramebuffer', () => C.cur.fb++);
    w('clear', () => C.cur.clear++);
    w('texImage2D', a => { C.cur.tex++; const d = a[a.length - 1]; if (d && d.byteLength) C.cur.texKB += d.byteLength / 1024; else if (a[3] && a[4] && typeof a[3] === 'number') C.cur.texKB += a[3] * a[4] * 4 / 1024; else if (d && d.width) C.cur.texKB += d.width * d.height * 4 / 1024; });
    w('texSubImage2D', a => { C.cur.tex++; const d = a[a.length - 1]; if (d && d.byteLength) C.cur.texKB += d.byteLength / 1024; else if (d && d.width) C.cur.texKB += d.width * d.height * 4 / 1024; });
    w('bufferData', a => { C.cur.buf++; const d = a[1]; if (d && d.byteLength) C.cur.bufKB += d.byteLength / 1024; else if (typeof d === 'number') C.cur.bufKB += d / 1024; });
    w('bufferSubData', a => { C.cur.buf++; const d = a[2]; if (d && d.byteLength) C.cur.bufKB += d.byteLength / 1024; });
    w('readPixels', () => C.cur.rp++);
    for (const n of ['getError', 'getParameter', 'getProgramParameter', 'getShaderParameter', 'getQueryParameter', 'clientWaitSync', 'finish']) w(n, () => C.cur.sync++);
  }
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) C.long.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({type: 'longtask', buffered: true}); } catch (e) {}
})();`;
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 1280, height: 720}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.addInitScript(INIT);
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = []; let bytes = 0;
  await cdp.send('Network.enable'); cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength || 0; });
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
  const shot = async name => { try { const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 55}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) {} };
  const run = async (name, args) => pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 200) : v && (v.ok !== undefined ? {ok: v.ok, error: v.error} : true); } catch (e) { return {threw: String(e)}; } }, [name, args || {}]);
  // the counts over the next n pictures: the middle value and the 90th of each
  const measure = async (place, n) => {
    await pg.evaluate(() => { window.__perf.frames = []; });
    const t0 = Date.now(); while (Date.now() - t0 < 60000) { await pg.waitForTimeout(1000); if (await pg.evaluate(k => window.__perf.frames.length >= k, n)) break; }
    const s = await pg.evaluate(() => { const F = window.__perf.frames.slice(2), keys = Object.keys(F[0] || {}).filter(k => k !== 'at'), o = {pictures: F.length};
      const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s.length ? Math.round(s[Math.min(s.length - 1, Math.floor(s.length * p))] * 10) / 10 : null; };
      for (const k of keys) { const a = F.map(f => f[k]); o[k] = [q(a, .5), q(a, .9)]; }
      const gaps = F.slice(1).map((f, i) => f.at - F[i].at); o.gapMs = [q(gaps, .5), q(gaps, .9)];
      o.canvas = (() => { const c = document.querySelector('canvas'); return c ? [c.width, c.height] : null; })();
      try { o.picK = typeof picK === 'function' ? picK() : null; } catch (e) {}
      return o; });
    say(place, s); await shot(place.replace(/[^a-z0-9]+/gi, '-'));
  };
  const t0 = Date.now();
  await pg.goto('https://ordportal.com/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur && window.__perf.frames.length > 5)) break; }
  say('start', await pg.evaluate(t => ({firstPictureAfterMs: window.__perf.frames[0] ? Math.round(window.__perf.frames[0].at) : null, readyAfterMs: Date.now() - t, longTasks: window.__perf.long.length, longTaskMs: window.__perf.long.reduce((a, x) => a + x[1], 0), biggestLong: window.__perf.long.slice().sort((a, b) => b[1] - a[1]).slice(0, 5), heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null}), t0));
  say('downloaded at start (MB)', Math.round(bytes / 1048576 * 10) / 10);
  await measure('1 opening view', 60);
  await run('block', {height: H});
  let st = null; for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); st = await pg.evaluate(tx => { const t = cur && cur.height === 978965 && cur.txs ? cur.txs.find(x => x.id === tx) : null; return t ? {parcel: t.idx, word: !!t.word} : null; }, TX); if (st && st.word) break; }
  const b64 = await pg.evaluate(tx => { const u = cur.txs.find(x => x.id === tx).mdl; let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, TX), BODY = Buffer.from(b64, 'base64');
  await cx.route(u => u.pathname.endsWith(ID), route => { const rq = route.request(), H2 = {'access-control-allow-origin': '*'}; if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H2});
    if (new URL(rq.url()).pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H2), body: JSON.stringify({id: ID, number: 1, content_type: 'model/gltf-binary', content_length: BODY.length, height: 978965})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary'}, H2), body: BODY}); });
  await run('walkIn', {height: H});
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => { try { return !!(room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 978965); } catch (e) { return false; } })) break; }
  await pg.waitForTimeout(3000);
  await measure('2 inside block 978,965', 60);
  await pg.evaluate(async tx => { const C = room.rooms[1], it = C.plan.items.find(x => x.t.id === tx); const s = Math.sign(it.w[0]) || 1; room.p.x = it.w[0] - s * 1.6; room.p.z = it.w[2] + .5; room.p.vx = room.p.vz = 0; await window.agent.lookAt({x: it.w[0], y: it.w[1], z: it.w[2]}).catch(() => {}); }, TX).catch(() => {});
  let r = await run('hold', {n: st && st.parcel}); if (!r || r.ok === false) { await pg.waitForTimeout(2500); r = await run('hold', {n: st && st.parcel}); }
  await pg.waitForTimeout(6000);
  await measure('3 holding its 3D box (the moves demo on the tablet)', 60);
  await run('viewBig', {}); await pg.waitForTimeout(6000);
  await measure('4 VIEW BIG (the moves demo)', 60);
  await run('closeBig', {}); await pg.waitForTimeout(800); await run('putBack', {}); await pg.waitForTimeout(1500);
  await run('commonRoom', {}); await pg.waitForTimeout(12000);
  await measure('5 the common room', 60);
  say('end', await pg.evaluate(() => ({heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, longTasks: window.__perf.long.length, longTaskMs: window.__perf.long.reduce((a, x) => a + x[1], 0)})));
  say('downloaded in all (MB)', Math.round(bytes / 1048576 * 10) / 10);
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
