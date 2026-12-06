// Call Check's daily check, by bitmap22 (© 2026 bitmap22, all rights reserved). Run by GitHub once a day (see
// .github/workflows/call-check.yml): tries every kind of call the portal's tools make to other sites, one site at a time and
// gently, using the same file as the Source Health page and the Agent Blockhall MCP tool, then adds it to a month-long record.
// Only GitHub's computers run this: the page and the MCP tool only read what it saved.
// Usage: node .github/call-check/check.js <folder holding month.json>   (writes month.json and today.json there)
const fs = require('fs'), path = require('path');
const C = require('../../agent-blockhall-mcp/server/calls.js');
(async () => {
  const dir = process.argv[2] || 'calls';
  let rec = null;
  try { rec = JSON.parse(fs.readFileSync(path.join(dir, 'month.json'), 'utf8')); } catch (e) { console.log('No record yet: starting one.'); }
  // (it says who is asking, as the hourly check does: some sites refuse an ask that gives no name, which would not be a fair test)
  const ua = 'agent-blockhall-call-check/' + C.VERSION + ' (+https://ordportal.com/source-health.html)';
  const go = (u, init) => fetch(u, Object.assign({}, init, {headers: Object.assign({'User-Agent': ua}, init && init.headers || {})}));
  const c = await C.run({fetch: go});
  rec = C.addToRecord(rec, c);
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'month.json'), JSON.stringify(rec));
  fs.writeFileSync(path.join(dir, 'today.json'), JSON.stringify(Object.assign({licence: C.LICENCE}, c), null, 1));
  console.log('Checked ' + c.at + ': ' + c.counts.works + ' of ' + c.counts.checks + ' calls work. The record holds ' + rec.days.length + ' day' + (rec.days.length === 1 ? '' : 's') + '.');
  for (const r of c.results) console.log('  ' + (r.state === 'works' ? '✓' : '✗') + ' ' + r.site.padEnd(26) + ' ' + r.what + ': ' + r.words);
})().catch(e => { console.error(e); process.exit(1); });
