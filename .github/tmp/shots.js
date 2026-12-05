// A one-off look (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome, on a real
// block, uses it as a visitor would (through the page's own agent commands), and prints small pictures of what it shows.
'use strict';
const {chromium} = require('playwright-core');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
const BLOCK = +(process.env.BLOCK || 978800), TX = process.env.TX || 'd7984f9a417a59a7dd378de442c1fb027538e2f479310688d0a5b35fce0c9777', WANT = +(process.env.WANT || 4);
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const pg = await b.newPage({viewport: {width: 1100, height: 700}}); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300))); pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|WebSocket|CORS/.test(m.text())) errs.push(m.text().slice(0, 300)); });
  const shot = async name => { await pg.waitForTimeout(1500);
    try { const j = await pg.screenshot({type: 'jpeg', quality: 74, timeout: 150000, animations: 'disabled', caret: 'hide'}); console.log('SHOT ' + name + ' ' + j.toString('base64')); }
    catch (e) { console.log('SAY shot-failed ' + JSON.stringify(name + ': ' + String(e).slice(0, 120)));
      // the page's own picture of its 3D view, as its look() command gives an agent
      const r = await pg.evaluate(async () => { try { const v = await window.agent.look({picture: true}); const s = JSON.stringify(v), m = /data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)/.exec(s); return m ? m[1] : 'none:' + s.slice(0, 300); } catch (e) { return 'threw:' + String(e); } });
      console.log(/^(none|threw):/.test(r) ? 'SAY look-failed ' + JSON.stringify(r) : 'SHOT ' + name + ' ' + r); } };
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 1400));
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 1200) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  await run('block', {height: BLOCK});
  let st = null;
  for (let i = 0; i < 70; i++) { await pg.waitForTimeout(2500); st = await pg.evaluate(() => ({block: cur && cur.height, scan: cur && cur.scan, qv: cur && cur.qv, marked: cur && cur.txs ? cur.txs.filter(t => t.qv).map(t => ({n: t.idx, id: t.id, qv: t.qv})) : []})); if (st.scan && st.scan.ok && st.qv && st.marked.length >= WANT) break; }
  say('marked', st);
  await pg.waitForTimeout(6000); await shot('cube-fees');
  await run('view', {name: 'ordinals'}); await pg.waitForTimeout(3000); await shot('cube-ordinals');
  await run('xray', {on: true}); await pg.waitForTimeout(3000); await shot('cube-xray');
  const op = await run('open', {txid: TX}); await pg.waitForTimeout(2500); await shot('cube-card');
  say('card words', await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /quantum vault|Not a promise/i.test(e.textContent || '')).map(e => (e.parentElement ? e.parentElement.textContent : e.textContent).replace(/\s+/g, ' ').slice(0, 500)).slice(0, 6)));
  await run('close'); await run('xray', {on: false});
  // the hall: walk in, stand in front of the vault's box, look at it
  await run('walkIn', {height: BLOCK});
  let it = null;
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2500); it = await pg.evaluate(() => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.qv && !x.gone); return L.length ? L.map(x => ({c: Array.from(x.c || x.w), e: x.e, id: x.t.id})) : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }); if (it && (it.length || it.none)) break; }
  say('hall boxes with a vault', it);
  await shot('hall-door');
  if (it && it.length) { const me = it.find(x => x.id === TX) || it[0], c = me.c, sx = c[0] < 0 ? -1 : 1;
    await run('walkTo', {x: c[0] - sx * 1.25, z: c[2]}); await pg.waitForTimeout(9000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2500); await shot('hall-near');
    await run('walkTo', {x: c[0] - sx * 2.6, z: c[2] + 1.4}); await pg.waitForTimeout(6000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2500); await shot('hall-far');
    const h = await run('hold', {txid: me.id}); await pg.waitForTimeout(5000); await shot('hall-hold'); await run('putBack'); }
  // swipe mode (the block feed), at the vault's card
  await run('blockFeed', {block: BLOCK, find: TX}); await pg.waitForTimeout(7000); await shot('feed');
  say('page errors', errs.slice(0, 8));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
