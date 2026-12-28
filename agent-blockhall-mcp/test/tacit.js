// Tacit Read's own checks, with no network: real transactions, one message of each kind built byte by byte from Tacit's written rules
// (github.com/z0r0z/tacit, SPEC.md), and what the reader must never do: guess, or fall over.
// Run: node agent-blockhall-mcp/test/tacit.js
// © 2026 bitmap22. All rights reserved.
'use strict';
const T = require('../server/tacit.js'), crypto = require('crypto');
let n = 0, bad = 0; const ok = (what, pass, more) => { n++; if (!pass) { bad++; console.log('FAILED: ' + what + (more !== undefined ? ' | ' + JSON.stringify(more, (k, v) => typeof v === 'bigint' ? String(v) : v).slice(0, 400) : '')); } };
const r = l => crypto.randomBytes(l), u = (l, v) => { const b = Buffer.alloc(l); let x = BigInt(v); for (let i = 0; i < l; i++) { b[i] = Number(x & 255n); x >>= 8n; } return b; };
const c = (...a) => Buffer.concat(a.map(x => typeof x === 'number' ? Buffer.from([x]) : Buffer.from(x))), proof = l => c(u(2, l), r(l)), notes = k => c(k, r(41 * k));
const TAC = Buffer.from('f0bbe868af10c6c67652a99709bf32048d1aa7194efe3e9a1ef1bde43f94762b', 'hex'), OWN = Buffer.from('29cdb4adf1001cea2ef70a48d0638b4296b919a361ef645444db59779369290f', 'hex');
const push = d => c(...(d.length < 76 ? [d.length] : d.length < 256 ? [76, d.length] : [77, u(2, d.length)]), d);
const script = m => { const P = []; for (let i = 0; i < m.length; i += 520) P.push(push(m.subarray(i, i + 520))); return new Uint8Array(c(32, r(32), 0xac, 0, 0x63, 5, 'TACIT', 1, 1, ...P, 0x68)); };
const ZERO = Buffer.alloc(32);
const KINDS = [   // [the message, its kind, its first line, its box]
  [c(0x21, 4, 'WXYZ', 6, r(41), proof(300), r(32), u(2, 6), 'ipfs:/'), 'make', 'makes a new token: WXYZ', 'WXYZ|new token'],
  [c(0x22, TAC, r(64), notes(4), proof(600)), 'send', 'sends TAC', 'TAC|sent'], [c(0x23, OWN, r(64), notes(2), proof(700)), 'send', 'sends token 29cdb4ad…', '29cdb4ad|sent'],
  [c(0x24, TAC, r(32), r(41), proof(600), r(64)), 'more', 'makes more TAC', 'TAC|more made'],
  [c(0x25, TAC, u(8, 150000000), r(64), 0), 'burn', 'destroys 1.5 TAC', 'TAC|1.5 destroyed'], [c(0x25, OWN, u(8, 5000), r(64), notes(2), proof(50)), 'burn', 'destroys 5,000 units of token 29cdb4ad…', '29cdb4ad|5,000 units destroyed'],
  [c(0x26, TAC, 1, r(64), notes(1), proof(600)), 'trade', 'trades TAC for bitcoin', 'TAC|traded'], [c(0x3C, TAC, 2, r(64), notes(2), proof(600)), 'trade', 'trades TAC for bitcoin', 'TAC|traded'],
  [c(0x27, 5, 'HELLO', 2, u(8, 2100000000), u(8, 100000), u(4, 980000), u(4, 990000), u(2, 0)), 'open', 'opens a new token anyone can mint: HELLO', 'HELLO|new token'],
  [c(0x28, OWN, r(32), r(33), u(8, 100000), r(32)), 'mint', 'mints 100,000 units of token 29cdb4ad…', '29cdb4ad|100,000 units minted'],
  [c(0x2B, TAC, r(128)), 'to-eth', 'sends TAC over to Ethereum', 'TAC|to Ethereum', b => { b[85] = 0; }],
  [c(0x2B, OWN, u(8, 1000), u(8, 10), r(32), u(4, 9), 3, 'ABC', 2, 2, r(64)), 'drop', 'puts aside 10 ABC for people to claim', 'ABC|10 to claim'], [c(0x2B, OWN, u(8, 1000), u(8, 10), r(32), u(4, 9), 9, 'ABCDEFGHI', 2, 2, r(64)), 'drop', 'puts aside 10 ABCDEFGHI for people to claim', 'ABCDEFGHI|10 to claim'],
  [c(0x2B, TAC, u(8, 100000000), u(8, 0), r(128)), 'drop-back', 'takes back 1 TAC nobody claimed', 'TAC|1 taken back'], [c(0x2C, TAC, r(32), r(33), u(8, 100000000), r(32), u(2, 0)), 'claim', 'claims 1 TAC', 'TAC|1 claimed'],
  [c(0x2D, 1, TAC, OWN, u(8, 100000000), u(8, 7), u(8, 9), r(394), r(9)), 'pool-open', 'opens a trading pool with 1 TAC and 7 units of token 29cdb4ad…', 'TAC|new pool'],
  [c(0x2E, TAC, OWN, u(8, 3), u(8, 100000000), u(8, 7), r(2 * 234 + 128), proof(200)), 'pool-out', 'takes 1 TAC and 7 units of token 29cdb4ad… out of a trading pool', 'TAC|pool'],
  [c(0x32, r(32), 1, u(8, 9), u(8, 9), u(8, 1000), u(8, 900), u(8, 1100), u(8, 77), u(8, 70), u(8, 0), 0, u(4, 9), r(164), proof(600), r(128)), 'swap', 'swaps one token for another in a trading pool', 'swap|'],
  [c(0x33, 2, TAC, OWN, u(8, 5), u(4, 9), r(33), r(134), r(36), r(98), proof(600), r(128)), 'route', 'swaps TAC for token 29cdb4ad… through 2 trading pools', 'TAC|swapped'],
  [c(0x39, r(32), TAC, r(64), notes(1), proof(600)), 'send-bound', 'sends TAC, in a way that can be spent on Ethereum too', 'TAC|sent'],
  [c(0x5B, TAC, 1, r(49), u(8, 100000000), r(32), u(8, 25000), r(64), 2, r(74), proof(600)), 'bid', 'sells 1 TAC to a buyer who had already signed', 'TAC|1 sold'],
  [c(0x65, TAC, r(128)), 'from-eth', 'brings TAC over from Ethereum', 'TAC|from Ethereum'], [c(0x66, r(196)), 'lock', 'locks bitcoin to back cBTC', 'bitcoin locked|'], [c(0x67, r(108)), 'unlock', 'unlocks the bitcoin behind some cBTC', 'bitcoin unlocked|'],
  [c(0x6C, TAC, 1, 2, r(2000)), 'shield', 'moves TAC into the shielded pool, where its owner is hidden too', 'TAC|shielded'],
  [c(0x6D, TAC, r(40), 1, r(32), 1, r(89), 0, 0, proof(2080)), 'shielded', 'moves TAC inside the shielded pool: who and how many are both hidden', 'TAC|shielded'], [c(0x6D, TAC, r(40), 1, r(32), 1, r(89), 1, r(861), 0, proof(2080)), 'unshield', 'takes TAC out of the shielded pool', 'TAC|unshielded']];
