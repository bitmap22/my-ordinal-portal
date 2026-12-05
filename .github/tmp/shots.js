// A one-off look (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome, on real blocks,
// and prints small pictures of what it shows, so the quantum forcefield can be looked at before anyone is asked to.
'use strict';
const {chromium} = require('playwright-core');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
const LOOKS = (process.env.LOOKS || '').split(',').filter(Boolean);
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const out = async (pg, name) => { const j = await pg.screenshot({type: 'jpeg', quality: 72}); console.log('SHOT ' + name + ' ' + j.toString('base64')); };
  for (const look of LOOKS) {
    const [name, hash, extra] = look.split('|');
    const pg = await b.newPage({viewport: {width: 1280, height: 800}}); const errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 300))); pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|WebSocket/.test(m.text())) errs.push(m.text().slice(0, 300)); });
    await pg.goto(BASE + '#' + hash, {waitUntil: 'domcontentloaded'});
    let st = null;
    for (let i = 0; i < 80; i++) { await pg.waitForTimeout(2500); st = await pg.evaluate(() => { try { return {block: cur && cur.height, scan: cur && cur.scan, qv: cur && cur.qv, txs: cur && cur.txs && cur.txs.length, marked: cur && cur.txs ? cur.txs.filter(t => t.qv).map(t => ({n: t.idx, id: t.id, qv: t.qv})) : [], picked: typeof sel !== 'undefined' && sel ? sel.id : null, room: typeof room !== 'undefined' && !!room}; } catch (e) { return {err: String(e)}; } }); if (st && st.scan && (st.scan.ok || st.scan.failed) && st.qv) break; }
    await pg.waitForTimeout(extra === 'slow' ? 14000 : 7000);
    st = await pg.evaluate(() => ({block: cur && cur.height, scan: cur && cur.scan, qv: cur && cur.qv, txs: cur && cur.txs && cur.txs.length, marked: cur && cur.txs ? cur.txs.filter(t => t.qv).map(t => ({n: t.idx, id: t.id, qv: t.qv})) : [], picked: typeof sel !== 'undefined' && sel ? sel.id : null}));
    console.log('LOOK ' + name + ' ' + JSON.stringify(st) + ' | page errors: ' + JSON.stringify(errs.slice(0, 5)));
    const rows = await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /quantum vault|Not a promise/i.test(e.textContent || '')).map(e => (e.parentElement ? e.parentElement.textContent : e.textContent).replace(/\s+/g, ' ').slice(0, 400)).slice(0, 6));
    console.log('WORDS ' + name + ' ' + JSON.stringify(rows));
    await out(pg, name);
    await pg.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
