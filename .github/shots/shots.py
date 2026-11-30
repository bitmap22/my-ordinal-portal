# One-off, test only (run 15: the cube in a headset, part 3, 3D models): real screenshots in the headset emulator (the test browser pretends to
# be a headset; the blocks and parcels are real), branch cube-vr served on 127.0.0.1 with live data, so no visit is counted. Played
# like a person: the art view at block 969,219 (a 3D model inscribed to bitmap22's own wallet), into the cube there, the 3D MODELS
# chip lit (as on screen) so the model's parcel is easy to find, tap it (it comes out, then the model comes to life), pull to spin it;
# then the keypad to 969,211 for the other model.
# (The emulator draws onto the page's own canvases, so in the headset the page's screen buttons are put aside for the pictures.)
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
HOME = "(() => { const az = -.42, el = -.5, d = 1.05, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })()"
STATE = "({art: ART.info().block, cube: cur && cur.height, mode, want, parcels: inst.length, picked: sel ? sel.id : null, card: (document.getElementById('cn') || {}).textContent || '', cardOn: document.body.classList.contains('cardon'), out: ART.info().headsetOut, view: ART.info().headsetView, err: window.__bcFrameErr ? String(window.__bcFrameErr) : null})"
SCREEN_OFF = "for (const e of document.body.children) if (e.id !== 'c' && e.tagName !== 'SCRIPT') { e.dataset.vis = e.style.visibility; e.style.visibility = 'hidden'; }"
SCREEN_ON = "for (const e of document.body.children) if (e.dataset.vis !== undefined) { e.style.visibility = e.dataset.vis; delete e.dataset.vis; }"
FIND = """(id => { const o = [.2, 1.3, -.2];
  for (let el = -.02; el > -.8; el -= .012) for (let az = 0; az < .75; az += .012) for (const s of [1, -1]) { const a = az * s, d = [Math.sin(a) * Math.cos(el), Math.sin(el), -Math.cos(a) * Math.cos(el)];
    const t = CUBEVR.pickRoom(o, d); if (t && t.id === id) return {d, a, el, id: t.id}; }
  return null; })"""
ROW = "(u => { const az = CUBEVR.facing([0, 1.6, 0]) + u * .165, el = .2, d = 2.4, ce = Math.cos(el); return [Math.sin(az) * ce * d, 1.6 + Math.sin(el) * d, -Math.cos(az) * ce * d]; })"
KEY = """(k => { const KEYS = ['1','2','3','4','5','6','7','8','9','←','0','GO'], i = KEYS.indexOf(k), u = (140 + (i % 3) * 210) / 700, v = (230 + Math.floor(i / 3) * 160) / 820;
  const az = 0, el = -.35, dist = 1.3, w = .7, h = .82, ce = Math.cos(el), P = [Math.sin(az) * ce * dist, 1.6 + Math.sin(el) * dist, -Math.cos(az) * ce * dist], X = [Math.cos(az), 0, Math.sin(az)], n = [-Math.sin(az) * ce, -Math.sin(el), Math.cos(az) * ce], Y = [n[1] * X[2] - n[2] * X[1], n[2] * X[0] - n[0] * X[2], n[0] * X[1] - n[1] * X[0]];
  return [0, 1, 2].map(a => P[a] + X[a] * (u - .5) * w + Y[a] * (.5 - v) * h); })"""