for (const [m, type, say, box, fix] of KINDS) {
  if (fix) fix(m); const g = T.read(script(m), 0), w = T.word(g); ok(type + ' (0x' + m[0].toString(16) + ')', g && g.type === type && !g.bad && T.say(g)[0][1] === say && w.a + '|' + w.b === box, [g, T.say(g)[0], w]);
  if (![0x2D, 0x6C, 0x6D].includes(m[0])) { ok(type + ', cut short, is not counted', T.read(script(m.subarray(0, m.length - 1)), 0).bad === true); ok(type + ', with a byte too many, is not counted', T.read(script(c(m, 7)), 0).bad === true); }
}
const op = T.say(T.read(script(KINDS.find(k => k[1] === 'open')[0]), 0)); ok('an open mint\'s limits', JSON.stringify(op.slice(1)) === JSON.stringify([['most there can be', '21,000,000'], ['each mint', '1,000'], ['from block', '980,000'], ['until block', '990,000']]), op);
ok('a fixed supply is told from one that can grow', T.read(script(c(0x21, 1, 'A', 0, r(41), proof(9), ZERO, u(2, 0))), 0).more === false && T.read(script(KINDS[0][0]), 0).more === true);
ok('a hidden amount is said to be hidden', T.say(T.read(script(KINDS[1][0]), 0))[1][1].startsWith('hidden'));
const S = script(KINDS[1][0]); ok('Tacit reads only the first input, but a shielded move on any', T.read(S, 1).bad === true && T.read(script(KINDS[KINDS.length - 1][0]), 3).type === 'unshield');
ok('a kind it does not know is said so', T.read(script(c(0x7F, r(9))), 0).type === 'unknown');
ok('not Tacit', [null, new Uint8Array(0), S.subarray(0, S.length - 1), new Uint8Array(c(S, 0x51)), Object.assign(S.slice(), {37: 0x74}), Object.assign(S.slice(), {43: 2}), Object.assign(S.slice(), {33: 0xad})].every(x => T.read(x, 0) === null));
// real ones: the script each transaction's first input opened
const REAL = require('./tacit-fixtures.json');
for (const [h, i, hex, type, say] of REAL) { const g = T.read(Uint8Array.from(Buffer.from(hex, 'hex')), 0); ok('real, block ' + h + ', transaction ' + i, g && g.type === type && T.say(g)[0][1] === say, g); }
let fell = 0, tried = 0; for (const s of [...KINDS.map(k => script(k[0])), ...REAL.map(x => Uint8Array.from(Buffer.from(x[2], 'hex')))]) for (let i = 0; i < 400; i++) { tried++; const z = s.slice(0, i % 3 ? s.length : Math.floor(Math.random() * s.length)); if (z.length) z[Math.floor(Math.random() * Math.min(z.length, 240))] ^= 1 + i % 255; try { const g = T.read(z, i % 2); T.say(g); T.word(g); } catch (e) { fell++; } }
ok('it never falls over (' + tried + ' broken messages tried)', !fell, fell);
console.log(bad ? bad + ' of ' + n + ' Tacit checks FAILED' : 'All ' + n + ' Tacit checks passed'); process.exit(bad ? 1 : 0);
