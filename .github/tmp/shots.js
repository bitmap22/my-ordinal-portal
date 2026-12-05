// A one-off look (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome on real blocks,
// walks into the hall as a visitor would (through the page's own agent commands), and prints small pictures of what it shows.
'use strict';
const {chromium} = require('playwright-core');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const pg = await b.newPage({viewport: {width: 1100, height: 700}}); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 500));
  const shot = async name => { await pg.waitForTimeout(1200); try { const j = await pg.screenshot({type: 'jpeg', quality: 80, timeout: 100000}); console.log('SHOT ' + name + ' ' + j.toString('base64')); } catch (e) { say('shot-failed', name + ': ' + String(e).slice(0, 100)); } };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 300) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  for (const [h, want, tx, tag] of [[978800, 4, 'd7984f9a417a59a7dd378de442c1fb027538e2f479310688d0a5b35fce0c9777', 'a'], [978560, 3, '22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726', 'b']]) {
    await run('block', {height: h});
    for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2500); const st = await pg.evaluate(() => ({ok: cur && cur.scan && cur.scan.ok, n: cur && cur.txs ? cur.txs.filter(t => t.qv).length : 0})); if (st.ok && st.n >= want) break; }
    await run('walkIn', {height: h});
    let it = null;
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2000); it = await pg.evaluate(id => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.qv && !x.gone), m = L.find(x => x.t.id === id) || L[0]; return m ? {c: Array.from(m.c || m.w), e: m.e, id: m.t.id, n: L.length, shells: qvN} : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }, tx); if (it && (it.c || it.none)) break; }
    say('hall box', it);
    if (it && it.c) { const c = it.c, sx = c[0] < 0 ? -1 : 1;
      await run('walkTo', {x: c[0] - sx * 2.7, z: c[2] + 1.5}); await pg.waitForTimeout(8000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-far');
      await run('walkTo', {x: c[0] - sx * 1.2, z: c[2]}); await pg.waitForTimeout(7000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-near');
      if (tag === 'a') { await run('hold', {txid: it.id}); await pg.waitForTimeout(4000); await shot(tag + '-hall-hold'); await run('putBack'); } }
    await run('blockFeed', {block: h, find: tx}); await pg.waitForTimeout(8000); await shot(tag + '-feed'); await run('blockFeed', {open: false});
    await run('leave'); await pg.waitForTimeout(3000);
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
