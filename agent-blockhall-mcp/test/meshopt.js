// Meshopt Read's own checks, with no network: the unpacker on made-up runs packed by the official packer (kept in
// meshopt-fixtures.json with the official unpacker's answers), on the worked example in the published format, and on every way of
// damaging a run. Run: node agent-blockhall-mcp/test/meshopt.js
// © 2026 bitmap22. All rights reserved.
'use strict';
const M = require('../server/meshopt.js'), FX = require('./meshopt-fixtures.json').runs, crypto = require('crypto'), fs = require('fs');
let n = 0, bad = 0;
const ok = (what, pass, more) => { n++; if (!pass) { bad++; console.log('FAILED: ' + what + (more ? ' | ' + more : '')); } };
const un64 = s => Uint8Array.from(Buffer.from(s, 'base64')), sha = u => crypto.createHash('sha256').update(u).digest('hex');
const refuses = f => { try { f(); return false; } catch (e) { return /cannot be read/.test(e.message); } };

// 1. every made-up run: a plain run comes out the same as the official unpacker gives, byte for byte; a filtered run within one
//    step of it (the format fixes a filter's sums no closer than that)
let exact = 0, close = 0, gap = 0;
for (const c of FX) {
  let out = null, err = null; try { out = M.unpack(c.count, c.stride, un64(c.packed), c.mode, c.filter); } catch (e) { err = e.message; }
  if (!out) { ok(c.name, false, err); continue; }
  if (c.filter === 'NONE') { ok(c.name + ': the same, byte for byte', out.length === c.count * c.stride && sha(out) === c.sha256); exact++; continue; }
  const key = un64(c.answer); let worst = 0;
  if (c.filter === 'EXPONENTIAL') { const a = new Float32Array(key.buffer, 0, key.length >> 2), b = new Float32Array(out.buffer, 0, out.length >> 2); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) worst = Infinity; }
  else { const a = c.stride === 4 ? new Int8Array(key.buffer) : new Int16Array(key.buffer, 0, key.length >> 1), b = c.stride === 4 ? new Int8Array(out.buffer) : new Int16Array(out.buffer, 0, out.length >> 1); for (let i = 0; i < a.length; i++) worst = Math.max(worst, Math.abs(a[i] - b[i])); }
  ok(c.name + ': within one step of the official answer', out.length === key.length && sha(key) === c.sha256 && worst <= 1, 'biggest gap ' + worst); close++; gap = Math.max(gap, worst);
}
ok('the made-up runs cover all three kinds of run and all three filters', ['ATTRIBUTES', 'TRIANGLES', 'INDICES'].every(m => FX.some(c => c.mode === m)) && ['OCTAHEDRAL', 'QUATERNION', 'EXPONENTIAL'].every(f => FX.some(c => c.filter === f)));

// 2. the worked example in the published format (Appendix A, attributes): ten bytes that hold 16 changes, 4 bits each
{ const eg = [0x17, 0x5f, 0xf0, 0xbc, 0x77, 0xa9, 0x21, 0x00, 0x34, 0xb5], changes = [-1, -4, -3, 26, -91, 0, -6, 6, -4, -4, 5, -5, 1, -1, 0, 0];
  // 16 elements of 4 bytes: the first byte of each changes as the example says, the other three never change; the tail's element is 9, 0, 0, 0
  const run = Uint8Array.from([0xa0, 0x02, ...eg, 0x00, 0x00, 0x00, ...new Array(28).fill(0), 9, 0, 0, 0]), out = M.unpack(16, 4, run, 'ATTRIBUTES');
  let v = 9, good = true; for (let i = 0; i < 16; i++) { v = (v + changes[i]) & 255; if (out[i * 4] !== v || out[i * 4 + 1] || out[i * 4 + 2] || out[i * 4 + 3]) good = false; }
  ok('the published example: its ten bytes give the sixteen changes the format says', good, Array.from(out.filter((_, i) => i % 4 === 0)).join());
  ok('the same run with a byte missing is refused', refuses(() => M.unpack(16, 4, run.subarray(0, run.length - 1), 'ATTRIBUTES')));
  ok('and with a byte too many', refuses(() => M.unpack(16, 4, Uint8Array.from([...run, 0]), 'ATTRIBUTES'))); }
