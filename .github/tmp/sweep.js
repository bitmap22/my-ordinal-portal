// Throwaway (read-only): a visitor's look at every Ord Portal tool on ordportal.com, on a computer and a phone, in a real Chrome.
// Each page: opened fresh, its first example pressed (if it has examples), pictures before and after, how long it took, errors,
// anything running off the screen, and whether its agent kit answers. Nothing is changed anywhere.
'use strict';
const {chromium} = require('playwright-core');
const PAGES = process.env.PAGES.split(',');
const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v));
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true});
  for (const page of PAGES) for (const [dev, vp, mobile] of [['computer', {width: 1280, height: 800}, false], ['phone', {width: 390, height: 844}, true]]) {
    const cx = await b.newContext({viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1, userAgent: mobile ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' : undefined});
    const pg = await cx.newPage(), cdp = await cx.newCDPSession(pg); await cdp.send('Network.enable');
    const R = {page, dev, errors: [], consoleErrors: [], failed: [], bytes: 0, requests: 0, hosts: {}};
    let lastNet = Date.now();
    pg.on('pageerror', e => R.errors.push(String(e).slice(0, 200)));
    pg.on('console', m => { if (m.type() === 'error') R.consoleErrors.push(m.text().slice(0, 160)); });
    pg.on('requestfailed', r => { const u = new URL(r.url()); if (!/goatcounter|cloudflareinsights/.test(u.host)) R.failed.push(u.host + u.pathname.slice(0, 50) + ' ' + (r.failure() || {}).errorText); });
    cdp.on('Network.requestWillBeSent', () => { R.requests++; lastNet = Date.now(); });
    cdp.on('Network.loadingFinished', e => { R.bytes += e.encodedDataLength || 0; lastNet = Date.now(); });
    cdp.on('Network.responseReceived', e => { try { const h = new URL(e.response.url).host; R.hosts[h] = (R.hosts[h] || 0) + 1; } catch (x) {} });
    const settle = async (max) => { const t0 = Date.now(); while (Date.now() - t0 < max) { await pg.waitForTimeout(500); if (Date.now() - lastNet > 2500) break; } return Date.now() - t0; };
    const shot = async (name, full) => { try {
        const m = await pg.evaluate(() => ({w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight}));
        const scale = dev === 'phone' ? .75 : .6, h = full ? Math.min(m.h, 6000) : vp.height;
        const r = await cdp.send('Page.captureScreenshot', {format: 'jpeg', quality: 45, captureBeyondViewport: !!full, clip: {x: 0, y: full ? 0 : await pg.evaluate(() => scrollY), width: vp.width, height: h, scale}});
        console.log('SHOT ' + page.replace('.html', '') + '-' + dev + '-' + name + ' ' + r.data); } catch (e) { say('shot failed', page + ' ' + String(e).slice(0, 80)); } };
    const t0 = Date.now();
    try { await pg.goto('https://ordportal.com/' + page + '?sweep=' + Date.now(), {waitUntil: 'load', timeout: 90000}); } catch (e) { R.errors.push('load: ' + String(e).slice(0, 120)); }
    R.loadMs = Date.now() - t0;
    R.nav = await pg.evaluate(() => { const n = performance.getEntriesByType('navigation')[0]; const p = performance.getEntriesByType('paint').find(x => x.name === 'first-contentful-paint'); return n ? {dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), fcp: p ? Math.round(p.startTime) : null, html: n.encodedBodySize} : null; }).catch(() => null);
    R.settledMs = await settle(20000);
    await shot('1-open', false);
    // the first example, as a visitor would press it
    const ex = await pg.evaluate(() => { const b = document.querySelector('.examples button, .examples a.btn'); if (!b) return null; b.scrollIntoView({block: 'center'}); return (b.textContent || '').trim().slice(0, 60); }).catch(() => null);
    R.example = ex;
    if (ex) { const t1 = Date.now(); try { await pg.click('.examples button, .examples a.btn', {timeout: 5000}); } catch (e) { R.errors.push('click: ' + String(e).slice(0, 80)); } await pg.waitForTimeout(1500); R.exampleMs = (await settle(45000)) + 1500; R.exampleWall = Date.now() - t1; }
    await shot('2-full', true);
    R.after = await pg.evaluate(() => ({wide: document.documentElement.scrollWidth > innerWidth + 1, height: document.documentElement.scrollHeight, status: ((document.getElementById('status') || {}).textContent || '').trim().slice(0, 200),
      words: (document.body.innerText.match(/could not|couldn.t|failed|error|not answering|try again/gi) || []).slice(0, 6),
      meta: !!document.querySelector('meta[name="ai-agents"]'), hidden: !!document.getElementById('for-ai-agents'), llms: !!document.querySelector('link[href$="llms.txt"]'), ld: [...document.querySelectorAll('script[type="application/ld+json"]')].length,
      buttons: [...document.querySelectorAll('button')].filter(x => x.offsetParent).length, smallTap: [...document.querySelectorAll('button, a')].filter(x => { const r = x.getBoundingClientRect(); return x.offsetParent && r.width && r.height && (r.height < 24 || r.width < 24); }).length })).catch(e => ({fail: String(e).slice(0, 80)}));
    R.agent = await pg.evaluate(async () => { if (!window.agent) return null; const t = performance.now(); let h = null, c = null; try { h = await window.agent.help(); } catch (e) { h = 'THREW ' + e; } try { c = window.agent.commands ? await window.agent.commands() : null; } catch (e) {}
      return {helpOk: typeof h === 'string' && h.length > 100, helpFirst: String(h).split('\n')[0].slice(0, 120), commands: c, ms: Math.round(performance.now() - t)}; }).catch(e => ({fail: String(e).slice(0, 80)}));
    say('page', R);
    await cx.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
