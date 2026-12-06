// A one-off look (work branch only, never on main): block 978,998's hall, in the runner's own Chrome, as a visitor sees it: does the Safety
// Scan's ⚠️ mark stay over the parcel it belongs to after the hall's shelves are planned again (as when its bitmap is confirmed late)?
// First the LIVE site (ordportal.com, as it is now), then this branch's TEST page (with the fix). Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'};
const H = 978998, DEL = '79e09ee9e93dc51f692896d9f95208d3d5f2a2ebbf1f3be64443024a9ec555e0';   // (the parcel the scan marked ⚠️: 18 delegates, each of a file that sends messages to the page around it)
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  for (const [label, BASE, local] of [['LIVE', 'https://ordportal.com/block-cube.html', false], ['TEST (fixed)', 'http://127.0.0.1:8765/test/block-cube.html', true]]) {
    const cx = await b.newContext({viewport: {width: 1280, height: 720}});
    if (local) await cx.route('https://ordportal.com/vendor/**', route => { const p = route.request().url().split('ordportal.com/')[1].split('?')[0], f = path.join(ROOT, p); if (fs.existsSync(f)) route.fulfill({status: 200, body: fs.readFileSync(f), headers: {'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*'}}); else route.continue(); });
    const pg = await cx.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
    const say = (k, v) => console.log('SAY ' + label + ' | ' + k + ' ' + JSON.stringify(v).slice(0, 1500));
    const run = async (name, args) => pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 200) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]);
    await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
    await pg.evaluate(() => { const f0 = safeTick; safeTick = function (VP) { window.__VP = Array.from(VP); return f0(VP); }; });   // (the very view the marks are placed with)
    await run('block', {height: H});
    for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(h => !!(cur && cur.height === h && cur.txs && cur.txs.length), H)) break; }
    say('the bitmap claim when the block is read', await pg.evaluate(() => { const t = cur.txs.find(t => t.bmN != null); return t ? {bitmap: t.bmN, confirmed: !!t.bmReal, state: t.bmNo || null} : null; }));
    await run('walkIn', {height: H});
    for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => { try { return !!(room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 978998); } catch (e) { return false; } })) break; }
    await pg.evaluate(() => { window.__P0 = room.rooms[1].plan; });
    const stand = () => pg.evaluate(async del => { const C = room.rooms[1], it = C.plan.items.find(x => x.t.id === del); if (!it) return null; const s = Math.sign(it.w[0]) || 1; room.p.x = it.w[0] - s * 2.2; room.p.z = it.w[2] + .9; room.p.vx = room.p.vz = 0; await window.agent.lookAt({x: it.w[0], y: it.w[1] + .3, z: it.w[2] - C.z0}); return {shelfRow: it.row, at: it.w.map(v => +v.toFixed(2))}; }, DEL);
    const measure = () => pg.evaluate(del => {
      const C = room.rooms[1], VP = window.__VP; if (!VP) return 'no view yet';
      const proj = P => { const x = VP[0] * P[0] + VP[4] * P[1] + VP[8] * P[2] + VP[12], y = VP[1] * P[0] + VP[5] * P[1] + VP[9] * P[2] + VP[13], w = VP[3] * P[0] + VP[7] * P[1] + VP[11] * P[2] + VP[15]; return w < .2 ? null : [Math.round((x / w * .5 + .5) * innerWidth), Math.round((.5 - y / w * .5) * innerHeight)]; };
      const top = it => it ? proj([it.w[0], it.w[1] + it.e / 2 + .07, it.w[2]]) : null;
      const now = C.plan.items.find(x => x.t.id === del), was = window.__P0 !== C.plan ? window.__P0.items.find(x => x.t.id === del) : null;
      const tags = [...document.querySelectorAll('.sfm')].filter(e => e.style.display !== 'none').map(e => { const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(e.style.transform); return m ? {x: Math.round(+m[1]), y: Math.round(+m[2]), marks: e.textContent} : null; }).filter(Boolean);
      const T = tags[0], box = top(now), off = T && box ? Math.round(Math.hypot(T.x - box[0], T.y - box[1])) : null;
      return {shelvesPlannedAgain: window.__P0 !== C.plan, boxTopOnScreen: box, oldPlaceTopOnScreen: top(was), marksShown: tags, markFromItsBox_px: off, marksListFromOldPlan: safe.list ? safe.list.L.some(o => !C.plan.items.includes(o.it)) : null, arrowOnCurrentParcel: srT && srT.it ? C.plan.items.includes(srT.it) : null};
    }, DEL);
    say('standing at the marked parcel', await stand());
    for (let i = 0; i < 30; i++) { await pg.waitForTimeout(2000); if (await pg.evaluate(() => [...document.querySelectorAll('.sfm')].some(e => e.style.display !== 'none'))) break; }
    await pg.evaluate(del => { srT = {h: 978998, id: del, label: 'a look at the marks'}; }, DEL); await pg.waitForTimeout(2500);
    say('before the shelves are planned again', await measure());
    // the hall's shelves planned again: the bitmap confirmed late, as on the visitor's screen. If it was confirmed before the hall was up,
    // the same happens the other way round (it is set back to a plain text inscription and the shelves are planned again)
    let moved = false;
    for (let i = 0; i < 45 && !moved; i++) { await pg.waitForTimeout(2000); moved = await pg.evaluate(() => window.__P0 !== room.rooms[1].plan); }
    say('planned again by itself (bitmap confirmed after the hall was up)', moved);
    if (!moved) say('planned again by this test (bitmap set back to text)', await pg.evaluate(async () => { const C = room.rooms[1], t = cur.txs.find(t => t.bmN != null && t.bmReal); if (!t) return 'no confirmed bitmap'; t.bmReal = false; t.bmNo = 'checking'; t.sc &= ~(1 << TF.bitmap); t._k = null; if (t.word && t.word.k === 'bitmap') t.word = null; await rmReplan(C); return {bitmap: t.bmN, moved: window.__P0 !== C.plan}; }));
    await pg.waitForTimeout(3000);
    say('standing at it again, in its new place', await stand());
    await pg.waitForTimeout(4000);
    say('after the shelves are planned again', await measure());
    try { const buf = await pg.screenshot({type: 'jpeg', quality: 60, timeout: 90000}); console.log('SHOT ' + label.split(' ')[0] + ' ' + buf.toString('base64')); } catch (e) { say('screenshot', String(e).slice(0, 120)); }
    say('page errors', errs.slice(0, 5));
    await cx.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
