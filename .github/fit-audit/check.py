import asyncio, json, os, sys, re, mimetypes, time
from urllib.parse import urlparse, unquote
from playwright.async_api import async_playwright

REPO = '/home/claude/my-ordinal-portal'
BR = '/tmp/fit/br'
BASE = 'http://127.0.0.1:8765/'
SIZES = {
    'small-android 360x780': (360, 780, 3),
    'iphone-se 375x667': (375, 667, 2),
    'iphone-14 390x844': (390, 844, 3),
    'iphone-pro 393x852': (393, 852, 3),
    'pixel 412x915': (412, 915, 2.625),
    'iphone-max 430x932': (430, 932, 3),
    'old-small 320x568': (320, 568, 2),
    'fold-cover 280x653': (280, 653, 3),
    'phone-landscape 844x390': (844, 390, 3),
    'max-landscape 932x430': (932, 430, 3),
    'ipad-mini 744x1133': (744, 1133, 2),
    'ipad 820x1180': (820, 1180, 2),
    'ipad-pro11 834x1194': (834, 1194, 2),
    'ipad-pro13 1024x1366': (1024, 1366, 2),
    'ipad-landscape 1180x820': (1180, 820, 2),
    'ipad-pro13-landscape 1366x1024': (1366, 1024, 2),
}
UA_PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
UA_PAD = 'Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'

DETECT = r"""
() => {
  const W = document.documentElement.clientWidth, H = innerHeight, out = [];
  const sw = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
  const name = el => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; else if (el.classList.length) s += '.' + [...el.classList].slice(0, 2).join('.'); return s; };
  const path = el => { const p = []; for (let e = el; e && e !== document.body && p.length < 4; e = e.parentElement) p.unshift(name(e)); return p.join(' > '); };
  const txt = el => (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50);
  const hiddenUp = el => { for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || e.getAttribute('aria-hidden') === 'true' && e.getBoundingClientRect().right < 0) return true; } return false; };
  // the box that clips this element (overflow hidden/clip/auto/scroll), if any
  const clipper = el => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.overflowX !== 'visible') return [p, cs.overflowX]; if (cs.position === 'fixed') return null; } return null; };
  const flagged = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (/^(script|style|noscript|template|br|option)$/i.test(el.tagName)) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (r.right <= 0 || r.left >= W) continue;   // wholly off screen: a hidden drawer or an off-screen note, on purpose
    const c = clipper(el);
    let bad = null;
    if (c) {
      const [p, ov] = c, pr = p.getBoundingClientRect(), pcs = getComputedStyle(p);
      const pl = pr.left + parseFloat(pcs.borderLeftWidth), prr = pr.right - parseFloat(pcs.borderRightWidth);
      if (ov === 'hidden' || ov === 'clip') { if (r.right > prr + 1.5 || r.left < pl - 1.5) bad = 'clipped by ' + name(p); }
      else if (r.right > W + 1.5 && pr.right > W + 1.5) bad = 'off screen (in a scroller that is itself wider than the screen)';
    } else if (r.right > W + 1.5 || r.left < -1.5) bad = 'off screen';
    // text cut inside its own box (no ellipsis meant)
    if (!bad && (cs.overflowX === 'hidden' || cs.overflowX === 'clip') && el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== 'ellipsis' && el.clientWidth > 0 && el.tagName !== 'CANVAS' && el.tagName !== 'IMG' && el.tagName !== 'VIDEO' && el.tagName !== 'IFRAME') bad = 'contents cut (' + el.scrollWidth + ' in ' + el.clientWidth + ')';
    if (bad && (el.closest('svg') || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) bad = null;
    if (bad && c && c[0].getBoundingClientRect().width <= 2) bad = null;   // (a screen-reader-only box, 1 px on purpose)
    if (!bad || hiddenUp(el)) continue;
    let par = el.parentElement, dup = false; while (par) { if (flagged.has(par)) { dup = true; break; } par = par.parentElement; }
    flagged.add(el); if (dup) continue;
    out.push({what: path(el), why: bad, x: [Math.round(r.left), Math.round(r.right)], text: txt(el)});
  }
  return {W, sw, over: sw > W + 1, out: out.slice(0, 25)};
}
"""

async def route(r):
    u = urlparse(r.request.url)
    try:
        if u.hostname in ('127.0.0.1', 'localhost'):
            return await r.continue_()
        path = None
        if u.hostname == 'raw.githubusercontent.com' and u.path.startswith('/bitmap22/my-ordinal-portal/'):
            rest = u.path[len('/bitmap22/my-ordinal-portal/'):]; b, _, f = rest.partition('/'); path = os.path.join(BR, b, unquote(f))
        elif u.hostname == 'cdn.jsdelivr.net' and u.path.startswith('/gh/bitmap22/my-ordinal-portal@'):
            rest = u.path[len('/gh/bitmap22/my-ordinal-portal@'):]; b, _, f = rest.partition('/'); path = os.path.join(BR, b, unquote(f))
        elif u.hostname in ('ordportal.com', 'www.ordportal.com', 'bitmap22.github.io'):
            p = unquote(u.path); p = p[len('/my-ordinal-portal'):] if p.startswith('/my-ordinal-portal') else p
            path = os.path.join(REPO, p.lstrip('/') or 'index.html')
        if path and os.path.isfile(path):
            ct = mimetypes.guess_type(path)[0] or ('application/json' if path.endswith('.json') else 'application/octet-stream')
            return await r.fulfill(path=path, content_type=ct, headers={'access-control-allow-origin': '*'})
        if path:
            return await r.fulfill(status=404, body='not saved', headers={'access-control-allow-origin': '*'})
        return await r.abort()
    except Exception:
        pass


