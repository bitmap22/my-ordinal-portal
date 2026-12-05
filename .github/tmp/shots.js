// A one-off look (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome on real blocks,
// uses it as a visitor would (through the page's own agent commands), and prints what it shows. Removed before merging.
'use strict';
const {chromium} = require('playwright-core');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const pg = await b.newPage({viewport: {width: 900, height: 560}}); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 1500));
  const shot = async name => { await pg.waitForTimeout(1200); const r = await pg.evaluate(async () => { try { const v = await Promise.race([window.agent.look({picture: true}), new Promise(r => setTimeout(() => r('late'), 90000))]); const s = JSON.stringify(v), m = /data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+\/=]+)/.exec(s); return m ? m[1] : 'none:' + s.slice(0, 200); } catch (e) { return 'threw:' + String(e); } }); console.log(/^(none|threw):/.test(r) ? 'SAY shot-failed ' + JSON.stringify(name + ' ' + r) : 'SHOT ' + name + ' ' + r); };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 900) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  say('reader on the page', await pg.evaluate(() => window.QVault && QVault.VERSION));
  for (const [h, tx, tag, hall] of [[964199, '305a24ffea912b9cf428f29ebf952321c96dab5bab284fc0d0801562f5abab07', 'opened', true], [945090, '4fab76e9b0538a49a77443030f8e0243a5d2558155647a839acea0efaa4edc91', 'resting', false], [978245, '9e663c2323a03d2f1aa9580739eeb1b0401c2fd8ee7ba8a5fefe806e8d478448', 'first', false]]) {
    await run('block', {height: h});
    let st = null;
    for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2500); st = await pg.evaluate(() => ({block: cur && cur.height, scan: cur && cur.scan, qv: cur && cur.qv, marked: cur && cur.txs ? cur.txs.filter(t => t.qv).map(t => ({n: t.idx, id: t.id, qv: t.qv})) : []})); if (st.scan && st.scan.ok && st.qv && st.marked.length >= 1) break; }
    say('marked ' + h, st);
    await pg.waitForTimeout(3000); await shot(tag + '-cube');
    await run('open', {txid: tx}); await pg.waitForTimeout(2500);
    say('card words ' + h, await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /quantum vault|Not a promise/i.test(e.textContent || '')).map(e => (e.parentElement ? e.parentElement.textContent : e.textContent).replace(/\s+/g, ' ').slice(0, 500)).slice(0, 4)));
    await run('close');
    if (hall) {
      await run('walkIn', {height: h});
      let it = null;
      for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2000); it = await pg.evaluate(id => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.qv && !x.gone), m = L.find(x => x.t.id === id) || L[0]; return m ? {c: Array.from(m.c || m.w), e: m.e, id: m.t.id, n: L.length, shells: qvN} : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }, tx); if (it && (it.c || it.none)) break; }
      say('hall box', it);
      if (it && it.c) { const c = it.c, sx = c[0] < 0 ? -1 : 1;
        await run('walkTo', {x: c[0] - sx * 2.7, z: c[2] + 1.5}); await pg.waitForTimeout(8000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-far');
        await run('walkTo', {x: c[0] - sx * 1.2, z: c[2]}); await pg.waitForTimeout(7000); await run('lookAt', {x: c[0], y: c[1], z: c[2]}); await pg.waitForTimeout(2000); await shot(tag + '-hall-near'); }
      await run('leave'); await pg.waitForTimeout(3000);
    }
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
