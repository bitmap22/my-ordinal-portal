/* The Collection Names job checks itself before it copies anything: with a made-up list and a made-up ordinals.com, it must keep
   only proven parent/child collections, keep galleries as names only, skip what can't be used, ask a proven parent only once,
   stop when ordinals.com stops answering, and copy nothing if the list's licence is no longer CC0. Then the reader the pages use
   (agent-blockhall-mcp/server/col-names.js) must find names, shared parents and copycat names in what it wrote.
   Usage: node .github/collection-names/test.js   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {build} = require('./build.js');
const CN = require('../../agent-blockhall-mcp/server/col-names.js');

const id = (c, i) => c.repeat(64) + 'i' + (i || 0);
const A = id('a'), B = id('b'), C = id('c'), S = id('d'), T = id('e'), U = id('f'), G = id('1'), M1 = id('2'), M2 = id('3');
const LIST = [
  {name: 'Alpha Cats', type: 'parent', ids: [A], slug: 'alpha', x: ['AlphaCats', '@alpha_two', 'not a handle!']},
  {name: 'Bare Parent', type: 'parent', ids: [B], slug: 'bare'},
  {name: 'Missing Parent', type: 'parent', ids: [C], slug: 'missing'},
  {name: 'Wave by Artist', type: 'parent', ids: [S, T], slug: 'wave', x: 'artist'},
  {name: 'Future by Artist', type: 'parent', ids: [S, U], slug: 'future'},
  {name: 'Famous Puppets', type: 'gallery', id: G, slug: 'puppets'},
  {name: 'Set of Things', type: 'multi_gallery', ids: [M1, M2], slug: 'set'},
  {name: 'Bad ID', type: 'parent', ids: ['nope'], slug: 'bad'},
  {name: 'Odd kind', type: 'mystery', ids: [A], slug: 'odd'},
  {name: 'Turn‮ed ​round', type: 'parent', ids: [id('9')], slug: 'turn'}
];
const NUM = {[A]: 100, [B]: 200, [S]: 300, [T]: 301, [U]: 302, [id('9')]: 900};
const KIDS = {[A]: 3, [B]: 0, [S]: 5, [T]: 2, [U]: 3, [id('9')]: 1};
const CC0 = 'Creative Commons Legal Code\n\nCC0 1.0 Universal\n';

function fake(o) {
  o = o || {}; const asks = [];
  const res = (status, body, h) => ({status, ok: status >= 200 && status < 300, headers: {get: k => (h || {})[k.toLowerCase()] || null}, text: async () => typeof body === 'string' ? body : JSON.stringify(body), json: async () => typeof body === 'string' ? JSON.parse(body) : body});
  const f = async u => {
    if (u.endsWith('/LICENSE')) return res(200, o.licence || CC0);
    if (u.endsWith('/collections.json')) return o.listDown && u.includes('raw.githubusercontent') ? res(500, 'no') : res(200, JSON.stringify(o.list || LIST));
    const m = u.match(/^https:\/\/ordinals\.com\/r\/(inscription|children)\/([0-9a-f]{64}i\d+)$/);
    if (!m) throw new Error('unexpected ask ' + u);
    asks.push(m[1] + ' ' + m[2].slice(0, 3));
    if (o.ordDown) throw new Error('down');
    if (!(m[2] in NUM)) return res(404, 'inscription not found');
    return m[1] === 'inscription' ? res(200, {id: m[2], number: NUM[m[2]], height: 800000}) : res(200, {ids: Array.from({length: KIDS[m[2]]}, (_, k) => id('7', k)), more: false, page: 0});
  };
  f.asks = asks; return f;
}
const quiet = () => {};

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cn-'));
  // 1. the first run
  let F = fake(), J = await build({out: dir, fetch: F, rest: 0, log: quiet});
  const names = J.parents.map(p => p.name);
  assert.deepStrictEqual(names, ['Alpha Cats', 'Future by Artist', 'Turned round', 'Wave by Artist'], 'named: ' + names);
  assert.deepStrictEqual(J.parents[0].x, ['AlphaCats', 'alpha_two'], 'X accounts kept only when they are handles');
  assert.deepStrictEqual(J.parents.find(p => p.name === 'Wave by Artist').nums, [300, 301]);
  assert.deepStrictEqual(J.notProven.map(p => p.name).sort(), ['Bare Parent', 'Missing Parent']);
  assert(/no children/.test(J.notProven.find(p => p.name === 'Bare Parent').why));
  assert(/does not have/.test(J.notProven.find(p => p.name === 'Missing Parent').why));
  assert.deepStrictEqual(J.others.map(e => e.type), ['gallery', 'multi_gallery'], 'galleries kept as names only');
  assert.deepStrictEqual(J.skipped.map(e => e.name), ['Bad ID', 'Odd kind']);
  assert.strictEqual(J.counts.inList, LIST.length);
  assert.strictEqual(J.source.licence, 'CC0-1.0');
  assert(fs.readFileSync(path.join(dir, 'names.json'), 'utf8').split('\n').length > 10, 'one collection a line');
  JSON.parse(fs.readFileSync(path.join(dir, 'names.json'), 'utf8'));
  const firstAsks = F.asks.length;

  // 2. the next run: proven parents are not asked again; the unproven ones are
  F = fake(); J = await build({out: dir, fetch: F, rest: 0, log: quiet});
  assert.deepStrictEqual(F.asks.sort(), ['children bbb', 'inscription bbb', 'inscription ccc'], 'asked again only: ' + F.asks);
  assert(F.asks.length < firstAsks);
  assert.strictEqual(J.parents.length, 4);

  // 3. ordinals.com stops answering: proven ones stay, the rest wait, and it stops asking after 5
  const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'cn-'));
  const many = Array.from({length: 12}, (_, k) => ({name: 'Many ' + k, type: 'parent', ids: [id('8', k)]}));
  F = fake({ordDown: true, list: many}); J = await build({out: dir2, fetch: F, rest: 0, log: quiet});
  assert.strictEqual(J.parents.length, 0); assert.strictEqual(J.notProven.length, 12);
  assert(J.notProven.every(p => /did not answer/.test(p.why)));
  assert(F.asks.length <= 5 * 3, 'stopped asking: ' + F.asks.length);

  // 4. the licence is no longer CC0: nothing is copied
  const dir3 = fs.mkdtempSync(path.join(os.tmpdir(), 'cn-'));
  await assert.rejects(build({out: dir3, fetch: fake({licence: 'All rights reserved'}), rest: 0, log: quiet}), /no longer CC0/);
  assert(!fs.existsSync(path.join(dir3, 'names.json')), 'nothing written');

  // 5. GitHub does not answer: jsDelivr is asked
  const dir4 = fs.mkdtempSync(path.join(os.tmpdir(), 'cn-'));
  J = await build({out: dir4, fetch: fake({listDown: true}), rest: 0, log: quiet});
  assert(/jsdelivr/.test(J.source.file), 'read from jsDelivr: ' + J.source.file);

  // 6. the pages' reader, on what was written
  const file = JSON.parse(fs.readFileSync(path.join(dir, 'names.json'), 'utf8'));
  globalThis.fetch = async () => ({ok: true, status: 200, json: async () => file});
  const D = await CN.load(true); assert(D, 'read');
  assert.strictEqual(CN.of(A).name, 'Alpha Cats');
  assert.deepStrictEqual(CN.of(A.toUpperCase()).x, ['AlphaCats', 'alpha_two']);
  assert.deepStrictEqual(CN.of(S).shared.sort(), ['Future by Artist', 'Wave by Artist'], 'a shared parent gets no name');
  assert.strictEqual(CN.of(T).name, 'Wave by Artist');
  assert.strictEqual(CN.of(B), null, 'an unproven parent gets no name');
  assert.strictEqual(CN.clash('ALPHA-cats', id('5')).name, 'Alpha Cats', 'a copycat of a listed parent');
  assert.strictEqual(CN.clash('Famous Puppets', id('5')).kind, 'gallery', 'a copycat of a listed gallery');
  assert.strictEqual(CN.clash('Alpha Cats', A), null, 'the listed parent itself');
  assert.strictEqual(CN.clash('Something Else', id('5')), null);
  assert.strictEqual(CN.clash('AC', id('5')), null, 'too short to compare');
  assert.deepStrictEqual(CN.find('alpha cats').map(e => e.name), ['Alpha Cats']);
  assert.deepStrictEqual(CN.find('artist').map(e => e.name).sort(), ['Future by Artist', 'Wave by Artist']);
  assert.deepStrictEqual(CN.find('puppets'), [], 'galleries are not found as collections');
  assert.strictEqual(CN.parentOf(CN.find('Future by Artist')[0]), U, 'the parent that is its own');
  assert.strictEqual(CN.of(id('9')).name, 'Turned round', 'hidden characters taken out');
  assert.strictEqual(CN.now().named, 4);
  console.log('Collection Names: all checks passed');
})().catch(e => { console.error('Collection Names check FAILED: ' + (e && e.stack || e)); process.exit(1); });
