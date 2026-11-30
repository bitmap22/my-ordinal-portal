# One-off, test only (run 11: the cube in a headset): real screenshots in the headset emulator (the test browser pretends to be
# a headset; the blocks, parcels and art are real), branch cube-vr served on 127.0.0.1 with live data, so no visit is counted.
# Played like a person: into VR from the art view, tap the house button, the hall's cube in front of you, tap a parcel for its
# facts, pull to turn the cube, the house button back to the art, and leave VR in the cube.
# (The emulator draws onto the page's own canvases, so in the cube the page's screen buttons are put aside for the pictures:
# a headset never shows them.)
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
HOME = "(() => { const az = (ART.info().anch || 0) - .42, el = -.5, d = 1.05, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })()"
STATE = "({art: ART.info().block, cube: cur && cur.height, parcels: inst.length, picked: sel ? (sel.id || sel.n || 'yes') : null, card: (document.getElementById('cn') || {}).textContent || '', err: window.__bcFrameErr ? String(window.__bcFrameErr) : null})"
SCREEN_OFF = "for (const e of document.body.children) if (e.id !== 'c' && e.tagName !== 'SCRIPT') { e.dataset.vis = e.style.visibility; e.style.visibility = 'hidden'; }"
SCREEN_ON = "for (const e of document.body.children) if (e.dataset.vis !== undefined) { e.style.visibility = e.dataset.vis; delete e.dataset.vis; }"
FIND = """(() => { const o = [.2, 1.3, -.2]; let best = null;
  for (let el = -.05; el > -.75; el -= .025) for (let az = 0; az < .6; az += .025) for (const s of [1, -1]) { const a = az * s, d = [Math.sin(a) * Math.cos(el), Math.sin(el), -Math.cos(a) * Math.cos(el)];
    const t = CUBEVR.pickRoom(o, d); if (t) return {d, a, el}; }
  return null; })()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        for k in range(50):
            await pg.wait_for_timeout(3000)
            try:
                i = await pg.evaluate('ART.info()')
                if i.get('placed') and i.get('reading') is None: break
            except Exception: pass
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(4000)
        await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(2500); await shot(pg, 'e1-vr-art-house-button')
        h = await pg.evaluate(HOME); await pg.evaluate(f'X.aimAt({json.dumps(h)}); X.tap()')
        for k in range(60):
            await pg.wait_for_timeout(3000)
            s = await step('state', pg.evaluate(STATE))
            if s and s['cube'] == s['art'] and s['parcels'] > 0 and k > 3: break
        print('CUBE', json.dumps(await step('state', pg.evaluate(STATE))), flush=True)
        await pg.evaluate(SCREEN_OFF); await pg.evaluate('X.turn(0, -0.15)'); await pg.wait_for_timeout(2500); await shot(pg, 'e2-vr-cube-real-block')
        f = await step('find', pg.evaluate(FIND)); print('AIM', json.dumps(f), flush=True)
        if f:
            await pg.evaluate(f"X.aimDir({json.dumps(f['d'])}); X.tap()"); await pg.wait_for_timeout(3500)
            print('PICKED', json.dumps(await step('state', pg.evaluate(STATE))), flush=True)
            await pg.evaluate(f"X.turn({f['a'] + .2}, {max(-.45, f['el'] * .6)})"); await pg.wait_for_timeout(2500); await shot(pg, 'e3-vr-parcel-facts')
        await pg.evaluate("X.turn(0, -0.15); X.aimDir([0, .3, -1]); X.down()")
        for k in range(1, 14): await pg.evaluate(f'X.aimDir([{math.sin(k * .06)}, .3, {-math.cos(k * .06)}])'); await pg.wait_for_timeout(70)
        await pg.evaluate('X.up()'); await pg.wait_for_timeout(2000); await shot(pg, 'e4-vr-cube-pulled-round')
        await pg.evaluate(SCREEN_ON); await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(800)
        h = await pg.evaluate(HOME); await pg.evaluate(f'X.aimAt({json.dumps(h)}); X.tap()'); await pg.wait_for_timeout(3000)
        await pg.evaluate('X.turn(0, 0.1)'); await pg.wait_for_timeout(2500); await shot(pg, 'e5-vr-back-to-art')
        await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(800)
        h = await pg.evaluate(HOME); await pg.evaluate(f'X.aimAt({json.dumps(h)}); X.tap()'); await pg.wait_for_timeout(4000)
        if f: await pg.evaluate(f"X.aimDir({json.dumps(f['d'])}); X.tap()"); await pg.wait_for_timeout(3000)
        await pg.evaluate('X.end()'); await pg.wait_for_timeout(4000)
        print('LEFT', json.dumps(await step('state', pg.evaluate(STATE))), 'art open', await pg.evaluate('ART.on()'), flush=True)
        await shot(pg, 'e6-left-vr-cube-on-screen')
        await c.close(); await b.close()
asyncio.run(main())
