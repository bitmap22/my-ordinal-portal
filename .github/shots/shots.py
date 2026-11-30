# One-off, test only (run 10: laid like bricks): real screenshots of the art view's full stacks, all the way round you (branch art-view-stacks, served
# on 127.0.0.1 with live data and the real art list; no visit counted), on a phone, played like a person: the newest art straight
# ahead, then turned round behind you, then block 777,777; and in the headset emulator, the ring from above eye level.
import asyncio, os, json, mimetypes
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
INFO = "(() => { const i = ART.info(), cols = new Set(i.placed.map(p => Math.floor(p.n / 5))); return {block: i.block, blocks: i.blocks.slice(0, 14), reading: i.reading, pieces: i.pieces, columnsRound: cols.size, full5: [...cols].filter(c => i.placed.filter(p => Math.floor(p.n / 5) === c).length === 5).length, ahead: i.ahead && [i.ahead.n, i.ahead.block, i.ahead.shown], shown: i.placed.filter(p => p.shown).length, placed: i.placed.length, why: [...new Set(i.placed.map(p => p.why).filter(Boolean))]}; })()"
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
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'block-cube.html#art', wait_until='domcontentloaded', timeout=120000)); await settle(pg, 150)
        await shot(pg, 'd1-phone-newest-ahead')
        for k in range(4): await drag(pg, 60, 420, 340, 420); await pg.wait_for_timeout(300)   # (turning left, past the newest: round behind you)
        await settle(pg, 90); await shot(pg, 'd2-phone-turned-round-left')
        for k in range(4): await drag(pg, 330, 420, 50, 420); await pg.wait_for_timeout(300)
        await drag(pg, 195, 300, 195, 600); await settle(pg, 60); await shot(pg, 'd3-phone-looking-up')
        await c.close()
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load vr', pg.goto(BASE + 'block-cube.html#art=777777', wait_until='domcontentloaded', timeout=120000)); await settle(pg, 150)
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(3000)
        await pg.evaluate('X.turn(0, 0.15)'); await settle(pg, 60); await shot(pg, 'd4-vr-777777')
        await pg.evaluate('X.turn(3.14, 0.15)'); await settle(pg, 60); await shot(pg, 'd5-vr-777777-behind-you')
        await c.close(); await b.close()
asyncio.run(main())
