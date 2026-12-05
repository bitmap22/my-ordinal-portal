// Quantum vault reader (prototype): does this lock have the shape of Espresso's PQSB SegWit vault?
// Written from the locks the chain itself shows (blocks 978,456, 978,542 and 978,653). Nothing here is copied from anyone's code.
'use strict';
function ops(b) {   // a script as a list: [opcode, pushed bytes or null]; null if a push runs off the end
  const o = []; let p = 0;
  while (p < b.length) { const c = b[p++]; let l = -1;
    if (c >= 1 && c <= 75) l = c; else if (c === 76) l = b[p++]; else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) return null;
    if (l >= 0) { if (p + l > b.length) return null; o.push([c, b.subarray(p, p + l)]); p += l; } else o.push([c, null]); }
  return o;
}
const ROLL = 0x7a, PICK = 0x79, ADD = 0x93, H160 = 0xa9, RMD = 0xa6, EQV = 0x88, DROP2 = 0x6d, OVER = 0x78, OP3 = 0x53, CSV_ = 0xad, SIZE = 0x82, SEP = 0xab, CS = 0xac;
// one signature check, exactly as the vaults on the chain write it: OVER 3 PICK CHECKSIGVERIFY 3 PICK SIZE <1 byte> EQUALVERIFY OVER CHECKSIGVERIFY CODESEPARATOR CHECKSIGVERIFY CHECKSIGVERIFY
const GROUP = [OVER, OP3, PICK, CSV_, OP3, PICK, SIZE, -1, EQV, OVER, CSV_, SEP, CSV_, CSV_];
function pqsbSegwit(script) {
  if (!script || script.length < 600 || script.length > 10000) return null;
  const o = ops(script); if (!o) return null;
  let i = 0, hashes = 0;
  while (i < o.length && o[i][1] && o[i][1].length === 20) { hashes++; i++; }   // 1. the table of hashed one-time secrets
  if (hashes < 40) return null;
  let checks = 0;                                                               // 2. picking secrets out and checking each against its hash
  // one check, as the vaults on the chain write it: <place> ROLL-or-PICK [number ADD] ROLL <place> PICK-or-ROLL HASH160-or-RIPEMD160 EQUALVERIFY
  const place = x => !!x && (x[1] ? x[1].length >= 1 && x[1].length <= 2 : x[0] === 0 || (x[0] >= 0x51 && x[0] <= 0x60)), is = (x, c) => !!x && x[0] === c && !x[1];
  while (i < o.length && !is(o[i], DROP2)) {
    let j = i;
    if (!place(o[j++])) return null;
    if (!(is(o[j], ROLL) || is(o[j], PICK))) return null; j++;
    if (o[j] && !o[j][1] && o[j][0] >= 0x51 && o[j][0] <= 0x60 && is(o[j + 1], ADD)) j += 2;
    if (!is(o[j++], ROLL)) return null;
    if (!place(o[j++])) return null;
    if (!(is(o[j], PICK) || is(o[j], ROLL))) return null; j++;
    if (!(is(o[j], H160) || is(o[j], RMD))) return null; j++;
    if (!is(o[j++], EQV)) return null;
    checks++; i = j;
  }
  if (checks < 6) return null;
  let drops = 0; while (i < o.length && o[i][0] === DROP2 && !o[i][1]) { drops++; i++; }   // 3. clearing the table away
  if (drops < 8) return null;
  let sigs = 0;                                                                 // 4. the signature checks that tie it to this one transaction
  for (;;) { let ok = i + GROUP.length <= o.length; for (let k = 0; ok && k < GROUP.length; k++) { const [c, d] = o[i + k]; ok = GROUP[k] === -1 ? !!d && d.length === 1 : c === GROUP[k] && !d; } if (!ok) break; sigs++; i += GROUP.length; }
  if (sigs < 6) return null;
  if (i + 2 !== o.length || !o[i][1] || o[i][1].length !== 33 || o[i + 1][0] !== CS || o[i + 1][1]) return null;   // 5. one ordinary key and signature at the end
  return {design: 'Espresso PQSB (SegWit)', hashes, hashChecks: checks, signatureChecks: sigs, lockBytes: script.length};
}
module.exports = {ops, pqsbSegwit};
