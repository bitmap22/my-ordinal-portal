# One-off, test only (4 Dec: how long the art view takes to fill with pictures as you turn through it). Live code (main), real
# blocks and real pictures, in the headset emulator (the test browser pretends to be a headset), served on 127.0.0.1 so no visit is
# counted. Nothing in the site is changed: the test only watches the clock. It notes when each file is asked for and when it comes
# back, and five times a second how many of the pieces round you are showing. (Run 3: branch art-faster, the faster asking and
# the fetching ahead; and blocks more than a day old.)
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

import time
SAMPLER = """window.__tl = []; setInterval(() => { try { if (typeof ART === 'undefined') return; const i = ART.info(); if (!i.open) return; const P = i.placed || [], c0 = i.ahead ? Math.floor(i.ahead.n / 5) : null; let rd = 0, fn = 0, fr = 0;
  for (const p of P) { const w = !p.shown && p.why === 'still being read'; if (w) rd++; if (c0 != null && Math.abs(Math.floor(p.n / 5) - c0) <= 2) { fn++; if (!w) fr++; } }
  __tl.push([Date.now(), P.length, P.length - rd, fn, fr, i.reading, i.pieces, (i.blocks || []).length, i.said || '', i.fetchedAhead == null ? -1 : i.fetchedAhead]); } catch (e) {} }, 200);"""
REQ = {}; NET = []; STAT = {}
def on_resp(r):
    h = urlparse(r.url).hostname or ''
    if h == 'ordinals.com': STAT[r.status] = STAT.get(r.status, 0) + 1
def on_req(r):
    h = urlparse(r.url).hostname or ''
    if h not in ('127.0.0.1', 'localhost'): REQ[r] = time.time()
def on_done(r, ok):
    t0 = REQ.pop(r, None)
    if t0 is None: return
    u = urlparse(r.url); NET.append([round(t0 * 1000), round(time.time() * 1000), 1 if ok else 0, u.hostname or '', u.path[:60]])
def mark(name): print('MARK', name, round(time.time() * 1000), flush=True)
async def last(pg): return await pg.evaluate('__tl[__tl.length - 1] || null')
async def settle(pg, label, maxs):
    # wait until every piece round you is showing (or has said why not) and no block is being read, three looks running
    t0 = time.time(); ok = 0; s = None
    while time.time() - t0 < maxs:
        await pg.wait_for_timeout(400); s = await step('tl', last(pg))
        ok = ok + 1 if s and s[1] >= 80 and s[2] == s[1] and s[5] is None else 0
        if ok >= 3: break
    print('SETTLE', label, round(time.time() - t0, 1), 'full' if ok >= 3 else 'TIMED OUT', json.dumps(s), flush=True)
