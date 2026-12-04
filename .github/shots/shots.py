# One-off, test only (4 Dec: how long the house button takes to bring the cube after six minutes in the art view, with a CPU profile): real screenshots in the headset emulator (the test browser pretends to
# be a headset; the blocks and parcels are real), branch cube-vr served on 127.0.0.1 with live data, so no visit is counted. Played
# like a person: the art view at block 969,219 (its console), the house button to the cube; the room: the block row, the fee weather,
# the boards left and right, the console; 3D MODELS on the console (the cat comes out, then comes to life, its facts beside it); the
# cube's own block on the row (the keypad); then out of VR (the card on screen).
# (The emulator draws onto the page's own canvases, so in the headset the page's screen buttons are put aside for the pictures.)
import asyncio, os, json, math, mimetypes
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright
SITE = 'site'; BASE = 'http://127.0.0.1:8765/'; OUT = 'out'; os.makedirs(OUT, exist_ok=True)
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
FAKE = open('.github/shots/fakexr.js').read()
async def route(r):
    u = urlparse(r.request.url); h = u.hostname or ''
    try:
        if 'goatcounter' in h: return await r.abort()
        if h in ('ordportal.com', 'www.ordportal.com', 'bitmap22.github.io'):
            p = unquote(u.path); p = p[len('/my-ordinal-portal'):] if p.startswith('/my-ordinal-portal') else p
            f = os.path.join(SITE, p.lstrip('/') or 'index.html')
            if os.path.isfile(f): return await r.fulfill(path=f, content_type=mimetypes.guess_type(f)[0] or 'application/octet-stream', headers={'access-control-allow-origin': '*'})
            return await r.fulfill(status=404, body='')
        return await r.continue_()
    except Exception: pass
async def shot(pg, name):
    try: await pg.screenshot(path=f'{OUT}/{name}.jpg', type='jpeg', quality=86, timeout=120000); print('SHOT', name, flush=True)
    except Exception as e: print('NOSHOT', name, e, flush=True)
async def step(label, coro):
    try: return await coro
    except Exception as e: print('FAIL', label, str(e)[:200], flush=True)
HOME = "(() => { const az = -.42, el = -.5, d = 1.05, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })()"
STATE = "({art: ART.info().block, cube: cur && cur.height, mode, want, parcels: inst.length, picked: sel ? sel.id : null, card: (document.getElementById('cn') || {}).textContent || '', cardOn: document.body.classList.contains('cardon'), out: ART.info().headsetOut, view: ART.info().headsetView, err: window.__bcFrameErr ? String(window.__bcFrameErr) : null})"
SCREEN_OFF = "for (const e of document.body.children) if (e.id !== 'c' && e.tagName !== 'SCRIPT') { e.dataset.vis = e.style.visibility; e.style.visibility = 'hidden'; }"
SCREEN_ON = "for (const e of document.body.children) if (e.dataset.vis !== undefined) { e.style.visibility = e.dataset.vis; delete e.dataset.vis; }"
FIND = """(id => { const o = [.2, 1.3, -.2];
  for (let el = -.02; el > -.8; el -= .012) for (let az = 0; az < .75; az += .012) for (const s of [1, -1]) { const a = az * s, d = [Math.sin(a) * Math.cos(el), Math.sin(el), -Math.cos(a) * Math.cos(el)];
    const t = CUBEVR.pickRoom(o, d); if (t && t.id === id) return {d, a, el, id: t.id}; }
  return null; })"""
ROW = "(u => { const az = CUBEVR.facing([0, 1.6, 0]) + u * .165, el = .2, d = 2.4, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })"
KEY = """(k => { const KEYS = ['1','2','3','4','5','6','7','8','9','←','0','GO'], i = KEYS.indexOf(k), u = (140 + (i % 3) * 210) / 700, v = (230 + Math.floor(i / 3) * 160) / 820;
  const az = 0, el = -.35, dist = 1.3, w = .7, h = .82, ce = Math.cos(el), P = [Math.sin(az) * ce * dist, 1.6 + Math.sin(el) * dist, -Math.cos(az) * ce * dist], X = [Math.cos(az), 0, Math.sin(az)], n = [-Math.sin(az) * ce, -Math.sin(el), Math.cos(az) * ce], Y = [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]];
  return [0, 1, 2].map(a => P[a] + X[a] * (u - .5) * w + Y[a] * (.5 - v) * h); })"""
