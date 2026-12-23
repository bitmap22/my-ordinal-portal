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
// StarkWare QSB: four real vaults (made in blocks 945,090, 949,973, 958,306 and 977,737) and the openings of the last two (blocks 964,199 and 978,411)
const QSB_A = '4fab76e9b0538a49a77443030f8e0243a5d2558155647a839acea0efaa4edc91', QSB_B = 'ff70bb3068c8692e391c3f848118724365985547c2a30c1cfc425a86ff3e2072';
const QSB_C = '43d8d42e3c2b986cd3791eae6ee09775eab2b16b78705305ded2e7b45a23c8b4', OPEN_QSB_C = '305a24ffea912b9cf428f29ebf952321c96dab5bab284fc0d0801562f5abab07';
const QSB_D = '236815d32a7506558e31072b22f5886ddef79f8533b4f2ed7c739359b4b8da50', OPEN_QSB_D = '51856d2d5f13aa3ef4c2c35e32e56ef2c7f47ca2deb905ba5a3b106fb80ffb89';
// two real big locks of no design the reader knows (made in blocks 977,209 and 978,345): never to be read as a vault
const ODD_1 = '85bbc63e10c54cc69dfce0ba17f1dd9941c633cc48caa7f6de2c96f5de8bceed', ODD_2 = '8ebccf3b4eb3927d64883917408f0371c1eaf2b715f7a5ea13abbd0275ba68da';
// Espresso PQSB (SegWit), first version: the opening in block 978,245 and the transaction that made its vault (block 978,243)
const OPEN_SW1 = '9e663c2323a03d2f1aa9580739eeb1b0401c2fd8ee7ba8a5fefe806e8d478448', VAULT_SW1 = 'eba4784c157f531ea4152defaaef7fbe6ec4aba9b136c256c39709f1612eea9d';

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
const out0 = id => part(id, (X, T) => X.subarray(T.outs[0].spk[0], T.outs[0].spk[1]));
const qsbA = out0(QSB_A), qsbB = out0(QSB_B), qsbC = out0(QSB_C), qsbD = out0(QSB_D), odd1 = out0(ODD_1), odd2 = out0(ODD_2);
ok('the StarkWare lock made in block 945,090 (still resting)', d(qsbA, 'output') === 'starkware-qsb' && qsbA.length === 8703 && V.lockDesign(qsbA, 'output').hashes === 260);
ok('the StarkWare lock made in block 949,973 (still resting)', d(qsbB, 'output') === 'starkware-qsb' && qsbB.length === 9923 && V.lockDesign(qsbB, 'output').hashes === 300);
ok('the StarkWare lock made in block 958,306 (the first one opened, in block 964,199)', d(qsbC, 'output') === 'starkware-qsb' && qsbC.length === 9923);
ok('the StarkWare lock made in block 977,737', d(qsbD, 'output') === 'starkware-qsb' && qsbD.length === 9923 && V.lockDesign(qsbD, 'output').name === 'StarkWare QSB');
ok('a StarkWare lock is not taken for a SegWit one, and is told apart with no place named', d(qsbC, 'witness') === null && d(qsbC) === 'starkware-qsb');
ok('the big lock made in block 977,209 (StarkWare\'s shape with an ordinary key put in front) is of no design it knows', d(odd1) === null && odd1.length === 9954);
ok('the big lock made in block 978,345 is of no design it knows', d(odd2) === null && odd2.length === 9846);
const sw1Lock = part(OPEN_SW1, (X, T) => { const w = T.ins[0].w, l = w[w.length - 1]; return X.subarray(l[0], l[1]); });
ok('the first-version SegWit lock from block 978,245', d(sw1Lock, 'witness') === 'espresso-pqsb-segwit' && sw1Lock.length === 2165);
ok('its numbers', (r => r.hashes === 88 && r.hashChecks === 10 && r.signatureChecks === 10)(V.lockDesign(sw1Lock, 'witness')));
// the newest SegWit form (Espresso's "tags over groups"): 8 picks from 113 hashes (block 979,278) and 9 from 82 (block 980,725)
const OPEN_TG = '5060aeebf4f0c853b7df841b303bcb4789609f673b5dad4dd91a57a09cb686f5', VAULT_TG = 'cacab28b47b25218c4e59c171f418faa2adb2d0eac1797c35fa17ea03f3d3994', OPEN_TG9 = '0936aca47625084111003c793bb899538496aa71f3aeb0c7175e82c51ff153ce';
const lockIn = id => part(id, (X, T) => { const w = T.ins[0].w, l = w[w.length - 1]; return X.subarray(l[0], l[1]); }), tgLock = lockIn(OPEN_TG), tg9Lock = lockIn(OPEN_TG9);
ok('the newest-form SegWit lock from block 979,278', d(tgLock, 'witness') === 'espresso-pqsb-segwit' && tgLock.length === 2686);
ok('its numbers', (r => r.hashes === 113 && r.tags === 3 && r.hashChecks === 11 && r.signatureChecks === 8 && r.name === 'Espresso PQSB (SegWit)')(V.lockDesign(tgLock, 'witness')));
ok('the newest-form SegWit lock from block 980,725', (r => !!r && r.hashes === 82 && r.tags === 3 && r.signatureChecks === 9)(V.lockDesign(tg9Lock, 'witness')) && tg9Lock.length === 2036);
ok('it is not taken for a written-out one', d(tgLock, 'output') === null && d(tg9Lock, 'output') === null);
ok('the older SegWit forms say nothing of tags', V.lockDesign(swLock, 'witness').tags === undefined && V.lockDesign(sw1Lock, 'witness').tags === undefined);

