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
async def play(b, base, vw, vh, tag, block, kinds):
    c = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html', wait_until='domcontentloaded', timeout=120000))
    for k in range(40):
        await pg.wait_for_timeout(2000)
        if await step('ready', pg.evaluate("typeof inst !== 'undefined' && inst.length > 0 && typeof tipH === 'number' && tipH > 0")): break
    # one block, the same for every look: its number typed into the block box, as a person would
    await step('box', pg.evaluate(f"(h => {{ h.focus(); h.value = '{block}'; h.dispatchEvent(new Event('input', {{bubbles: true}})); h.dispatchEvent(new KeyboardEvent('keydown', {{key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true}})); h.dispatchEvent(new Event('change', {{bubbles: true}})); h.blur(); }})(document.getElementById('h'))"))
    for k in range(50):
        await pg.wait_for_timeout(2000)
        if await step('scan', pg.evaluate(f"!!(cur && cur.height === {block} && cur.txs && inst.length > 0 && cur.scan && cur.scan.ok)")): break
    print('BLOCK', tag, json.dumps(await step('b', pg.evaluate("({height: cur && cur.height, mode, parcels: inst.length, tip: tipH})"))), flush=True)
    await pg.wait_for_timeout(2500); await shot(pg, tag + '-01-block')
    # a tap on the cube, like a person: the middle of the cube first, then round it, until a parcel's card comes up
    box = await pg.evaluate("(f => f || [0, 0, innerWidth, innerHeight])(window.PH && PH.free)"); got = None
    for dy in [0, -25, 25, -50, 50]:
        for dx in [0, -30, 30, -60, 60]:
            x = (box[0] + box[2]) / 2 + dx; y = (box[1] + box[3]) / 2 + dy
            await pg.touchscreen.tap(x, y); await pg.wait_for_timeout(800)
            if await pg.evaluate('!!sel'): got = [x, y]; break
        if got: break
    print('TAPPED', tag, json.dumps(got), json.dumps(box), flush=True); await pg.wait_for_timeout(3500)
    await card(pg, tag + ' tapped default'); await shot(pg, tag + '-02-tapped-card'); print('NOTE', tag, 'free', json.dumps(await step('f', pg.evaluate('freeRect()'))), flush=True)
    await step('more', tapEl(pg, '#cm')); await pg.wait_for_timeout(1200); await card(pg, tag + ' tapped more'); await shot(pg, tag + '-03-tapped-card-more')
    await step('less', tapEl(pg, '#cm')); await pg.wait_for_timeout(800)
    # to measure only: the first parcel of each type in this block, its card as it comes up and with "more"
    names = await step('kinds', pg.evaluate("KINDS.map((k, i) => [i, k.name, cur.txs.filter(t => kindOf(t) === i).length]).concat([[-1, 'payment', cur.txs.filter((t, j) => j > 0 && kindOf(t) === -1).length]])")); print('KINDS', tag, json.dumps([n for n in (names or []) if n[2]]), flush=True)
    for i, name, n in (names or []):
        if not n: continue
        await step('sel', pg.evaluate(f"select(cur.txs.find((t, j) => j > 0 && kindOf(t) === {i})); 0")); await pg.wait_for_timeout(4000)
        await card(pg, f'{tag} kind {name} default')
        if name in kinds: await shot(pg, f'{tag}-k-{name.replace(" ", "-")}-default')
        await step('more', tapEl(pg, '#cm')); await pg.wait_for_timeout(1200); await card(pg, f'{tag} kind {name} more')
        if name in kinds: await shot(pg, f'{tag}-k-{name.replace(" ", "-")}-more')
        await step('less', tapEl(pg, '#cm')); await pg.wait_for_timeout(600)
    await step('close', tapEl(pg, '#cx')); await pg.wait_for_timeout(2500); await shot(pg, tag + '-08-card-closed-top-back')
    print('NOTE', tag, 'after close', json.dumps(await step('n', pg.evaluate("({cardon: document.body.classList.contains('cardon'), sel: !!sel, top: getComputedStyle(document.getElementById('top')).opacity, strip: getComputedStyle(document.getElementById('strip')).visibility})"))), flush=True)
    # how bright a picked parcel is: the biggest parcel in the block (picked by the test, so it is easy to see), the card closed down small
    await step('big', pg.evaluate("select(cur.txs.slice(1).reduce((a, t) => (t.vsize || 0) > (a.vsize || 0) ? t : a)); 0")); await pg.wait_for_timeout(3500)
    print('LIT', tag, json.dumps(await step('l', pg.evaluate("({id: sel && sel.id, vsize: sel && sel.vsize, free: window.PH && PH.free})"))), flush=True); await shot(pg, tag + '-09-biggest-parcel-picked')
    await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for base, t in LOOKS:
            await play(b, base, 390, 844, t + 'a', BLOCKN, ['inscriptions', 'BRC-20', 'payment', 'runes', 'bitmaps'])
            await play(b, base, 360, 640, t + 's', BLOCKN, ['BRC-20', 'payment'])
        await b.close()
BLOCKN = 978791
LOOKS = [('http://127.0.0.1:8765/', 'after-')]   # (8766: main, the live code; 8765: the branch being tested)
asyncio.run(main())
