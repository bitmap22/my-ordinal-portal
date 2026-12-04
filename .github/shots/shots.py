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
async def state(pg, tag, label, base=None):
    V = await step('vis', pg.evaluate(VIS)) or []
    new = [v for v in V if base is not None and v['id'] not in {b['id'] for b in base}]
    print('STATE', tag, label, '| on screen:', ' '.join(sorted({v['id'] for v in V if not v['par']})), flush=True)
    if base is not None: print('NEW', tag, label, json.dumps([[v['id'], v['box'], v['txt']] for v in new]), flush=True)
    print('OVERLAP', tag, label, json.dumps(overlaps(V)), flush=True)
    return V, new
async def opener(pg, tag, name, sel_, base, panels, touch=True):
    r = await tapEl(pg, sel_)
    if not r: print('MENU', tag, name, 'NOT ON SCREEN (its button is not showing)', flush=True); return
    await pg.wait_for_timeout(2500); V, new = await state(pg, tag, name, base); await shot(pg, f'{tag}-{name}')
    ids = [p for p in panels if any(v['id'] == p for v in V)] or [v['id'] for v in new if (v['box'][2] - v['box'][0]) * (v['box'][3] - v['box'][1]) > 12000]
    for p in ids:
        c = await step('closers', pg.evaluate(CLOSERS + f"('{p}')")); print('MENU', tag, name, 'panel', p, json.dumps(c), flush=True)
    if not ids: print('MENU', tag, name, 'NO PANEL CAME UP', json.dumps([[v['id'], v['box']] for v in new]), flush=True)
    # put it away again: its own close option if it has one on the screen, else Escape, else its button again
    closed = False
    for p in ids:
        c = await step('closers', pg.evaluate(CLOSERS + f"('{p}')"))
        ok = [x for x in (c or {}).get('closers', []) if x['onScreen'] and re.search(r'close|×|done|hide', x['words'], re.I)]
        if ok: await pg.touchscreen.tap((ok[-1]['box'][0] + ok[-1]['box'][2]) / 2, (ok[-1]['box'][1] + ok[-1]['box'][3]) / 2); await pg.wait_for_timeout(1500); closed = True
    V2 = await step('vis', pg.evaluate(VIS)) or []
    still = [p for p in ids if any(v['id'] == p for v in V2)]
    if still: await pg.keyboard.press('Escape'); await pg.wait_for_timeout(1200); V2 = await step('vis', pg.evaluate(VIS)) or []; still2 = [p for p in ids if any(v['id'] == p for v in V2)]; print('PUTAWAY', tag, name, 'own close option did not put it away' if closed else 'no close option to tap', '| Escape', 'worked' if not still2 else 'did not work', flush=True); still = still2
    if still: await tapEl(pg, sel_); await pg.wait_for_timeout(1500); V2 = await step('vis', pg.evaluate(VIS)) or []; print('PUTAWAY', tag, name, 'its own button again', 'worked' if not any(v['id'] in still for v in V2) else 'DID NOT WORK', flush=True)
    elif closed: print('PUTAWAY', tag, name, 'its own close option worked', flush=True)
