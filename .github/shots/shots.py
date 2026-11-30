# One-off, test only (run 22): real screenshots of bitmap22's walking robot cat (a GLB inscribed in block 969,219) in the hall, on a phone,
# before (main, as live) and after (branch vr-types-hall-cats): block 969,219 in the cube (the kit's block), the 3D MODELS
# chip tapped (its first parcel's card opens: the cat), then the tablet's own model player (as the hall's tablet and VIEW
# BIG call it) drawn into a test frame on the page, then VIEW BIG. Served on 127.0.0.1, live data, no visit counted.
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
async def run(b, base, site, tag):
    global SITE
    SITE = site
    c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(8000)
    print(tag, 'BLOCK', json.dumps(await step('block', pg.evaluate('(async () => { const r = await agent.block({height: 969219}); return {ok: r.ok, error: r.error}; })()'))), flush=True)
    for k in range(50):
        await pg.wait_for_timeout(3000)
        s = await step('state', pg.evaluate("({ready: !!(cur && cur.scan && cur.scan.ok), block: cur && cur.height})"))
        if s and s['ready'] and s['block'] == 969219: break
    print(tag, 'CUBE', json.dumps(s), flush=True)
    # the 3D MODELS chip, tapped as a person taps it (its first parcel's card opens: the cat)
    await step('chip', pg.evaluate("(() => { const i = TYPES.findIndex(T => T.name === '3D models'), c = kChips.find(c => c.i === i); c.el.scrollIntoView(); return true; })()"))
    await step('tap', pg.evaluate("(() => { const i = TYPES.findIndex(T => T.name === '3D models'); kChips.find(c => c.i === i).el.click(); return true; })()")); await pg.wait_for_timeout(6000)   # (the chip's own tap)
    print(tag, 'CARD', json.dumps(await step('state', pg.evaluate("({sel: sel && sel.id, card: document.body.classList.contains('cardon'), mv: sel && sel.mdlMv || null})"))), flush=True)
    await shot(pg, tag + '-1-card-cat')
    # the tablet's own model player (mdlMvPlay, as the hall's tablet and VIEW BIG call it), drawn into a test frame on the page
    await step('play', pg.evaluate("""(() => { const cv = document.createElement('canvas'); cv.width = cv.height = 720; Object.assign(cv.style, {position: 'fixed', left: '15px', top: '230px', width: '360px', height: '360px', zIndex: 99999, background: '#120c08', border: '2px solid #f7931a', borderRadius: '14px'}); document.body.append(cv);
      mdlMvPlay(cv, sel.mdl, {hidden: () => false, info: (nm, i, N) => { window.__mv = {nm, i, N}; }, fail: A => { window.__mv = {fail: A && A.big ? 'big' : 'x'}; }}); return true; })()"""))
    await pg.wait_for_timeout(15000); print(tag, 'PLAYER', json.dumps(await step('mv', pg.evaluate('window.__mv || null'))), flush=True); await shot(pg, tag + '-2-tablet-player-walking-cat')
    await pg.wait_for_timeout(5000); await shot(pg, tag + '-3-tablet-player-later')
    await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        await run(b, 'http://127.0.0.1:8765/', 'site', 'before')
        await run(b, 'http://127.0.0.1:8766/', 'site2', 'after')
        await b.close()
asyncio.run(main())