// by hand, from the format's words: one triangle given in full (code 0xfe with 0x00: corners 0, 1, 2), then one sharing its newest edge with a new corner (code 0x00)
{ const run = Uint8Array.from([0xe1, 0xfe, 0x00, 0x00, ...new Array(16).fill(0)]), out = M.unpack(6, 2, run, 'TRIANGLES');
  ok('two triangles written by hand: 0 1 2, then its newest edge (0 to 2) with corner 3', Array.from(new Uint16Array(out.buffer)).join() === '0,1,2,0,2,3', Array.from(new Uint16Array(out.buffer)).join()); }
// by hand: an index run 5, 6, 1000 (the first two on one running value, the third on the other)
{ const z = v => v < 0 ? ~(v << 1) : v << 1, num = (k, d) => { let v = (z(d) << 1 | k) >>> 0; const b = []; do { b.push(v & 127 | (v > 127 ? 128 : 0)); v >>>= 7; } while (v); return b; };
  const run = Uint8Array.from([0xd1, ...num(0, 5), ...num(0, 1), ...num(1, 1000), 0, 0, 0, 0]), out = M.unpack(3, 4, run, 'INDICES');
  ok('an index run written by hand: 5, 6, 1000', Array.from(new Uint32Array(out.buffer)).join() === '5,6,1000'); }
// by hand: the filters' own sums on simple numbers
{ const plain = (cnt, st, vals) => { const b = Buffer.alloc(cnt * st); vals(b); return b; };
  // an ATTRIBUTES run that stores `bytes` as they are (every group "a byte each"), counted from a tail of zeros
  const store = (cnt, st, b) => { const groups = (cnt + 15) >> 4, parts = [0xa0]; for (let k = 0; k < st; k++) { for (let g = 0; g < (groups + 3) >> 2; g++) parts.push(0xff); let last = 0; for (let g = 0; g < groups; g++) for (let i = 0; i < 16; i++) { const e = g * 16 + i, v = e < cnt ? b[e * st + k] : last, d = (v - last) & 255; parts.push(d & 128 ? (~(d << 1)) & 255 : (d << 1) & 255); last = v; } } return Uint8Array.from([...parts, ...new Array(Math.max(st, 32)).fill(0)]); };
  const b1 = plain(2, 4, b => { b.writeInt8(0, 0); b.writeInt8(0, 1); b.writeInt8(127, 2); b.writeInt8(5, 3); b.writeInt8(127, 4); b.writeInt8(0, 5); b.writeInt8(127, 6); b.writeInt8(-7, 7); });
  const o1 = new Int8Array(M.unpack(2, 4, store(2, 4, b1), 'ATTRIBUTES', 'OCTAHEDRAL').buffer);
  ok('octahedral by hand: (0, 0) is straight ahead and (1, 0) is to the right; the fourth number passes through', Array.from(o1).join() === '0,0,127,5,127,0,0,-7', Array.from(o1).join());
  const b2 = plain(1, 8, b => { b.writeInt16LE(0, 0); b.writeInt16LE(0, 2); b.writeInt16LE(0, 4); b.writeInt16LE(2047 & ~3 | 2, 6); });
  const o2 = new Int16Array(M.unpack(1, 8, store(1, 8, b2), 'ATTRIBUTES', 'QUATERNION').buffer);
  ok('quaternion by hand: three noughts and "the third was left out" gives a turn of 0, 0, 1, 0', Array.from(o2).join() === '0,0,32767,0', Array.from(o2).join());
  const b3 = plain(3, 4, b => { b.writeInt32LE((-1 << 24) | 3, 0); b.writeInt32LE(((4 << 24) | (0xffffff & -5)) | 0, 4); b.writeInt32LE(0, 8); });
  const o3 = new Float32Array(M.unpack(3, 4, store(3, 4, b3), 'ATTRIBUTES', 'EXPONENTIAL').buffer);
  ok('exponential by hand: 3 halves, minus 5 sixteens, nought', o3[0] === 1.5 && o3[1] === -80 && o3[2] === 0, Array.from(o3).join()); }

