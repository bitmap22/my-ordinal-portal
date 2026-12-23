// Checks for TAP Read (server/tap.js), without the network: real payouts from the chain, read the same as by a second reader, and
// made-up ones for every rule. Run: node agent-blockhall-mcp/test/tap.js   © 2026 bitmap22. All rights reserved.
'use strict';
const T = require('../server/tap.js'), M = require('../server/manifest.js'), F = require('./tap-fixtures.json').payouts;
let n = 0, bad = 0; const is = (what, a, b) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('WRONG ' + what + '\n   got      ' + JSON.stringify(a) + '\n   expected ' + JSON.stringify(b)); } };
const short = a => a.length > 24 ? a.slice(0, 11) + '…' + a.slice(-8) : a;
F.forEach((f, i) => { const m = T.read(JSON.parse(f.text), f.block);
  is('real ' + i + ' (block ' + f.block + ')', {pays: (m.pays || []).map(p => [p.token, p.amount, p.to]), sums: (m.sums || []).map(s => [s.token, s.amount]), people: m.people || 0, unread: m.unread || 0}, {pays: f.pays, sums: f.sums, people: f.people, unread: f.unread});
  const w = T.word(m), L = T.say(m, short); is('real ' + i + ' has words', !!(w.a && w.b && L.length && L.every(r => r[0] && r[1])), true); });
