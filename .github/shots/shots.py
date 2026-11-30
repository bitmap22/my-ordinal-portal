# One-off, test only (run 8): more real screenshots of the LIVE test copy's art view (ordportal.com/test/), real blocks and real art,
# played like a person, as the phone screenshots before; the visit counter is stopped. The floor plate only exists inside a headset,
# so for it the test browser pretends to be one (fakexr.js, a headset emulator): what it draws is the page's own drawing of real art.
import asyncio, os, json
from urllib.parse import urlparse
from playwright.async_api import async_playwright
OUT = 'out'; os.makedirs(OUT, exist_ok=True)
PAGE = 'https://ordportal.com/test/block-cube.html'
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
FAKE = open('.github/shots/fakexr.js').read()
async def route(r):
    h = urlparse(r.request.url).hostname or ''
    try:
        if 'goatcounter' in h: return await r.abort()   # (no visit counted)
        return await r.continue_()
    except Exception: pass
async def shot(pg, name):
    try: await pg.screenshot(path=f'{OUT}/{name}.jpg', type='jpeg', quality=86, timeout=120000); print('SHOT', name, flush=True)
    except Exception as e: print('NOSHOT', name, e, flush=True)
async def step(label, coro):
    try: return await coro
    except Exception as e: print('FAIL', label, str(e)[:200], flush=True)
INFO = "(() => { const i = ART.info(); return {block: i.block, blocks: i.blocks.slice(0, 12), reading: i.reading, said: i.said, headset: i.headset, pieces: i.pieces, ahead: i.ahead && [i.ahead.n, i.ahead.block, i.ahead.type, i.ahead.shown], shown: i.placed.filter(p => p.shown).length, placed: i.placed.length, why: [...new Set(i.placed.map(p => p.why).filter(Boolean))], picked: i.picked && i.picked.rows}; })()"
async def settle(pg, secs):
    for k in range(secs // 3):
        await pg.wait_for_timeout(3000)
        try:
            i = await pg.evaluate(INFO)
            if i['placed'] and 'still being read' not in i['why'] and i['reading'] is None: break
        except Exception: pass
    i = await step('info', pg.evaluate(INFO)); print('INFO', json.dumps(i), flush=True); return i
async def drag(pg, x0, y0, x1, y1):
    await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x1, y1, steps=12); await pg.mouse.up()
async def phone(b, w, h):
    c = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True)); return c, pg
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        # 1. the phone: the newest art, a look round, a piece's facts
        c, pg = await phone(b, 390, 844)
        await step('load', pg.goto(PAGE + '#art', wait_until='domcontentloaded', timeout=120000)); await settle(pg, 120)
        await drag(pg, 300, 420, 60, 420); await settle(pg, 45); await shot(pg, 'a1-phone-newest-looked-right')
        await drag(pg, 300, 420, 40, 420); await drag(pg, 300, 420, 40, 420); await settle(pg, 60); await shot(pg, 'a2-phone-further-back')
        await step('tap', pg.touchscreen.tap(195, 330)); await pg.wait_for_timeout(1500)
        pk = (await pg.evaluate(INFO))['picked']
        if not pk: await step('tap2', pg.touchscreen.tap(110, 400)); await pg.wait_for_timeout(1500)
        print('PICKED', json.dumps((await pg.evaluate(INFO))['picked']), flush=True); await shot(pg, 'a3-phone-facts')
        await c.close()
        # 2. the phone on its side: a block full of art (777,777), looking up and round
        c, pg = await phone(b, 844, 390)
        await step('load 777777', pg.goto(PAGE + '#art=777777', wait_until='domcontentloaded', timeout=120000)); await settle(pg, 120)
        await shot(pg, 'b1-sideways-777777')
        await drag(pg, 600, 120, 300, 300); await settle(pg, 45); await shot(pg, 'b2-sideways-777777-up')
        await c.close()
        # 3. a headset (the test browser pretending to be one): VR, looking down at the floor plate, its keypad, then a typed block
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load vr', pg.goto(PAGE + '#art', wait_until='domcontentloaded', timeout=120000)); await settle(pg, 120)
        print('XR BUTTONS', await pg.evaluate("[...document.querySelectorAll('#arv button')].map(b => b.textContent)"), flush=True)
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(4000)
        await pg.evaluate('X.turn(0, 0)'); await settle(pg, 45); await shot(pg, 'c1-vr-in-front')
        await pg.evaluate('X.turn(0, -0.8)'); await pg.wait_for_timeout(2500); await shot(pg, 'c2-vr-floor-plate')
        await pg.evaluate('X.aimAt([0, 0.02, -0.8]); X.tap()'); await pg.wait_for_timeout(1000); await pg.evaluate('X.turn(0, -0.3)'); await pg.wait_for_timeout(1500)
        await shot(pg, 'c3-vr-keypad')
        key = '''(k) => { const KEYS = ['1','2','3','4','5','6','7','8','9','\\u2190','0','GO'], i = KEYS.indexOf(k), u = (140 + (i % 3) * 210) / 700, v = (230 + Math.floor(i / 3) * 160) / 820;
          const el = -.35, d = 1.3, C = [0, 1.6, 0], ce = Math.cos(el), P = [0, C[1] + Math.sin(el) * d, -ce * d], X1 = [1, 0, 0], n = [0, -Math.sin(el), ce], Y = [n[1] * X1[2] - n[2] * X1[1], n[2] * X1[0] - n[0] * X1[2], n[0] * X1[1] - n[1] * X1[0]];
          const q = P.map((e, a) => e + X1[a] * (u - .5) * .7 + Y[a] * (.5 - v) * .82); X.aimAt(q); X.tap(); }'''
        for k in ['7', '7', '7', '7', '7']:
            await pg.evaluate(f'({key})("{k}")'); await pg.wait_for_timeout(300)
        await shot(pg, 'c4-vr-keypad-typed')
        await pg.evaluate(f'({key})("7")'); await pg.wait_for_timeout(300); await pg.evaluate(f'({key})("GO")')
        await pg.evaluate('X.turn(0, 0); X.aimDir([0.25, -0.4, -1])'); await settle(pg, 120); await shot(pg, 'c5-vr-777777')
        await pg.evaluate('X.turn(0, -0.8)'); await pg.wait_for_timeout(2500); await shot(pg, 'c6-vr-floor-plate-777777')
        await c.close(); await b.close()
asyncio.run(main())