// 3. every single-bit change to each real lock: it may only still be read as a vault when the change is inside pushed data
//    (for the Fireblocks lock: only inside one of its 20-byte hashes, since every other value in it is fixed)
function pushMap(b) { const m = new Uint8Array(b.length); let p = 0; while (p < b.length) { const c = b[p++]; let l = -1; if (c >= 1 && c <= 75) l = c; else if (c === 76) l = b[p++]; else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } if (l >= 0) { m.fill(l === 20 ? 2 : 1, p, p + l); p += l; } } return m; }
//    every bit outside the data is tried; inside the data one byte in every `step`. `but`: one place where a one-bit change is a real form too
function flips(name, lock, where, need, step, but) {
  const m = pushMap(lock); let tried = 0, kept = 0, wrong = 0;
  for (let at = 0; at < lock.length; at++) { if (m[at] && at % step) continue; for (let bit = 0; bit < 8; bit++) { const c = Uint8Array.from(lock); c[at] ^= 1 << bit; tried++; if (!V.lockDesign(c, where)) continue; kept++; if (m[at] < need && !(but && but[0] === at && but[1] === 1 << bit)) wrong++; } }
  ok(name + ': no change outside its data is still read as a vault (' + tried + ' tried, ' + kept + ' still read)', wrong === 0 && kept > 0, wrong + ' wrong');
}
// where round one of a StarkWare lock ends: CHECKMULTISIG there and CHECKMULTISIGVERIFY there are both real forms on the chain (one bit apart)
const roundOneEnd = lock => { let p = 0; while (p < lock.length) { const c = lock[p]; if (c === 0xae || c === 0xaf) return p; p++; if (c >= 1 && c <= 75) p += c; else if (c === 76) p += 1 + lock[p]; else if (c === 77) p += 2 + (lock[p] | lock[p + 1] << 8); } return -1; };
flips('SegWit lock', swLock, 'witness', 1, 1);
flips('Fireblocks lock', pqbLock, 'output', 2, 1);
flips('Espresso Legacy lock', legLock, 'output', 1, 3);
flips('first-version SegWit lock', sw1Lock, 'witness', 1, 1);
flips('newest-form SegWit lock (8 picks)', tgLock, 'witness', 1, 1);
flips('newest-form SegWit lock (9 picks)', tg9Lock, 'witness', 1, 1);
flips('StarkWare lock (key hashed once)', qsbC, 'output', 1, 5, [roundOneEnd(qsbC), 1]);
flips('StarkWare lock (key hashed twice)', qsbA, 'output', 1, 5, [roundOneEnd(qsbA), 1]);
ok('round one of the oldest StarkWare locks ends in CHECKMULTISIG, of the newest in CHECKMULTISIGVERIFY', qsbA[roundOneEnd(qsbA)] === 0xae && qsbB[roundOneEnd(qsbB)] === 0xae && qsbC[roundOneEnd(qsbC)] === 0xae && qsbD[roundOneEnd(qsbD)] === 0xaf);
// in a StarkWare lock every tiny signature keeps its plain form: a change to its fixed bytes is not read as a vault
ok('a StarkWare lock with one tiny signature out of form is not a vault', (() => { const at = Buffer.from(qsbC).indexOf(Buffer.from('0930060201', 'hex')); let hit = 0; for (const k of [1, 2, 3, 4, 6, 7]) { const c = Uint8Array.from(qsbC); c[at + k] ^= 1; if (V.lockDesign(c, 'output')) hit++; } return at > 0 && hit === 0; })());
// its two tables must be the same size, and its picks must come to nine a round
ok('a StarkWare lock with one hash taken out, or one pick taken out, is not a vault', (() => { const b = Buffer.from(qsbC); const h = b.indexOf(Buffer.from([0xad, 20])) + 1, cut = Buffer.concat([b.subarray(0, h), b.subarray(h + 21)]);
  const pick = Buffer.from('7a', 'hex'), u = b.indexOf(Buffer.from('a9887a', 'hex')) + 2; let e = b.indexOf(Buffer.from('a988', 'hex'), u) + 2; const less = Buffer.concat([b.subarray(0, u), b.subarray(e)]);
  return h > 1 && u > 2 && e > u && V.lockDesign(cut, 'output') === null && V.lockDesign(less, 'output') === null; })());
