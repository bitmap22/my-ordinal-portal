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
SEEN = "({name: (document.getElementById('cn').textContent || '').trim().slice(0, 40), sel: sel ? sel.id.slice(0, 10) : null, cardon: document.body.classList.contains('cardon'), cls: document.body.className.split(' ').filter(c => /^(ph|pl|cka|cta|cps|cp2)$/.test(c)).join(' '), card: (r => [r.left, r.top, r.right, r.bottom].map(Math.round))(document.getElementById('card').getBoundingClientRect()), kinds: getComputedStyle(document.getElementById('kinds')).visibility, top: getComputedStyle(document.getElementById('top')).visibility, strip: getComputedStyle(document.getElementById('strip')).visibility, free: freeRect().map(Math.round)})"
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
SCREEN_OFF = "for (const e of document.body.children) if (e.id !== 'c' && e.tagName !== 'SCRIPT') { e.dataset.vis = e.style.visibility; e.style.visibility = 'hidden'; }"
SCREEN_ON = "for (const e of document.body.children) if (e.dataset.vis !== undefined) { e.style.visibility = e.dataset.vis; delete e.dataset.vis; }"
PANEL = """const panelAt = (az, el, d, w, h) => { const C = [0, 1.6, 0], ce = Math.cos(el), P = [C[0] + Math.sin(az) * ce * d, C[1] + Math.sin(el) * d, C[2] - Math.cos(az) * ce * d], X = [Math.cos(az), 0, Math.sin(az)], n = [-Math.sin(az) * ce, -Math.sin(el), Math.cos(az) * ce], Y = [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]]; return {P, X, Y, w, h}; };
  const at = (p, u, v) => [0, 1, 2].map(a => p.P[a] + p.X[a] * (u - .5) * p.w + p.Y[a] * (.5 - v) * p.h);"""
HOMEAT = """(() => { """ + PANEL + """
  const cube = ART.info().headsetView === 'cube';
  if (!cube) { const H = 460, p = panelAt(0, -.7, .9, .56, H / 900 * .56); return at(p, .5, 336 / H); }
  const K = kChips.filter(c => TYPES[c.i].g === tabG && c.el.style.display !== 'none').length, rows = Math.max(1, Math.ceil(K / 6)), H = 150 + rows * 120 + 126 + 26, p = panelAt(CUBEVR.facing([0, 1.6, 0]), Math.max(-1.15, Math.min(-.45, CUBEVR.baseEl([0, 1.6, 0]) - .04) - Math.atan(H / 2000 * 1.3 / 2 / .9)), .9, 1.3, H / 2000 * 1.3);
  return at(p, .5, (150 + rows * 120 / 2) / H); })()"""
async def tapAt(pg, p): await pg.evaluate(f'X.aimAt({json.dumps(p)}); X.tap()')
async def look(b, base, vw, vh, tag, block, touch):
    kw = dict(viewport={'width': vw, 'height': vh}, device_scale_factor=1)
    if touch: kw.update(is_mobile=True, has_touch=True, user_agent=UA_PHONE)
    c = await b.new_context(**kw); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block)
    print('TAP1', tag, json.dumps(await tapCube(pg, touch, PTS)), flush=True); await pg.wait_for_timeout(8000)
    await card(pg, tag + ' menu open'); print('SEEN', tag, 'menu open', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True); await shot(pg, tag + '-1-menu-open')
    # another parcel, tapped on the cube where it now is
    print('TAP2', tag, json.dumps(await tapCube(pg, touch, [(20, 10), (-20, 10), (30, -20), (-30, -20), (0, 30), (40, 30), (-40, 30)])), flush=True); await pg.wait_for_timeout(5000)
    await card(pg, tag + ' another parcel'); print('SEEN', tag, 'another parcel', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True)
    # (to measure only) a card with a preview: the first BRC-20 parcel
    await step('sel', pg.evaluate("select(cur.txs.find((t, j) => j > 0 && KINDS[kindOf(t)] && KINDS[kindOf(t)].name === 'BRC-20')); 0")); await pg.wait_for_timeout(5000)
    await card(pg, tag + ' card with a preview'); await shot(pg, tag + '-2-card-with-a-preview')
    # closed again (Escape on a desktop; on a phone a tap on the empty ground beside the cube)
    if touch:
        f = await pg.evaluate('freeRect()'); await pg.touchscreen.tap(f[2] - 6, f[3] - 6)
    else: await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(7000); print('SEEN', tag, 'closed', json.dumps(await step('s', pg.evaluate(SEEN))), flush=True); await shot(pg, tag + '-3-closed')
    await c.close()
async def arLook(b, base, tag):
    # AR in the headset emulator: the cube's room, the floor's season set to water by the test (so the pond's things are there to see)
    c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, str(e)[:300], flush=True))
    await step('load', pg.goto(base + 'block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
    for k in range(40):
        await pg.wait_for_timeout(3000)
        i = await step('i', pg.evaluate('ART.info()'))
        if i and i.get('placed') and i.get('reading') is None: break
    await step('ar', pg.evaluate("(() => { const B = [...document.querySelectorAll('#arv button')]; (B.find(e => /AR/.test(e.textContent)) || B[B.length - 1]).click(); })()")); await pg.wait_for_timeout(6000)
    await pg.evaluate('X.turn(0, -0.6)'); await pg.wait_for_timeout(1500); await tapAt(pg, await pg.evaluate(HOMEAT)); await pg.wait_for_timeout(400)
    await pg.evaluate("document.documentElement.style.background = document.body.style.background = '#6b7a86'"); await pg.evaluate(SCREEN_OFF)
    for k in range(50):
        await pg.wait_for_timeout(3000)
        if await step('cube', pg.evaluate("inst.length > 0 && !!(cur && cur.scan && cur.scan.ok)")): break
    await step('water', pg.evaluate("heatT = 1; heatS = 1; 0")); await pg.wait_for_timeout(6000)
    print('AR', tag, json.dumps(await step('i', pg.evaluate("({headset: ART.info().headset, view: ART.info().headsetView, heatS: Math.round(heatS * 100) / 100, heatT})"))), flush=True)
    for name, yaw, pitch in [('front', 0, -0.45), ('left', -0.9, -0.5), ('right', 0.9, -0.5)]:
        await pg.evaluate(f'X.turn({yaw}, {pitch})'); await pg.wait_for_timeout(2500); await shot(pg, f'{tag}-{name}')
    await pg.evaluate(SCREEN_ON); await pg.evaluate('X.end()'); await pg.wait_for_timeout(1500); await c.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        new, old = 'http://127.0.0.1:8765/', 'http://127.0.0.1:8766/'
        for base, t in [(new, 'new'), (old, 'old')]:
            await look(b, base, 1280, 800, t + '-desk', BLOCKN, False)
            await look(b, base, 1366, 650, t + '-laptop', BLOCKN, False)
            await look(b, base, 844, 390, t + '-sideways', BLOCKN, True)
        await look(b, new, 667, 375, 'new-sideways-small', BLOCKN, True)
        await look(b, new, 1920, 1080, 'new-bigdesk', BLOCKN, False)
        await look(b, new, 390, 844, 'new-upright', BLOCKN, True)
        await arLook(b, new, 'new-ar'); await arLook(b, old, 'old-ar')
        await b.close()
BLOCKN = 978791
asyncio.run(main())
