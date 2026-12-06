// A one-off look (work branch only, never on main): block 978,965's 3D file (moves only, no shape) on the TEST page, in the runner's own
// Chrome, as a visitor sees it: its box on the shelf, then picked up. Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'}, H = 978965, TX = '7f09cc53395450a2a110393a656c4e4919c58c87748ce82805d28fdb75b61974';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 1280, height: 720}});
  await cx.route('https://ordportal.com/vendor/**', route => { const p = route.request().url().split('ordportal.com/')[1].split('?')[0], f = path.join(ROOT, p); if (fs.existsSync(f)) route.fulfill({status: 200, body: fs.readFileSync(f), headers: {'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*'}}); else route.continue(); });
  const pg = await cx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const cdp = await cx.newCDPSession(pg);
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 1500));
  const shot = async name => { try { const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 70}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) { say('shot failed', String(e).slice(0, 100)); } };
  const run = async (name, args) => pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 300) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]);
  await pg.goto('http://127.0.0.1:8765/test/block-cube.html', {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  await run('block', {height: H});
  let st = null;
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); st = await pg.evaluate(tx => { const t = cur && cur.height === 978965 && cur.txs ? cur.txs.find(x => x.id === tx) : null; return t ? {parcel: t.idx, tried: !!t.mdlTry, word: t.word || null, art: !!t.art} : null; }, TX); if (st && st.tried && st.word) break; }
  say('the parcel, as the hall read it', st);
  await run('walkIn', {height: H});
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => { try { return !!(room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 978965); } catch (e) { return false; } })) break; }
  say('standing at it', await pg.evaluate(async tx => { const C = room.rooms[1], it = C.plan.items.find(x => x.t.id === tx); if (!it) return null; const s = Math.sign(it.w[0]) || 1; room.p.x = it.w[0] - s * 1.6; room.p.z = it.w[2] + .5; room.p.vx = room.p.vz = 0; await window.agent.lookAt({x: it.w[0], y: it.w[1], z: it.w[2] - C.z0}); return {row: it.row, at: it.w.map(v => +v.toFixed(2))}; }, TX));
  await pg.waitForTimeout(8000); await shot('shelf');
  const n = st && st.parcel; let r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2500); r = await run('hold', {n}); }
  await pg.waitForTimeout(6000);
  say('picked up: the tablet', await pg.evaluate(() => ({words: ($cp.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 300), frame: !!$cp.querySelector('iframe'), picture: !!$cp.querySelector('img')})));
  await shot('tablet');
  say('what an agent is told it shows', await pg.evaluate(async () => { try { const v = await window.agent.look({}); const s = JSON.stringify(v); const i = s.indexOf('"shows"'); return i >= 0 ? s.slice(i, i + 400) : s.slice(0, 300); } catch (e) { return String(e); } }));
  await run('putBack', {});
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
