# One-off, test only (run 19: the cube in a headset, part 4, the parcel types): real screenshots in the headset emulator (the test browser pretends to
# be a headset; the blocks and parcels are real), branch cube-vr served on 127.0.0.1 with live data, so no visit is counted. Played
# like a person: the art view at block 969,219 (a 3D model inscribed to bitmap22's own wallet), into the cube there, the round
# types button low on the right, 3D MODELS on its panel (the cat's parcel lights up and comes out, then the cat comes to life),
# then the types again and 3D MODELS again to put it back.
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

KBTN = "(() => { const az = .42, el = -.5, d = 1.05, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })()"
CHIP = """(name => { const K = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none'), i = K.findIndex(c => TYPES[c.i].name === name); if (i < 0) return null;
  const rows = Math.ceil(K.length / 2), H = 130 + Math.max(1, rows) * 86 + 24, h = H / 1000 * .9, w = .9, u = ((i % 2 ? 500 : 24) + 230) / 1000, v = (130 + Math.floor(i / 2) * 86 + 36) / H;
  const az = 0, el = -.3, d = 1.25, ce = Math.cos(el), P = [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d], X = [1, 0, 0], n = [0, -Math.sin(el), ce], Y = [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]];
  return [0, 1, 2].map(a => P[a] + X[a] * (u - .5) * w + Y[a] * (.5 - v) * h); })"""
TYPES_STATE = "({pinned: pinK != null ? TYPES[pinK].name : null, solid: inst.length, sel: sel && sel.id, out: ART.info().headsetOut, chips: kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none').map(c => TYPES[c.i].name + ' ' + c.n.textContent)})"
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
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(5000)
        await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(1500); await tapAt(pg, await pg.evaluate(HOME))
        await waitCube(pg, 'CUBE 969219', 180)
        await pg.evaluate(SCREEN_OFF); await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(1500)
        await tapAt(pg, await pg.evaluate(KBTN)); await pg.wait_for_timeout(2500)
        print('TYPES', json.dumps(await step('t', pg.evaluate(TYPES_STATE))), flush=True)
        await shot(pg, 'p1-vr-types-panel')
        ch = await step('chip', pg.evaluate(CHIP + "('3D models')")); print('CHIP AT', json.dumps(ch), flush=True)
        if ch: await tapAt(pg, ch)
        await pg.wait_for_timeout(500); print('LIT', json.dumps(await step('t', pg.evaluate(TYPES_STATE))), flush=True)
        for k in range(40):
            await pg.wait_for_timeout(3000); o = await step('state', pg.evaluate(STATE))
            if o and o['out'] and o['out']['kind'] == 'model': break
        print('OUT', json.dumps(await step('state', pg.evaluate(STATE))), flush=True)
        await pg.evaluate('X.turn(-0.2, -0.12)'); await pg.wait_for_timeout(3000); await shot(pg, 'p2-vr-cat-out-from-types')
        await pg.evaluate('X.turn(0.05, -0.05)'); await pg.wait_for_timeout(2000); await shot(pg, 'p3-vr-cat-facts-and-lit-cube')
        await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(800); await tapAt(pg, await pg.evaluate(KBTN)); await pg.wait_for_timeout(1500)
        ch = await step('chip', pg.evaluate(CHIP + "('3D models')"))
        if ch: await tapAt(pg, ch)
        await pg.wait_for_timeout(2500); print('PUT BACK', json.dumps(await step('t', pg.evaluate(TYPES_STATE))), flush=True)
        await tapAt(pg, await pg.evaluate(KBTN)); await pg.wait_for_timeout(800)
        await pg.evaluate('X.turn(0, -0.1)'); await pg.wait_for_timeout(2500); await shot(pg, 'p4-vr-cube-back-to-normal')
        await c.close(); await b.close()
asyncio.run(main())
