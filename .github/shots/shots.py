# One-off, test only (run 2): real screenshots of the art view on the TEST copy (test/block-cube.html, branch art-view), played like a
# person (taps, keys, drags), with live block data. The site is served on 127.0.0.1, so no visit is counted on ordportal.com.
import asyncio, os, json, mimetypes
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
    try: await pg.screenshot(path=f'{OUT}/{name}.jpg', type='jpeg', quality=86, timeout=120000); print('SHOT', name, flush=True)
    except Exception as e: print('NOSHOT', name, e, flush=True)
async def step(label, coro):
    try: return await coro
    except Exception as e: print('FAIL', label, str(e)[:200], flush=True)
INFO = "(() => { const i = ART.info(); return {open: i.open, block: i.block, reading: i.reading, error: i.error, pieces: i.pieces, pictures: i.pictures, models: i.models, roundYou: i.roundYou, ahead: i.ahead && [i.ahead.n, i.ahead.type, i.ahead.shown, i.ahead.why], shown: i.placed.filter(p => p.shown).length, placed: i.placed.length, why: [...new Set(i.placed.map(p => p.why).filter(Boolean))], picked: i.picked && i.picked.rows}; })()"
async def settle(pg, secs):   # wait until the block is read and the pieces round you are drawn (or the time is up)
    for k in range(secs // 3):
        await pg.wait_for_timeout(3000)
        try:
            i = await pg.evaluate(INFO)
            if i['open'] and not i['reading'] and i['placed'] and 'still being read' not in i['why']: break
        except Exception: pass
    i = await step('info', pg.evaluate(INFO)); print('INFO', json.dumps(i), flush=True); return i
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        # 1. a computer: the link straight into the art view (the newest block), then, by the block box as a person types it, blocks
        #    from early 2023 (when people inscribed pictures most) until one has plenty of art
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'test/block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        i = await settle(pg, 90); await shot(pg, '1-desktop-newest')
        for h in [777777, 780000, 776500, 790000, 800000]:
            if i and i.get('pieces', 0) >= 40: break
            await step('block box', pg.fill('#ari', str(h))); await step('go', pg.click('#arg')); i = await settle(pg, 90)
        await shot(pg, '2-desktop-block')
        # a second source: ord's own record (ordinals.com) of a few of the pieces: the block each was made in and its type
        try:
            full = await pg.evaluate("ART.info().placed.slice(0, 8).map(p => [p.inscription, p.type, p.shows || null])")
            import urllib.request
            for iid, ty, sh in full:
                r = json.loads(urllib.request.urlopen(urllib.request.Request('https://ordinals.com/r/inscription/' + iid, headers={'Accept': 'application/json'}), timeout=30).read())
                r2 = json.loads(urllib.request.urlopen(urllib.request.Request('https://ordinals.com/r/inscription/' + sh, headers={'Accept': 'application/json'}), timeout=30).read()) if sh else None
                print('CHECK', iid[:12], 'ours:', i['block'], ty, '| ord:', r.get('height'), r.get('content_type'), ('| shows ' + str(r2.get('content_type'))) if r2 else '', flush=True)
                await asyncio.sleep(1)
        except Exception as e: print('CHECKFAIL', str(e)[:200], flush=True)
        await step('drag', pg.mouse.move(800, 450)); await pg.mouse.down(); await pg.mouse.move(560, 430, steps=12); await pg.mouse.up(); await pg.wait_for_timeout(8000)
        await shot(pg, '3-desktop-looked-round')
        await step('tap', pg.mouse.click(800, 450)); await pg.wait_for_timeout(1500); print('PICKED', json.dumps((await pg.evaluate(INFO))['picked']), flush=True)
        await shot(pg, '4-desktop-facts')
        H = i['block'] if i else None
        await c.close()
        # 2. a phone: into the block's hall, the house button to swipe mode, the ART VIEW chip, a tap on a piece
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('phone load', pg.goto(BASE + 'test/block-cube.html' + ('#block=%d' % H if H else ''), wait_until='domcontentloaded', timeout=120000)); await pg.wait_for_timeout(30000)
        await step('house', pg.evaluate("document.getElementById('th').click()")); await pg.wait_for_timeout(14000)
        if not await pg.evaluate('FEED.on()'): await step('house again', pg.evaluate("document.getElementById('th').click()")); await pg.wait_for_timeout(14000)
        print('FEED', await pg.evaluate('FEED.on()'), await pg.evaluate('FEED.state().block'), json.dumps(await pg.evaluate('FEED.state().shelves')), flush=True)
        await shot(pg, '5-phone-feed-chip')
        await step('chip', pg.tap('.fdch.fdar')); i = await settle(pg, 75)
        await shot(pg, '6-phone-art')
        for x in (110, 280, 195):
            await step('phone tap', pg.touchscreen.tap(x, 420)); await pg.wait_for_timeout(1500); pk = (await pg.evaluate(INFO))['picked']
            if pk: break
        print('PICKED', json.dumps(pk), flush=True)
        await shot(pg, '7-phone-facts')
        await c.close(); await b.close()
asyncio.run(main())