// cut short, added to, or one piece taken out
for (const [name, l, w] of [['SegWit', swLock, 'witness'], ['Fireblocks', pqbLock, 'output'], ['Legacy', legLock, 'output'], ['first-version SegWit', sw1Lock, 'witness'], ['newest-form SegWit', tgLock, 'witness'], ['newest-form SegWit (9 picks)', tg9Lock, 'witness'], ['StarkWare', qsbC, 'output'], ['StarkWare (key hashed twice)', qsbA, 'output']]) {
  let hit = 0; for (let k = 1; k < l.length; k += 5) if (V.lockDesign(l.subarray(0, k), w)) hit++;
  for (const extra of [[0x51], [0x75], [0x00], [0xac]]) { if (V.lockDesign(Uint8Array.from([...l, ...extra]), w)) hit++; if (V.lockDesign(Uint8Array.from([...extra, ...l]), w)) hit++; }
  ok(name + ' lock cut short or added to is not read as a vault', hit === 0, hit + ' read');
}
ok('a SegWit lock with one signature check taken out still has the design\'s shape (9 checks), with five taken out it has not',
  (() => { const g = Buffer.from('7853' + '79ad5379' + '82', 'hex'); const at = Buffer.from(swLock).lastIndexOf(g); const one = Buffer.concat([swLock.subarray(0, at), swLock.subarray(at + 15)]); let five = Buffer.from(swLock); for (let k = 0; k < 5; k++) { const a = five.lastIndexOf(g); five = Buffer.concat([five.subarray(0, a), five.subarray(a + 15)]); }
    const r1 = V.lockDesign(one, 'witness'), r5 = V.lockDesign(five, 'witness'); return !!r1 && r1.signatureChecks === 9 && r5 === null; })());
ok('a newest-form SegWit lock with one signature check, one hash, one tag or one clearing step taken out is not a vault', (() => {
  const b = Buffer.from(tgLock), cut = (at, n) => Buffer.concat([b.subarray(0, at), b.subarray(at + n)]), g = b.lastIndexOf(Buffer.from('785379ad537982', 'hex')), tag = b.indexOf(Buffer.from('7a028f007a01777a01737a6f94947a029b007aa688'.slice(2), 'hex')), dr = b.lastIndexOf(Buffer.from('6d6d', 'hex'));
  return g > 0 && tag > 0 && dr > 0 && [cut(g, 15), cut(0, 21), cut(tag, 20), cut(dr, 1)].every(l => V.lockDesign(l, 'witness') === null); })());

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