async def waitCube(pg, label, secs=150):
    for k in range(secs // 3):
        await pg.wait_for_timeout(3000)
        s = await step('state', pg.evaluate(STATE))
        if s and s['parcels'] > 0 and k > 2 and s['cube'] == (s['want'] if s['mode'] == 'block' else s['cube']) and await pg.evaluate('!!(cur && cur.scan && cur.scan.ok)'): break   # (the block's own bytes read: what each parcel holds is known)
    s = await step('state', pg.evaluate(STATE)); print(label, json.dumps(s), flush=True); return s
async def tapAt(pg, p): await pg.evaluate(f'X.aimAt({json.dumps(p)}); X.tap()')

MODELS = {969219: '77f8ee1f1443846fd85ec54d725db393329711d31ba09ff949304745fb72f90ci0', 969211: 'd54987227b4c4c835ebc4b557c5a0dcbe8a551dad8e2e3b6de35c6ae06df7a3bi0'}
LIGHT = "(() => { const i = TYPES.findIndex(T => T.name === '3D models'), c = kChips.find(c => c.i === i); if (pinK !== i) c.el.click(); return {lit: pinK === i, solid: inst.length}; })()"
async def model_at(pg, h, tag):
    s = await waitCube(pg, 'CUBE ' + str(h), 180)
    id = MODELS[h]
    print('SECOND SOURCE', h, json.dumps(await step('ord', pg.evaluate(f"(async () => {{ const t = [...inst, ...ghosts].find(t => t.id === '{id[:64]}'); const m = await galGet('/r/inscription/{id}'); return {{cube: t ? {{ins: t.ins, hasFile: !!t.mdl, fileBytes: t.mdl ? t.mdl.length : 0}} : null, ordinals: m && {{type: m.content_type, height: m.height, number: m.number, length: m.content_length}}}}; }})()"))), flush=True)
    print('LIGHT', json.dumps(await step('light', pg.evaluate(LIGHT))), flush=True); await pg.wait_for_timeout(2500)
    await pg.evaluate(SCREEN_OFF); await pg.evaluate('X.turn(0, -0.1)'); await pg.wait_for_timeout(2500); await shot(pg, tag + '1-vr-cube-3d-models-lit')
    f = await step('find', pg.evaluate(FIND + '(' + json.dumps(id[:64]) + ')')); print('AIM', json.dumps(f), flush=True)
    if not f: return
    await pg.evaluate(f"X.aimDir({json.dumps(f['d'])}); X.tap()"); await pg.wait_for_timeout(400); await shot(pg, tag + '2-vr-coming-out')
    for k in range(40):
        await pg.wait_for_timeout(3000); o = await step('state', pg.evaluate(STATE))
        if o and o['out'] and o['out']['kind'] == 'model': break
    print('OUT', json.dumps(await step('state', pg.evaluate(STATE))), flush=True)
    await pg.evaluate(f"X.turn({f['a'] - .3}, -0.12)"); await pg.wait_for_timeout(2500); await shot(pg, tag + '3-vr-model-come-to-life')
    await pg.evaluate(f"X.turn({f['a'] - .05}, -0.05)"); await pg.wait_for_timeout(1500); await shot(pg, tag + '4-vr-model-and-facts')
    await pg.evaluate("X.aimDir([0, -.2, -1]); X.down()")
    for k in range(1, 14): await pg.evaluate(f'X.aimDir([{math.sin(k * .07)}, -.2, {-math.cos(k * .07)}])'); await pg.wait_for_timeout(70)
    await pg.evaluate('X.up()'); await pg.evaluate(f"X.turn({f['a'] - .3}, -0.12)"); await pg.wait_for_timeout(1500); await shot(pg, tag + '5-vr-model-spun-round')
    await pg.evaluate(SCREEN_ON)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        c = await b.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, is_mobile=True, has_touch=True, user_agent=UA_PHONE); await c.route('**/*', route)
        await c.add_init_script(FAKE + '\nwindow.X = window.__fakeXR();')
        pg = await c.new_page(); pg.on('pageerror', lambda e: print('PAGEERROR', str(e)[:300], flush=True))
        await step('load', pg.goto(BASE + 'block-cube.html#art=969219', wait_until='domcontentloaded', timeout=120000))
        for k in range(50):
            await pg.wait_for_timeout(3000)
            try:
                i = await pg.evaluate('ART.info()')
                if i.get('placed') and i.get('reading') is None: break
            except Exception: pass
        await step('vr', pg.evaluate("document.querySelector('#arv button').click()")); await pg.wait_for_timeout(5000)
        print('ART', json.dumps(await step('art', pg.evaluate("(() => { const i = ART.info(); return {block: i.block, models: i.models, ahead: i.ahead, model: i.placed.filter(p => p.kind === '3D model')}; })()"))), flush=True)
        await pg.evaluate('X.turn(0, 0.05)'); await pg.wait_for_timeout(4000); await shot(pg, 'g0-vr-art-view-969219')
        await pg.evaluate('X.turn(0, -0.35)'); await pg.wait_for_timeout(1500)
        await tapAt(pg, await pg.evaluate(HOME))
        await model_at(pg, 969219, 'g')
        # the keypad, from the cube's own card on the row: 969211
        await pg.evaluate("X.aimDir([0.9, -0.3, -0.3]); CUBEVR.pickRoom = (() => { const f = CUBEVR.pickRoom; return f; })(); X.tap()"); await pg.wait_for_timeout(800)
        await pg.evaluate('X.turn(0, 0.15)'); await pg.wait_for_timeout(800)
        await tapAt(pg, await pg.evaluate(ROW + '(0)')); await pg.wait_for_timeout(1500)
        for k in list('969211') + ['GO']: await tapAt(pg, await pg.evaluate(KEY + f"({json.dumps(k)})")); await pg.wait_for_timeout(400)
        await model_at(pg, 969211, 'h')
        await c.close(); await b.close()
asyncio.run(main())
