// The Block Manifest reader's own checks, with no network: small made-up blocks, each holding one thing read by its standard's own
// rule (stamps, SRC-20, BRC-20, TAP, Labitbu, ord's odd ones). Run: node agent-blockhall-mcp/test/manifest.js
// © 2026 bitmap22. All rights reserved.
'use strict';
const M = require('../server/manifest.js');
let n = 0, bad = 0;
const ok = (what, pass, more) => { n++; if (!pass) { bad++; console.log('FAILED: ' + what + (more !== undefined ? ' | ' + JSON.stringify(more) : '')); } };
const B = (...a) => Buffer.concat(a.map(x => typeof x === 'string' ? Buffer.from(x, 'hex') : Buffer.from(x))), T = s => Buffer.from(s, 'utf8');
const vi = v => v < 253 ? [v] : [253, v & 255, v >> 8], u32 = v => [v & 255, v >> 8 & 255, v >> 16 & 255, v >>> 24], u64 = v => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(v)); return b; };
const push = b => b.length < 76 ? B([b.length], b) : b.length < 256 ? B([76, b.length], b) : B([77, b.length & 255, b.length >> 8], b);
const ID = Buffer.from('11'.repeat(31) + '22', 'hex');   // (the first input's transaction, as a txid reads)
const out = (spk, sats) => B(u64(sats == null ? 546 : sats), vi(spk.length), spk);
// a transaction: its outputs, and each input's witness (a list of pieces)
const tx = (outs, wits, lock) => { const w = wits || [[]], seg = w.some(x => x.length);
  return B(u32(2), seg ? [0, 1] : [], vi(w.length), ...w.map((_, i) => B(Buffer.from(ID).reverse(), u32(i), [0], u32(0xffffffff))), vi(outs.length), ...outs, ...(seg ? w.map(x => B(vi(x.length), ...x.map(p => B(vi(p.length), p)))) : []), u32(lock || 0)); };
const PAY = out(B([0, 20], Buffer.alloc(20, 7))), CB = tx([PAY]);
const read = (h, ...txs) => M.scanBlock(Uint8Array.from(B(Buffer.alloc(80), vi(txs.length + 1), CB, ...txs)), h).txs.slice(1);
function rc4(key, d) { const S = Array.from({length: 256}, (_, i) => i); let j = 0; for (let i = 0; i < 256; i++) { j = (j + S[i] + key[i % key.length]) & 255; [S[i], S[j]] = [S[j], S[i]]; } let i = 0; j = 0; return Buffer.from(d.map(b => { i = (i + 1) & 255; j = (j + S[i]) & 255; [S[i], S[j]] = [S[j], S[i]]; return b ^ S[(S[i] + S[j]) & 255]; })); }

// ---- SRC-20's first weeks: a Counterparty stamp whose words are an SRC-20 note
const BURN = Buffer.from('02' + '22'.repeat(32), 'hex'), KEY = Buffer.from('02' + '44'.repeat(32), 'hex');
const msig = (data, last) => { const c = rc4(ID, B(data, Buffer.alloc(62 - data.length))); return out(B([0x51, 33, 2], c.subarray(0, 31), [9, 33, 2], c.subarray(31), [9], push(last), [0x53, 0xae]), 7800); };
const issue = (desc, qty, asset, last) => { const m = B([20], (() => { const b = Buffer.alloc(16); b.writeBigUInt64BE(asset == null ? 1234567890123456789n : asset); b.writeBigUInt64BE(BigInt(qty || 0), 8); return b; })(), [1, 0, 0], T(desc)), outs = []; for (let k = 0; k < m.length; k += 53) { const c = B(T('CNTRPRTY'), m.subarray(k, k + 53)); outs.push(msig(B([c.length], c), last || BURN)); } return tx([PAY, ...outs]); };
const S20 = Buffer.from('{"p":"src-20","op":"mint","tick":"pepe","amt":"1000"}').toString('base64');
const s = (h, t) => read(h, t)[0];
ok('an early SRC-20 note on Counterparty is read, words and all', (r => !!r.src20 && r.token.protocol === 'SRC-20' && r.token.untrusted.tick === 'PEPE' && r.token.untrusted.op === 'mint' && r.token.untrusted.amount === '1000')(s(790400, issue('stamp:' + S20))), s(790400, issue('stamp:' + S20)).token);
ok('also with a space after the colon, or a file type before a ";"', s(790400, issue('STAMP: ' + S20)).src20 && s(790400, issue('stamp:application/json;' + S20)).src20);
ok('from its first block to its last, and not outside them', s(788041, issue('stamp:' + S20)).src20 && s(795999, issue('stamp:' + S20)).src20 && !s(788040, issue('stamp:' + S20)).src20 && !s(796000, issue('stamp:' + S20)).src20);
ok('not when it issues some of its asset, when the asset has a name of its own, or when its coins are not burned', !s(790400, issue('stamp:' + S20, 5)).src20 && !s(790400, issue('stamp:' + S20, 0, 95428956661682176n)).src20 && !s(790400, issue('stamp:' + S20, 0, null, KEY)).src20);
ok('a stamp that is a picture is no SRC-20 note', !s(790400, issue('stamp:iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34')).src20);

