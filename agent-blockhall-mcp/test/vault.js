// Quantum Vault Read's own checks, with no network: the reader on real Bitcoin transactions (kept in vault-fixtures.json), and on
// every way of damaging a real lock. Run: node agent-blockhall-mcp/test/vault.js
// © 2026 bitmap22. All rights reserved.
'use strict';
const V = require('../server/vault.js'), FX = require('./vault-fixtures.json').txs, crypto = require('crypto');
let n = 0, bad = 0;
const ok = (what, pass, more) => { n++; if (!pass) { bad++; console.log('FAILED: ' + what + (more ? ' | ' + more : '')); } };
const bytes = id => Uint8Array.from(Buffer.from(FX[id], 'hex'));
const OPEN_SW = 'aa73b4816285c47069c989753a756c0afe24924a7140fd4456d8c1459e3bc8b7', VAULT_SW = '287ee9f21a63c07d6f924ef5753461d276c02cce8fb9ee6f26e6499c193e2ad3';
const MAKE_PQB = '22da901344a7624b96d12bdabab678a113f38c8fe0ebc6964949dee8f9e61726', OPEN_PQB = 'eab72471c94ce322a1aeba32e019a6176c4211a24738709d84b910316706c898', VAULT_PQB = '2fd631e98c8ee275980b3c08812efb3f7d0fa2273e9b677b3bc31824d48a93a7';
const OPEN_LEG = 'ec6e77343c41b96a5bd141687aabf792ef4d2dd151bb6d439701372249b445f2', VAULT_LEG = '7a7d29122b77a77e42b7f3f2f371ceb9d34dfcf071fdf61e899c2568793c1f21';

// 1. its own SHA-256 agrees with Node's, and it works out each transaction's id from its bytes
for (const s of ['', 'abc', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(64), 'a'.repeat(1000)]) ok('sha256 of ' + s.length + ' letters', V.hex(V.sha256(Buffer.from(s))) === crypto.createHash('sha256').update(s).digest('hex'));
for (const id in FX) ok('the id of ' + id.slice(0, 8), V.readTx(bytes(id), 0).id() === id);

// 2. the real locks, each from its own transaction
const part = (id, f) => { const X = bytes(id), T = V.readTx(X, 0); return f(X, T); };
const swLock = part(OPEN_SW, (X, T) => { const w = T.ins[0].w, l = w[w.length - 1]; return X.subarray(l[0], l[1]); });
const pqbLock = part(MAKE_PQB, (X, T) => X.subarray(T.outs[0].spk[0], T.outs[0].spk[1])), pqbLock2 = part(VAULT_PQB, (X, T) => X.subarray(T.outs[0].spk[0], T.outs[0].spk[1]));
const legLock = part(VAULT_LEG, (X, T) => X.subarray(T.outs[0].spk[0], T.outs[0].spk[1]));
const d = (l, w) => { const r = V.lockDesign(l, w); return r ? r.design : null; };
ok('the SegWit lock from block 978,456', d(swLock, 'witness') === 'espresso-pqsb-segwit' && swLock.length === 2205);
ok('its numbers', (r => r.hashes === 90 && r.hashChecks === 10 && r.signatureChecks === 10 && r.name === 'Espresso PQSB (SegWit)')(V.lockDesign(swLock, 'witness')));
ok('a SegWit lock is not taken for a written-out one', d(swLock, 'output') === null);
ok('the Fireblocks lock made in block 978,560', d(pqbLock, 'output') === 'fireblocks-pqb' && pqbLock.length === 4696);
ok('the Fireblocks lock made in block 978,393', d(pqbLock2, 'output') === 'fireblocks-pqb');
ok('the Espresso Legacy lock made in block 978,535', d(legLock, 'output') === 'espresso-pqsb-legacy' && legLock.length === 9987);
ok('a written-out lock is not taken for a SegWit one', d(pqbLock, 'witness') === null && d(legLock, 'witness') === null);
ok('with no place named, each is still told apart', d(swLock) === 'espresso-pqsb-segwit' && d(pqbLock) === 'fireblocks-pqb' && d(legLock) === 'espresso-pqsb-legacy');