// 3. the format's own rules for how a run may be laid out
ok('a run laid out as the format allows is not turned away', M.layout(10, 16, 'ATTRIBUTES', 'NONE') === null && M.layout(9, 2, 'TRIANGLES', 'NONE') === null && M.layout(7, 4, 'INDICES', 'NONE') === null && M.layout(3, 8, 'ATTRIBUTES', 'QUATERNION') === null);
for (const [what, a] of [['a stride of 3', [10, 3, 'ATTRIBUTES', 'NONE']], ['a stride over 256', [10, 260, 'ATTRIBUTES', 'NONE']], ['a stride of 0', [10, 0, 'ATTRIBUTES', 'NONE']], ['triangles not in threes', [10, 2, 'TRIANGLES', 'NONE']], ['whole numbers with a stride of 8', [9, 8, 'TRIANGLES', 'NONE']], ['whole numbers with a filter', [9, 4, 'INDICES', 'OCTAHEDRAL']],
  ['octahedral with a stride of 12', [4, 12, 'ATTRIBUTES', 'OCTAHEDRAL']], ['quaternion with a stride of 4', [4, 4, 'ATTRIBUTES', 'QUATERNION']], ['a mode the format has not', [4, 4, 'BOGUS', 'NONE']], ['a filter the format has not', [4, 4, 'ATTRIBUTES', 'BOGUS']], ['a count that is not whole', [4.5, 4, 'ATTRIBUTES', 'NONE']], ['a count below nought', [-1, 4, 'ATTRIBUTES', 'NONE']], ['a mode named like a built-in', [4, 4, 'constructor', 'NONE']]])
  ok(what + ' is turned away, with why', typeof M.layout(...a) === 'string' && refuses(() => M.unpack(a[0], a[1], new Uint8Array(64), a[2], a[3])));
ok('a run whose bytes are not given is refused', refuses(() => M.unpack(4, 4, 'hello', 'ATTRIBUTES')) && refuses(() => M.unpack(4, 4, null, 'ATTRIBUTES')));
ok('nothing to unpack gives nothing', M.unpack(0, 4, Uint8Array.from([0xa0, ...new Array(32).fill(0)]), 'ATTRIBUTES').length === 0);