// ---- SRC-20 in P2WSH: its words start in the second output; the first pays whoever the token goes to, and may be P2WSH too
const wsh = o => { const j = T('stamp:' + JSON.stringify(o)), d = B([j.length >> 8, j.length & 255], j), outs = []; for (let k = 0; k < d.length; k += 32) outs.push(out(B([0, 32], d.subarray(k, k + 32), Buffer.alloc(Math.max(0, 32 - (d.length - k)))), 330)); return outs; };
const note = {p: 'src-20', op: 'transfer', tick: 'KEVIN', amt: '50000'}, TOWSH = out(B([0, 32], Buffer.alloc(32, 5)), 330);
ok('an SRC-20 note in P2WSH, sent to an ordinary address', s(885588, tx([PAY, ...wsh(note)])).src20);
ok('and sent to a P2WSH address', s(885588, tx([TOWSH, ...wsh(note), PAY])).src20 && /KEVIN/.test(JSON.stringify(s(885588, tx([TOWSH, ...wsh(note), PAY])).token)));
ok('not when its words start in the first output, nor before block 865,000', !s(885588, tx([...wsh(note), PAY])).src20 && !s(864999, tx([PAY, ...wsh(note)])).src20);

// ---- inscriptions: an envelope from its fields and body
const leaf = scr => [Buffer.alloc(64, 1), scr, B([0xc0], Buffer.alloc(32, 3))];
const env = (fields, body, pre) => B(pre || [], [0, 0x63], push(T('ord')), ...fields, ...(body == null ? [] : [Buffer.from([0]), push(T(body))]), [0x68]);
const f = (t, v) => B([1, t], push(typeof v === 'string' ? T(v) : v)), TXT = f(1, 'text/plain;charset=utf-8');
const ins = (h, body, fields, pre) => s(h, tx([PAY], [leaf(env(fields || [TXT], body, pre))]));
const mint = o => JSON.stringify(Object.assign({p: 'brc-20', op: 'mint', tick: 'ordi', amt: '1'}, o));
const isB = r => !!r.token && r.token.protocol === 'BRC-20' && ((r.sc >> 10) & 1) === 1;
ok('a BRC-20 mint, a deploy and a transfer', isB(ins(830000, mint())) && isB(ins(830000, mint({op: 'deploy'}))) && isB(ins(830000, mint({op: 'transfer'}))));
ok('a note that says brc-20 but asks for none of its three steps is not one', !isB(ins(791630, mint({op: 'inscribe'}))) && !isB(ins(830000, mint({op: 'Mint'}))) && !isB(ins(830000, mint({op: undefined}))));
ok('nor one ord marks odd: a pointer, a field twice, an unknown even field, a field with no value, a false start', [[TXT, f(2, [1])], [TXT, TXT], [TXT, f(22, [1])]].every(F => !isB(ins(830000, mint(), F))) && !isB(ins(830000, mint(), [TXT], [0])) && !isB(s(830000, tx([PAY], [leaf(B([0, 0x63], push(T('ord')), TXT, [1, 7, 0x68]))]))));
ok('unknown odd fields and notes do no harm', isB(ins(830000, mint(), [TXT, f(15, 'hi')])) && isB(ins(830000, mint(), [TXT, f(21, 'x')])));
const cur = r => ((r.sc >> 8) & 1) === 1;
ok('the odd ones are cursed before block 824,544 and not from it', cur(ins(824543, 'hi', [TXT, f(2, [1])])) && !cur(ins(824544, 'hi', [TXT, f(2, [1])])) && !cur(ins(824543, 'hi')) && cur(s(800000, tx([PAY], [[Buffer.alloc(64, 1)], leaf(env([TXT], 'second input'))]))));
ok('a file type written twice: the first one counts, as in ord', ins(932500, 'x', [f(1, 'image/png'), f(1, 'text/plain')]).ins[0].contentType === 'image/png');
const D1 = Buffer.alloc(32, 0xaa), D2 = Buffer.alloc(32, 0xbb);
ok('a delegate written twice: the first one counts', ins(932500, null, [f(11, D1), f(11, D2)]).ins[0].delegateOf === 'aa'.repeat(32) + 'i0');

// ---- TAP: trades stop at block 954,543
const trade = JSON.stringify({p: 'tap', op: 'token-trade', side: '0', tick: 'tap', amt: '1', accept: [{tick: 'edg', amt: '0.1'}], valid: '990000'});
ok('a TAP trade counts before block 954,543 and is told as not counted from it', !ins(954542, trade).tapNotCounted && /no more trades/.test(ins(954543, trade).tapNotCounted || '') && !ins(970000, trade.replace('token-trade', 'token-send')).tapNotCounted);

