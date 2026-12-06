// Throwaway (read-only): what the page's own code does as you walk through a doorway into the next block and run on down its
// hall, on ordportal.com in a real Chrome. A profile of the page's code (time spent in each part), long tasks, shaders made,
// and pictures sent to the graphics card. Nothing is changed anywhere.
'use strict';
const {chromium} = require('playwright-core');
const H = +(process.env.BLOCK || 979000);
const INIT = `(() => {
  const C = window.__door = {ev: [], long: [], t0: performance.now()};
  const P = WebGL2RenderingContext.prototype, w = (n, k) => { const o = P[n]; P[n] = function (...a) { const t = performance.now(), r = o.apply(this, a), d = performance.now() - t; const e = C.ev[C.ev.length - 1]; if (!e || e.k !== k || t - e.t > 50) C.ev.push({k, t: Math.round(t), n: 1, ms: d}); else { e.n++; e.ms += d; } return r; }; };
  w('compileShader', 'shader'); w('linkProgram', 'program'); w('texImage2D', 'texture'); w('texSubImage2D', 'texture'); w('generateMipmap', 'mipmaps'); w('bufferData', 'buffer'); w('texImage3D', 'texture');
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) C.long.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({type: 'longtask', buffered: true}); } catch (e) {}
})();`;
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 1280, height: 720}, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});
  await cx.addInitScript(INIT);
  const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
  const shot = async name => { try { const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 55}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) {} };
  const run = async (name, args) => pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return v && typeof v === 'object' ? {ok: v.ok, error: v.error, in: v.in, z: v.z} : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]);
  await pg.goto('https://ordportal.com/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 120000});
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(1000); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  say('walk in', await run('walkIn', {height: H}));
  const rooms = () => pg.evaluate(() => { try { return room.rooms.map(R => R ? {h: R.h, ready: !!R.ready, n: R.plan && R.plan.items ? R.plan.items.length : null} : null); } catch (e) { return null; } });
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(2000); const r = await rooms(); if (r && r[1] && r[1].ready && r[2] && r[2].ready) break; }
  say('rooms before the doorway (behind, here, ahead)', await rooms());
  await pg.waitForTimeout(5000);
  // stand a few steps from the doorway ahead, facing it
  await pg.evaluate(() => { const C = room.rooms[1]; room.p.x = 0; room.p.z = C.z0 - C.L + 2.2; room.p.vx = room.p.vz = 0; room.p.yaw = 0; room.p.pitch = 0; });
  await pg.waitForTimeout(3000);
  await pg.evaluate(() => { window.__door.ev = []; window.__door.long = []; window.__door.mark = performance.now(); });
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {interval: 500}); await cdp.send('Profiler.start');
  const t0 = Date.now(); let crossed = null, r;
  for (let i = 0; i < 40 && Date.now() - t0 < 240000; i++) {
    r = await run('walk', {direction: 'forward', seconds: 2, run: true});
    const now = await rooms(); if (!crossed && now && now[1] && now[1].h !== H) crossed = {afterS: Math.round((Date.now() - t0) / 1000), rooms: now};
    if (crossed && Date.now() - t0 > (crossed.afterS + 60) * 1000) break;   // (then a minute running on down the busy hall)
  }
  const prof = (await cdp.send('Profiler.stop')).profile;
  say('crossed the doorway', crossed);
  await shot('after-the-doorway');
  // where the time went: self time per function (the page's own code, and the browser's work it asked for)
  const self = new Map(), byId = new Map(prof.nodes.map(n => [n.id, n])), dt = prof.timeDeltas || [];
  const tally = new Map(); for (let i = 0; i < prof.samples.length; i++) { const id = prof.samples[i]; tally.set(id, (tally.get(id) || 0) + (dt[i] || 0)); }
  let total = 0;
  for (const [id, us] of tally) { const n = byId.get(id), f = n.callFrame, key = (f.functionName || '(anonymous)') + (f.lineNumber >= 0 ? ' @' + (f.lineNumber + 1) : '') + (f.url && !/block-cube/.test(f.url) ? ' ' + f.url.split('/').pop().slice(0, 30) : ''); self.set(key, (self.get(key) || 0) + us); total += us; }
  const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, us]) => [k, Math.round(us / 1000) + ' ms', Math.round(us / total * 1000) / 10 + '%']);
  say('profile: total ms', Math.round(total / 1000)); say('profile: most time (self)', top);
  // inclusive time for the hall's own functions worth naming
  const incl = new Map(); const parent = new Map(); for (const n of prof.nodes) for (const c of n.children || []) parent.set(c, n.id);
  for (const [id, us] of tally) { let x = id; const seen = new Set(); while (x != null) { const n = byId.get(x), f = n.callFrame, k = (f.functionName || '') + (f.lineNumber >= 0 ? ' @' + (f.lineNumber + 1) : ''); if (f.functionName && !seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) || 0) + us); } x = parent.get(x); } }
  say('profile: most time (with what they call)', [...incl.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, us]) => [k, Math.round(us / 1000) + ' ms']));
  say('long tasks (start ms after the mark, ms)', await pg.evaluate(() => window.__door.long.filter(x => x[0] >= window.__door.mark).map(x => [Math.round(x[0] - window.__door.mark), x[1]])));
  say('graphics work in bursts (kind, ms after the mark, how many, ms)', await pg.evaluate(() => window.__door.ev.filter(e => e.ms > 5 || e.k === 'shader' || e.k === 'program').map(e => [e.k, Math.round(e.t - window.__door.mark), e.n, Math.round(e.ms)]).slice(0, 80)));
  say('rooms after', await rooms());
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
