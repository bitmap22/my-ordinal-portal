// Counterparty Read's own checks, with no network: real transactions from 2014 to 2026 and made-up messages of the rarer kinds, each
// read the same by Counterparty's own open reader when they were written down; and what the reader must never do: guess, or fall over.
// Run: node agent-blockhall-mcp/test/counterparty.js
// © 2026 bitmap22. All rights reserved.
'use strict';
const C = require('../server/counterparty.js'), F = require('./counterparty-fixtures.json');
let n = 0, bad = 0;
const ok = (what, pass, more) => { n++; if (!pass) { bad++; console.log('FAILED: ' + what + (more !== undefined ? ' | ' + JSON.stringify(more).slice(0, 600) : '')); } };
const U = h => Uint8Array.from(Buffer.from(h, 'hex')), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
for (const x of F.real) { const m = C.read(U(x.raw), x.block); ok('block ' + x.block + ' ' + x.txid.slice(0, 12), same(m, x.reads), m); }
for (const x of F.made) { const m = C.decode(U(x.message), x.block, {to: null, toSats: 0}); ok('made-up ' + x.reads.type + ' at ' + x.block, same(JSON.parse(JSON.stringify(m)), x.reads), m); }
// every one says something, in words with nothing missing
for (const x of F.real.concat(F.made)) { const L = C.say(x.reads), W = C.word(x.reads), t = JSON.stringify([L, W]); ok('words for ' + x.reads.type + ' at ' + x.block, L.length > 0 && L[0][1].length > 5 && W.a && !/undefined|null|NaN|\[object/.test(t), [L, W]); }
// an amount is shown in whole ones only where the bytes settle it
const send = F.real.find(x => x.reads.type === 'send' && x.reads.what.asset !== 'XCP').reads;
ok('an asset that may or may not split is counted in units, both readings told', /units? of /.test(C.say(send)[0][1]) && C.say(send).some(r => r[0] === 'units'));
ok('XCP always splits', C.howMany({asset: 'XCP', q: '150000000', splits: true}) === '1.5' && C.howMany({asset: 'X', q: '1234567', splits: false}) === '1,234,567');
// nothing makes it fall over: every message cut short at every length, and with each byte changed
let fell = 0, tried = 0; for (const x of F.real) { const b = U(x.raw); for (let i = 0; i < b.length; i += 3) { for (const v of [b.subarray(0, i), Object.assign(b.slice(), {[i]: b[i] ^ 0x55})]) { tried++; try { const m = C.read(v, x.block); if (m) { C.say(m); C.word(m); } } catch (e) { fell++; if (fell < 4) console.log(x.txid, i, String(e.stack).slice(0, 300)); } } } }
ok('it never falls over (' + tried.toLocaleString('en-US') + ' broken transactions tried)', !fell, fell);
ok('nothing before Counterparty began', F.real.filter(x => x.block < 333500).every(x => C.read(U(x.raw), 278309) === null));
// its addresses: one of each kind
const A = h => C.addrOf(U(h));
ok('addresses', A('76a914818895f3dc2c178629d3d2d8fa3ec4a3f817982188ac') === '1CounterpartyXXXXXXXXXXXXXXXUWLpVr' && A('0014751e76e8199196d454941c45d1b3a323f1433bd6') === 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4' && A('512079be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798') === 'bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0' && A('a914b472a266d0bd89c13706a4132ccfb16f7c3b9fcb87') === '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy');
console.log(bad ? bad + ' of ' + n + ' Counterparty checks FAILED' : 'All ' + n + ' Counterparty checks passed'); process.exit(bad ? 1 : 0);
