// TEMPORARY: what the new Quantum Vault Record script would write, starting from the real record as it is now. Nothing is saved
// anywhere but this job's own folder. Removed before merging.
const fs = require('fs');
const show = (tag, R) => { const v = R.vaults, by = {}; for (const k in v) by[v[k].design] = (by[v[k].design] || 0) + 1;
  console.log('REC ' + tag + ' record=' + R.record + ' | reader=' + R.reader + ' | upTo=' + R.upTo + ' | vaults=' + Object.keys(v).length + ' ' + JSON.stringify(by) + ' | resting=' + Object.keys(v).filter(k => !v[k].opened).length + ' | inscriptions=' + Object.keys(R.inscriptions).length + ' | unknown=' + R.unknown.length + ' | alsoRead=' + JSON.stringify(R.alsoRead || null) + ' | again=' + JSON.stringify(R.again || null)); };
const A = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), B = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
show('before', A); show('after ', B);
for (const k in B.vaults) if (!A.vaults[k]) console.log('REC new vault ' + k + ' ' + JSON.stringify(B.vaults[k]));
for (const k in A.vaults) { if (!B.vaults[k]) console.log('REC LOST vault ' + k); else if (JSON.stringify(A.vaults[k]) !== JSON.stringify(B.vaults[k])) console.log('REC changed vault ' + k + ' before ' + JSON.stringify(A.vaults[k]) + ' after ' + JSON.stringify(B.vaults[k])); }
for (const k in A.inscriptions) if (JSON.stringify(A.inscriptions[k]) !== JSON.stringify(B.inscriptions[k])) console.log('REC changed inscription ' + k + ' ' + JSON.stringify(A.inscriptions[k]) + ' -> ' + JSON.stringify(B.inscriptions[k]));
for (const k in B.inscriptions) if (!A.inscriptions[k]) console.log('REC new inscription ' + k + ' ' + JSON.stringify(B.inscriptions[k]));
for (const u of B.unknown) console.log('REC unknown ' + JSON.stringify(u));
console.log('REC limits ' + JSON.stringify(B.limits)); console.log('REC about ' + B.about); console.log('REC counts ' + JSON.stringify(B.counts));
