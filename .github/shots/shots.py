# One-off, test only (run 4): the art view's stream on the TEST copy (branch art-view), with live data. First the art list is made
# the way the GitHub job will make it (for the last 10 blocks only, to be gentle), then checked against ord's own record, then the
# page is played like a person, the list served to it from here. The site is served on 127.0.0.1, so no visit is counted.
import asyncio, os, json, mimetypes, urllib.request
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright
SITE = 'site'; BASE = 'http://127.0.0.1:8765/'; OUT = 'out'; os.makedirs(OUT, exist_ok=True)
LIST = 'artdata/btc/art.json'
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
async def route(r):
    u = urlparse(r.request.url); h = u.hostname or ''
    try:
        if 'goatcounter' in h: return await r.abort()
        if 'btc/art.json' in u.path and h in ('raw.githubusercontent.com', 'cdn.jsdelivr.net'):
            return await r.fulfill(path=LIST, content_type='application/json', headers={'access-control-allow-origin': '*'})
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
INFO = "(() => { const i = ART.info(); return {block: i.block, blocks: i.blocks, reading: i.reading, notReadYet: i.notReadYet, said: i.said, newest: i.newestReached, pieces: i.pieces, pictures: i.pictures, models: i.models, ahead: i.ahead && [i.ahead.n, i.ahead.block, i.ahead.type, i.ahead.shown], shown: i.placed.filter(p => p.shown).length, placed: i.placed.length, why: [...new Set(i.placed.map(p => p.why).filter(Boolean))]}; })()"
async def settle(pg, secs):
    for k in range(secs // 3):
        await pg.wait_for_timeout(3000)
        try:
            i = await pg.evaluate(INFO)
            if i['placed'] and 'still being read' not in i['why'] and i['reading'] is None: break
        except Exception: pass
    i = await step('info', pg.evaluate(INFO)); print('INFO', json.dumps(i), flush=True); return i
def ordRec(iid):
    q = urllib.request.Request('https://ordinals.com/r/inscription/' + iid, headers={'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) ord-portal-test'})
    return json.loads(urllib.request.urlopen(q, timeout=30).read())
async def main():
    L = json.load(open(LIST)); B = L['blocks']
    print('LIST', L['upTo'], L['newestKnown'], [(b['height'], None if b['art'] is None else len(b['art']), b.get('r')) for b in B], flush=True)
    # a second source: ord's own record of up to 10 listed pieces: the block each was made in, and its type
    n = 0
    for b in B:
        for a in (b['art'] or [])[:3]:
            if n >= 10: break
            try:
                r = ordRec(a['i']); t2 = None
                if a.get('d'): t2 = ordRec(a['d']).get('content_type')
                same = r.get('height') == b['height'] and (str(t2).split(';')[0] == a['t'] if a.get('d') else str(r.get('content_type')).split(';')[0] == a['t'])
                print('CHECK', a['i'][:14], 'list:', b['height'], a['t'], '| ord:', r.get('height'), r.get('content_type'), ('| shows ' + str(t2)) if a.get('d') else '', 'SAME' if same else 'DIFFERENT', flush=True)
            except Exception as e: print('CHECKFAIL', str(e)[:160], flush=True)
            n += 1; await asyncio.sleep(1)
    empty = next((b['height'] for b in B if b['art'] == []), None)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        # 1. a computer, as the home page's VR/AR button opens it: the newest art
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'test/block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        i = await settle(pg, 120); await shot(pg, '1-newest-art')
        # turn right, back in time, until the block in front changes: where the next block starts, looking up a little to see its number
        b0 = i and i['block']
        for k in range(40):
            await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(250)
            j = await pg.evaluate(INFO)
            if j['block'] != b0 and j['block'] is not None: break
        await pg.keyboard.press('ArrowLeft'); await pg.keyboard.press('ArrowUp'); i = await settle(pg, 45); await shot(pg, '2-next-block-starts')
        for k in range(30): await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(250)
        await pg.keyboard.press('ArrowDown'); i = await settle(pg, 60); await shot(pg, '3-further-back')
        if empty:
            await step('typed', pg.fill('#ari', str(empty))); await step('go', pg.click('#arg')); await pg.wait_for_timeout(1500)
            print('TYPED EMPTY', empty, json.dumps(await pg.evaluate(INFO)), flush=True); await shot(pg, '4-nothing-to-view')
        await c.close()
        # 2. a phone, the same link
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('phone load', pg.goto(BASE + 'test/block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        i = await settle(pg, 120); await shot(pg, '5-phone-newest-art')
        await c.close(); await b.close()
asyncio.run(main())