PANELS = ['card', 'tset', 'sr', 'vw', 'rs', 'dl', 'feed', 'cinf', 'tmp', 'crt', 'cmd', 'emp', 'clw', 'fol', 'gdask', 'gduw', 'fgd']
async def hidden(pg, id_): return await pg.evaluate(f"(e => !e || e.hidden || getComputedStyle(e).display === 'none' || getComputedStyle(e).visibility === 'hidden' || !e.getClientRects().length)(document.getElementById('{id_}'))")
async def land(b, base_url, vw, vh, tag, block):
    c = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
    pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', tag, str(e)[:300], flush=True))
    await step('load', pg.goto(base_url + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block)
    base, _ = await state(pg, tag, '00-the-cube-screen')
    # settings: does a tap outside it put it away? and its Close, at the end of its list
    await tapEl(pg, '#ts'); await pg.wait_for_timeout(1500)
    f = await pg.evaluate('freeRect()'); await pg.touchscreen.tap(f[0] + 20, f[3] - 10); await pg.wait_for_timeout(1500)
    print('PUTAWAY', tag, 'settings', 'a tap outside it', 'put it away' if await hidden(pg, 'tset') else 'DID NOT put it away', flush=True)
    if await hidden(pg, 'tset'): await tapEl(pg, '#ts'); await pg.wait_for_timeout(1500)
    await pg.evaluate("document.getElementById('tset').scrollTop = 99999"); await pg.wait_for_timeout(600); await shot(pg, tag + '-03b-settings-scrolled-to-its-end')
    print('MENU', tag, '03b-settings-at-its-end', json.dumps(await step('c', pg.evaluate(CLOSERS + "('tset')"))), flush=True)
    await tapEl(pg, '#tsetClose'); await pg.wait_for_timeout(1200); print('PUTAWAY', tag, 'settings', 'its Close', 'worked' if await hidden(pg, 'tset') else 'DID NOT work', flush=True)
    # the Ord Portal menu: does a tap outside it put it away? then its first line, "How to play"
    await tapEl(pg, '#tm'); await pg.wait_for_timeout(1500); await pg.touchscreen.tap(f[0] + 20, f[3] - 10); await pg.wait_for_timeout(1500)
    print('PUTAWAY', tag, 'portal menu', 'a tap outside it', 'put it away' if await hidden(pg, 'tmp') else 'DID NOT put it away', flush=True)
    if await hidden(pg, 'tmp'): await tapEl(pg, '#tm'); await pg.wait_for_timeout(1500)
    print('MENUITEMS', tag, json.dumps(await step('m', pg.evaluate("[...document.querySelectorAll('#tmp a, #tmp button')].map(e => (e.innerText || '').trim().slice(0, 34))"))), flush=True)
    await pg.evaluate("document.getElementById('tmp').scrollTop = 99999"); await pg.wait_for_timeout(600); await shot(pg, tag + '-02b-portal-menu-scrolled-to-its-end'); await pg.evaluate("document.getElementById('tmp').scrollTop = 0"); await pg.wait_for_timeout(300)
    await opener(pg, tag, '15-how-to-play', '#tmp button, #tmp a', base, PANELS)
    await step('load', pg.goto(base_url + 'block-cube.html', wait_until='domcontentloaded', timeout=120000)); await goBlock(pg, block); base, _ = await state(pg, tag, '00b-the-cube-screen')
    # the live feed: does a tap outside it put it away?
    await tapEl(pg, '#fb'); await pg.wait_for_timeout(2000); V, new = await state(pg, tag, '10-live-feed', base)
    fbv = await pg.evaluate("(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return {box: [r.left, r.top, r.right, r.bottom].map(Math.round), vis: cs.visibility, words: e.innerText}; })(document.getElementById('fb'))"); print('NOTE', tag, 'the FEED button while the feed is open', json.dumps(fbv), flush=True)
    await pg.touchscreen.tap(20, vh - 60); await pg.wait_for_timeout(1500); print('PUTAWAY', tag, 'live feed', 'a tap outside it', 'put it away' if await hidden(pg, 'feed') else 'DID NOT put it away', flush=True)
    if not await hidden(pg, 'feed'): await tapEl(pg, '#fb'); await pg.wait_for_timeout(1500)
    # the tap card (a clean look), a second parcel, and how it is put away
    print('TAP1', tag, json.dumps(await tapCube(pg, True, PTS)), flush=True); await pg.wait_for_timeout(6000)
    V, new = await state(pg, tag, '12-tap-card', base); await shot(pg, tag + '-12-tap-card'); print('MENU', tag, '12-tap-card', 'panel card', json.dumps(await step('c', pg.evaluate(CLOSERS + "('card')"))), flush=True)
    # a parcel with a picture, for VIEW BIG (picked by the test: the first one whose card offers it)
    found = await step('pic', pg.evaluate("(async () => { for (const t of cur.txs) { if (!(t.art || t.insc)) continue; select(t); await new Promise(r => setTimeout(r, 900)); const b = document.getElementById('cvw'); if (b && b.getClientRects().length && getComputedStyle(b).display !== 'none') return t.id.slice(0, 10); } return null; })()")); print('NOTE', tag, 'a parcel whose card offers VIEW BIG', json.dumps(found), flush=True)
    await pg.wait_for_timeout(4000); V, new = await state(pg, tag, '13-tap-card-with-view-big', base); await shot(pg, tag + '-13-tap-card-with-view-big'); print('MENU', tag, '13-tap-card-with-view-big', 'panel card', json.dumps(await step('c', pg.evaluate(CLOSERS + "('card')"))), flush=True)
    r = await tapEl(pg, '#cvw'); await pg.wait_for_timeout(5000); V, new = await state(pg, tag, '14-view-big', base); await shot(pg, tag + '-14-view-big')
    print('MENU', tag, '14-view-big', 'panel vw', json.dumps(await step('c', pg.evaluate(CLOSERS + "('vw')"))), flush=True)
    await tapEl(pg, '#vwq'); await pg.wait_for_timeout(1500); print('PUTAWAY', tag, 'view big', 'its CLOSE', 'worked' if await pg.evaluate("!document.getElementById('vw').classList.contains('on')") else 'DID NOT work', flush=True)
    await c.close()
import re
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        await land(b, 'http://127.0.0.1:8766/', 844, 390, 'L', BLOCKN)
        await b.close()
BLOCKN = 978791
asyncio.run(main())