// 3. every single-bit change to each real lock: it may only still be read as a vault when the change is inside pushed data
//    (for the Fireblocks lock: only inside one of its 20-byte hashes, since every other value in it is fixed)
function pushMap(b) { const m = new Uint8Array(b.length); let p = 0; while (p < b.length) { const c = b[p++]; let l = -1; if (c >= 1 && c <= 75) l = c; else if (c === 76) l = b[p++]; else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } if (l >= 0) { m.fill(l === 20 ? 2 : 1, p, p + l); p += l; } } return m; }
function flips(name, lock, where, need, step) {
  const m = pushMap(lock); let tried = 0, kept = 0, wrong = 0;
  for (let at = 0; at < lock.length; at += step) for (let bit = 0; bit < 8; bit++) { const c = Uint8Array.from(lock); c[at] ^= 1 << bit; tried++; if (!V.lockDesign(c, where)) continue; kept++; if (m[at] < need) wrong++; }
  ok(name + ': no change outside its data is still read as a vault (' + tried + ' tried, ' + kept + ' still read)', wrong === 0 && kept > 0, wrong + ' wrong');
}
flips('SegWit lock', swLock, 'witness', 1, 1);
flips('Fireblocks lock', pqbLock, 'output', 2, 1);
flips('Espresso Legacy lock', legLock, 'output', 1, 3);
// cut short, added to, or one piece taken out
for (const [name, l, w] of [['SegWit', swLock, 'witness'], ['Fireblocks', pqbLock, 'output'], ['Legacy', legLock, 'output']]) {
  let hit = 0; for (let k = 1; k < l.length; k += 5) if (V.lockDesign(l.subarray(0, k), w)) hit++;
  for (const extra of [[0x51], [0x75], [0x00], [0xac]]) { if (V.lockDesign(Uint8Array.from([...l, ...extra]), w)) hit++; if (V.lockDesign(Uint8Array.from([...extra, ...l]), w)) hit++; }
  ok(name + ' lock cut short or added to is not read as a vault', hit === 0, hit + ' read');
}
ok('a SegWit lock with one signature check taken out still has the design\'s shape (9 checks), with five taken out it has not',
  (() => { const g = Buffer.from('7853' + '79ad5379' + '82', 'hex'); const at = Buffer.from(swLock).lastIndexOf(g); const one = Buffer.concat([swLock.subarray(0, at), swLock.subarray(at + 15)]); let five = Buffer.from(swLock); for (let k = 0; k < 5; k++) { const a = five.lastIndexOf(g); five = Buffer.concat([five.subarray(0, a), five.subarray(a + 15)]); }
    const r1 = V.lockDesign(one, 'witness'), r5 = V.lockDesign(five, 'witness'); return !!r1 && r1.signatureChecks === 9 && r5 === null; })());

// 4. ordinary locks and junk are never read as a vault
const multisig = n => Buffer.concat([Buffer.from([0x50 + n]), ...Array.from({length: n}, (_, i) => Buffer.concat([Buffer.from([33, 2]), Buffer.alloc(32, i + 1)])), Buffer.from([0x50 + n, 0xae])]);
const junk = [['nothing', new Uint8Array(0)], ['3,000 zero bytes', new Uint8Array(3000)], ['a 2-of-2', multisig(2)], ['a 15-of-15', multisig(15)], ['2,500 pushes of 20 bytes only', Buffer.concat(Array.from({length: 119}, () => Buffer.concat([Buffer.from([20]), Buffer.alloc(20, 7)])))],
  ['an inscription-like script', Buffer.concat([Buffer.from([32]), Buffer.alloc(32, 3), Buffer.from('ac0063036f7264010118746578742f706c61696e3b636861727365743d7574662d3800', 'hex'), ...Array.from({length: 6}, () => Buffer.concat([Buffer.from([0x4d, 0x08, 0x02]), Buffer.alloc(520, 65)])), Buffer.from([0x68])])],
  ['random bytes', crypto.createHash('sha512').update('x').digest()], ['a push that runs off the end', Buffer.from([0x4d, 0xff, 0xff, 1, 2, 3])]];
for (let k = 0; k < 40; k++) junk.push(['made-up bytes ' + k, crypto.pseudoRandomBytes ? Buffer.concat(Array.from({length: 40}, (_, i) => crypto.createHash('sha256').update(k + ':' + i).digest())) : Buffer.alloc(1280)]);
for (const [name, b] of junk) ok(name + ' is not a vault', V.lockDesign(b) === null && V.lockDesign(b, 'witness') === null && V.lockDesign(b, 'output') === null);