// ---- Labitbu: the last 160 are the first 160 of block 908,196
const LAB = B([0xc0], '96053db5b18967b5a410326ecca687441579225a6d190f398e2180deec6e429e', Buffer.alloc(4096, 1)), lab = tx([PAY], [[Buffer.alloc(64, 1), Buffer.from([0x51]), LAB]]), many = Array.from({length: 184}, () => lab);
ok('184 Labitbus in block 908,196: the first 160 count', (R => R.filter(r => r.labitbu).length === 160 && R[159].labitbu && !R[160].labitbu)(read(908196, ...many)));
ok('all of them in the block before, none in the block after', read(908195, ...many).every(r => r.labitbu) && !read(908197, ...many).some(r => r.labitbu));

ok('the 160 are numbered 9,841 to 10,000', (R => R[0].labitbuNumber === 9841 && R[159].labitbuNumber === 10000 && R[160].labitbuNumber === undefined)(read(908196, ...many)));

// ---- Counterparty: what a message asks for, in the block reader too (real transactions, see test/counterparty.js)
const CF = require('./counterparty-fixtures.json').real, cpT = x => read(x.block, Buffer.from(x.raw, 'hex'))[0], kindCp = r => ((r.sc >> 20) & 1) === 1;
ok('every saved message is read, marked and put in words', CF.every(x => { const r = cpT(x); return x.reads.stamp || /^SRC/.test((r.token || {}).protocol || '') || kindCp(r) && r.token && r.token.protocol === 'Counterparty' && r.token.op === x.reads.type && r.token.untrusted.does.length > 5; }), CF.filter(x => { const r = cpT(x); return !(x.reads.stamp || kindCp(r)); }).map(x => x.txid).slice(0, 4));
ok('the ones of 2014, which were not scrambled, too', CF.filter(x => x.block < 333500).length > 8);

// ---- Omni: from block 395,000 in an OP_RETURN that starts with "omni"; a real one (block 395,100, MaidSafeCoin)
const OMN = Buffer.from('0100000001861e74d89646dd7a128a431d82e53ee6eaa8ac0a322768ffa2dce8c90ef13c2a000000008b483045022100e7bf081fffaa24c9f171c72c1d85f86a49b1c6803a5f55f77e410c03960d112802204d474e4f6254d1df8d75d8c4ae4bdff777a3b790f01e55d7415caf93b9ececc1014104fcf07bb1222f7925f2b7cc15183a40443c578e62ea17100aa3b44ba66905c95d4980aec4cd2f6eb426d1b1ec45d76724f26901099416b9265b76ba67c8b0b73dffffffff030000000000000000166a146f6d6e69000000000000000300000000000003de48fe0400000000001976a914fa0692278afe508514b5ffee8fe5e97732ce066988acaa0a0000000000001976a91405e417338cf84543ea535efda339e969b432dd2788ac00000000', 'hex');
const om = read(395100, OMN)[0]; ok('an Omni send is read, marked and put in words', om.omni === true && !om.message && om.token.protocol === 'Omni' && om.token.untrusted.does === 'sends 990 MaidSafeCoin', om.token);
ok('not before Omni read that kind', !read(394999, OMN)[0].omni);
const BS = require('../server/space.js'), blockOf = txs => Buffer.concat([Buffer.alloc(80), Buffer.from([1 + txs.length]), Buffer.from('01000000' + '01' + '00'.repeat(32) + 'ffffffff' + '00' + 'ffffffff' + '01' + '00'.repeat(8) + '0151' + '00000000', 'hex'), ...txs]);
const OB = M.scanBlock(new Uint8Array(blockOf([OMN])), 395100), OMM = M.buildManifest({height: 395100, scan: OB, hash: OB.hash, summary: [], tags: null, ordIds: null});
ok('and the finished manifest lists it, under Omni and not as regular', OMM.counts.Omni === 1 && !OMM.items[1].kinds.includes('regular') && BS.kindOf(OMM.items[1].kinds) === 'Omni' && !!OMM.omni, OMM.counts);
ok('Blockspace Share puts it under Omni', BS.kindOf(['Omni', 'legacy']) === 'Omni' && BS.kindOf(['messages', 'legacy']) === 'messages');
const D = (day, b) => ({day, blocks: 1, read: 1, notRead: [], size: 100, bytes: b, txs: {}, feesRead: 1, fees: 10, sats: {}}), all = Object.fromEntries(BS.NAMES.map(k => [k, 0])), old = Object.assign({}, all); delete old.Omni;
ok('a day saved before Omni was counted says so, never none', BS.periods([D('2026-12-20', old)], 'day')[0].share.Omni === null && BS.periods([D('2026-12-29', all)], 'day')[0].share.Omni === 0 && BS.periods([D('2026-12-20', old), D('2026-12-29', all)], 'month')[0].share.Omni === null);

console.log(bad ? bad + ' of ' + n + ' Block Manifest checks FAILED' : 'All ' + n + ' Block Manifest checks passed'); process.exit(bad ? 1 : 0);
