// A one-off look (work branch only, never on main): the TEST copy of Agent Blockhall in the runner's own Chrome, on block 978,903,
// used as a visitor would: pick up a 3D model in the hall — does the model itself turn on the tablet, slowly and steadily? Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html', ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'};
const STEPS = (process.env.STEPS || 'tablet').split(',');
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 900, height: 560}});
  await cx.route('https://ordportal.com/vendor/**', route => { const p = route.request().url().split('ordportal.com/')[1].split('?')[0], f = path.join(ROOT, p); if (fs.existsSync(f)) route.fulfill({status: 200, body: fs.readFileSync(f), headers: {'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*'}}); else route.continue(); });
  const pg = await cx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 2500));
  // a picture of one canvas on the page (what it shows now), on the grey the kit uses behind a model
  const shot = async (name, pick) => { const r = await pg.evaluate(p => { try { const cv = (0, eval)(p); if (!cv) return 'none'; const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.fillStyle = '#8a8a8a'; x.fillRect(0, 0, c.width, c.height); x.drawImage(cv, 0, 0); return c.toDataURL('image/jpeg', .7).split(',')[1]; } catch (e) { return 'threw:' + e; } }, pick); console.log(/^(none|threw)/.test(r) ? 'SAY shot-failed ' + JSON.stringify(name + ' ' + r) : 'SHOT ' + name + ' ' + r); };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 600) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, JSON.stringify(r).slice(0, 700)); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  const h = 978903; await run('block', {height: h});
  let st = null;
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(3000); st = await pg.evaluate(() => { const L = cur && cur.txs ? cur.txs.filter(t => t.mdl) : []; return {block: cur && cur.height, scan: cur && cur.scan, models: L.length, tried: L.filter(t => t.mdlTry).length, drawn: L.filter(t => t.art && t.art.mdl).length}; }); if (st.scan && st.scan.ok && st.models && st.tried >= st.models) break; }
  say('models in the block', st);
  await run('walkIn', {height: h});
  let it = null;
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2500); it = await pg.evaluate(() => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.mdl && !x.gone); return L.length ? L.map(x => ({n: x.t.idx, art: !!(x.t.art && x.t.art.mdl)})) : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }); if (it && (it.length || it.none)) break; }
  say('hall boxes with a model', it && it.length);
  const tab = () => pg.evaluate(() => { const m = $cp._mdl, t = sel; return {holding: !!(room && room.held), guard: t && t.art && window.FamilyGuard ? FamilyGuard.known(t.art) : null, inside: t ? t.mdlIn || null : null, player: m ? {how: m.how, drawn: !!m.drawn, turned: m.spun == null ? null : +m.spun.toFixed(3), onTablet: m.cv.isConnected, size: m.cv.width} : null, picture: !!$cp.querySelector('img.pa'), frame: !!$cp.querySelector('iframe'), words: ($cp.textContent || '').trim().slice(0, 160)}; });
  if (it && it.length && STEPS.includes('tablet')) for (const k of [11, 20]) {
    const n = it[k].n; await run('hold', {n});
    const seen = [Object.assign({at: 0}, await tab())]; for (let i = 0; i < 6; i++) { await pg.waitForTimeout(2500); seen.push(Object.assign({at: (i + 1) * 2.5}, await tab())); }
    say('tablet, parcel ' + n, seen.map(s => ({at: s.at, guard: s.guard, inside: s.inside, player: s.player, picture: s.picture, frame: s.frame}))); say('tablet words', seen[seen.length - 1].words);
    await shot('tablet-' + n, "$cp._mdl && $cp._mdl.cv"); await pg.waitForTimeout(4000); await shot('tablet-' + n + '-later', "$cp._mdl && $cp._mdl.cv");
    if (STEPS.includes('big')) {
      await run('viewBig', {}); const big = () => pg.evaluate(() => { const it = vw && vw.items[vw.i], m = it && it.mm; return {open: !!vw, what: (document.getElementById('vwn') || {}).textContent || '', player: m ? {drawn: !!m.drawn, turned: m.spun == null ? null : +m.spun.toFixed(3), on: m.cv.isConnected, size: m.cv.width} : null}; });
      await pg.waitForTimeout(5000); const b1 = await big(); await pg.waitForTimeout(4000); const b2 = await big(); say('VIEW BIG, parcel ' + n, [b1, b2]); await shot('big-' + n, "vw && vw.items[vw.i].mm && vw.items[vw.i].mm.cv");
      await run('turnBig', {right: 90, up: 10}); await pg.waitForTimeout(2500); say('VIEW BIG after turnBig', await big()); await shot('big-' + n + '-turned', "vw && vw.items[vw.i].mm && vw.items[vw.i].mm.cv");
      const lk = await pg.evaluate(async () => { try { const v = await window.agent.look({picture: true}); return {why: v && v.why, pic: !!(v && v.picture)}; } catch (e) { return {threw: String(e)}; } }); say('look in VIEW BIG', lk);
      await run('closeBig', {}); await pg.waitForTimeout(2500); say('tablet after VIEW BIG closes', await tab());
    }
    await run('putBack', {}); await pg.waitForTimeout(1500);
  }
  if (STEPS.includes('feed')) {
    const card = () => pg.evaluate(() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3 && r.left < innerWidth * .7 && r.right > innerWidth * .3; }; const L = [...document.querySelectorAll('.fdm')].filter(vis); return L.map(m => { const cv = m.querySelector('canvas'); let sum = 0; if (cv && cv.width > 8) { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 0; i < d.length; i += 97) sum = (sum * 31 + d[i]) >>> 0; } return {cls: m.className, txt: m.classList.contains('pn') ? (m.textContent || '').trim().slice(0, 220) : '', canvas: cv ? cv.width : 0, frame: !!m.querySelector('iframe'), shown: m.classList.contains('in'), held: m.classList.contains('fg-hold') || m.classList.contains('fg-wait'), sum}; }); });
    const fd = async (name, a) => { const r = await run('blockFeed', a); const seen = []; for (let i = 0; i < 6; i++) { await pg.waitForTimeout(3000); seen.push(await card()); } say('feed ' + name, seen.map(c => c.map(x => x.cls.replace('fdm ', '') + (x.canvas ? ' canvas ' + x.canvas + ' #' + x.sum : '') + (x.frame ? ' FRAME' : '') + (x.shown ? ' shown' : '') + (x.held ? ' HELD' : '') + (x.txt ? ' "' + x.txt + '"' : '')).join(' | ')).filter((v, i, L) => !i || v !== L[i - 1])); const r2 = await pg.evaluate(async () => { try { const v = await window.agent.blockFeed({}); return JSON.stringify(v && v.card).slice(0, 1200); } catch (e) { return String(e); } }); say('feed says, ' + name, r2); await shot('feed-' + name, "[...document.querySelectorAll('.fdm.md')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3 && r.left < innerWidth * .7 && r.right > innerWidth * .3; }).map(m => m.querySelector('canvas'))[0]"); };
    await fd('first model', {open: true, block: h, shelf: '3D models'});
    await fd('next model', {next: 1});
    await fd('back to the first', {next: -1});
    await run('blockFeed', {open: false});
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
