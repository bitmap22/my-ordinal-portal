# One-off, test only (run 16): real screenshots of bitmap22's walking robot cat (a GLB inscribed in block 969,219) in the hall, on a phone:
# the link #find=<its inscription> walks in and opens the tablet with it; then VIEW BIG. Branch served on 127.0.0.1, live data, no visit counted.
import asyncio, os, json, mimetypes
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright
SITE = 'site'; BASE = 'http://127.0.0.1:8765/'; OUT = 'out'; os.makedirs(OUT, exist_ok=True)
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
CAT = '77f8ee1f1443846fd85ec54d725db393329711d31ba09ff949304745fb72f90ci0'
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
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'block-cube.html#find=' + CAT, wait_until='domcontentloaded', timeout=120000))
        await pg.wait_for_timeout(15000)
        await step('go', pg.get_by_role('button', name='GO', exact=True).first.click(timeout=20000)); print('GO pressed', flush=True)   # (as a person presses GO on the tablet)
        for k in range(60):
            await pg.wait_for_timeout(3000)
            s = await step('state', pg.evaluate("({room: !!room, block: room && room.h, sel: sel && sel.id, mv: sel && sel.mdlMv || null, card: document.body.classList.contains('cardon')})"))
            if s and s['sel'] and s['card'] and k > 4: break
        if not (s and s['sel']):
            print('HOLD', json.dumps(await step('hold', pg.evaluate("(async () => { const r = await agent.hold({tx: '" + CAT[:64] + "'}); return {ok: r.ok, error: r.error}; })()"))), flush=True); await pg.wait_for_timeout(15000)
        await pg.wait_for_timeout(8000); print('HALL', json.dumps(await step('state', pg.evaluate("({room: !!room, block: room && room.h, sel: sel && sel.id, mv: sel && sel.mdlMv || null})"))), flush=True)
        await shot(pg, 'k1-hall-tablet-walking-cat')
        print('VIEWBIG', json.dumps(await step('vb', pg.evaluate('(async () => { const r = await agent.viewBig(); return {ok: r.ok, error: r.error}; })()'))), flush=True)
        await pg.wait_for_timeout(9000); await shot(pg, 'k2-view-big-walking-cat')
        await pg.wait_for_timeout(4000); await shot(pg, 'k3-view-big-walking-cat-later')
        await c.close(); await b.close()
asyncio.run(main())
