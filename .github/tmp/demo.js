// A one-off look (work branch only, never on main): block 978,965's moves-only file on the TEST page, in the runner's own Chrome, as a
// visitor uses it: picked up (tablet), VIEW BIG, and the block feed: does our model do its moves, plainly labelled a RECONSTRUCTION DEMO?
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
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); st = await pg.evaluate(tx => { const t = cur && cur.height === 978965 && cur.txs ? cur.txs.find(x => x.id === tx) : null; return t ? {parcel: t.idx, word: t.word || null, kind: MDLK.get(tx + 'i0') || null} : null; }, TX); if (st && st.word) break; }
  say('the parcel, as the hall read it', st);
  await run('walkIn', {height: H});
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => { try { return !!(room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 978965); } catch (e) { return false; } })) break; }
  await pg.evaluate(async tx => { const C = room.rooms[1], it = C.plan.items.find(x => x.t.id === tx); const s = Math.sign(it.w[0]) || 1; room.p.x = it.w[0] - s * 1.6; room.p.z = it.w[2] + .5; room.p.vx = room.p.vz = 0; await window.agent.lookAt({x: it.w[0], y: it.w[1], z: it.w[2] - C.z0}); }, TX);
  const n = st && st.parcel; let r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2500); r = await run('hold', {n}); }
  const tab = () => pg.evaluate(() => { const cv = $cp.querySelector('canvas'); let ink = 0; if (cv && cv.width) { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 3; i < d.length; i += 16) if (d[i] > 40) ink++; } return {badge: ($cp.querySelector('.rdemo') || {}).textContent || null, move: ($cp.querySelector('.rdemo-n') || {}).textContent || null, line: (($cp.querySelector('.pvt') || {}).textContent || '').slice(0, 120), drawn: ink, people: PP.st}; });
  const T = []; for (let i = 0; i < 8; i++) { await pg.waitForTimeout(3000); T.push(await tab()); } say('picked up: the tablet', T.filter((v, i) => i % 2 === 1 || i === T.length - 1));
  await shot('tablet');
  await run('viewBig', {}); await pg.waitForTimeout(9000);
  say('VIEW BIG', await pg.evaluate(() => ({what: ($('vwn') || {}).textContent || '', badge: (document.querySelector('#vwc .rdemo') || {}).textContent || null, move: (document.querySelector('#vwc .rdemo-n') || {}).textContent || null})));
  await shot('big');
  say('what an agent is told in VIEW BIG', await pg.evaluate(async () => { try { const v = await window.agent.look({picture: true}); return {why: v && v.big ? v.big.why : v && v.why, picture: !!(v && (v.picture || (v.big && v.big.picture)))}; } catch (e) { return String(e); } }));
  await run('closeBig', {}); await pg.waitForTimeout(800); await run('putBack', {}); await pg.waitForTimeout(1500);
  await run('blockFeed', {open: true, block: H, shelf: '3D models'});
  const card = () => pg.evaluate(() => [...document.querySelectorAll('.fdm')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3; }).map(m => ({cls: m.className, badge: (m.querySelector('.rdemo') || {}).textContent || null, move: (m.querySelector('.rdemo-n') || {}).textContent || null, canvas: !!m.querySelector('canvas'), frame: !!m.querySelector('iframe')})));
  const C2 = []; for (let i = 0; i < 6; i++) { await pg.waitForTimeout(3000); C2.push(await card()); } say('the block feed card', C2.filter((v, i) => i % 2 === 1));
  say('the feed says', await pg.evaluate(async () => { try { const v = await window.agent.blockFeed({}); return v && v.card && v.card.shows; } catch (e) { return String(e); } }));
  await shot('feed');
  await run('blockFeed', {open: false});
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
