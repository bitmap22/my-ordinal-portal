// A one-off look (work branch only, never on main): the TEST copy of Agent Blockhall in the runner's own Chrome, on block 978,903,
// used as a visitor would: pick up a 3D model in the hall — does the model itself turn on the tablet, slowly and steadily? Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/' + ((process.env.STEPS || '').includes('oldpage') ? '' : 'test/') + 'block-cube.html', ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'};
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
  await pg.evaluate(() => { window.__fr = 0; window.__ms = 0; const f0 = mdlAnimDraw; mdlAnimDraw = function (...a) { const t = performance.now(); try { return f0.apply(this, a); } finally { window.__fr++; window.__ms += performance.now() - t; } }; });
  const rate = async (label, secs) => { const a = await pg.evaluate(() => [__fr, __ms, performance.now()]); await pg.waitForTimeout(secs * 1000); const b = await pg.evaluate(() => [__fr, __ms, performance.now()]); const n = b[0] - a[0], s = (b[2] - a[2]) / 1000; say(label + ': pictures drawn', {inSeconds: +s.toFixed(1), pictures: n, perSecond: +(n / s).toFixed(2), msEach: n ? Math.round((b[1] - a[1]) / n) : null}); };
  const h = 978903, HALL = STEPS.some(x => ['tablet', 'big', 'feed', 'tally', 'family', 'byid'].includes(x));
  if (HALL) await run('block', {height: h});
  let st = null;
  if (HALL)
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(3000); st = await pg.evaluate(() => { const L = cur && cur.txs ? cur.txs.filter(t => t.mdl) : []; return {block: cur && cur.height, scan: cur && cur.scan, models: L.length, tried: L.filter(t => t.mdlTry).length, drawn: L.filter(t => t.art && t.art.mdl).length}; }); if (st.scan && st.scan.ok && st.models && st.tried >= st.models) break; }
  say('models in the block', st);
  if (HALL) await run('walkIn', {height: h});
  let it = null;
  if (HALL) for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2500); it = await pg.evaluate(() => { try { const R = room && room.rooms && room.rooms[1]; if (!R || !R.ready) return null; const L = R.plan.items.filter(x => x.t && x.t.mdl && !x.gone); return L.length ? L.map(x => ({n: x.t.idx, art: !!(x.t.art && x.t.art.mdl)})) : {none: R.plan.items.length}; } catch (e) { return {err: String(e)}; } }); if (it && (it.length || it.none)) break; }
  say('hall boxes with a model', it && it.length);
  const tab = () => pg.evaluate(() => { const m = $cp._mdl, t = sel; return {holding: !!(room && room.held), guard: t && t.art && window.FamilyGuard ? FamilyGuard.known(t.art) : null, inside: t ? t.mdlIn || null : null, player: m ? {how: m.how, drawn: !!m.drawn, turned: m.spun == null ? null : +m.spun.toFixed(3), onTablet: m.cv.isConnected, size: m.cv.width} : null, own: (() => { const c = $cp.querySelector('canvas'); return c && c._mm ? {how: c._mm.how, drawn: !!c._mm.drawn, turned: c._mm.spun == null ? null : +c._mm.spun.toFixed(3)} : c && !m ? 'canvas, not started' : null; })(), picture: !!$cp.querySelector('img.pa'), frame: !!$cp.querySelector('iframe'), words: ($cp.textContent || '').trim().slice(0, 160)}; });
  if (it && it.length && STEPS.includes('tablet')) for (const k of [11, 20]) {
    const n = it[k].n; await run('hold', {n});
    const seen = [Object.assign({at: 0}, await tab())]; for (let i = 0; i < 6; i++) { await pg.waitForTimeout(2500); seen.push(Object.assign({at: (i + 1) * 2.5}, await tab())); }
    await rate('tablet, parcel ' + n, 8);
    say('tablet, parcel ' + n, seen.map(s => ({at: s.at, guard: s.guard, inside: s.inside, player: s.player, own: s.own, picture: s.picture, frame: s.frame}))); say('tablet words', seen[seen.length - 1].words);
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

  const models = () => pg.evaluate(() => cur.txs.filter(t => t.mdl).map(t => t.idx));
  const drawnAll = async () => { let st = null; for (let i = 0; i < 120; i++) { await pg.waitForTimeout(3000); st = await pg.evaluate(() => { const L = cur && cur.txs ? cur.txs.filter(t => t.mdl) : []; return {block: cur && cur.height, ok: !!(cur && cur.scan && cur.scan.ok), models: L.length, tried: L.filter(t => t.mdlTry).length, drawn: L.filter(t => t.art && t.art.mdl).length}; }); if (st.ok && st.models && st.tried >= st.models) break; } return st; };
  const watch = async (label, n, secs) => { const seen = [Object.assign({at: 0}, await tab())]; for (let i = 0; i < secs / 2.5; i++) { await pg.waitForTimeout(2500); seen.push(Object.assign({at: (i + 1) * 2.5}, await tab())); } say(label + ', parcel ' + n, seen.map(s => ({at: s.at, guard: s.guard, inside: s.inside, player: s.player, own: s.own, picture: s.picture, frame: s.frame})).filter((v, i, L) => !i || i === L.length - 1 || JSON.stringify(Object.assign({}, v, {at: 0, player: v.player && Object.assign({}, v.player, {turned: 0}), own: v.own && v.own.how ? Object.assign({}, v.own, {turned: 0}) : v.own})) !== JSON.stringify(Object.assign({}, L[i - 1], {at: 0, player: L[i - 1].player && Object.assign({}, L[i - 1].player, {turned: 0}), own: L[i - 1].own && L[i - 1].own.how ? Object.assign({}, L[i - 1].own, {turned: 0}) : L[i - 1].own})))); return seen[seen.length - 1]; };
  if (STEPS.includes('tally')) {   // the pictures inside each of the 26 models: how the check answers (a model turns by itself only when it says ok)
    const T = await pg.evaluate(async () => { const L = cur.txs.filter(t => t.mdl), out = []; for (const t of L) { mdlInside(t); const v = await Promise.race([t.mdlInP, new Promise(r => setTimeout(() => r('late'), 60000))]); out.push([t.idx, v, window.FamilyGuard ? FamilyGuard.known(t.art) : null]); } return out; });
    const c = {}; for (const [, v] of T) c[v] = (c[v] || 0) + 1; say('pictures inside the 26 models', c); say('not ok inside (parcel, inside, its box picture)', T.filter(x => x[1] !== 'ok'));
  }
  if (STEPS.includes('family')) {   // Family mode, as a person turns it on with the shield button: nothing of a model is played
    await pg.evaluate(() => FamilyGuard.setStrict(true)); await pg.waitForTimeout(1500);
    const n = it[11].n; await run('hold', {n}); await watch('FAMILY MODE tablet', n, 7.5); await run('putBack', {}); await pg.waitForTimeout(1200);
    await run('blockFeed', {open: true, block: h, shelf: '3D models'}); await pg.waitForTimeout(6000);
    say('FAMILY MODE feed card', await pg.evaluate(() => [...document.querySelectorAll('.fdm')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3 && r.left < innerWidth * .7 && r.right > innerWidth * .3; }).map(m => { const cv = m.querySelector('canvas'); let ink = 0; if (cv && cv.width > 8) { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) ink++; } return {cls: m.className, drawnDots: ink, frame: !!m.querySelector('iframe'), words: (m.parentNode.textContent || '').trim().slice(0, 160)}; })));
    await run('blockFeed', {open: false}); await pg.evaluate(() => FamilyGuard.setStrict(false)); await pg.waitForTimeout(1500);
  }
  if (STEPS.includes('byid')) {   // a model the page knows only by its inscription (as a big one is): the same real model, handed over by this test in ordinals.com's place, and one whose file is cut short (the player cannot show it: ordinals.com's viewer)
    await pg.goto('about:blank'); await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
    for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
    await run('block', {height: h}); say('models again', await drawnAll());
    const two = await pg.evaluate(() => { const L = cur.txs.filter(t => t.mdl), pick = k => { const t = L[k], u = t.mdl; let b = ''; for (let i = 0; i < u.length; i += 32768) b += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); const id = t.id + 'i0'; t.mdl = null; t.art = null; t._k = null; t.mdlTry = 1; return {n: t.idx, id, b64: btoa(b)}; }; return [pick(11), pick(4)]; });
    const good = Buffer.from(two[0].b64, 'base64'), bad = Buffer.from(two[1].b64, 'base64').subarray(0, 600), files = {[two[0].id]: good, [two[1].id]: bad}; let asked = [];
    await cx.route(u => Object.keys(files).some(id => u.pathname.endsWith('/content/' + id) || u.pathname.endsWith('/r/inscription/' + id)), route => {
      const rq = route.request(), u = new URL(rq.url()), id = Object.keys(files).find(k => u.pathname.endsWith(k)), body = files[id], H = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*'}; asked.push(rq.method() + ' ' + u.host + u.pathname.replace(id, id.slice(0, 6)));
      if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H});
      if (u.pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H), body: JSON.stringify({id, number: 1, content_type: 'model/gltf-binary', content_length: body.length, height: h})});
      return route.fulfill({status: 200, headers: Object.assign({'content-type': 'model/gltf-binary', 'content-length': String(body.length)}, H), body: rq.method() === 'HEAD' ? '' : body});
    });
    await run('walkIn', {height: h}); await pg.waitForTimeout(9000);
    for (const [k, label] of [[0, 'BY INSCRIPTION (good file)'], [1, 'BY INSCRIPTION (file cut short)']]) {
      const n = two[k].n; const r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2000); await run('hold', {n}); }
      await watch(label + ' tablet', n, 15); if (!k) await shot('byid-tablet', "$cp.querySelector('canvas')");
      await run('viewBig', {}); await pg.waitForTimeout(7000);
      say(label + ' VIEW BIG', await pg.evaluate(() => { const it = vw && vw.items[vw.i], m = it && it.mm; return {open: !!vw, pages: vw ? vw.items.map(x => x.k) : null, what: (document.getElementById('vwn') || {}).textContent || '', player: m ? {how: m.how, drawn: !!m.drawn, turned: m.spun == null ? null : +(+m.spun).toFixed(3), on: m.cv.isConnected} : null, frame: !!document.querySelector('#vwc iframe')}; }));
      if (!k) { await shot('byid-big', "vw && vw.items[vw.i].mm && vw.items[vw.i].mm.cv"); await run('turnBig', {right: 120, up: 0}); await pg.waitForTimeout(2500); await shot('byid-big-turned', "vw && vw.items[vw.i].mm && vw.items[vw.i].mm.cv"); }
      await run('closeBig', {}); await pg.waitForTimeout(800); await run('putBack', {}); await pg.waitForTimeout(1500);
    }
    const card = () => pg.evaluate(() => [...document.querySelectorAll('.fdm')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3 && r.left < innerWidth * .7 && r.right > innerWidth * .3; }).map(m => { const cv = m.querySelector('canvas'); let sum = 0; if (cv && cv.width > 8) { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 0; i < d.length; i += 97) sum = (sum * 31 + d[i]) >>> 0; } return m.className.replace('fdm ', '') + (cv ? ' canvas #' + sum : '') + (m.querySelector('iframe') ? ' FRAME ' + m.querySelector('iframe').src.slice(0, 60) : ''); }));
    for (const [k, label] of [[0, 'good file'], [1, 'file cut short']]) {
      await run('blockFeed', {open: true, block: h, find: two[k].id}); const seen = []; for (let i = 0; i < 5; i++) { await pg.waitForTimeout(3000); seen.push((await card()).join(' | ')); }
      say('BY INSCRIPTION feed (' + label + ')', seen); say('feed says', await pg.evaluate(async () => { try { const v = await window.agent.blockFeed({}); return v && v.card && v.card.shows; } catch (e) { return String(e); } }));
      if (!k) await shot('byid-feed', "[...document.querySelectorAll('.fdm.md')].filter(m => { const r = m.getBoundingClientRect(); return r.width > 40 && r.top < innerHeight * .7 && r.bottom > innerHeight * .3; }).map(m => m.querySelector('canvas'))[0]");
    }
    await run('blockFeed', {open: false}); say('asked of ordinals.com for these two (answered by this test)', [...new Set(asked)]);
    await cx.unroute(u => true).catch(() => {});
  }
  if (STEPS.includes('mover')) {   // a real model that moves by itself (bitmap22's robot cat, block 969,211): its moves play, and it turns as well
    if (HALL) { await pg.goto('about:blank'); await pg.goto(BASE, {waitUntil: 'domcontentloaded'}); for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; } }
    await pg.evaluate(() => { window.__fr = 0; window.__ms = 0; const f0 = mdlAnimDraw; mdlAnimDraw = function (...a) { const t = performance.now(); try { return f0.apply(this, a); } finally { window.__fr++; window.__ms += performance.now() - t; } }; });
    await run('block', {height: 969211}); say('models in 969,211', await drawnAll());
    const ns = await models();
    // what one picture of it costs on this machine, on its own (no hall behind it): its moves posed and drawn, 360 px as on the tablet, and a still model for comparison
    say('page', BASE); say('one picture costs (ms, on this machine)', await pg.evaluate(async () => { const t = cur.txs.find(x => x.mdl), A = await mdlAnim(t.mdl), cv = document.createElement('canvas'); cv.width = cv.height = 360; if (!A || A.big) return {cat: A ? 'too big' : 'not read'};
      const o = {turn: true, round: true, yaw: 0, pitch: 0}, ms = []; for (let i = 0; i < 12; i++) { const t0 = performance.now(); mdlAnimDraw(A, 0, i * .1, cv, o); cv.getContext('2d').getImageData(0, 0, 1, 1); ms.push(performance.now() - t0); await new Promise(r => setTimeout(r, 20)); }
      let pose = 0; for (let i = 0; i < 12; i++) { const t0 = performance.now(); mdlAnimPose(A, 0, i * .1); pose += performance.now() - t0; }
      mdlAnimFree(A); ms.sort((a, b) => a - b); return {triangles: [...A.groups.values()].reduce((n, G) => n + G.n / 3, 0), moves: A.anims.length, middlePicture: Math.round(ms[6]), slowest: Math.round(ms[11]), quickest: Math.round(ms[0]), posingOnly: Math.round(pose / 12)}; }));
    await run('walkIn', {height: 969211}); await pg.waitForTimeout(9000);
    if (ns.length) { const n = ns[0]; const r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2000); await run('hold', {n}); }
      await watch('MOVER tablet', n, 10); await rate('MOVER tablet', 10); say('MOVER tablet words', (await tab()).words); await shot('mover-tablet', "$cp._mdl && $cp._mdl.cv"); await pg.waitForTimeout(3000); await shot('mover-tablet-later', "$cp._mdl && $cp._mdl.cv");
      await run('viewBig', {}); await pg.waitForTimeout(4000); await rate('MOVER VIEW BIG', 8); say('MOVER VIEW BIG', await pg.evaluate(() => { const it = vw && vw.items[vw.i], m = it && it.mm; return {what: (document.getElementById('vwn') || {}).textContent || '', player: m ? {how: m.how, drawn: !!m.drawn, turns: !!m.turn, turned: m.spun == null ? null : +(+m.spun).toFixed(3)} : null}; })); await shot('mover-big', "vw && vw.items[vw.i].mm && vw.items[vw.i].mm.cv");
      await run('closeBig', {}); await run('putBack', {}); }
  }
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