// 5b. a second made-up block, with the StarkWare vaults, the two odd locks and the first-version SegWit opening
{ const order2 = [QSB_A, QSB_B, QSB_C, OPEN_QSB_C, QSB_D, OPEN_QSB_D, ODD_1, ODD_2, VAULT_SW1, OPEN_SW1];
  const B3 = Uint8Array.from(Buffer.concat([Buffer.alloc(80), Buffer.from(vi(order2.length + 1)), Buffer.from(FX[VAULT_SW], 'hex'), ...order2.map(id => Buffer.from(FX[id], 'hex'))])), R3 = V.scanBlock(B3);
  ok('the second block: four StarkWare vaults made', R3.made.length === 4 && R3.made.map(m => m.tx + ':' + m.design + ':' + m.output + ':' + m.sats).join() === [QSB_A + ':starkware-qsb:0:10000', QSB_B + ':starkware-qsb:0:50000', QSB_C + ':starkware-qsb:0:10000', QSB_D + ':starkware-qsb:0:200000'].join(), JSON.stringify(R3.made.map(m => m.tx.slice(0, 8) + m.design + m.sats)));
  ok('the second block: the two odd locks are listed as unknown, never as vaults', R3.unknown.length === 2 && R3.unknown[0].tx === ODD_1 && R3.unknown[0].lockBytes === 9954 && R3.unknown[1].tx === ODD_2 && R3.unknown[1].lockBytes === 9846);
  ok('the second block: two spends that may open a written-out vault', R3.mayOpen.length === 2 && R3.mayOpen[0].tx === OPEN_QSB_C && R3.mayOpen[0].input === 1 && R3.mayOpen[0].spends.txid === QSB_C && R3.mayOpen[0].spends.vout === 0 && R3.mayOpen[1].tx === OPEN_QSB_D && R3.mayOpen[1].spends.txid === QSB_D);
  const q1 = V.confirm(R3.mayOpen[0], bytes(QSB_C)), q2 = V.confirm(R3.mayOpen[1], bytes(QSB_D));
  ok('the first StarkWare opening (block 964,199) is proven by the written-out lock it spends', q1.proven === true && q1.design === 'starkware-qsb' && q1.sats === 10000);
  ok('the StarkWare opening in block 978,411 is proven the same way', q2.proven === true && q2.design === 'starkware-qsb' && q2.sats === 200000);
  ok('a StarkWare opening is not proven by another vault\'s transaction', V.confirm(R3.mayOpen[0], bytes(QSB_D)).proven === false);
  ok('the second block: the first-version SegWit opening', R3.opened.length === 1 && R3.opened[0].tx === OPEN_SW1 && R3.opened[0].spends.txid === VAULT_SW1 && R3.opened[0].spends.vout === 6 && R3.opened[0].design === 'espresso-pqsb-segwit');
  const s1 = V.confirm(R3.opened[0], bytes(VAULT_SW1));
  ok('it is proven by its vault\'s fingerprint', s1.proven === true && s1.sats === 40000);
  ok('and not by another output of that transaction', V.confirm(Object.assign({}, R3.opened[0], {spends: {txid: VAULT_SW1, vout: 5}}), bytes(VAULT_SW1)).proven === false); }
// 5c. the newest-form openings: found in a block, and proven by the vault's fingerprint
{ const B4 = Uint8Array.from(Buffer.concat([Buffer.alloc(80), Buffer.from([4]), ...[VAULT_SW, VAULT_TG, OPEN_TG, OPEN_TG9].map(id => Buffer.from(FX[id], 'hex'))])), R4 = V.scanBlock(B4);
  ok('the third block: both newest-form openings, nothing unknown', R4.opened.length === 2 && R4.opened[0].tx === OPEN_TG && R4.opened[0].spends.txid === VAULT_TG && R4.opened[0].spends.vout === 0 && R4.opened[1].tx === OPEN_TG9 && R4.unknown.length === 0 && R4.made.length === 0);
  const t1 = V.confirm(R4.opened[0], bytes(VAULT_TG));
  ok('the opening in block 979,278 is proven by its vault\'s fingerprint', t1.proven === true && t1.design === 'espresso-pqsb-segwit' && t1.sats === 1527, JSON.stringify(t1));
  ok('and not by another vault\'s', V.confirm(R4.opened[1], bytes(VAULT_TG)).proven === false); }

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
ok('four designs, each with who made it and when it can be seen', Object.keys(V.DESIGNS).length === 4 && Object.values(V.DESIGNS).every(x => x.name && x.by && x.seen));
ok('it never uses the word "safe" for a design', !/safe/i.test(JSON.stringify(V.DESIGNS)));
ok('no look-behind in the file (older iPhones)', !/\(\?<[=!]/.test(require('fs').readFileSync(require.resolve('../server/vault.js'), 'utf8')));

console.log(bad ? bad + ' of ' + n + ' Quantum Vault Read checks FAILED' : 'All ' + n + ' Quantum Vault Read checks passed (Quantum Vault Read ' + V.VERSION + ')');
process.exit(bad ? 1 : 0);
