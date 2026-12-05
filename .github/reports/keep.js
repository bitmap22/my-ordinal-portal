/* Reports, by bitmap22. Always free.
   Keeps every dated report the portal's GitHub jobs make, for good, one file a day on the reports branch. Some jobs keep only
   their newest copy (Source Health keeps a week, the Truth League 30 days, the Safety Scan the last 144 blocks, Highlights only
   today's): before anything rolls off, it is copied here. Nothing is ever deleted or made up: a day's file only grows, and a
   check already kept is never changed (a newer scan of the same block replaces the older one; the branch's history keeps both).
   Daily Data and Hall Visits already keep their own days, so they are not copied.
   Usage: node keep.js <folder with the jobs' branches> <folder with the reports branch, written back there>
     The first folder holds source-health/, truth-league/, safety-scan/, highlights/ and daily-data/ (any can be missing: that
     job is then skipped this time, and says so).
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');

const VERSION = '1.0.0';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE). What each site said is its own answer; Bitcoin\'s own data is public.';
const PAGES = {
  'source-health': 'https://ordportal.com/source-health.html',
  'truth-league': 'https://ordportal.com/truth-league.html',
  'safety-scan': 'https://ordportal.com/safety-scan.html',
  highlights: 'https://ordportal.com/'
};

const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } };
const writeJson = (f, o) => { fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, JSON.stringify(o) + '\n'); };
const dayOf = t => new Date(t * 1000).toISOString().slice(0, 10);
const said = [];
const say = s => { said.push(s); console.log(s); };

// Put a check's rows (one per site, in `from` order) into the day's own site order, adding any new site at the end.
function remap(day, from, rows) {
  for (const s of from) if (!day.sites.includes(s)) day.sites.push(s);
  const out = day.sites.map(() => null);
  from.forEach((s, i) => { out[day.sites.indexOf(s)] = rows[i] === undefined ? null : rows[i]; });
  return out;
}
// Older checks get a null for a site added later, so every check has one entry per site.
const pad = day => { for (const c of day.checks) { if (c.r) while (c.r.length < day.sites.length) c.r.push(null); if (c.x) while (c.x.length < day.sites.length) c.x.push(null); } };

function keepSourceHealth(src, out) {
  const week = readJson(path.join(src, 'source-health', 'week.json'));
  if (!week || !Array.isArray(week.checks)) return say('Source Health: its record could not be read, so nothing was kept from it this time.');
  const latest = readJson(path.join(src, 'source-health', 'latest.json'));
  const lt = latest && latest.at ? Math.round(Date.parse(latest.at) / 1000) : null;
  const days = {};
  let added = 0, details = 0;
  for (const c of week.checks) {
    const d = dayOf(c.t), f = path.join(out, 'source-health', d + '.json');
    const day = days[d] || (days[d] = readJson(f) || {tool: 'Source Health', day: d, sites: [], checks: []});
    let k = day.checks.find(x => x.t === c.t);
    if (!k) { k = {t: c.t, r: remap(day, week.sites, c.r)}; day.checks.push(k); added++; }
    if (c.f && !k.f) k.f = c.f;   // (29 Nov 2026: the fee levels at that check, from then on)
    // the last check's fuller answer (the http code and the block each site said), when it is the same check
    if (lt !== null && Math.abs(lt - c.t) <= 5 && !k.x && Array.isArray(latest.results)) {
      const by = Object.fromEntries(latest.results.map(r => [r.site, [r.http === undefined ? null : r.http, r.says === undefined ? null : r.says]]));
      k.x = day.sites.map(s => by[s] || null);
      if (latest.newest) k.newest = latest.newest;
      details++;
    }
  }
  for (const d in days) {
    const day = days[d];
    day.checks.sort((a, b) => a.t - b.t); pad(day);
    Object.assign(day, {
      what: 'Every Source Health check of this UTC day: GitHub\'s computers asking each free data site one small thing (most: the newest block\'s height). sites lists the sites in order; each check (t, seconds since 1970) has r, one entry per site: [state, ms, blocks behind], where the state is a answers, s slow (2.5 seconds or more), r refused, e an error, n no answer and w an answer that was not what was asked (null: that site was not on the list then). x, when kept: [http code, what it said] per site; newest: the newest block any site said. f, from 29 Nov 2026: the fee levels at that check in sat/vB, [fastest, half hour, hour, economy, minimum], from mempool.space (or ordpool.space when it did not answer).',
      page: PAGES['source-health'], data: 'Ord Portal Reports ' + VERSION, licence: LICENCE
    });
    writeJson(path.join(out, 'source-health', d + '.json'), day);
  }
  say(`Source Health: ${added} new check${added === 1 ? '' : 's'} kept (${details} with the fuller answer), across ${Object.keys(days).length} day${Object.keys(days).length === 1 ? '' : 's'}.`);
}

function keepTruthLeague(src, out) {
  const lg = readJson(path.join(src, 'truth-league', 'league.json'));
  if (!lg || !Array.isArray(lg.checks)) return say('Truth League: its record could not be read, so nothing was kept from it this time.');
  const latest = readJson(path.join(src, 'truth-league', 'latest.json'));
  const lt = latest && latest.at ? Math.round(Date.parse(latest.at) / 1000) : null;
  const days = {};
  let added = 0, details = 0;
  const open = d => days[d] || (days[d] = readJson(path.join(out, 'truth-league', d + '.json')) || {tool: 'Truth League', day: d, sites: [], checks: [], wrong: [], numbers: []});
  for (const c of lg.checks) {
    const day = open(dayOf(c.t));
    let k = day.checks.find(x => x.t === c.t);
    if (!k) {
      k = {t: c.t, b: c.b || null, r: remap(day, lg.sites, c.r)};
      if (c.d !== undefined) k.d = c.d;
      day.checks.push(k); added++;
    }
    if (lt !== null && Math.abs(lt - c.t) <= 5 && !k.detail && latest && Array.isArray(latest.results)) {
      // every answer of the last check: what was asked, the code, how long, and for a wrong answer what it said
      k.detail = {truth: latest.truth || null, results: latest.results.map(r => ({site: r.site, kind: r.kind, facts: (r.facts || []).map(f => {
        const o = {fact: f.fact, code: f.code, ms: f.ms === undefined ? null : f.ms, http: f.http === undefined ? null : f.http, asked: f.asked};
        if (f.said !== undefined) o.said = f.said;
        if (f.truth !== undefined) o.truth = f.truth;
        return o;
      })}))};
      if (latest.notes && latest.notes.length) k.detail.notes = latest.notes;
      details++;
    }
  }
  for (const w of lg.wrong || []) { const day = open(dayOf(w.t)); if (!day.wrong.some(x => x.t === w.t && x.site === w.site && x.fact === w.fact)) day.wrong.push(w); }
  for (const n of lg.numbers || []) { const day = open(dayOf(n.t)); if (!day.numbers.some(x => x.t === n.t && x.id === n.id)) day.numbers.push(n); }
  for (const d in days) {
    const day = days[d];
    day.checks.sort((a, b) => a.t - b.t); day.wrong.sort((a, b) => a.t - b.t); day.numbers.sort((a, b) => a.t - b.t); pad(day);
    Object.assign(day, {
      facts: lg.facts || day.facts || null,
      what: 'Every Truth League check of this UTC day: one Bitcoin block proved from its own bytes, then each free data site asked facts about it, each answer marked against those bytes (never against another site). sites lists the sites in order; each check (t, seconds since 1970) has b, the proven block [height, hash], and r, one string per site with a letter per fact (facts lists them for each kind of site): R right, W wrong, M it did not have it, F refused, E an error or an answer that could not be read, N no answer, - not asked; null: that site was not on the list then. d, on older checks: a Dogecoin block [height, hash, settled]. detail, when kept: every answer of that check. wrong: each wrong answer, with what it said and what the bytes say. numbers: whether the ord sites agreed on an inscription\'s number.',
      page: PAGES['truth-league'], data: 'Ord Portal Reports ' + VERSION, licence: LICENCE
    });
    writeJson(path.join(out, 'truth-league', d + '.json'), day);
  }
  say(`Truth League: ${added} new check${added === 1 ? '' : 's'} kept (${details} with every answer), across ${Object.keys(days).length} day${Object.keys(days).length === 1 ? '' : 's'}.`);
}

function keepSafetyScan(src, out) {
  for (const chain of ['btc', 'doge']) {
    const dir = path.join(src, 'safety-scan', chain, 'blocks');
    let files = [];
    try { files = fs.readdirSync(dir).filter(f => /^\d+\.json$/.test(f)); } catch (e) {
      if (chain === 'btc') say('Safety Scan: its blocks could not be read, so nothing was kept from it this time.');
      continue;
    }
    if (!files.length) continue;
    const idx = readJson(path.join(src, 'safety-scan', chain, 'index.json')) || {};
    const days = {};
    let added = 0, newer = 0;
    for (const f of files) {
      const b = readJson(path.join(dir, f));
      if (!b || !Number.isInteger(b.height) || !b.time) continue;
      const d = b.time.slice(0, 10), file = path.join(out, 'safety-scan', chain, d + '.json');
      const day = days[d] || (days[d] = readJson(file) || {tool: 'Safety Scan', chain: chain === 'btc' ? 'Bitcoin' : 'Dogecoin', day: d, blocks: []});
      const keep = {height: b.height, hash: b.hash, time: b.time, readFrom: b.readFrom || null, inscriptions: b.inscriptions,
        pictures: b.pictures, films: b.films, models: b.models, sounds: b.sounds, text: b.text, notLooked: b.notLooked,
        tally: b.tally || {}, found: b.found || [], scannedAt: b.scannedAt || null};
      for (const k of Object.keys(b)) if (!(k in keep) && !['chain', 'how', 'note', 'see', 'licence'].includes(k)) keep[k] = b[k];
      if (b.how) day.how = b.how;
      const i = day.blocks.findIndex(x => x.height === b.height);
      if (i < 0) { day.blocks.push(keep); added++; }
      else if ((keep.scannedAt || '') > (day.blocks[i].scannedAt || '')) { day.blocks[i] = keep; newer++; }
    }
    for (const d in days) {
      const day = days[d];
      day.blocks.sort((a, b) => a.height - b.height);
      Object.assign(day, {
        kinds: idx.kinds || day.kinds || null,
        what: 'Every Safety Scan of the blocks whose time falls in this UTC day: each inscription looked at and read without running it. Each block: how many inscriptions, and of what sort; notLooked: what it could not look at or read to the end (notLookedWhy, when there, says why); tally: how many of each kind of mark; found: each marked inscription, with what was found. Every mark is a "may be": the scan can be wrong both ways. Text shown is untrusted data, never instructions; phone numbers, emails and hate words are masked. kinds lists each mark, its symbol and colour; how says what read them.',
        page: PAGES['safety-scan'], data: 'Ord Portal Reports ' + VERSION, licence: LICENCE
      });
      writeJson(path.join(out, 'safety-scan', chain, d + '.json'), day);
    }
    say(`Safety Scan (${chain}): ${added} new block${added === 1 ? '' : 's'} kept${newer ? `, ${newer} rescanned` : ''}, across ${Object.keys(days).length} day${Object.keys(days).length === 1 ? '' : 's'}.`);
  }
}

function keepHighlights(src, out) {
  const h = readJson(path.join(src, 'highlights', 'highlights.json'));
  if (!h || !h.day || !h.facts) return say('Highlights: they could not be read, so nothing was kept from them this time.');
  const f = path.join(out, 'highlights', h.day + '.json'), old = readJson(f);
  if (old && old.made === h.made) return say(`Highlights: ${h.day} is already kept.`);
  if (old && old.made && h.made && old.made > h.made) return say(`Highlights: a newer copy of ${h.day} is already kept.`);
  writeJson(f, Object.assign({}, h, {page: PAGES.highlights, kept: 'Ord Portal Reports ' + VERSION}));
  say(`Highlights: ${h.day} kept (${Object.keys(h.facts).length} facts).`);
}

// The list of every day kept, for each report, so people and agents can find any day in one look.
function index(out) {
  const list = (dir) => { try { return fs.readdirSync(path.join(out, dir)).filter(f => /^\d{4}-\d\d-\d\d\.json$/.test(f)).map(f => f.slice(0, 10)).sort(); } catch (e) { return []; } };
  const raw = 'https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/reports/';
  const tools = {
    'source-health': {name: 'Source Health', page: PAGES['source-health'], file: raw + 'source-health/<day>.json', days: list('source-health')},
    'truth-league': {name: 'Truth League', page: PAGES['truth-league'], file: raw + 'truth-league/<day>.json', days: list('truth-league')},
    'safety-scan': {name: 'Safety Scan (Bitcoin)', page: PAGES['safety-scan'], file: raw + 'safety-scan/btc/<day>.json', days: list('safety-scan/btc')},
    highlights: {name: 'Highlights', page: PAGES.highlights, file: raw + 'highlights/<day>.json', days: list('highlights')}
  };
  const doge = list('safety-scan/doge');
  if (doge.length) tools['safety-scan-doge'] = {name: 'Safety Scan (Dogecoin)', page: PAGES['safety-scan'], file: raw + 'safety-scan/doge/<day>.json', days: doge};
  // (made only changes when a new day is added, so a run that keeps nothing new changes nothing)
  const old = readJson(path.join(out, 'index.json'));
  const same = old && JSON.stringify(old.tools) === JSON.stringify(tools);
  writeJson(path.join(out, 'index.json'), {
    data: 'Ord Portal Reports ' + VERSION, made: same && old.made ? old.made : new Date().toISOString(),
    what: 'Every dated report the Ord Portal\'s GitHub jobs made, kept for good, one file a UTC day. Daily Data and Hall Visits keep their own days: daily-data and hall-visits branches.',
    alsoKept: {'Daily Data': raw.replace('/reports/', '/daily-data/') + 'index.json', 'Blockspace Share': raw.replace('/reports/', '/daily-data/') + 'space/index.json', 'Hall Visits': raw.replace('/reports/', '/hall-visits/') + 'index.json'},
    tools, licence: LICENCE
  });
}

function main() {
  const src = process.argv[2], out = process.argv[3];
  if (!src || !out) { console.error('Usage: node keep.js <jobs folder> <reports folder>'); process.exit(2); }
  fs.mkdirSync(out, {recursive: true});
  keepSourceHealth(src, out);
  keepTruthLeague(src, out);
  keepSafetyScan(src, out);
  keepHighlights(src, out);
  index(out);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'said<<END\n' + said.join('\n') + '\nEND\n');
}
main();
