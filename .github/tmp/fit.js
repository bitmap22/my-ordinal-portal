// Throwaway (read-only): the moves demo on the TEST page at ordportal.com, in a real Chrome, as a visitor uses it: block 978,965's
// moves-only file picked up (tablet), then VIEW BIG. Waits for Victory Idle (move 14) and checks the person never touches the top edge.
'use strict';
const {chromium} = require('playwright-core');
const H = 978965, TX = '7f09cc53395450a2a110393a656c4e4919c58c87748ce82805d28fdb75b61974', ID = TX + 'i0';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 1280, height: 720}}), pg = await cx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const cdp = await cx.newCDPSession(pg);
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 1500));
  const shot = async name => { try { const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 70}); console.log('SHOT ' + name + ' ' + r.data); } catch (e) { say('shot failed', String(e).slice(0, 100)); } };
  const run = async (name, args) => pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 300) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]);
  await pg.goto('https://ordportal.com/test/block-cube.html?v=' + Date.now(), {waitUntil: 'domcontentloaded', timeout: 90000});
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  say('the page has the camera fit', await pg.evaluate(() => typeof mvFit === 'function'));
  await run('block', {height: H});
  let st = null;
  for (let i = 0; i < 90; i++) { await pg.waitForTimeout(2000); st = await pg.evaluate(tx => { const t = cur && cur.height === 978965 && cur.txs ? cur.txs.find(x => x.id === tx) : null; return t ? {parcel: t.idx, word: t.word || null} : null; }, TX); if (st && st.word) break; }
  say('the parcel, as the hall read it', st);
  // (ordinals.com tells GitHub's machines to slow down: its file is answered here with the block's own copy, which the page has read)
  const b64 = await pg.evaluate(tx => { const u = cur.txs.find(x => x.id === tx).mdl; let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, TX), BODY = Buffer.from(b64, 'base64');
  await cx.route(u => u.pathname.endsWith(ID), route => { const rq = route.request(), u = new URL(rq.url()), H2 = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*'};
    if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H2});
    if (u.pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H2), body: JSON.stringify({id: ID, number: 1, content_type: 'model/gltf-binary', content_length: BODY.length, height: 978965})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary', 'content-length': String(BODY.length)}, H2), body: rq.method() === 'HEAD' ? '' : BODY}); });
  await run('walkIn', {height: H});
  for (let i = 0; i < 60; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => { try { return !!(room && room.rooms[1] && room.rooms[1].ready && room.rooms[1].h === 978965); } catch (e) { return false; } })) break; }
  await pg.evaluate(async tx => { const C = room.rooms[1], it = C.plan.items.find(x => x.t.id === tx); const s = Math.sign(it.w[0]) || 1; room.p.x = it.w[0] - s * 1.6; room.p.z = it.w[2] + .5; room.p.vx = room.p.vz = 0; await window.agent.lookAt({x: it.w[0], y: it.w[1], z: it.w[2]}).catch(() => {}); }, TX).catch(() => {});
  const n = st && st.parcel; let r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2500); r = await run('hold', {n}); }
  // the top edge: the first row of the picture with the person in it (0: touching or cut off by the top edge)
  const watch = async (sel, capSel, label) => {
    let seen = [], top = 999, at = null;
    for (let i = 0; i < 400; i++) {
      await pg.waitForTimeout(500);
      const x = await pg.evaluate(([s, c]) => { const cv = document.querySelector(s), cap = (document.querySelector(c) || {}).textContent || ''; if (!cv || !cv.width) return {cap};
        const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, W = cv.width; let t = -1; for (let y = 0; y < cv.height && t < 0; y++) for (let k = 0; k < W; k++) if (d[(y * W + k) * 4 + 3] > 40) { t = y; break; } return {cap, top: t, h: cv.height}; }, [sel, capSel]);
      if (x.cap && !seen.includes(x.cap)) seen.push(x.cap);
      if (/Victory Idle/.test(x.cap) && x.top >= 0) { if (x.top < top) { top = x.top; at = i; if (top < 40) await shot(label + '-victory'); } }
      if (seen.some(c => /Victory Idle/.test(c)) && !/Victory Idle/.test(x.cap)) break;
    }
    return {movesSeen: seen.length, lastMoves: seen.slice(-3), victoryTopRow: top === 999 ? null : top};
  };
  say('tablet: Victory Idle', await watch('#cp canvas', '#cp .rdemo-n', 'tablet'));
  await shot('tablet-after');
  await run('viewBig', {}); await pg.waitForTimeout(3000);
  say('VIEW BIG: Victory Idle', await watch('#vwc canvas', '#vwc .rdemo-n', 'big'));
  say('page errors', errs.slice(0, 5));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
