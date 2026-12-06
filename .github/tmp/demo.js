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
  const ID = TX + 'i0', b64 = await pg.evaluate(tx => { const u = cur.txs.find(x => x.id === tx).mdl; let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, TX), BODY = Buffer.from(b64, 'base64'); const asked = [];
  await cx.route(u => u.pathname.endsWith(ID), route => { const rq = route.request(), u = new URL(rq.url()), H2 = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*'}; asked.push(rq.method() + ' ' + u.host + u.pathname.replace(ID, ID.slice(0, 6)));
    if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H2});
    if (u.pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H2), body: JSON.stringify({id: ID, number: 1, content_type: 'model/gltf-binary', content_length: BODY.length, height: 978965})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary', 'content-length': String(BODY.length)}, H2), body: rq.method() === 'HEAD' ? '' : BODY}); });
  await run('blockFeed', {open: true, block: H, shelf: '3D models'});
  const card = () => pg.evaluate(() => [...document.querySelectorAll('.fdm')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3; }).map(m => ({cls: m.className, badge: (m.querySelector('.rdemo') || {}).textContent || null, move: (m.querySelector('.rdemo-n') || {}).textContent || null, canvas: !!m.querySelector('canvas'), frame: !!m.querySelector('iframe')})));
  const C2 = []; for (let i = 0; i < 6; i++) { await pg.waitForTimeout(3000); C2.push(await card()); } say('the block feed card', C2.filter((v, i) => i % 2 === 1 || i === C2.length - 1));
  say('the feed says', await pg.evaluate(async () => { try { const v = await window.agent.blockFeed({}); return v && v.card && v.card.shows; } catch (e) { return String(e); } }));
  await shot('feed');
  await run('blockFeed', {open: false});
  say('asked for its file (answered by this test with the block\'s own copy)', [...new Set(asked)]);
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
