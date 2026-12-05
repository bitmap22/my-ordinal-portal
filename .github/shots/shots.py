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

# what a person can see: every panel-like thing on the screen (fixed in place, big enough to be a panel or a control), with its box
VIS = """(() => { const out = [], W = innerWidth, H = innerHeight;
  for (const e of document.querySelectorAll('body > *, #tools > *, #top > *, #nav > *')) {
    if (e.tagName === 'SCRIPT' || e.tagName === 'STYLE' || e.id === 'c') continue; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) continue;
    const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.right <= 0 || r.bottom <= 0 || r.left >= W || r.top >= H) continue;
    out.push({id: e.id || (e.className && String(e.className).split(' ')[0]) || e.tagName, par: e.parentElement === document.body ? '' : e.parentElement.id, box: [r.left, r.top, r.right, r.bottom].map(Math.round), pe: cs.pointerEvents, pos: cs.position, z: cs.zIndex, txt: (e.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 40)}); }
  return out; })()"""
# the close options inside a panel: any button or link whose words or name say close, back, done, hide or less (or a cross)
CLOSERS = """(id => { const P = document.getElementById(id); if (!P) return null; const pr = P.getBoundingClientRect(), out = [];
  for (const b of P.querySelectorAll('button, a, [role=button], summary')) { const cs = getComputedStyle(b); if (cs.display === 'none' || cs.visibility === 'hidden') continue; const r = b.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    const t = ((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.title || '')).replace(/\\s+/g, ' ').trim(); if (!/close|\\u00d7|\\u2715|\\u2716|\\bback\\b|\\bdone\\b|\\bhide\\b|\\bless\\b|cancel/i.test(t)) continue;
    out.push({words: t.slice(0, 30), id: b.id, box: [r.left, r.top, r.right, r.bottom].map(Math.round), onScreen: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, inLowerHalf: (r.top + r.bottom) / 2 > (Math.max(0, pr.top) + Math.min(innerHeight, pr.bottom)) / 2}); }
  return {panel: [pr.left, pr.top, pr.right, pr.bottom].map(Math.round), scrolls: P.scrollHeight - P.clientHeight > 4, closers: out}; })"""
def overlaps(V, ignore=()):
    # pairs of things on the screen whose boxes cross by more than a sliver (a thing and what is inside it do not count)
    out = []
    for i in range(len(V)):
        for j in range(i + 1, len(V)):
            a, b = V[i], V[j]
            if a['id'] == b['par'] or b['id'] == a['par'] or (a['par'] and a['par'] == b['par'] and a['par'] in ('top',)): continue
            if a['id'] in ignore or b['id'] in ignore: continue
            w = min(a['box'][2], b['box'][2]) - max(a['box'][0], b['box'][0]); h = min(a['box'][3], b['box'][3]) - max(a['box'][1], b['box'][1])
            if w > 4 and h > 4: out.append([a['id'], b['id'], w, h])
    return out
async def state(pg, tag, label):
    V = await step('vis', pg.evaluate(VIS)) or []
    O = overlaps(V)
    print('OVERLAP', tag, label, json.dumps(O), flush=True)
    return V
# the block cards: is each one that shows whole? (a card cut by the edge of its strip counts as cut)
CARDS = """(() => { const S = document.getElementById('strip'); if (!S || !S.getClientRects().length) return null; const sr = S.getBoundingClientRect();
  return {strip: [sr.left, sr.top, sr.right, sr.bottom].map(Math.round), cards: [...S.querySelectorAll('.bk')].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), r.right <= sr.left || r.left >= sr.right ? 'out of sight' : r.left >= sr.left - 1 && r.right <= sr.right + 1 ? 'whole' : 'CUT']; }).filter(c => c[2] !== 'out of sight')}; })()"""
BOXES = """(ids => ids.map(i => { const e = document.getElementById(i); if (!e) return [i, null]; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return [i, r.width && cs.visibility !== 'hidden' && cs.display !== 'none' ? [r.left, r.top, r.right, r.bottom].map(Math.round) : null]; }))"""
DEVICES = [
    # name, width, height, safe-area insets [top, right, bottom, left]
    ('iphone14-zoomed-in-app', 693, 266, [0, 39, 17, 39]),
    ('iphone14-in-app', 844, 324, [0, 47, 21, 47]),
    ('iphone14-safari-full', 844, 390, [0, 47, 21, 47]),
    ('iphone-se', 667, 325, [0, 0, 0, 0]),
    ('iphone-pro-max', 932, 364, [0, 59, 21, 59]),
    ('android-small', 740, 320, [0, 0, 0, 0]),
    ('pixel7', 915, 360, [0, 0, 0, 0]),
]
async def device(b, base_url, tag, name, vw, vh, ins, block):
    c = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, name, str(e)[:300], flush=True))
    if any(ins):
        try:
            cdp = await c.new_cdp_session(pg); await cdp.send('Emulation.setSafeAreaInsetsOverride', {'insets': {'top': ins[0], 'right': ins[1], 'bottom': ins[2], 'left': ins[3]}})
        except Exception as e: print('INSETS', tag, name, 'COULD NOT BE SET', str(e)[:200], flush=True)
    await step('load', pg.goto(base_url + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block)
    print('INSETS', tag, name, json.dumps(await step('i', pg.evaluate("({asked: %s, got: phInsets(), w: innerWidth, h: innerHeight, mode: PH.mode, fold: PH.fold, cls: document.body.className})" % json.dumps(ins)))), flush=True)
    await pg.wait_for_timeout(2500); await state(pg, tag, name + ' cube'); await shot(pg, f'{tag}-{name}-1-cube')
    print('CARDS', tag, name, json.dumps(await step('c', pg.evaluate(CARDS))), flush=True)
    print('BOXES', tag, name, 'cube', json.dumps(await step('b', pg.evaluate(BOXES + "(['th','tm','strip','fw','fb','tools','tf','tp','ts','tu','top','kinds','nav'])"))), 'free', json.dumps(await step('f', pg.evaluate('freeRect().map(Math.round)'))), flush=True)
    # into the hall, as a person: the door button
    await tapEl(pg, '#th')
    for k in range(40):
        await pg.wait_for_timeout(1500)
        if await step('room', pg.evaluate("document.body.classList.contains('room') && typeof room !== 'undefined' && !!room")): break
    await pg.wait_for_timeout(9000); await state(pg, tag, name + ' hall'); await shot(pg, f'{tag}-{name}-2-hall')
    print('BOXES', tag, name, 'hall', json.dumps(await step('b', pg.evaluate("[...document.querySelectorAll('body > button, body > div, body > nav, #tools > *')].filter(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return e.id && r.width > 8 && r.height > 8 && r.top < innerHeight && r.bottom > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > .05 && (r.width < innerWidth * .9 || r.height < innerHeight * .9); }).map(e => { const r = e.getBoundingClientRect(); return [e.id, [r.left, r.top, r.right, r.bottom].map(Math.round)]; })"))), flush=True)
    await c.close()
import re
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for name, vw, vh, ins in DEVICES: await device(b, BASEURL, TAG, name, vw, vh, ins, BLOCKN)
        await b.close()
BLOCKN = 978791
BASEURL = 'http://127.0.0.1:8766/'; TAG = 'old'
asyncio.run(main())
