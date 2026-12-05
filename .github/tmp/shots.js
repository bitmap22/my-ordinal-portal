// A one-off recording (work branch only, never on main): opens the TEST copy of Agent Blockhall in the runner's own Chrome on two
// real blocks, and prints what the page was sent by the public data sites (packed), so the look can be worked on offline with
// exactly the real data.
'use strict';
const {chromium} = require('playwright-core'), fs = require('fs'), zlib = require('zlib');
const BASE = 'http://127.0.0.1:8765/test/block-cube.html';
(async () => {
  const b = await chromium.launch({channel: 'chrome', headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const cx = await b.newContext({viewport: {width: 640, height: 400}, recordHar: {path: '/tmp/look.har', content: 'embed', urlFilter: /^https:\/\//}});
  const pg = await cx.newPage();
  const say = (k, v) => console.log('SAY ' + k + ' ' + JSON.stringify(v).slice(0, 900));
  const run = async (name, args) => { const r = await pg.evaluate(async ([n, a]) => { try { const v = await window.agent[n](a); return typeof v === 'string' ? v.slice(0, 600) : v; } catch (e) { return {threw: String(e)}; } }, [name, args || {}]); say(name, r); return r; };
  const marked = async want => { let st = null; for (let i = 0; i < 60; i++) { await pg.waitForTimeout(2500); st = await pg.evaluate(() => ({block: cur && cur.height, scan: cur && cur.scan, qv: cur && cur.qv, marked: cur && cur.txs ? cur.txs.filter(t => t.qv).map(t => t.idx + ':' + t.qv.map(q => q.what + ' ' + q.design).join('+')) : []})); if (st.scan && st.scan.ok && st.qv && st.marked.length >= want) break; } say('marked', st); };
  await pg.goto(BASE, {waitUntil: 'domcontentloaded'});
  for (let i = 0; i < 40; i++) { await pg.waitForTimeout(1500); if (await pg.evaluate(() => !!window.agent && typeof cur !== 'undefined' && !!cur)) break; }
  for (const [h, want, tx] of [[978800, 4, 'd7984f9a417a59a7dd378de442c1fb027538e2f479310688d0a5b35fce0c9777'], [978560, 3, '22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726']]) {
    await run('block', {height: h}); await marked(want); await pg.waitForTimeout(8000);
    await run('open', {txid: tx}); await pg.waitForTimeout(3000); await run('close');
    await run('walkIn', {height: h}); await pg.waitForTimeout(25000);
    await run('hold', {txid: tx}); await pg.waitForTimeout(8000); await run('putBack');
    await run('blockFeed', {block: h, find: tx}); await pg.waitForTimeout(12000); await run('blockFeed', {open: false});
    await run('leave'); await pg.waitForTimeout(4000);
  }
  await cx.close(); await b.close();
  const z = zlib.gzipSync(fs.readFileSync('/tmp/look.har'), {level: 9}).toString('base64'); console.log('SAY har ' + JSON.stringify({bytes: fs.statSync('/tmp/look.har').size, packed: z.length}));
  for (let i = 0, k = 0; i < z.length; i += 60000, k++) console.log('HAR ' + String(k).padStart(4, '0') + ' ' + z.slice(i, i + 60000));
})().catch(e => { console.error(e); process.exit(1); });