PHONES = [k for k in SIZES if not (SIZES[k][0] >= 700 and SIZES[k][1] >= 700 or SIZES[k][0] >= 1000)]
PADS = [k for k in SIZES if k not in PHONES]
ACTS = json.load(open('/tmp/fit/acts.json')) if os.path.exists('/tmp/fit/acts.json') else {}

async def run_page(browser, page_name, group, wait, live):
    heavy = page_name.startswith('block-cube') or page_name.startswith('block-paint')
    first = SIZES[group[0]]
    pad = group is PADS
    ctx = await browser.new_context(viewport={'width': first[0], 'height': first[1]}, device_scale_factor=1 if heavy and live else first[2], is_mobile=True, has_touch=True, user_agent=UA_PAD if pad else UA_PHONE)
    if not live: await ctx.route('**/*', route)
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    try: await pg.goto(BASE + page_name, wait_until='load', timeout=60000)
    except Exception as e: errs.append('load: ' + str(e)[:80])
    await pg.wait_for_timeout(wait)
    act = ACTS.get(page_name)
    if act:
        try: await asyncio.wait_for(pg.evaluate('async () => { ' + act['js'] + ' }'), 60)
        except Exception as e: errs.append('act: ' + str(e)[:100])
        await pg.wait_for_timeout(act.get('wait', 8000))
    res = {}
    for sz in group:
        w, h, d = SIZES[sz]
        await pg.set_viewport_size({'width': w, 'height': h}); await pg.wait_for_timeout(2500 if heavy else 600)   # (the 3D pages lay their phone screen out a moment after a resize)
        try: r = await asyncio.wait_for(pg.evaluate(DETECT), 45)
        except Exception as e: r = {'error': (str(e) or type(e).__name__)[:120]}
        r['errs'] = errs[:3]; res[sz] = r
        shotsz = [a[12:].split(',') for a in sys.argv if a.startswith('--shotsizes=')]
        if (r.get('over') or r.get('out')) and '--shots' in sys.argv or '--allshots' in sys.argv or (shotsz and sz.split()[0] in shotsz[0]):
            os.makedirs(SHOTS, exist_ok=True)
            try: await asyncio.wait_for(pg.screenshot(path=os.path.join(SHOTS, '%s__%s.png' % (re.sub(r'[^A-Za-z0-9._-]', '_', page_name), sz.split()[0])), full_page=True), 40)
            except Exception: pass
    await ctx.close()
    return res

SHOTS = '/tmp/fit/shots'
OUTP = '/tmp/fit/result.json'

async def main():
    global BASE, SHOTS
    pages = [a for a in sys.argv[1:] if not a.startswith('--')]
    live = '--live' in sys.argv
    for a in sys.argv:
        if a.startswith('--base='): BASE = a[7:]
        if a.startswith('--shotdir='): SHOTS = a[10:]
    wait = 6000
    for a in sys.argv:
        if a.startswith('--wait='): wait = int(a[7:])
    groups = [PHONES, PADS]
    if '--onegroup' in sys.argv:
        allz = ['iphone-14 390x844'] + [k for k in SIZES if k != 'iphone-14 390x844']; groups = [allz]
    for a in sys.argv:
        if a.startswith('--sizes='):
            want = a[8:].split(','); groups = [[s for s in g if s.split()[0] in want] for g in groups]; groups = [g for g in groups if g]
    results = {}
    global OUTP
    out = [a[6:] for a in sys.argv if a.startswith('--out=')]; OUTP = out[0] if out else '/tmp/fit/result.json'
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        sem = asyncio.Semaphore(int(os.environ.get('PAR', '4')))
        async def job(pn, g):
            async with sem:
                t0 = time.time()
                try: r = await asyncio.wait_for(run_page(browser, pn, g, wait, live), 300)
                except Exception as e: r = {sz: {'error': 'page gave up: ' + (str(e) or type(e).__name__)[:80], 'over': False, 'out': []} for sz in g}
                results.setdefault(pn, {}).update(r)
                print('done', pn, round(time.time() - t0), 's', flush=True)
                json.dump(results, open(OUTP, 'w'), indent=1)
        await asyncio.gather(*[job(pn, g) for pn in pages for g in groups])
        await browser.close()
    json.dump(results, open(OUTP, 'w'), indent=1)
    bad = 0
    for pn in pages:
        for sz in [s for g in groups for s in g]:
            r = results.get(pn, {}).get(sz, {'error': 'no result'})
            if r.get('error'): print(pn, '|', sz, '| ERROR', r['error']); continue
            if r['over'] or r['out']:
                bad += 1
                print(pn, '|', sz, '| page width', r['sw'], 'on', r['W'])
                for o in r['out'][:6]: print('    ', o['why'], '|', o['what'], '|', o['x'], '|', o['text'])
    print('pages:', len(pages), 'sizes:', sum(len(g) for g in groups), 'problems:', bad)

asyncio.run(main())
