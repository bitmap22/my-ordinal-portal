# One-off, test only (run 6, a look at why the computer's first pictures wait): the LIVE test copy after PR 1207 (ordportal.com/test/), with its real art list, played like a person;
# the visit counter is stopped.
import asyncio, os, json, mimetypes, urllib.request
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright
SITE = 'site'; BASE = 'http://127.0.0.1:8765/'; OUT = 'out'; os.makedirs(OUT, exist_ok=True)
LIST = 'artdata/btc/art.json'
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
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
    empty = None
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        # 1. a computer, as the home page's VR/AR button opens it: the newest art
        c = await b.new_context(viewport={'width': 1600, 'height': 900}, device_scale_factor=1); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto('https://ordportal.com/test/block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        pg.on('console', lambda m: print('CONSOLE', m.type, m.text[:200], flush=True) if m.type in ('error', 'warning') else None)
        await pg.wait_for_timeout(20000)
        D = '''async () => { const i = ART.info(), id = i.placed[0] && i.placed[0].inscription, out = {id, rr: !!window.rr, rrGet: !!(window.rr && window.rr.get), family: !!window.FamilyGuard, cap: !!window.ContentCap};
          try { const t0 = performance.now(), b = await galGet('/content/' + id, 'bytes'); out.bytes = b && b.length; out.ms = Math.round(performance.now() - t0); out.head = b ? Array.from(b.slice(0, 16)).map(x => x.toString(16).padStart(2, '0')).join('') : null;
            try { const bm = await createImageBitmap(new Blob([b], {type: 'image/avif'})); out.bitmap = [bm.width, bm.height]; } catch (e) { out.bitmapErr = String(e).slice(0, 160); }
            try { out.big = window.ContentCap && ContentCap.bigPic(b); out.dims = window.ContentCap && ContentCap.dims(b); } catch (e) { out.capErr = String(e).slice(0, 120); }
            try { const v = await Promise.race([FamilyGuard.check({bytes: b, type: 'image/avif'}, 'diag-' + id, {soon: true}), new Promise(r => setTimeout(() => r('TIMEOUT 30s'), 30000))]); out.verdict = v; } catch (e) { out.guardErr = String(e).slice(0, 160); }
          } catch (e) { out.getErr = String(e).slice(0, 200); }
          return out; }'''
        print('DIAG', json.dumps(await pg.evaluate(D)), flush=True)
        i = await settle(pg, 60); await shot(pg, '1-newest-art')
        await c.close()
        # 2. a phone, the same link
        c = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route); pg = await c.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('phone load', pg.goto('https://ordportal.com/test/block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        i = await settle(pg, 120); await shot(pg, '5-phone-newest-art')
        await c.close(); await b.close()
asyncio.run(main())
