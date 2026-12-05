// A one-off look (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome on real blocks,
// walks into the hall as a visitor would (through the page's own agent commands), and prints small pictures of what it shows.
'use strict';
const {chromium} = require('playwright-core');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const pg = await b.newPage({viewport: {width: 900, height: 560}}); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 500));
  // the page's own picture of its 3D view, as its look() command gives an agent (the runner's Chrome is too slow for whole-page pictures)
  const shot = async name => { await pg.waitForTimeout(1200); const r = await pg.evaluate(async () => { try { const v = await Promise.race([window.agent.look({picture: true}), new Promise(r => setTimeout(() => r('late'), 90000))]); const s = JSON.stringify(v), m = /data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)/.exec(s); return m ? m[1] : 'none:' + s.slice(0, 200); } catch (e) { return 'threw:' + String(e); } }); console.log(/^(none|threw):/.test(r) ? 'SAY shot-failed ' + JSON.stringify(name + ' ' + r) : 'SHOT ' + name + ' ' + r); };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 300) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  for (const [h, want, tx, tag] of [[978800, 4, 'd7984f9a417a59a7dd378de442c1fb027538e2f479310688d0a5b35fce0c9777', 'a']]) {
    await run('block', {height: h});
    for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2500); const st = await pg.evaluate(() => ({ok: cur && cur.scan && cur.scan.ok, n: cur && cur.txs ? cur.txs.filter(t => t.qv).length : 0})); if (st.ok && st.n >= want) break; }
    await run('walkIn', {height: h});
    let it = null;
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2000); it = await pg.evaluate(id => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.qv && !x.gone), m = L.find(x => x.t.id === id) || L[0]; return m ? {c: Array.from(m.c || m.w), e: m.e, id: m.t.id, n: L.length, shells: qvN} : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }, tx); if (it && (it.c || it.none)) break; }
    say('hall box', it);
    if (it && it.c) { const c = it.c, sx = c[0] < 0 ? -1 : 1;
      await run('walkTo', {x: c[0] - sx * 2.7, z: c[2] + 1.5}); await pg.waitForTimeout(8000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-far');
      await run('walkTo', {x: c[0] - sx * 1.2, z: c[2]}); await pg.waitForTimeout(7000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-near');
    }
    await run('leave'); await pg.waitForTimeout(3000);
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
