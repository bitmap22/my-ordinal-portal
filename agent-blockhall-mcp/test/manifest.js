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
// ---- CBRC-20: its words are in the inscription's metaprotocol field; real ones (a send to a list, block 830,000; a mint that is a BRC-20 mint too, 833,500; a new token, 826,000)
const CBT = ['0200000000010104ebd3b740830f969a31ff000eaebd21069678b0a9037aa926b2771277ffa7460000000000fdffffff01f401000000000000225120d79653f10fadcec77e5d041fda87cf358022900a61388162fca97476dcab78a303404d0356ecac6a88bfc5a46f39ede836ada89c9081e9d562c94de954a0101e9bd3c4c1b329a109786c602e49134ae7e1fedd32b224dd4bf088a827b238be75f6d8fdb403207017c14cb48200973f9b1fd0fc51640d784e69575b4d2dd9da7abf1bf9184c21ac0063036f726401010a746578742f706c61696e01054df401a3677375626a656374646963686964626f6479646963686967746172676574738ba26461646472783e626331706a6a6e76727835706661367a7364796c3473713038387371367a7676337132706a6e3437677275656571673038376a7865796a7166736376787263616d74192710a26461646472783e6263317033327235617037307a65326c75636136776b6677776d7867676672657934796e79663074636b646a6c72743061677334356171737a39716b377563616d74192710a26461646472783e626331706b3077733673366c667a716a32303238396e7736323536383961777a763436636a7a376b6537346677363636767037767977777165327774393263616d74192710a26461646472783e62633170666a6a373232363432373864716b386b3971387a656839656d66636e676e756e6535717139326e6130753967333530307637357337617a636d7363616d74192710a26461646472783e62633170796c666570677137386a646c666e3661687a6471746379326d7761366d3267776861657874646338787872747537663232766c7134706637347263616d74192710a26461646472783e62633170367865743870767338787335776b7a686c3271767661363932376c7375337a6635386c37616d7579356d3468387a613233766b716c666766367463616d74192710a26461646401054d680172783e6263317061746a74773039713235726a65306a616a6b6a71656376307a6d726d6d787178776e6b6567667530646a74356430776d6739677334326375647a63616d74192710a26461646472783e6263317079726b6732716d637476663076673773676d7837386a3464767a79646c6b7271396c7077367433646d7a346a76303578727779736d6d7970657563616d74192710a26461646472783e626331707264366e79333768677471396e767a307474756172376473777175613877766371707776797a73787a6834756b64396466666371346b3367347263616d74192710a26461646472782a626331717837306d64706673306c38303771736d7165357875636166346364617878666576766b78617063616d74192710a26461646472783e62633170393673676a786a75636b706c307572766a36617334386b307a34677a6b356a6e333267347577716835396a3768656c75353537736b666535716563616d74192710010712636272632d32303a786d61696c3a494348490001306821c07017c14cb48200973f9b1fd0fc51640d784e69575b4d2dd9da7abf1bf9184c2100000000', '010000000001016d17686cfef01185bfa7635c73ca5849c5093b98a1d417c5510a91e7fbfbdac20000000000fdffffff014a01000000000000225120c117f9bc6e53b9e12c2de53309efcc2e7872a7a3ffc72e25a49743e91306734703400dd97c18077dcd303b8a6b72a97297161be6cb6fe81cbd7d2b3dd2d0bfa23116671642cf9f85710ced09e507401b124fdf45445833bb88c9cab6ed4b3038449c94209199ab4c25647ecbf19048456215d0217a9f824f9e8aa1d670b3515efd78c5f0ac0063036f72640101106170706c69636174696f6e2f6a736f6e010716636272632d32303a6d696e743a636274633d31303030003d7b2270223a20226272632d3230222c20226f70223a20226d696e74222c20227469636b223a2022452e542e222c2022616d74223a202231303030227d0a6821c09199ab4c25647ecbf19048456215d0217a9f824f9e8aa1d670b3515efd78c5f000000000', '020000000001015ceda99c6f085e748d8b423bdfe2b086db4e93250611d81eb375f83c75a3cb770000000000ffffffff012202000000000000160014e8d5f2ba9233ff21a5626caac0565b65803fe40103400b7d4d4f5e7e28b3089d2b91fffc840097b643345dd25175dd55b3781b17ee6ffbe6e937ac2a04086e637f49b00534d717df95bf8f0da7e8f08122f200ecbaae8420e67839cc66963f7a5657d2e4edd5fa2f03fdd36f2181a7637bbd1ee4ed5c00c7ac0063036f7264010118746578742f706c61696e3b636861727365743d7574662d3801070e636272632d32303a6465706c6f79010529b90004647469636b6453574150636d6178683133333337303030636c696d64313030306364656361380001306821c1e67839cc66963f7a5657d2e4edd5fa2f03fdd36f2181a7637bbd1ee4ed5c00c700000000'].map(x => Buffer.from(x, 'hex')), cb = CBT.map((b, i) => read([830000, 833500, 826000][i], b)[0]);
ok('a CBRC-20 send to a list', cb[0].cbrc === true && cb[0].token.protocol === 'CBRC-20' && cb[0].token.untrusted.asset === 'ICHI' && cb[0].token.untrusted.payments.length > 1, cb[0].token);
ok('a file that is BRC-20 too keeps that as its token', cb[1].cbrc === true && cb[1].token.protocol === 'BRC-20', cb[1].token);
ok('a new CBRC-20 token, with its limits', cb[2].token.op === 'deploy' && cb[2].token.untrusted.asset === 'SWAP' && cb[2].token.untrusted.max === '13337000' && cb[2].token.untrusted.limit === '1000', cb[2].token);
const CBB = M.scanBlock(new Uint8Array(blockOf(CBT)), 834000), CBM = M.buildManifest({height: 834000, scan: CBB, hash: CBB.hash, summary: [], tags: null, ordIds: null});
ok('the finished manifest lists all three, and Blockspace Share counts them', CBM.counts['CBRC-20'] === 3 && !!CBM.cbrc20 && CBM.items.slice(1).map(x => BS.kindOf(x.kinds)).join() === 'CBRC-20,BRC-20,CBRC-20', CBM.counts);
// ---- Tacit: its message is in the taproot script a transaction opens (two real ones, blocks 976,996 and 978,796)
const TAT = require('./tacit-fixtures.json').map(([, , h]) => { const sc = Buffer.from(h, 'hex'); return Buffer.concat([Buffer.from('02000000000101' + '11'.repeat(32) + '0000000000fdffffff012202000000000000225120' + '22'.repeat(32) + '0340' + '33'.repeat(64), 'hex'), Buffer.from([sc.length]), sc, Buffer.from('21c0' + '44'.repeat(32) + '00000000', 'hex')]); });
const TAB = M.scanBlock(new Uint8Array(blockOf(TAT)), 978796), TAM = M.buildManifest({height: 978796, scan: TAB, hash: TAB.hash, summary: [], tags: null, ordIds: null}), ta = TAM.items.slice(1).map(x => x.token);
ok('Tacit in the finished manifest, and in Blockspace Share', TAM.counts.Tacit === 2 && !!TAM.tacit && TAM.items.slice(1).every(x => BS.kindOf(x.kinds) === 'Tacit'), TAM.counts);
ok('what each Tacit message asks for, its hidden amount said to be hidden', ta[0].op === 'to-eth' && ta[0].untrusted.asset === 'TAC' && ta[0].untrusted.amountHidden === true && ta[1].op === 'from-eth' && ta[1].untrusted.asset === 'cBTC', ta);
const D = (day, b) => ({day, blocks: 1, read: 1, notRead: [], size: 100, bytes: b, txs: {}, feesRead: 1, fees: 10, sats: {}}), all = Object.fromEntries(BS.NAMES.map(k => [k, 0])), old = Object.assign({}, all); delete old.Omni;
ok('a day saved before Omni was counted says so, never none', BS.periods([D('2026-12-20', old)], 'day')[0].share.Omni === null && BS.periods([D('2026-12-29', all)], 'day')[0].share.Omni === 0 && BS.periods([D('2026-12-20', old), D('2026-12-29', all)], 'month')[0].share.Omni === null);

console.log(bad ? bad + ' of ' + n + ' Block Manifest checks FAILED' : 'All ' + n + ' Block Manifest checks passed'); process.exit(bad ? 1 : 0);