// 5. a whole block: a made-up one holding the real transactions (the first is skipped, as a block's first transaction always is)
const vi = v => v < 253 ? [v] : [253, v & 255, v >> 8];
const order = [VAULT_SW, OPEN_SW, MAKE_PQB, VAULT_PQB, OPEN_PQB, VAULT_LEG, OPEN_LEG];
const block = Uint8Array.from(Buffer.concat([Buffer.alloc(80), Buffer.from(vi(order.length + 1)), Buffer.from(FX[VAULT_SW], 'hex'), ...order.map(id => Buffer.from(FX[id], 'hex'))]));
const R = V.scanBlock(block);
ok('the block: three vaults made', R.made.length === 3 && R.made.map(m => m.tx + ':' + m.design).join() === [MAKE_PQB + ':fireblocks-pqb', VAULT_PQB + ':fireblocks-pqb', VAULT_LEG + ':espresso-pqsb-legacy'].join(), JSON.stringify(R.made.map(m => m.tx.slice(0, 8) + m.design)));
ok('each with its output, sats and where its coins came from', R.made[0].output === 0 && R.made[0].sats === 15000 && R.made[0].inputs.length === 2 && R.made[0].inputs[0].txid === 'a86596b54d7a4a5e62dcf6fb94cf5718f294642566ea91cdc1f3be8003070463' && R.made[0].inputs[0].vout === 0 && R.made[1].sats === 51175 && R.made[2].sats === 66428);
ok('the block: one SegWit vault opened', R.opened.length === 1 && R.opened[0].tx === OPEN_SW && R.opened[0].input === 0 && R.opened[0].spends.txid === VAULT_SW && R.opened[0].spends.vout === 4 && R.opened[0].lockSha256 === '30e66e1e24565e6524ef904d84da4c4cc743cde07bc834ff5d5cba985e2ecf79' && R.opened[0].proven === false);
ok('the block: two spends that may open a written-out vault', R.mayOpen.length === 2 && R.mayOpen[0].tx === OPEN_PQB && R.mayOpen[0].spends.txid === VAULT_PQB && R.mayOpen[1].tx === OPEN_LEG && R.mayOpen[1].spends.txid === VAULT_LEG);
ok('the block: its place in the block is counted from the second transaction', R.opened[0].n === 2 && R.made[0].n === 3);
ok('it says what it does not say', /does not say the lock is safe/.test(R.note));
ok('nothing in the block is listed as an unknown big lock', Array.isArray(R.unknown) && R.unknown.length === 0);
// a big written-out lock of no known design (a real one with one opcode changed) is listed as unknown, never as a vault
{ const X = Uint8Array.from(Buffer.from(FX[MAKE_PQB], 'hex')), T = V.readTx(X, 0); X[T.outs[0].spk[0]] = 0x75;   // (its first opcode, DEPTH, made DROP)
  const B2 = Uint8Array.from(Buffer.concat([Buffer.alloc(80), Buffer.from([2]), Buffer.from(FX[VAULT_SW], 'hex'), Buffer.from(X)])), R2 = V.scanBlock(B2);
  ok('a changed lock is not a vault, and is listed as unknown', R2.made.length === 0 && R2.unknown.length === 1 && R2.unknown[0].lockBytes === 4696 && R2.unknown[0].output === 0); }
ok('a block cut short is refused, not half read', (() => { try { V.scanBlock(block.subarray(0, block.length - 9)); return false; } catch (e) { return true; } })());
ok('something that is not a block is refused', (() => { try { V.scanBlock(new Uint8Array(10)); return false; } catch (e) { return true; } })());

// 6. each opening, checked against the coin it spends
const c1 = V.confirm(R.opened[0], bytes(VAULT_SW));
ok('the SegWit opening is proven by its vault\'s fingerprint', c1.proven === true && c1.design === 'espresso-pqsb-segwit' && c1.sats === 31559);
ok('not proven by some other transaction', V.confirm(R.opened[0], bytes(VAULT_PQB)).proven === false);
ok('not proven when the fingerprint is another lock\'s', V.confirm(Object.assign({}, R.opened[0], {lockSha256: 'f'.repeat(64)}), bytes(VAULT_SW)).proven === false);
ok('not proven when it names another output of the right transaction', V.confirm(Object.assign({}, R.opened[0], {spends: {txid: VAULT_SW, vout: 3}}), bytes(VAULT_SW)).proven === false);
const c2 = V.confirm(R.mayOpen[0], bytes(VAULT_PQB)), c3 = V.confirm(R.mayOpen[1], bytes(VAULT_LEG));
ok('the Fireblocks opening is proven by the written-out lock it spends', c2.proven === true && c2.design === 'fireblocks-pqb' && c2.sats === 51175);
ok('the Espresso Legacy opening is proven the same way', c3.proven === true && c3.design === 'espresso-pqsb-legacy' && c3.sats === 66428);
ok('a big unlock that spends an ordinary coin is not an opening', V.confirm(Object.assign({}, R.mayOpen[0], {spends: {txid: VAULT_SW, vout: 0}}), bytes(VAULT_SW)).proven === false);
ok('a damaged transaction is refused', (() => { try { const c = V.confirm(R.opened[0], bytes(VAULT_SW).subarray(0, 200)); return c.proven === false; } catch (e) { return true; } })());

// 7. what it tells people and agents
ok('three designs, each with who made it and when it can be seen', Object.keys(V.DESIGNS).length === 3 && Object.values(V.DESIGNS).every(x => x.name && x.by && x.seen));
ok('it never uses the word "safe" for a design', !/safe/i.test(JSON.stringify(V.DESIGNS)));
ok('no look-behind in the file (older iPhones)', !/\(\?<[=!]/.test(require('fs').readFileSync(require.resolve('../server/vault.js'), 'utf8')));

console.log(bad ? bad + ' of ' + n + ' Quantum Vault Read checks FAILED' : 'All ' + n + ' Quantum Vault Read checks passed (Quantum Vault Read ' + V.VERSION + ')');
process.exit(bad ? 1 : 0);