async def spin(pg, y0, total, secs):
    # turn the head smoothly from y0 by total radians in secs seconds (small steps, as a person turning or pulling the art round)
    n = max(1, round(abs(total) / (math.pi / 8)))
    for k in range(1, n + 1): await pg.evaluate(f'X.turn({y0 + total * k / n}, 0)'); await pg.wait_for_timeout(int(secs * 1000 / n))
    return y0 + total
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();\n' + SAMPLER)
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        pg.on('response', on_resp); pg.on('request', on_req); pg.on('requestfinished', lambda r: on_done(r, True)); pg.on('requestfailed', lambda r: on_done(r, False))
        # ---- A: open the newest art (as the home page's VR/AR button does), on the screen
        mark('A-open'); await step('load', pg.goto(BASE + 'block-cube.html#art', wait_until='domcontentloaded', timeout=120000))
        await settle(pg, 'A newest art, ring of 80', 150)
        print('READER', json.dumps(await step('r', pg.evaluate("({from: window.rr && rr.from, gap: window.rr && rr.opt && rr.opt.gap, bigGap: window.rr && rr.opt && rr.opt.bigGap, hosts: window.rr && rr.opt && rr.opt.hosts, asked: window.rr && rr.count && rr.count.asked, tip: typeof tipH === 'number' ? tipH : null, info: (i => ({block: i.block, blocks: i.blocks.length, pieces: i.pieces, pictures: i.pictures, models: i.models}))(ART.info())})"))), flush=True)
        # ---- into the headset
        mark('VR'); await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(5000)
        await settle(pg, 'VR on', 60); await shot(pg, 'p0-before-turning')
        y = 0
        # ---- C: a whole turn, quickly, straight away: everything round you is new (80 new pieces)
        mark('C-page'); y = await spin(pg, y, 2 * math.pi, 2.6)
        await pg.wait_for_timeout(600); await shot(pg, 'p1-just-after-a-whole-turn'); await pg.wait_for_timeout(4400); await shot(pg, 'p2-5s-after')
        await settle(pg, 'C whole turn straight away (80 new)', 180); await shot(pg, 'p3-all-there')
        # ---- W: look for 75 seconds, as a person looking at the art does (the next turn's files are fetched quietly meanwhile)
        mark('W-look'); await pg.wait_for_timeout(75000); print('LOOKED', json.dumps(await step('tl', last(pg))), flush=True)
        # ---- D: then a whole turn: the files should be here already
        mark('D-page'); y = await spin(pg, y, 2 * math.pi, 2.6)
        await pg.wait_for_timeout(600); await shot(pg, 'p4-after-looking-just-after-a-whole-turn'); await pg.wait_for_timeout(2400); await shot(pg, 'p5-after-looking-3s-after')
        await settle(pg, 'D whole turn after looking 75 s (80 new)', 180)
        # ---- E: back a whole turn (pieces seen before)
        mark('E-back'); y = await spin(pg, y, -2 * math.pi, 2.6); await settle(pg, 'E back a whole turn (seen before)', 120)
        print('STATUS ordinals.com', json.dumps(STAT), flush=True)
        print('PACE', json.dumps(await step('p', pg.evaluate("[...PACE.sites].map(([h, b]) => ({site: h, asks: b.times.length, resting: b.restUntil > performance.now(), fails: b.fails.length}))"))), flush=True)
        # ---- F: blocks more than a day old (GitHub's list does not have them, so each block is read here): find one with art
        tip = await pg.evaluate('tipH'); found = None
        for k in range(15):
            h = tip - 600 - k; mark(f'F-try-{h}'); await pg.evaluate(f'ART.load({h})'); t0 = time.time(); i = None
            while time.time() - t0 < 90:
                await pg.wait_for_timeout(300); i = await step('i', pg.evaluate('(i => ({b: i.blocks, said: i.said || ""}))(ART.info())'))
                if i and i['b'] and max(i['b']) <= h: found = h; break
                if i and (i['said'].startswith('NOTHING') or 'COULD NOT' in i['said']): break
            print('OLD TRY', h, round(time.time() - t0, 1), json.dumps(i)[:160], flush=True)
            if found: break
        if found:
            await settle(pg, 'F older block, ring of 80', 300); await shot(pg, 'p6-older-blocks')
            mark('G-old-page'); y = await spin(pg, 0, 2 * math.pi, 2.6); await pg.wait_for_timeout(15000); await shot(pg, 'p7-older-15s-after-a-whole-turn')
            await settle(pg, 'G older blocks, whole turn', 400)
        print('STATUS ordinals.com', json.dumps(STAT), flush=True)
        mark('END')
        tl = await pg.evaluate('__tl')
        for k in range(0, len(tl), 60): print('TL', json.dumps(tl[k:k + 60], separators=(',', ':')), flush=True)
        for k in range(0, len(NET), 40): print('NET', json.dumps(NET[k:k + 40], separators=(',', ':')), flush=True)
        await pg.evaluate('X.end()'); await c.close(); await b.close()
asyncio.run(main())
