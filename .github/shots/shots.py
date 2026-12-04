# One-off, test only (4 Dec: the card that comes up when you tap a parcel in the cube, on a phone). Live code (main), real blocks,
# a phone-sized test browser, served on 127.0.0.1 so no visit is counted. Played like a person: the block before the newest, a tap on
# the cube, the card as it comes up, then "more". Then, to measure only, the first parcel of each type is picked and its card measured.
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

MEASURE = """(() => { const c = document.getElementById('card'), r = c.getBoundingClientRect(), cs = getComputedStyle(c), kids = [...c.children].filter(e => e.getClientRects().length).map(e => [e.id, Math.round(e.getBoundingClientRect().height)]);
  const cv = document.getElementById('c').getBoundingClientRect(), top = ['top', 'strip', 'fw'].map(i => document.getElementById(i)).filter(Boolean).map(e => [e.id, Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().bottom)]);
  return {vw: innerWidth, vh: innerHeight, on: c.classList.contains('on'), big: c.classList.contains('big'), top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), maxH: cs.maxHeight, client: c.clientHeight, scroll: c.scrollHeight, hidden: Math.max(0, c.scrollHeight - c.clientHeight), rows: document.getElementById('cr').children.length, kids,
    name: (document.getElementById('cn').textContent || '').trim().slice(0, 60), kind: sel ? (KINDS[kindOf(sel)] || {}).name || String(kindOf(sel)) : null, nav: (e => e ? Math.round(e.getBoundingClientRect().top) : null)(document.getElementById('nav')), header: top}; })()"""
async def card(pg, label):
    m = await step('measure', pg.evaluate(MEASURE)); print('CARD', label, json.dumps(m), flush=True); return m
async def tapEl(pg, sel_):
    # a finger's tap in the middle of a button (the test browser draws slowly, so the tap is sent without waiting for it to settle)
    r = await pg.evaluate(f"(e => {{ if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; }})(document.querySelector('{sel_}'))")
    if r: await pg.touchscreen.tap(r[0], r[1])
    return r
async def goBlock(pg, block):
    for k in range(40):
        await pg.wait_for_timeout(2000)
        if await step('ready', pg.evaluate("typeof inst !== 'undefined' && inst.length > 0 && typeof tipH === 'number' && tipH > 0")): break
    await step('box', pg.evaluate(f"(h => {{ h.focus(); h.value = '{block}'; h.dispatchEvent(new Event('input', {{bubbles: true}})); h.dispatchEvent(new KeyboardEvent('keydown', {{key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true}})); h.blur(); }})(document.getElementById('h'))"))
    for k in range(50):
        await pg.wait_for_timeout(2000)
        if await step('scan', pg.evaluate(f"!!(cur && cur.height === {block} && cur.txs && inst.length > 0 && cur.scan && cur.scan.ok)")): break
    await pg.wait_for_timeout(3000)
SEEN = "({name: (document.getElementById('cn').textContent || '').trim().slice(0, 40), sel: sel ? sel.id.slice(0, 10) : null, cardon: document.body.classList.contains('cardon'), ph: document.body.className.split(' ').filter(c => /^p[hl]$/.test(c)).join(' '), more: getComputedStyle(document.getElementById('cm')).display, cf: getComputedStyle(document.getElementById('cf')).display, top: getComputedStyle(document.getElementById('top')).opacity, strip: getComputedStyle(document.getElementById('strip')).visibility, free: freeRect().map(Math.round), fitD: Math.round(fitD * 100) / 100})"
async def tapCube(pg, touch, pts):
    f = await pg.evaluate('freeRect()'); cx = (f[0] + f[2]) / 2; cy = (f[1] + f[3]) / 2; was = await pg.evaluate('sel ? sel.id : null')
    for dx, dy in pts:
        if touch: await pg.touchscreen.tap(cx + dx, cy + dy)
        else: await pg.mouse.click(cx + dx, cy + dy)
        await pg.wait_for_timeout(900)
        now = await pg.evaluate('sel ? sel.id : null')
        if now and now != was: return [cx + dx, cy + dy]
    return None
PTS = [(0, 0), (-30, 0), (30, 0), (0, -25), (0, 25), (-30, -25), (30, 25), (-60, 0), (60, 0)]
async def phone(b, base, vw, vh, tag, block):
    c = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block)
    await shot(pg, tag + '-1-block')
    print('TAP1', tag, json.dumps(await tapCube(pg, True, PTS)), flush=True); await pg.wait_for_timeout(9000)
    await card(pg, tag + ' menu open'); print('SEEN', tag, 'menu open', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True); await shot(pg, tag + '-2-menu-open')
    # another parcel, tapped on the cube where it now is
    print('TAP2', tag, json.dumps(await tapCube(pg, True, [(25, 10), (-25, 10), (40, -20), (-40, -20), (0, 30), (50, 30), (-50, 30)])), flush=True); await pg.wait_for_timeout(6000)
    await card(pg, tag + ' another parcel'); print('SEEN', tag, 'another parcel', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True); await shot(pg, tag + '-3-another-parcel')
    await step('big', pg.evaluate("select(cur.txs.find(t => t.id.startsWith('72aee8dedc'))); 0")); await pg.wait_for_timeout(8000); await shot(pg, tag + '-3b-parcel-1756-picked')
    await step('close', tapEl(pg, '#cx')); await pg.wait_for_timeout(9000)
    print('SEEN', tag, 'closed', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True); await shot(pg, tag + '-4-closed')
    await c.close()
async def desk(b, base, tag, block):
    c = await b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=1); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block)
    # one parcel, the same for both looks (picked by the test, so the two can be set side by side): transaction 1,756
    await step('pick', pg.evaluate("select(cur.txs.find(t => t.id.startsWith('72aee8dedc'))); 0")); await pg.wait_for_timeout(8000)
    # (test only) the cube is held at the same angle for each picture, so the two builds can be set side by side
    for y in ['0.75', '0.95', '1.15']:
        await pg.evaluate(f"cam.yaw = {y}; 0"); await pg.wait_for_timeout(900); await shot(pg, f"{tag}-1-picked-{y.replace('.', '')}")
    await step('eye', pg.evaluate("document.getElementById('xr').click(); 0")); await pg.wait_for_timeout(5000)
    for y in ['0.75', '0.95', '1.15']:
        await pg.evaluate(f"cam.yaw = {y}; 0"); await pg.wait_for_timeout(900); await shot(pg, f"{tag}-2-see-through-{y.replace('.', '')}")
    await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        new, old = 'http://127.0.0.1:8765/', 'http://127.0.0.1:8766/'
        await desk(b, new, 'new-desk', BLOCKN)
        await desk(b, old, 'old-desk', BLOCKN)
        await b.close()
BLOCKN = 978791
asyncio.run(main())
