# One-off, test only (4 Dec, final: the headset polish played through on branch vr-polish: pointer ring, lit buttons, the picked piece coming out, the opening sign, AR): real screenshots in the headset emulator (the test browser pretends to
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
Q = "X.fov(30 * Math.PI / 180, 640 / 720)"
async def artReady(pg, url):
    await step('load', pg.goto(BASE + url, wait_until='domcontentloaded', timeout=120000))
    for k in range(50):
        await pg.wait_for_timeout(3000)
        try:
            i = await pg.evaluate('ART.info()')
            if i.get('placed') and i.get('reading') is None: break
        except Exception: pass
async def look(pg, yaw, pitch, name, wait=2200):
    await pg.evaluate(f'X.turn({yaw}, {pitch})'); await pg.wait_for_timeout(wait); await shot(pg, name)
async def near(pg, yaw, pitch, name):
    await pg.evaluate(Q); await look(pg, yaw, pitch, name, 2800); await pg.evaluate('X.fov(1.6)')
async def aim(pg, js): await pg.evaluate(f"X.aimAt({json.dumps(await pg.evaluate(js))})"); await pg.wait_for_timeout(700)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await artReady(pg, 'block-cube.html#art=969219')
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(6000)
        await look(pg, 0, 0, 'a01-art-front')
        xx = 0
        for xx in [0, -.5, .5, -1, 1]:
            await pg.evaluate(f'X.aimAt([{xx}, 1.7, -3]); X.tap()'); await pg.wait_for_timeout(300)
            if await pg.evaluate('!!ART.info().picked'): break
        az = math.atan2(xx, 3); await shot(pg, 'a02-piece-coming-out'); await pg.wait_for_timeout(1500)
        print('ART PICKED', json.dumps(await step('a', pg.evaluate('ART.info().picked && ART.info().picked.rows'))), flush=True)
        await look(pg, az, 0, 'a03-piece-out-facts-beside'); await near(pg, az - .2, 0, 'a04-piece-out-near'); await near(pg, az + .3, 0, 'a05-facts-near')
        await pg.evaluate('X.turn(0, 0)'); await pg.evaluate(f'X.aimAt([{xx}, 1.7, -3]); X.tap()'); await pg.wait_for_timeout(1500)
        print('PUT BACK', json.dumps(await step('a', pg.evaluate('!ART.info().picked'))), flush=True)
        # look round, then down for the console: it comes round to the front
        await pg.evaluate('X.turn(1.57, 0)'); await pg.wait_for_timeout(1200); await pg.evaluate('X.turn(3.0, 0)'); await pg.wait_for_timeout(1200); await pg.evaluate('X.turn(0, -0.6)'); await pg.wait_for_timeout(400); await shot(pg, 'a06-console-coming-round'); await pg.wait_for_timeout(1800)
        await aim(pg, ARTNUM); await shot(pg, 'a07-console-in-front-number-lit')
        await pg.evaluate('X.tap()'); await pg.wait_for_timeout(1500); await pg.evaluate('X.turn(0, -0.1)'); await pg.wait_for_timeout(600)
        await aim(pg, KEYAT + "('5')"); await shot(pg, 'a08-keypad-key-lit')
        await aim(pg, KEYAT + "('GO')"); await pg.evaluate('X.tap()'); await pg.wait_for_timeout(1200)
        await pg.evaluate('X.turn(0, -0.6)'); await pg.wait_for_timeout(1500); await aim(pg, HOMEAT); await shot(pg, 'a09-house-lit')
        # ---- the cube's room
        await pg.evaluate('X.tap()'); await pg.wait_for_timeout(400); await pg.evaluate(SCREEN_OFF); await pg.evaluate('X.turn(0, -0.1)'); await pg.wait_for_timeout(1500); await shot(pg, 'c01-opening-sign')
        await waitCube(pg, 'CUBE', 180); await pg.wait_for_timeout(6000)
        await look(pg, 0, -0.12, 'c02-room-front')
        await pg.evaluate('X.turn(0, -0.85)'); await pg.wait_for_timeout(900); await aim(pg, CHIPAT + "('images')"); await shot(pg, 'c03-type-lit'); await pg.evaluate(Q); await pg.evaluate('X.turn(-0.3, -0.95)'); await pg.wait_for_timeout(2500); await shot(pg, 'c04-type-lit-near'); await pg.evaluate('X.fov(1.6)'); await pg.evaluate('X.turn(0, -0.85)'); await pg.wait_for_timeout(600)
        await pg.evaluate('X.tap()'); await outWait(pg, 'OUT image'); await pg.wait_for_timeout(4000); await pg.evaluate('X.turn(0, -0.12)'); await pg.wait_for_timeout(1200)
        await aim(pg, STRIPAT + '(1)'); await shot(pg, 'c05-out-arrow-lit')
        await pg.evaluate('X.turn(0, -0.85)'); await pg.wait_for_timeout(900); await aim(pg, NAVAT + '(4)'); await shot(pg, 'c06-eye-lit')
        await aim(pg, CONAT + '(1000, 71)'); await shot(pg, 'c07-tab-lit')
        await aim(pg, HOMEAT); await shot(pg, 'c08-house-lit')
        await pg.evaluate('X.turn(0, 0.25)'); await pg.wait_for_timeout(900); await aim(pg, ROWAT + '(1)'); await shot(pg, 'c09-row-tile-lit')
        await pg.evaluate('X.tap()'); await pg.wait_for_timeout(600); await pg.evaluate('X.turn(0, -0.1)'); await pg.wait_for_timeout(1200); await shot(pg, 'c10-opening-next-block'); await waitCube(pg, 'CUBE ROW TAP', 120)
        await pg.evaluate('X.turn(0, 0.2)'); await pg.wait_for_timeout(900); await aim(pg, ROWAT + '(0)'); await pg.evaluate('X.tap()'); await pg.wait_for_timeout(1500); await pg.evaluate('X.turn(0, -0.05)'); await pg.wait_for_timeout(600); await aim(pg, KEYAT + "('LIVE')"); await shot(pg, 'c11-keypad-live-lit')
        await pg.evaluate('X.tap()'); await pg.wait_for_timeout(10000); await look(pg, 1.12, 0, 'c12-live-right-board')
        await pg.evaluate('X.aimAt([2.2, 1.5, -1.2])'); await pg.wait_for_timeout(900); await shot(pg, 'c13-ring-on-the-board')
        await pg.evaluate(SCREEN_ON); await pg.evaluate('X.end()'); await pg.wait_for_timeout(3000); await shot(pg, 'c14-headset-off')
        await c.close()
        # ---- AR: the cube's room in your own room (TEST ONLY: a grey stands in for the real room seen through the headset)
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR AR', str(e)[:300], flush=True))
        await artReady(pg, 'block-cube.html#art=969219')
        await step('ar', pg.evaluate("(() => { const B = [...document.querySelectorAll('#arv button')]; (B.find(e => /AR/.test(e.textContent)) || B[B.length - 1]).click(); })()")); await pg.wait_for_timeout(6000)
        print('AR INFO', json.dumps(await step('i', pg.evaluate("(i => ({headset: i.headset, view: i.headsetView}))(ART.info())"))), flush=True)
        await shot(pg, 'r01-ar-art-view')
        await pg.evaluate('X.turn(0, -0.6)'); await pg.wait_for_timeout(1500); await tapAt(pg, await pg.evaluate(HOMEAT)); await pg.wait_for_timeout(400); await pg.evaluate("document.documentElement.style.background = document.body.style.background = '#6b7a86'"); await pg.evaluate(SCREEN_OFF)
        await waitCube(pg, 'AR CUBE', 180); await pg.wait_for_timeout(8000)
        await look(pg, 0, -0.12, 'r02-ar-cube-front'); await look(pg, 0, -0.85, 'r03-ar-cube-console')
        await pg.evaluate(SCREEN_ON); await pg.evaluate('X.end()'); await pg.wait_for_timeout(2000)
        await c.close(); await b.close()
asyncio.run(main())