async def waitCube(pg, label, secs=150):
    for k in range(secs // 3):
        await pg.wait_for_timeout(3000)
        s = await step('state', pg.evaluate(STATE))
        if s and s['parcels'] > 0 and k > 2 and s['cube'] == (s['want'] if s['mode'] == 'block' else s['cube']) and await pg.evaluate('!!(cur && cur.scan && cur.scan.ok)'): break   # (the block's own bytes read: what each parcel holds is known)
    s = await step('state', pg.evaluate(STATE)); print(label, json.dumps(s), flush=True); return s
async def tapAt(pg, p): await pg.evaluate(f'X.aimAt({json.dumps(p)}); X.tap()')
# TEST ONLY helpers: where the headset's console and house button are (as the page places them), for the emulator's taps
PANEL = """const panelAt = (az, el, d, w, h) => { const C = [0, 1.6, 0], ce = Math.cos(el), P = [C[0] + Math.sin(az) * ce * d, C[1] + Math.sin(el) * d, C[2] - Math.cos(az) * ce * d], X = [Math.cos(az), 0, Math.sin(az)], n = [-Math.sin(az) * ce, -Math.sin(el), Math.cos(az) * ce], Y = [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]]; return {P, X, Y, w, h}; };
  const at = (p, u, v) => [0, 1, 2].map(a => p.P[a] + p.X[a] * (u - .5) * p.w + p.Y[a] * (.5 - v) * p.h);"""
HOMEAT = """(() => { """ + PANEL + """
  const cube = ART.info().headsetView === 'cube';
  if (!cube) { const H = 460, p = panelAt(0, -.7, .9, .56, H / 900 * .56); return at(p, .5, 336 / H); }
  const K = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none').length, rows = Math.max(1, Math.ceil(K / 6)), H = 150 + rows * 120 + 126 + 26, p = panelAt(CUBEVR.facing([0, 1.6, 0]), Math.max(-1.15, Math.min(-.45, CUBEVR.baseEl([0, 1.6, 0]) - .04) - Math.atan(H / 2000 * 1.3 / 2 / .9)), .9, 1.3, H / 2000 * 1.3);
  return at(p, .5, (150 + rows * 120 / 2) / H); })()"""
CONAT = """((px, py) => { """ + PANEL + """
  const K = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none').length, rows = Math.max(1, Math.ceil(K / 6)), H = 150 + rows * 120 + 126 + 26, p = panelAt(CUBEVR.facing([0, 1.6, 0]), Math.max(-1.15, Math.min(-.45, CUBEVR.baseEl([0, 1.6, 0]) - .04) - Math.atan(H / 2000 * 1.3 / 2 / .9)), .9, 1.3, H / 2000 * 1.3);
  return at(p, px / 2000, py / H); })"""
CHIPAT = """(name => { const L = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none'), i = L.findIndex(c => TYPES[c.i].name === name); if (i < 0) return null;
  const n = L.length, rows = Math.max(1, Math.ceil(n / 6)), row = Math.floor(i / 6), m = row === rows - 1 ? n - row * 6 : 6, k = i - row * 6, nl = Math.ceil(m / 2), left = k < nl, j = left ? k : k - nl, cnt = left ? nl : m - nl, px = (left ? 40 : 1180) + (3 - cnt) * 263 / 2 + j * 263 + 125, py = 150 + row * 120 + 52; return """ + CONAT + """(px, py); })"""
NAVAT = """(i => { const K = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none').length, rows = Math.max(1, Math.ceil(K / 6)); return """ + CONAT + """(250 + i * 254 + 115, 150 + rows * 120 + 16 + 50); })"""
ARTNUM = """(() => { """ + PANEL + """ const H = 460, p = panelAt(0, -.7, .9, .56, H / 900 * .56); return at(p, .5, 120 / H); })()"""
ROWAT = """(u => { const az = CUBEVR.facing([0, 1.6, 0]) + u * .165, el = .26, d = 2.4, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })"""
KEYAT = """(k => { """ + PANEL + """ const KEYS = ['1','2','3','4','5','6','7','8','9','←','0','GO','LIVE'], i = KEYS.indexOf(k), cube = ART.info().headsetView === 'cube', H = cube ? 980 : 820, p = panelAt(cube ? CUBEVR.facing([0, 1.6, 0]) : 0, -.02, 1.15, .62, .73 * H / 820);
  return k === 'LIVE' ? at(p, .5, 870 / H) : at(p, (140 + (i % 3) * 210) / 700, (230 + Math.floor(i / 3) * 160) / H); })"""

FIRSTCHIP = """(() => { const L = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none'); const c = L.find(c => { const m = c.el.textContent.match(/(\\d[\\d,]*)\\s*$/); return m && +m[1].replace(/,/g, '') > 0; }); return {pick: c ? TYPES[c.i].name : null, all: L.map(c => c.el.textContent.replace(/\\s+/g, ' ').trim())}; })()"""
async def outWait(pg, label):
    for k in range(15):
        await pg.wait_for_timeout(2000); o = await step('state', pg.evaluate(STATE))
        if o and o['out']: break
    s = await step('state', pg.evaluate(STATE)); print(label, json.dumps(s), flush=True); return s
async def tab(pg, k):
    await pg.evaluate('X.turn(0, -0.62)'); await pg.wait_for_timeout(1200); await tapAt(pg, await pg.evaluate(CONAT + f'({610 + k * 390}, 71)')); await pg.wait_for_timeout(2500)
async def chip(pg, name=None):
    c = await step('chips', pg.evaluate(FIRSTCHIP)); print('CHIPS', json.dumps(c), flush=True); n = name or (c and c['pick'])
    if not n: return None
    at = await step('chipat', pg.evaluate(CHIPAT + f"('{n}')")); print('CHIP', n, json.dumps(at), flush=True)
    if at: await tapAt(pg, at)
    return n
STRIPAT = """(k => { """ + PANEL + """ const az = CUBEVR.facing([0, 1.6, 0]) + .36, ph = .8, p = panelAt(az, .09 - ph / 2 / 1.5, 1.5, .95, ph); return at(p, k ? 950 / 1024 : 74 / 1024, 52 / 1024 * .95 / ph); })"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'block-cube.html#art=969219', wait_until='domcontentloaded', timeout=120000))
        for k in range(50):
            await pg.wait_for_timeout(3000)
            try:
                i = await pg.evaluate('ART.info()')
                if i.get('placed') and i.get('reading') is None: break
            except Exception: pass
        cdp = await c.new_cdp_session(pg)
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(5000)
        import time
        T0 = time.time(); el = lambda: round(time.time() - T0, 1)
        async def ev(js, secs=1500):
            t = time.time(); r = await asyncio.wait_for(pg.evaluate(js), secs); d = time.time() - t
            if d > 3: print('SLOW CALL', round(d, 1), 's', js[:70], flush=True)
            return r
        # six minutes in the art view, as the play-through had: looking round, pulling the stream along, picking pieces
        for rnd in range(6):
            for yaw in [0, -1.57, 1.57, 3.14, 0]: await ev(f'X.turn({yaw}, 0)'); await pg.wait_for_timeout(2500)
            await ev('X.aimAt([-1.2, 1.9, -3])'); await ev('X.down()'); await pg.wait_for_timeout(200)
            for k in range(1, 9): await ev(f'X.aimAt([{-1.2 + k * .3}, 1.9, -3])'); await pg.wait_for_timeout(120)
            await ev('X.up()'); await pg.wait_for_timeout(4000)
            await ev('X.aimAt([0, 1.75, -3]); X.tap()'); await pg.wait_for_timeout(2500); await ev('X.aimAt([0, 1.75, -3]); X.tap()'); await pg.wait_for_timeout(1500)
            print('ART', el(), json.dumps(await ev("(i => ({block: i.block, pieces: (i.placed || []).length, reading: i.reading}))(ART.info())")), flush=True)
        # the console brought back in front (look left, then right, then down), then the house button
        await ev('X.turn(-0.7, 0)'); await pg.wait_for_timeout(700); await ev('X.turn(0.7, 0)'); await pg.wait_for_timeout(700); await ev('X.turn(0, -0.6)'); await pg.wait_for_timeout(900)
        await shot(pg, 'd1-before-house')
        await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', {'interval': 2000}); await cdp.send('Profiler.start')
        t1 = time.time(); await ev(f'X.aimAt({json.dumps(await ev(HOMEAT))}); X.tap()')
        ok = False
        for k in range(400):
            await pg.wait_for_timeout(2000)
            s = await ev("({view: ART.info().headsetView, art: ART.info().block, cube: cur && cur.height, mode, ok: !!(cur && cur.scan && cur.scan.ok), parcels: inst.length, loading: typeof loading === 'undefined' ? null : loading})")
            if k % 5 == 0 or s.get('ok'): print('SWAP', round(time.time() - t1, 1), json.dumps(s), flush=True)
            if s.get('view') == 'cube' and s.get('ok') and s.get('cube') == s.get('art'): ok = True; break
            if time.time() - t1 > 900: break
        print('SWAP DONE', ok, round(time.time() - t1, 1), 's', flush=True)
        prof = (await cdp.send('Profiler.stop'))['profile']; hits = {}
        tot = sum(n.get('hitCount', 0) for n in prof['nodes'])
        for n in prof['nodes']:
            f = n['callFrame']; key = (f.get('functionName') or '(anon)') + ':' + str(f.get('lineNumber', 0) + 1); hits[key] = hits.get(key, 0) + n.get('hitCount', 0)
        print('PROFILE total samples', tot, flush=True)
        for kx, v in sorted(hits.items(), key=lambda q: -q[1])[:22]: print('PROF', v, round(100 * v / max(1, tot), 1), '%', kx, flush=True)
        await ev(SCREEN_OFF); await pg.wait_for_timeout(1500); await ev('X.turn(0, -0.12)'); await pg.wait_for_timeout(2500); await shot(pg, 'd2-cube-room')
        await c.close(); await b.close()
asyncio.run(main())
