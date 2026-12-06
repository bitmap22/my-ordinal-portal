// Throwaway (read-only): AFTER the change (the branch's test hall page, served in place of the test page; everything else live).
// Part 1: the hall page as if the graphics card were infinitely fast (drawing calls do nothing; their counts
// are kept), so all that is left is the page's own work. Where its time goes as you walk through a doorway and run on down busy
// halls, and what it sends to the graphics card. Nothing is changed anywhere.
'use strict';
const {chromium} = require('playwright-core');
const MODE = process.argv[2] || 'measure', H = +(process.env.BLOCK || 979000), RUN_S = 75, STAND_S = 8, AFTER = require('path').join(__dirname, 'bc-after.html');
const serveAfter = cx => cx.route(u => u.href.startsWith('https://ordportal.com/test/block-cube.html'), r => r.fulfill({path: AFTER, contentType: 'text/html; charset=utf-8'}));
const INIT = `(() => {
  const M = window.__m = {up: [], mip: [], sh: [], fr: [], loaf: [], long: [], draws: 0, reads: 0, real: !!window.__REAL};
  const tex = new WeakMap(), bound = new Map(); let unit = 0;
  const who = () => { const s = (new Error().stack || '').split('\\n'); for (const l of s) { let m = l.match(/at (?:async )?([\\w$.<>]+) \\(.*block-cube[^:]*:(\\d+):/); if (m) return m[1] + ' @' + m[2]; m = l.match(/at .*block-cube[^:]*:(\\d+):/); if (m) return '(anon) @' + m[1]; } return '?'; };
  const dim = s => s ? (s.videoWidth ? [s.videoWidth, s.videoHeight] : s.width !== undefined ? [s.width, s.height] : null) : null;
  const bpe = a => (a && a.BYTES_PER_ELEMENT) || 1;
  for (const K of [WebGL2RenderingContext, WebGLRenderingContext]) {
    const P = K.prototype;
    const nop = n => { const o = P[n]; if (o) P[n] = function (...a) { M.draws++; if (!M.real) return; return o.apply(this, a); }; };
    ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements', 'clear', 'clearBufferfv', 'clearBufferiv', 'clearBufferuiv', 'clearBufferfi', 'blitFramebuffer', 'invalidateFramebuffer'].forEach(nop);
    const oa = P.activeTexture; P.activeTexture = function (u) { unit = u; return oa.call(this, u); };
    const ob = P.bindTexture; P.bindTexture = function (t, T) { bound.set(unit + ':' + t, T); return ob.call(this, t, T); };
    const size = (t, w, h) => { const T = bound.get(unit + ':' + t); if (T) tex.set(T, [w, h]); };
    const up = (n, bytes) => { const o = P[n]; if (!o) return; P[n] = function (...a) { const t = performance.now(), r = o.apply(this, a), d = performance.now() - t; let b = 0; try { b = bytes(a) || 0; } catch (e) {} M.up.push([Math.round(t), n, b, Math.round(d * 100) / 100, who()]); return r; }; };
    up('bufferData', a => typeof a[1] === 'number' ? 0 : a[4] ? a[4] * bpe(a[1]) : a[1] ? a[1].byteLength : 0);
    up('bufferSubData', a => a[4] ? a[4] * bpe(a[2]) : a[3] ? (a[2].length - a[3]) * bpe(a[2]) : a[2].byteLength);
    up('texImage2D', a => { if (a.length === 6) { const d = dim(a[5]); if (a[1] === 0 && d) size(a[0], d[0], d[1]); return d ? d[0] * d[1] * 4 : 0; } if (a[1] === 0) size(a[0], a[3], a[4]); return a[8] ? a[3] * a[4] * 4 : 0; });
    up('texSubImage2D', a => { if (a.length === 7) { const d = dim(a[6]); return d ? d[0] * d[1] * 4 : 0; } return a[4] * a[5] * 4; });
    up('texImage3D', a => a[9] ? a[3] * a[4] * a[5] * 4 : 0);
    up('texSubImage3D', a => a.length >= 11 ? a[5] * a[6] * a[7] * 4 : 0);
    const os = P.texStorage2D; if (os) P.texStorage2D = function (t, l, f, w, h) { size(t, w, h); return os.call(this, t, l, f, w, h); };
    const og = P.generateMipmap; P.generateMipmap = function (t) { const T = bound.get(unit + ':' + t), s = (T && tex.get(T)) || [0, 0]; M.mip.push([Math.round(performance.now()), s[0], s[1], who()]); if (M.real) return og.call(this, t); };
    for (const n of ['compileShader', 'linkProgram']) { const o = P[n]; P[n] = function (...a) { const t = performance.now(), r = o.apply(this, a); M.sh.push([Math.round(t), n, Math.round((performance.now() - t) * 100) / 100, who()]); return r; }; }
    const orp = P.readPixels; P.readPixels = function (...a) { M.reads++; return orp.apply(this, a); };
  }
  const raf = window.requestAnimationFrame.bind(window); let ts0 = -1, cb = 0;
  window.requestAnimationFrame = f => raf(ts => { if (ts !== ts0) { if (ts0 >= 0) M.fr.push([Math.round(ts0 * 10) / 10, Math.round(cb * 100) / 100]); ts0 = ts; cb = 0; } const t = performance.now(); try { f(ts); } finally { cb += performance.now() - t; } });
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) M.loaf.push({s: Math.round(e.startTime), d: Math.round(e.duration), b: Math.round(e.blockingDuration || 0), sc: (e.scripts || []).map(x => [x.invoker || '', x.sourceFunctionName || '', Math.round(x.duration)])}); }).observe({type: 'long-animation-frame', buffered: true}); } catch (e) {}
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) M.long.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({type: 'longtask', buffered: true}); } catch (e) {}
})();`;
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
const limit = (p, ms, what) => Promise.race([p, new Promise(r => setTimeout(() => r({timedOut: what}), ms))]);
const q = (a, p) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return Math.round(s[Math.min(s.length - 1, Math.floor(s.length * p))] * 10) / 10; };
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-accelerated-2d-canvas']});
  if (MODE === 'measure') {
  const cx = await b.newContext({viewport: {width: 1280, height: 720}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.addInitScript(INIT); await serveAfter(cx);
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const run = async (name, args) => limit(pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return v && typeof v === 'object' ? {ok: v.ok, error: v.error} : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]), 120000, name);
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  say('walk in', await run('walkIn', {height: H}));
  const rooms = () => pg.evaluate(() => { try { return room.rooms.map(R => R ? {h: R.h, ready: !!R.ready, n: R.plan && R.plan.items ? R.plan.items.length : null} : null); } catch (e) { return null; } });
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); const r = await rooms(); if (r && r[1] && r[1].ready && r[2] && r[2].ready) break; }
  say('rooms before the doorway (behind, here, ahead)', await rooms());
  await pg.waitForTimeout(6000);
  const ok = await pg.evaluate(() => { if (typeof window.rmCross !== 'function') return false; const o = window.rmCross; window.__m.cross = [];
    window.rmCross = function (d) { const t = performance.now(), r = o.apply(this, arguments); window.__m.cross.push([Math.round(t), d, room.rooms.map(R => R ? [R.h, R.plan && R.plan.items ? R.plan.items.length : null, !!R.ready] : null), Math.round((performance.now() - t) * 10) / 10]); return r; };
    const XB = window.__m.xb = {}; let inX = 0;
    for (const n of ['rmCurrent', 'folLink', 'folAt', 'rmNeighbours', 'rmSigns', 'rmSignPaint', 'rmMake', 'head', 'nav', 'dsUp', 'labUp', 'rmFree', 'bwCheck']) { const f = window[n]; if (typeof f !== 'function') continue;
      window[n] = function () { if (!inX) return f.apply(this, arguments); const t = performance.now(); try { return f.apply(this, arguments); } finally { const e = XB[n] || (XB[n] = [0, 0]); e[0]++; e[1] += performance.now() - t; } }; }
    const o2 = window.rmCross; window.rmCross = function () { inX++; try { return o2.apply(this, arguments); } finally { inX--; } };
    const md = window.mipDirty; window.__m.md = []; if (typeof md === 'function') window.mipDirty = function (tex, W, H, B, rects) { const t = performance.now(), n = rects ? rects.length : 0; const r = md.apply(this, arguments); window.__m.md.push([Math.round(t), W + 'x' + H, n, Math.round((performance.now() - t) * 100) / 100]); return r; };
    window.__mark0 = function __mark0() { const t = performance.now(); while (performance.now() - t < 12) {} return t; }; return true; });
  say('doorway hook', ok);
  await pg.evaluate(() => { const C = room.rooms[1]; room.p.x = 0; room.p.z = C.z0 - C.L + 2.2; room.p.vx = room.p.vz = 0; room.p.yaw = 0; room.p.pitch = 0; });
  await pg.waitForTimeout(2000);
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {interval: 250}); await cdp.send('Profiler.start');
  const P0 = await pg.evaluate(() => window.__mark0());
  const st = await pg.evaluate(() => performance.now());
  await pg.waitForTimeout(STAND_S * 1000);
  const rs = await pg.evaluate(() => performance.now());
  const t0 = Date.now();
  while (Date.now() - t0 < RUN_S * 1000) await run('walk', {direction: 'forward', seconds: 2, run: true});
  const re = await pg.evaluate(() => performance.now());
  const prof = (await cdp.send('Profiler.stop')).profile;
  const M = await pg.evaluate(() => { const m = window.__m; return {up: m.up, mip: m.mip, sh: m.sh, fr: m.fr, loaf: m.loaf, long: m.long, cross: m.cross || [], draws: m.draws, reads: m.reads, xb: m.xb || {}, md: m.md || []}; });
  const names = await pg.evaluate(() => ({gl: Object.getOwnPropertyNames(WebGL2RenderingContext.prototype), c2: [...new Set([...Object.getOwnPropertyNames(CanvasRenderingContext2D.prototype), ...(self.OffscreenCanvasRenderingContext2D ? Object.getOwnPropertyNames(OffscreenCanvasRenderingContext2D.prototype) : [])])]}));
  say('rooms after', await rooms());
  say('page errors', errs.slice(0, 5));
  await cx.close();
  // ---- the profile on the page's own clock ----
  const GL = new Set(names.gl), C2 = new Set(names.c2), byId = new Map(prof.nodes.map(n => [n.id, n])), par = new Map();
  for (const n of prof.nodes) for (const c of n.children || []) par.set(c, n.id);
  const ts = []; { let t = prof.startTime; for (let i = 0; i < prof.samples.length; i++) { t += prof.timeDeltas[i] || 0; ts.push(t); } }
  const has = (id, name) => { for (let x = id; x != null; x = par.get(x)) if (byId.get(x).callFrame.functionName === name) return true; return false; };
  let mi = prof.samples.findIndex(id => has(id, '__mark0')); if (mi < 0) mi = 0;
  const pt = i => P0 + (ts[i] - ts[mi]) / 1000;   // page time (ms) of sample i
  const kind = id => { const f = byId.get(id).callFrame, n = f.functionName; if (n === '(idle)') return 'idle'; if (n === '(program)') return 'program'; if (n === '(garbage collector)') return 'gc'; if (n === '(root)') return 'idle'; if (!f.url && GL.has(n)) return 'gl'; if (!f.url && C2.has(n)) return 'paint'; return 'js'; };
  const label = f => (f.functionName || '(anon)') + (f.lineNumber >= 0 ? ' @' + (f.lineNumber + 1) : '') + (f.url && !/block-cube/.test(f.url) ? ' [' + f.url.split('/').pop().slice(0, 24) + ']' : '');
  const X = M.cross.map(c => c[0]);
  const near = t => { let best = null; for (const c of X) if (best === null || Math.abs(t - c) < Math.abs(best)) best = t - c; return best; };
  const inDoor = t => X.some(c => t >= c - 500 && t <= c + 4000);
  const win = {standing: t => t >= st && t < rs, doorway: t => t >= rs && t <= re && inDoor(t), running: t => t >= rs && t <= re && !inDoor(t)};
  const span = {standing: (rs - st) / 1000, doorway: 0, running: 0};
  { let d = 0; for (let t = rs; t < re; t += 10) if (inDoor(t)) d += 10; span.doorway = d / 1000; span.running = (re - rs - d) / 1000; }
  say('doorways crossed (ms after the run began, direction, rooms after: [height, parcels, ready], ms inside rmCross)', M.cross.map(c => [c[0] - Math.round(rs), c[1], c[2], c[3]]));
  say('seconds in each part', span);
  // the samples' work, per part
  const work = {}, self = {}, incl = {};
  for (const w of Object.keys(win)) { work[w] = {js: 0, paint: 0, gc: 0, program: 0, gl: 0, idle: 0}; self[w] = new Map(); incl[w] = new Map(); }
  for (let i = 1; i < prof.samples.length; i++) {
    const t = pt(i), dt = (ts[i] - ts[i - 1]) / 1000, id = prof.samples[i], k = kind(id);
    for (const w of Object.keys(win)) if (win[w](t)) {
      work[w][k] += dt;
      if (k === 'js' || k === 'paint' || k === 'gc') { const l = label(byId.get(id).callFrame); self[w].set(l, (self[w].get(l) || 0) + dt);
        const seen = new Set(); for (let x = id; x != null; x = par.get(x)) { const f = byId.get(x).callFrame; if (/block-cube/.test(f.url) && f.functionName) { const l2 = label(f); if (!seen.has(l2)) { seen.add(l2); incl[w].set(l2, (incl[w].get(l2) || 0) + dt); } } } }
    }
  }
  const perS = (m, w, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => [k, Math.round(v / span[w] * 10) / 10]);
  for (const w of Object.keys(win)) {
    const o = {}; for (const k in work[w]) o[k] = Math.round(work[w][k] / span[w] * 10) / 10;
    say('page work in ' + w + ' (ms per second of: its own code, painting on 2D canvases, tidying memory, browser, graphics calls, idle)', o);
    say('most time in ' + w + ' (self, ms per second)', perS(self[w], w, 14));
    say('most time in ' + w + ' (with what they call, ms per second)', perS(incl[w], w, 18));
  }
  // frames
  const F = M.fr.filter(f => f[0] >= st && f[0] <= re), gaps = F.slice(1).map((f, i) => [f[0], f[0] - F[i][0], F[i][1], F[i][0]]);
  for (const w of Object.keys(win)) { const g = gaps.filter(x => win[w](x[0])).map(x => x[1]), c = gaps.filter(x => win[w](x[0])).map(x => x[2]);
    say('frames in ' + w, {frames: g.length, perSecond: Math.round(g.length / span[w] * 10) / 10, gapMs: [q(g, .5), q(g, .95), q(g, .99), g.length ? Math.round(Math.max(...g)) : null], over25: g.filter(x => x > 25).length, over33: g.filter(x => x > 33.4).length, over50: g.filter(x => x > 50).length, over100: g.filter(x => x > 100).length, pageCodePerFrameMs: [q(c, .5), q(c, .95), c.length ? Math.round(Math.max(...c)) : null]}); }
  // the longest frames: what ran between the frame before and this one
  const at = t => { let lo = 0, hi = ts.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (pt(m) < t) lo = m + 1; else hi = m; } return lo; };
  const longest = gaps.filter(x => x[0] >= rs).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([t, g, cbm, t0]) => {
    const s = new Map(), inc = new Map(), kk = {js: 0, paint: 0, gc: 0, program: 0, gl: 0, idle: 0};
    for (let i = Math.max(1, at(t0)); i < ts.length && pt(i) <= t; i++) { const id = prof.samples[i], k = kind(id), dt = (ts[i] - ts[i - 1]) / 1000; kk[k] += dt;
      if (k === 'js' || k === 'paint' || k === 'gc') { const l = label(byId.get(id).callFrame); s.set(l, (s.get(l) || 0) + dt);
        const seen = new Set(); for (let x = id; x != null; x = par.get(x)) { const f = byId.get(x).callFrame; if (/block-cube/.test(f.url) && f.functionName) { const l2 = label(f); if (!seen.has(l2)) { seen.add(l2); inc.set(l2, (inc.get(l2) || 0) + dt); } } } } }
    for (const k in kk) kk[k] = Math.round(kk[k]);
    const top = m => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => [k, Math.round(v * 10) / 10]);
    return {ms: Math.round(g), afterDoorMs: near(t) === null ? null : Math.round(near(t)), work: kk, self: top(s), within: top(inc)};
  });
  say('the 14 longest frames while walking (gap ms, ms from the nearest doorway, the work between them)', longest);
  say('long animation frames (start ms from nearest doorway, ms, blocking ms, scripts)', M.loaf.filter(e => e.s >= rs && e.s <= re).sort((a, b) => b.d - a.d).slice(0, 12).map(e => [Math.round(near(e.s)), e.d, e.b, e.sc.sort((a, b) => b[2] - a[2]).slice(0, 4)]));
  // what was sent to the graphics card
  for (const w of Object.keys(win)) {
    const U = M.up.filter(u => win[w](u[0])), byK = {}, byC = new Map();
    for (const u of U) { byK[u[1]] = (byK[u[1]] || 0) + u[2]; const k = u[1] + ' from ' + u[4]; const e = byC.get(k) || [0, 0, 0]; e[0] += u[2]; e[1]++; e[2] += u[3]; byC.set(k, e); }
    for (const k in byK) byK[k] = Math.round(byK[k] / span[w] / 1024) + ' KB/s';
    say('sent to the graphics card in ' + w + ' (per second)', byK);
    say('who sent it in ' + w + ' (KB per second, calls per second, ms per second)', [...byC.entries()].sort((a, b) => b[1][0] - a[1][0]).slice(0, 12).map(([k, e]) => [k, Math.round(e[0] / span[w] / 1024), Math.round(e[1] / span[w] * 10) / 10, Math.round(e[2] / span[w] * 10) / 10]));
    const G = M.mip.filter(m => win[w](m[0])), byG = new Map(); for (const m of G) { const k = m[1] + 'x' + m[2] + ' from ' + m[3]; byG.set(k, (byG.get(k) || 0) + 1); }
    say('smaller copies remade in ' + w + ' (whole sheet, from where: how many times)', [...byG.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8));
  }
  say('single uploads of 256 KB or more while walking (ms from nearest doorway, kind, KB, ms, from)', M.up.filter(u => u[0] >= rs && u[2] >= 262144).slice(0, 40).map(u => [Math.round(near(u[0])), u[1], Math.round(u[2] / 1024), u[3], u[4]]));
  say('shaders made while walking', M.sh.filter(s => s[0] >= rs).length, );
  say('drawing calls skipped, read-backs', [M.draws, M.reads]);
  const ncross = Math.max(1, M.cross.length), xb = {}; for (const k in M.xb) xb[k] = [Math.round(M.xb[k][0] / ncross * 10) / 10, Math.round(M.xb[k][1] / ncross * 10) / 10];
  say('inside each doorway (calls, ms; averaged over the doorways)', xb);
  { const by = {}; for (const m of M.md.filter(m => m[0] >= rs)) { const e = by[m[1]] || (by[m[1]] = {times: 0, squares: 0, ms: 0, most: 0}); e.times++; e.squares += m[2]; e.ms += m[3]; e.most = Math.max(e.most, m[3]); } for (const k in by) by[k].ms = Math.round(by[k].ms); say('smaller copies remade only where changed, while walking (sheet: times, squares, ms, most ms at once)', by); }
  }
  // ---- part 2: a real look (drawn for real, in software), from the same spot (its own GitHub machine) ----
  for (const [name, after] of MODE === 'measure' ? [] : [[MODE, MODE === 'after']]) {
    const c2 = await b.newContext({viewport: {width: 800, height: 450}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
    await c2.addInitScript('window.__REAL = true;'); await c2.addInitScript(INIT); if (after) await serveAfter(c2);
    const p2 = await c2.newPage(), d2 = await c2.newCDPSession(p2), e2 = []; p2.on('pageerror', e => e2.push(String(e).slice(0, 200)));
    const t1 = Date.now();
    await p2.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
    for (let i = 0; i < 120; i++) { await p2.waitForTimeout(1000); if (await p2.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
    say('look ' + name + ': walk in', await limit(p2.evaluate(async h => { try { const v = await window.agent.walkIn({height: h}); return v && v.ok; } catch (e) { return String(e); } }, H + 1), 150000, 'walkIn'));
    for (let i = 0; i < 150; i++) { await p2.waitForTimeout(2000); if (await p2.evaluate(() => { try { return room.rooms.every(R => R && R.ready); } catch (e) { return false; } })) break; }
    await p2.evaluate(() => { const C = room.rooms[1]; room.p.x = 0; room.p.z = C.z0 - 5; room.p.vx = room.p.vz = 0; room.p.yaw = 0; room.p.pitch = -.05; });
    await p2.waitForTimeout(75000);
    const chk = await p2.evaluate(() => {
      const out = {};
      if (typeof mipDirty === 'function') { mipDirty(artTex, ATLAS, ATLAS, 64, artDirtyR.splice(0)); mipDirty(nearTex, NEAR, NEAR, 256, near.rects.splice(0)); }
      const fa = gl.createFramebuffer(), fb = gl.createFramebuffer();
      const cmp = (tex, W, Hh) => {   // the sheet's own smaller copies against a copy of the sheet remade whole
        const t2 = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, Hh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fa); gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t2, 0);
        gl.blitFramebuffer(0, 0, W, Hh, 0, 0, W, Hh, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.generateMipmap(gl.TEXTURE_2D);
        const res = []; let w = W, h = Hh;
        for (let l = 1; l <= 8; l++) { w = Math.max(1, w >> 1); h = Math.max(1, h >> 1);
          const rd = t => { gl.bindFramebuffer(gl.FRAMEBUFFER, fa); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, l); const p = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, p); return p; };
          const A = rd(tex), B = rd(t2); let mx = 0, n = 0, nz = 0; for (let i = 0; i < A.length; i++) { const d = Math.abs(A[i] - B[i]); if (d) n++; if (d > mx) mx = d; if (A[i]) nz++; }
          res.push(l + ': ' + w + 'x' + h + ' max ' + mx + ' (' + n + ' differ, ' + nz + ' lit)'); }
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); gl.deleteTexture(t2); return res;
      };
      out.pictures = cmp(artTex, ATLAS, ATLAS); out.near = cmp(nearTex, NEAR, NEAR); out.glError = gl.getError();
      out.parcels = room.rooms.map(R => R && R.plan ? [R.h, R.plan.items.length] : null);
      out.picturesShown = (() => { try { return room.fl.filter(([R, it]) => it.t.artR || it.t.nearR).length; } catch (e) { return null; } })();
      return out; });
    say('look ' + name + ': the smaller copies checked against remaking the whole sheet', typeof chk === 'object' ? chk : String(chk));
    try { const r = await d2.send('Page.captureScreenshot', {format: 'jpeg', quality: 70}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) {}
    say('look ' + name + ': page errors, seconds', [e2.slice(0, 4), Math.round((Date.now() - t1) / 1000)]);
    await c2.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