// 4. damage. A run cut short anywhere, or added to, is refused; a first byte of another kind is refused; and after any one-bit
//    change it either refuses or gives exactly count x stride bytes (it never hangs, and never gives more or less)
const some = ['attributes, 257 of 16 bytes, big and small steps', 'attributes, 17 of 8 bytes, medium steps', 'triangles, made-up corners near each other', 'triangles, made-up corners far apart, 4-byte numbers', 'index run, two runs woven together', 'index run, made up, 4-byte numbers'].map(nm => FX.find(c => c.name === nm));
ok('the runs picked for damage are all there', some.every(Boolean));
for (const c of some.filter(Boolean)) {
  const good = un64(c.packed); let cut = 0, more = 0, flips = 0, odd = 0; const t0 = Date.now();
  for (let k = 0; k < good.length; k += good.length > 3000 ? 7 : 1) if (!refuses(() => M.unpack(c.count, c.stride, good.subarray(0, k), c.mode, c.filter))) cut++;
  for (const extra of [[0], [0xff], [1, 2, 3], new Array(16).fill(0), new Array(32).fill(0)]) if (!refuses(() => M.unpack(c.count, c.stride, Uint8Array.from([...good, ...extra]), c.mode, c.filter))) more++;
  for (let at = 0; at < good.length; at += good.length > 3000 ? 5 : 1) for (let bit = 0; bit < 8; bit++) { const b = Uint8Array.from(good); b[at] ^= 1 << bit; flips++; try { const o = M.unpack(c.count, c.stride, b, c.mode, c.filter); if (o.length !== c.count * c.stride) odd++; } catch (e) { if (!/cannot be read/.test(e.message)) odd++; } }
  ok(c.name + ': cut short is always refused', cut === 0, cut + ' read');
  ok(c.name + ': added to is always refused', more === 0, more + ' read');
  ok(c.name + ': ' + flips + ' one-bit changes, each refused or read to its full size, in good time', odd === 0 && Date.now() - t0 < 20000, odd + ' odd');
  for (const first of [0x00, 0xa1, 0xe0, 0xd0, 0xff]) if (first !== good[0]) { const b = Uint8Array.from(good); b[0] = first; ok(c.name + ': a first byte of 0x' + first.toString(16) + ' is refused', refuses(() => M.unpack(c.count, c.stride, b, c.mode, c.filter))); }
  ok(c.name + ': read as another kind of run, it is refused', ['ATTRIBUTES', 'TRIANGLES', 'INDICES'].filter(m => m !== c.mode).every(m => refuses(() => M.unpack(m === 'TRIANGLES' ? 3 : 4, m === 'ATTRIBUTES' ? 4 : 2, good, m))));
}
// a count far bigger than the run holds is refused (after only a little work), not half read
ok('a count far bigger than the run holds is refused', some.filter(Boolean).every(c => refuses(() => M.unpack(c.mode === 'TRIANGLES' ? 3e6 : 1e6, c.stride, un64(c.packed), c.mode, c.filter))));
// filters on numbers the format calls not allowed (a "one" of nought, the far ends) still give an answer of the right size, never a stop
{ const wild = (cnt, st, mode) => { const b = new Uint8Array(cnt * st); for (let i = 0; i < b.length; i++) b[i] = (i * 73 + 11) & 255; b.fill(0, 0, st); b.fill(0x80, st, 2 * st); b.fill(0x7f, 2 * st, 3 * st); const groups = (cnt + 15) >> 4, parts = [0xa0]; for (let k = 0; k < st; k++) { for (let g = 0; g < (groups + 3) >> 2; g++) parts.push(0xff); let last = 0; for (let g = 0; g < groups; g++) for (let i = 0; i < 16; i++) { const e = g * 16 + i, v = e < cnt ? b[e * st + k] : last, d = (v - last) & 255; parts.push(d & 128 ? (~(d << 1)) & 255 : (d << 1) & 255); last = v; } } return M.unpack(cnt, st, Uint8Array.from([...parts, ...new Array(Math.max(st, 32)).fill(0)]), 'ATTRIBUTES', mode); };
  ok('the filters on numbers that are not allowed still give a whole answer', wild(40, 4, 'OCTAHEDRAL').length === 160 && wild(40, 8, 'OCTAHEDRAL').length === 320 && wild(40, 8, 'QUATERNION').length === 320 && wild(40, 12, 'EXPONENTIAL').length === 480); }

// 5. the file itself
{ const src = fs.readFileSync(require.resolve('../server/meshopt.js'), 'utf8');
  ok('it says what it is and whose it is', M.VERSION === '1.0.0' && /© 2026 bitmap22/.test(src) && /written for the portal from the published format alone/i.test(src));
  ok('nothing in it runs text as code, fetches, or loads another file', !/\beval\s*\(|new Function|\bimport\s*\(|\bfetch\s*\(|XMLHttpRequest|WebAssembly|require\s*\(/.test(src));
  ok('no look-behind in the file (older iPhones)', !/\(\?<[=!]/.test(src)); }

console.log(bad ? bad + ' of ' + n + ' Meshopt Read checks FAILED' : 'All ' + n + ' Meshopt Read checks passed (Meshopt Read ' + M.VERSION + '): ' + exact + ' plain runs the same byte for byte, ' + close + ' filtered runs within one step (biggest gap ' + gap + ')');
process.exit(bad ? 1 : 0);
