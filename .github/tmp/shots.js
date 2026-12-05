// A one-off look (work branch only, never on main): the TEST copy of Agent Blockhall in the runner's own Chrome, on block 978,903,
// used as a visitor would: are its 3D models drawn on their boxes in the hall (now by the portal's own unpacker)? Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html', ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'};
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 900, height: 560}});
  // the page is not on its own site here, so it asks ordportal.com for its vendor files: give it this branch's own copies
  await cx.route('https://ordportal.com/vendor/**', route => { const p = route.request().url().split('ordportal.com/')[1].split('?')[0], f = path.join(ROOT, p); if (fs.existsSync(f)) route.fulfill({status: 200, body: fs.readFileSync(f), headers: {'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*'}}); else route.continue(); });
  const pg = await cx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 2500));
  const shot = async name => { await pg.waitForTimeout(1200); const r = await pg.evaluate(async () => { try { const v = await Promise.race([window.agent.look({picture: true}), new Promise(r => setTimeout(() => r('late'), 90000))]); const s = JSON.stringify(v), m = /data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)/.exec(s); return m ? m[1] : 'none:' + s.slice(0, 200); } catch (e) { return 'threw:' + String(e); } }); console.log(/^(none|threw):/.test(r) ? 'SAY shot-failed ' + JSON.stringify(name + ' ' + r) : 'SHOT ' + name + ' ' + r); };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 600) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  const h = 978903; await run('block', {height: h});
  let st = null;
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(3000); st = await pg.evaluate(() => { const L = cur && cur.txs ? cur.txs.filter(t => t.mdl) : []; return {block: cur && cur.height, scan: cur && cur.scan, models: L.length, tried: L.filter(t => t.mdlTry).length, drawn: L.filter(t => t.art && t.art.mdl).length}; }); if (st.scan && st.scan.ok && st.models && st.drawn + (st.tried - st.drawn) >= st.models && st.tried >= st.models) break; }
  say('models in the block', st);
  say('each model', await pg.evaluate(() => cur.txs.filter(t => t.mdl).map(t => ({n: t.idx, bytes: t.mdl.length, drawn: !!(t.art && t.art.mdl), pictureBytes: t.art && t.art.bytes ? t.art.bytes.length : 0, guard: window.FamilyGuard && t.art ? FamilyGuard.known(t.art) : null}))));
  await run('walkIn', {height: h});
  let it = null;
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2500); it = await pg.evaluate(() => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.mdl && !x.gone); return L.length ? L.map(x => ({c: Array.from(x.c || x.w).map(v => +v.toFixed(2)), e: +x.e.toFixed(2), n: x.t.idx, art: !!(x.t.art && x.t.art.mdl)})) : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }); if (it && (it.length || it.none)) break; }
  say('hall boxes with a model', it);
  if (it && it.length) {
    const xs = it.map(x => x.c[0]), ys = it.map(x => x.c[1]), zs = it.map(x => x.c[2]), mid = a => (Math.min(...a) + Math.max(...a)) / 2, c = [mid(xs), mid(ys), mid(zs)], sx = c[0] < 0 ? -1 : 1;
    say('shelf middle', c);
    await run('walkTo', {x: c[0] - sx * 4.2, z: c[2]}); await pg.waitForTimeout(9000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(6000); await shot('hall-shelf');
    const one = it[Math.floor(it.length / 2)].c;
    await run('walkTo', {x: one[0] - sx * 1.6, z: one[2]}); await pg.waitForTimeout(8000); await run('lookAt', {x: one[0], y: one[1], z: one[2]}); await pg.waitForTimeout(4000); await shot('hall-close');
    const top = it[0].c;
    await run('walkTo', {x: top[0] - sx * 1.6, z: top[2]}); await pg.waitForTimeout(8000); await run('lookAt', {x: top[0], y: top[1], z: top[2]}); await pg.waitForTimeout(4000); await shot('hall-close-2');
    say('guard after the walk', await pg.evaluate(() => cur.txs.filter(t => t.mdl).map(t => window.FamilyGuard && t.art ? FamilyGuard.known(t.art) : null)));
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
