// A one-off look (work branch only, never on main): the TEST copy of Agent Blockhall in the runner's own Chrome, block 978,903, as a visitor
// uses it: do STL and OBJ models turn on the tablet and in VIEW BIG, and does a model's second page in VIEW BIG turn too (not ordinals.com's
// rocking viewer)? The STL and OBJ files are made up for this test (tower.stl, gem.obj); the glTF files are the block's own. Requests for
// these files are answered by this test (ordinals.com asks GitHub's machines to slow down). Removed before merging.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), path = require('path');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html', ROOT = path.join(__dirname, '..', '..'), TYPES = {'.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'};
const TOWER = fs.readFileSync(path.join(__dirname, 'tower.stl')), GEM = fs.readFileSync(path.join(__dirname, 'gem.obj'));
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 900, height: 560}});
  await cx.route('https://ordportal.com/vendor/**', route => { const p = route.request().url().split('ordportal.com/')[1].split('?')[0], f = path.join(ROOT, p); if (fs.existsSync(f)) route.fulfill({status: 200, body: fs.readFileSync(f), headers: {'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'access-control-allow-origin': '*'}}); else route.continue(); });
  const pg = await cx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 1600));
  const shot = async (name, pick) => { const r = await pg.evaluate(p => { try { const cv = (0, eval)(p); if (!cv) return 'none'; const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.fillStyle = '#8a8a8a'; x.fillRect(0, 0, c.width, c.height); x.drawImage(cv, 0, 0); return c.toDataURL('image/jpeg', .7).split(',')[1]; } catch (e) { return 'threw:' + e; } }, pick); console.log(/^(none|threw)/.test(r) ? 'SAY shot-failed ' + JSON.stringify(name + ' ' + r) : 'SHOT ' + name + ' ' + r); };
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 400) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); return r; };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  const h = 978903; await run('block', {height: h});
  let st = null;
  for (let i = 0; i < 120; i++) { await pg.waitForTimeout(3000); st = await pg.evaluate(() => { const L = cur && cur.txs ? cur.txs.filter(t => t.mdl) : []; return {ok: !!(cur && cur.scan && cur.scan.ok), models: L.length, drawn: L.filter(t => t.art && t.art.mdl).length}; }); if (st.ok && st.models && st.drawn >= st.models) break; }
  say('models in the block', st);
  // the four parcels used: two real glTF models (their own bytes, for their second page), one given a made-up STL read "with its block",
  // and two whose files are known only by their inscription: a made-up STL and a made-up OBJ
  const P = await pg.evaluate(async () => {
    const L = cur.txs.filter(t => t.mdl), b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
    const real = [L[11], L[20]].map(t => ({n: t.idx, id: t.id + 'i0', ct: 'model/gltf-binary', b64: b64(t.mdl)}));
    const as = (t, ct, keep) => { if (t.ins && t.ins[0]) t.ins[0].ct = ct; t.ct = ct; t.art = null; t._k = null; t.mdlMv = t.mdlIn = t.mdlInP = t.mdlNo = t.mdlBig = t.stlPic = undefined; if (!keep) { t.mdl = null; t.mdlTry = 1; } else t.mdlTry = 0; return {n: t.idx, id: t.id + 'i0', ct}; };
    return {real, stlBlock: as(L[2], 'model/stl', true), stlIns: as(L[3], 'model/stl'), objIns: as(L[5], 'model/obj')};
  });
  const FILES = {}; for (const r of P.real) FILES[r.id] = {body: Buffer.from(r.b64, 'base64'), ct: r.ct};
  FILES[P.stlBlock.id] = {body: TOWER, ct: 'model/stl'}; FILES[P.stlIns.id] = {body: TOWER, ct: 'model/stl'}; FILES[P.objIns.id] = {body: GEM, ct: 'model/obj'};
  const asked = [];
  await cx.route(u => Object.keys(FILES).some(id => u.pathname.endsWith(id)), route => {
    const rq = route.request(), u = new URL(rq.url()), id = Object.keys(FILES).find(k => u.pathname.endsWith(k)), F = FILES[id], H = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*'}; asked.push(rq.method() + ' ' + u.host + u.pathname.replace(id, id.slice(0, 6)));
    if (rq.method() === 'OPTIONS') return route.fulfill({status: 204, headers: H});
    if (u.pathname.includes('/r/inscription/')) return route.fulfill({status: 200, headers: Object.assign({'content-type': 'application/json'}, H), body: JSON.stringify({id, number: 1, content_type: F.ct, content_length: F.body.length, height: h})});
    return route.fulfill({status: 200, headers: Object.assign({'content-type': F.ct, 'content-length': String(F.body.length)}, H), body: rq.method() === 'HEAD' ? '' : F.body});
  });
  // the made-up STL "read with its block": its box picture drawn by the hall, as for any model read with its block
  await pg.evaluate(async n => { const t = cur.txs.find(x => x.idx === n); t.mdl = new Uint8Array(await (await fetch('/.github/tmp/tower.stl')).arrayBuffer()); await mdlBlock(cur); }, P.stlBlock.n);
  say('made-up STL box picture drawn', await pg.evaluate(n => { const t = cur.txs.find(x => x.idx === n); return !!(t.art && t.art.mdl); }, P.stlBlock.n));
  await run('walkIn', {height: h});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(2500); if (await pg.evaluate(() => { try { const R = room && room.rooms && room.rooms[1]; return !!(R && R.ready); } catch (e) { return false; } })) break; }
  const tab = () => pg.evaluate(() => { const m = $cp._mdl, c = $cp.querySelector('canvas'), o = m || (c && c._mm); return {player: o ? {how: o.how, drawn: !!o.drawn, turned: o.spun == null ? null : +(+o.spun).toFixed(3)} : null, waiting: c && !o ? c.className || 'canvas' : null, still: !!$cp.querySelector('img.pa'), frame: !!$cp.querySelector('iframe'), words: ($cp.textContent || '').trim().slice(0, 100)}; });
  const big = () => pg.evaluate(() => { const it = vw && vw.items[vw.i], m = it && it.mm, c = document.querySelector('#vwc canvas'); return {page: vw ? (vw.i + 1) + ' of ' + vw.items.length : null, what: (document.getElementById('vwn') || {}).textContent || '', player: m ? {how: m.how, drawn: !!m.drawn, turned: m.spun == null ? null : +(+m.spun).toFixed(3)} : null, held: c ? c.className : null, frame: !!document.querySelector('#vwc iframe'), words: ((document.getElementById('vwc') || {}).textContent || '').trim().slice(0, 120)}; });
  const hold = async n => { let r = await run('hold', {n}); if (!r || !r.ok) { await pg.waitForTimeout(2500); r = await run('hold', {n}); } return !!(r && r.ok); };
  const watch = async (label, f, secs) => { const S = []; for (let i = 0; i < secs / 2.5; i++) { await pg.waitForTimeout(2500); S.push(await f()); } say(label, S.filter((v, i, L) => !i || i === L.length - 1 || i === 1)); return S[S.length - 1]; };
  const visit = async (label, n, pages) => {
    if (!(await hold(n))) { say(label + ': could not pick it up', n); return; }
    await watch(label + ': tablet', tab, label.includes('by inscription') ? 25 : 10); await shot(label.replace(/\W+/g, '-') + '-tablet', "$cp._mdl ? $cp._mdl.cv : $cp.querySelector('canvas')");
    await run('viewBig', {}); await pg.waitForTimeout(3000);
    if (label.includes('by inscription')) await pg.evaluate(ct => { const it = vw.items[vw.i]; it.type = ct; vwRender(); }, /OBJ/.test(label) ? 'model/obj' : 'model/stl');   // (the made-up file's own type, as a real STL or OBJ inscription would have: VIEW BIG reads types from the transaction itself)
    for (let p = 0; p < pages; p++) { if (p) { await pg.evaluate(() => document.getElementById('vwx').click()); await pg.waitForTimeout(2500); } await watch(label + ': VIEW BIG', big, 7.5); await shot(label.replace(/\W+/g, '-') + '-big-' + (p + 1), "document.querySelector('#vwc canvas')"); }
    if (label.includes('by inscription')) { const r = await run('turnBig', {right: 90, up: 0}); say(label + ': turnBig', r); }
    await run('closeBig', {}); await pg.waitForTimeout(600); await run('putBack', {}); await pg.waitForTimeout(1500);
  };
  await visit('made-up STL known by inscription (parcel ' + P.stlIns.n + ')', P.stlIns.n, 1);
  await visit('made-up OBJ known by inscription (parcel ' + P.objIns.n + ')', P.objIns.n, 1);
  say('asked for these files (answered by this test)', [...new Set(asked)]);
  say('page errors', errs.slice(0, 6));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
