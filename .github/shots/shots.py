# One-off, test only: real screenshots of Agent Blockhall and the portal for an X post, played like a person (clicks and keys),
# with live block data. The site is main served on 127.0.0.1, so no visit is counted on ordportal.com.
import asyncio, os, re, mimetypes, traceback
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright
SITE = 'site'; BASE = 'http://127.0.0.1:8765/'; OUT = 'out'; os.makedirs(OUT, exist_ok=True)
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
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
    try: await pg.screenshot(path=f'{OUT}/{name}.jpg', type='jpeg', quality=88, timeout=120000); print('SHOT', name, flush=True)
    except Exception as e: print('NOSHOT', name, e, flush=True)
async def press(pg, label, js):   # a real button of the page, pressed (its own click handler runs, as a person's tap does)
    try: r = await pg.evaluate(js); print('PRESSED', label, r, flush=True)
    except Exception as e: print('FAIL', label, str(e)[:200], flush=True)
BTN = lambda sel: "(() => { const b = document.querySelector(%r); if (!b) return 'missing'; b.click(); return 'ok'; })()" % sel
FEES = "(() => { const b = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'FEES' && b.getClientRects().length); if (!b) return 'missing'; b.click(); return 'ok'; })()"
async def step(label, coro):
    try: await coro
    except Exception as e: print('FAIL', label, str(e)[:200], flush=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        # 1. the cube, on a computer: the newest block, then the ordinals colours, then the map (2D and 3D)
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1.5); await c.route('**/*', route); pg = await c.new_page()
        await step('cube load', pg.goto(BASE + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(35000)
        await shot(pg, 'cube-fees')
        await press(pg, 'fees button', FEES); await pg.wait_for_timeout(6000); await shot(pg, 'cube-ordinals')
        await step('map key', pg.keyboard.press('m')); await pg.wait_for_timeout(8000); await shot(pg, 'map-2d')
        await press(pg, 'map 3d', BTN('[aria-label="the map in 3D: fly over the blocks"]')); await pg.wait_for_timeout(12000); await shot(pg, 'map-3d')
        await c.close()
        # 2. the genesis block on a computer: its hall, then its feed
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1); await c.route('**/*', route); pg = await c.new_page()
        await step('genesis load', pg.goto(BASE + 'block-cube.html#block=0', wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(25000)
        await shot(pg, 'cube-genesis')
        await press(pg, 'house 1', BTN('#th')); await pg.wait_for_timeout(30000); await shot(pg, 'hall-genesis')
        await press(pg, 'house 2', BTN('#th')); await pg.wait_for_timeout(12000); await shot(pg, 'feed-genesis-desktop')
        await c.close()
        # 3. on a phone: the newest block's cube, and the genesis block's feed
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route); pg = await c.new_page()
        await step('phone load', pg.goto(BASE + 'block-cube.html#block=0', wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(25000)
        await shot(pg, 'phone-cube-genesis')
        await press(pg, 'phone house 1', BTN('#th')); await pg.wait_for_timeout(25000); await shot(pg, 'phone-hall-genesis')
        await press(pg, 'phone house 2', BTN('#th')); await pg.wait_for_timeout(12000); await shot(pg, 'phone-feed-genesis')
        await c.close()
        # 4. the front page's tools, on a computer
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1.5); await c.route('**/*', route); pg = await c.new_page()
        await step('index load', pg.goto(BASE + 'index.html', wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(12000)
        await shot(pg, 'front-top')
        await step('to tools', pg.evaluate("document.getElementById('tools').scrollIntoView()")); await pg.wait_for_timeout(4000); await shot(pg, 'front-tools')
        await c.close(); await b.close()
asyncio.run(main())