// made up: one rule each
const A1 = 'bc1p9lpne8pnzq87dpygtqdd9vd3w28fknwwgv362xff9zv4ewxg6was504w20', A2 = '1BitcoinEaterAddressDontSendf59kuE', H = 980000, ID = 'a'.repeat(64) + 'i0';
const send = (items, h) => T.read({p: 'tap', op: 'token-send', items}, h || H), auth = (redeem, h) => T.read({p: 'tap', op: 'token-auth', sig: {}, hash: '', salt: '', redeem}, h || H);
is('one payment', T.word(send([{tick: 'tap', amt: '455', address: A1}])), {a: 'tap', b: 'pays 455'});
is('two addresses', T.word(send([{tick: 'tap', amt: '1.5', address: A1}, {tick: 'TAP', amt: '2', address: A2}])), {a: 'tap', b: 'pays 3.5 to 2 addresses'});
is('two tokens', T.word(send([{tick: 'tap', amt: '1', address: A1}, {tick: 'gib', amt: '2', address: A1}])), {a: '2 TOKENS', b: 'pays 1 address'});
is('NAT by its name', [send([{tick: 'dmt-nat', amt: '5', address: A1}]).nat, T.word(send([{tick: 'DMT-NAT', amt: '5', address: A1}])).a], [true, 'NAT']);
is('no rounding', send([{tick: 'tap', amt: '0.1', address: A1}, {tick: 'tap', amt: '0.2', address: A1}, {tick: 'tap', amt: '0.000000000000000001', address: A1}]).sums[0].amount, '0.300000000000000001');
is('big amounts stay whole', send([{tick: 'x', amt: '123456789012345678901234567890.5', address: A1}]).sums[0].amount, '123456789012345678901234567890.5');
is('zeros go', [send([{tick: 'x', amt: '007.500', address: A1}]).sums[0].amount, send([{tick: 'x', amt: '100', address: A1}]).sums[0].amount], ['7.5', '100']);
for (const a of ['0', '0.0', '1,5', '-1', '+1', '1e5', '', ' ', '.5', '5.', 'abc', null, undefined, {}, [], true]) is('not an amount: ' + JSON.stringify(a), [send([{tick: 'x', amt: a, address: A1}]).pays.length, send([{tick: 'x', amt: a, address: A1}]).unread], [0, 1]);
is('a bare number: read before block 885,588, not since', [send([{tick: 'x', amt: 5, address: A1}], 885587).pays.length, send([{tick: 'x', amt: 5, address: A1}], 885588).pays.length], [1, 0]);
for (const a of ['0x91a91829c29ff22b574a76cacf4ca34ea3e04208', '', 'bc1', 'someone', null, 5, 'bc1p<script>']) is('not an address: ' + a, send([{tick: 'x', amt: '1', address: a}]).unread, 1);
is('an address in capitals', send([{tick: 'x', amt: '1', address: ' ' + A1.toUpperCase() + ' '}]).pays[0].to, A1);
is('no name, no payment', [send([{amt: '1', address: A1}]).unread, send([{tick: '  ', amt: '1', address: A1}]).unread], [1, 1]);
is('hidden letters go', send([{tick: 'ta\u200b\u202ep', amt: '1', address: A1}]).pays[0].token, 'tap');
is('a signed payout', [auth({auth: ID, items: [{tick: 'tap', amt: '9', address: A1}], data: ''}).type, auth({auth: ID, items: [{tick: 'tap', amt: '9', address: A1}], data: ''}).signer], ['signed payout', ID]);
is('a signer', T.word(T.read({p: 'tap', op: 'token-auth', auth: []}, H)), {a: 'SIGNER', b: 'set up to sign payouts'});
is('a signer cancelled', [T.word(T.read({p: 'tap', op: 'token-auth', cancel: ID}, H)).b, T.read({p: 'tap', op: 'token-auth', cancel: ID}, H).signer], ['cancelled', ID]);
is('steps count from block 952,317', [auth({auth: ID, actions: [{op: 'unstake'}], data: ''}, 952316), T.word(auth({auth: ID, actions: [{op: 'unstake'}], data: ''}, 952317)).b], [null, 'takes a stake back']);
is('a reward', T.word(auth({actions: [{op: 'claim-rwd', rt: 'dmt-nat'}], data: ''})), {a: 'NAT', b: 'collects a reward'});
is('a stake', T.word(auth({actions: [{op: 'stake', tick: 'tap', amt: '1000'}], data: ''})), {a: 'tap', b: 'stakes 1,000'});
is('a step with no words here', T.word(auth({actions: [{op: 'swap'}], data: ''})), {a: 'TAP', b: 'a signed step: swap'});
{ const m = send(Array.from({length: 40}, (_, i) => ({tick: 'tap', amt: '1', address: i % 2 ? A1 : '3' + 'J98t1WpEZ73CNmQviecrnyiWrnqRhWNL' + 'ABCDEFGHJK'[i % 10]}))), L = T.say(m); is('a long payout says how many more', L.find(r => r[0] === 'and more')[1], '29 more payments, all in its own text'); is('and shows 11', L.filter(r => /^to /.test(r[0])).length, 11); }
for (const o of [null, 5, 'x', [], {}, {p: 'brc-20', op: 'token-send', items: []}, {p: 'tap', op: 'token-mint', tick: 'x'}, {p: 'tap', op: 'token-send'}, {p: 'tap', op: 'token-send', items: 'x'}, {p: 'tap', op: 'token-send', items: []}, {p: 'tap', op: 'token-auth'}, {p: 'tap', op: 'token-auth', redeem: null}, {p: 'tap', op: 'token-auth', redeem: []}]) is('not one: ' + JSON.stringify(o), T.read(o, H), null);
is('before TAP began', T.read({p: 'tap', op: 'token-send', items: [{tick: 'x', amt: '1', address: A1}]}, 801992), null);
is('odd lines never stop it', send([null, 5, 'x', [], {tick: {}, amt: '1', address: A1}, {tick: 'x', amt: '1', address: A1}]).unread, 5);
is('a very long name is cut', send([{tick: 'z'.repeat(500), amt: '1', address: A1}]).pays[0].token.length, 32);
// the same words in the block reader: a block of one coinbase and one inscription holding a real payout
if (M.scanBlock && T.line) { const m = send([{tick: 'tap', amt: '455', address: A1}]); is('in one line', T.line(m), 'pays 455 tap to ' + A1); is('in one line, many', T.line(send([{tick: 'tap', amt: '1', address: A1}, {tick: 'tap', amt: '2', address: A2}])), 'pays 2 addresses, 3 tap in all'); }
if (bad) { console.log(bad + ' of ' + n + ' TAP checks went wrong'); process.exit(1); } console.log('All ' + n + ' TAP checks passed (TAP Read ' + T.VERSION + ')');
