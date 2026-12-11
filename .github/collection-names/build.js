/* Collection Names: once a day, copy ◉RD's open list of Bitcoin collections (ord.net: https://github.com/ord-net/ordinals-collections,
   CC0: free for any use) into the portal's own collection-names-data branch, as names.json, for Agent Blockhall's collection rooms and
   the Collection Check (agent-blockhall-mcp/server/col-names.js reads it).
   (11 Dec 2026, bitmap22: "i like being factual as you know so do whats best for us")
   - Only the list's parent/child collections are kept, and only when ordinals.com shows every parent they name, with children.
     Each parent is asked once (an inscription and its children stay on the chain for good). One that could not be proven is
     left out (notProven, with why), never guessed, and is asked again on the next run.
   - The list's galleries are not kept as collections (anyone can inscribe a gallery of other people's pieces, so the chain does
     not prove who made it): only their names, to spot a parent that calls itself by a name the list gives to another inscription.
   - The list's legacy folder (data that came from Magic Eden) is never read.
   - The list's licence is read first: if it is no longer CC0, nothing is copied and the run fails (the Terms Check opens an
     issue too), so the last copy stays as it was.
   Who belongs to a collection is not in this file: the pages prove that on the chain, from each child's own transaction.
   Usage: node .github/collection-names/build.js <folder of the collection-names-data branch>
   Gentle: one ask at a time to ordinals.com, at most 6 a second, resting when it asks; after 5 asks in a row with no answer it
   stops asking until the next run. Free: GitHub runs it. © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const LIST = ['https://raw.githubusercontent.com/ord-net/ordinals-collections/main/', 'https://cdn.jsdelivr.net/gh/ord-net/ordinals-collections@main/'];
const LIST_HOME = 'https://github.com/ord-net/ordinals-collections';
const ORD = 'https://ordinals.com';
const UA = 'OrdPortal-CollectionNames/1.0 (+https://ordportal.com/SOURCES.md)';
const ID = /^[0-9a-f]{64}i\d+$/, HANDLE = /^[A-Za-z0-9_]{1,15}$/;
const NOT_ASKED = 'not checked: ordinals.com did not answer (asked again on the next run)';
const LICENCE = 'The names, inscription IDs and X accounts come from ◉RD\'s collections list (ord.net), which is CC0 (free for any use). ' +
  'The checks, and this file as the Ord Portal puts it together: © 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents (https://github.com/bitmap22/my-ordinal-portal).';
const ABOUT = 'Collection names for Agent Blockhall\'s collection rooms and the Collection Check (https://ordportal.com). Copied once a day from ' +
  '◉RD\'s open list of Bitcoin collections (ord.net). "parents": the list\'s parent/child collections whose every parent ordinals.com shows with ' +
  'children (nums: each parent\'s inscription number). Who belongs to a collection is not in this file: the pages prove that on the chain. ' +
  '"others": the list\'s galleries, not used as collections (anyone can inscribe a gallery of other people\'s pieces, so the chain does not prove ' +
  'who made it), only to spot a parent that calls itself by a name the list gives to another inscription. "notProven": parent/child collections ' +
  'left out, and why. The list\'s legacy folder (data from Magic Eden) is not used.';

// what may be shown: no hidden characters that could turn the text round or hide letters; at most 64 characters
const clean = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f-\u009f​‎‏‪-‮⁦-⁩﻿]/g, '').replace(/\s+/g, ' ').trim().slice(0, 64);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function asker(F, rest) {
  const site = {tok: 30, t: Date.now(), restUntil: 0}, RATE = 6;
  async function pace() { for (;;) { const now = Date.now(); site.tok = Math.min(30, site.tok + (now - site.t) / 1000 * RATE); site.t = now; if (site.tok >= 1) { site.tok -= 1; return; } await sleep(Math.ceil((1 - site.tok) / RATE * 1000)); } }
  // ordinals.com: {status: 200, json} | {status: 404} (it does not have it) | {status: 0} (no answer after 3 tries)
  async function ord(p) {
    for (let a = 0; a < 3; a++) {
      if (site.restUntil > Date.now()) await sleep(site.restUntil - Date.now());
      await pace();
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
      let r;
      try { r = await F(ORD + p, {signal: ctl.signal, headers: {'User-Agent': UA, Accept: 'application/json'}}); }
      catch (e) { site.restUntil = Date.now() + rest * 1000; continue; }
      finally { clearTimeout(t); }
      if (r.status === 404) return {status: 404};
      if (r.status === 429 || r.status === 503) { site.restUntil = Date.now() + ((+r.headers.get('retry-after') || rest) * 1000); continue; }
      if (!r.ok) { await sleep(rest * 100); continue; }
      try { return {status: 200, json: await r.json()}; } catch (e) { await sleep(rest * 100); }
    }
    return {status: 0};
  }
  // a file of the list: from GitHub, then jsDelivr
  async function listFile(f) {
    let e0 = null;
    for (const b of LIST) {
      try { const r = await F(b + f, {headers: {'User-Agent': UA}}); if (!r.ok) throw new Error('http ' + r.status + ' from ' + new URL(b).host); return {text: await r.text(), from: b + f}; }
      catch (e) { e0 = e; }
    }
    throw new Error('could not read the list\'s ' + f + ' (' + (e0 && e0.message) + '): nothing is copied');
  }
  return {ord, listFile};
}

// the file, easy to read on GitHub: one collection per line
function lines(j) {
  const head = {}; for (const [k, v] of Object.entries(j)) if (!Array.isArray(v)) head[k] = v;
  let s = JSON.stringify(head, null, 1).replace(/\n}$/, '');
  for (const [k, v] of Object.entries(j)) if (Array.isArray(v)) s += ',\n ' + JSON.stringify(k) + ': [' + (v.length ? '\n  ' + v.map(e => JSON.stringify(e)).join(',\n  ') + '\n ' : '') + ']';
  return s + '\n}\n';
}

async function build(o) {
  o = Object.assign({out: 'data', fetch: globalThis.fetch, now: () => new Date(), rest: 30, log: console.log}, o || {});
  const {ord, listFile} = asker(o.fetch, o.rest), made = o.now().toISOString().replace(/\.\d{3}Z$/, 'Z');
  const lic = await listFile('LICENSE');
  if (!/CC0 1\.0 Universal/.test(lic.text)) throw new Error('the list\'s licence is no longer CC0 1.0 Universal: nothing is copied, and the last copy stays as it was');
  const raw = await listFile('collections.json');
  let list; try { list = JSON.parse(raw.text); } catch (e) { throw new Error('the list is not JSON: nothing is copied'); }
  if (!Array.isArray(list)) throw new Error('the list is not a list: nothing is copied');
  const sha = crypto.createHash('sha256').update(raw.text).digest('hex');
  const read = f => { try { return JSON.parse(fs.readFileSync(path.join(o.out, f), 'utf8')); } catch (e) { return null; } };
  const prev = read('names.json'), seen = (read('checked.json') || {}).ids || {};

  // sort the list: parent/child collections, galleries (names only), and what can't be used
  const parents = [], others = [], skipped = [];
  for (const e of list) {
    const name = clean(e && e.name);
    if (!e || typeof e !== 'object' || !name) { skipped.push({name: name || null, why: 'no name'}); continue; }
    const t = e.type, ids0 = t === 'gallery' ? [e.id] : e.ids;
    const ids = Array.isArray(ids0) ? [...new Set(ids0.map(i => String(i == null ? '' : i).trim().toLowerCase()))] : [];
    if (!ids.length || !ids.every(i => ID.test(i))) { skipped.push({name, why: 'an inscription ID that is not one'}); continue; }
    const x = (Array.isArray(e.x) ? e.x : e.x ? [e.x] : []).map(h => String(h).trim().replace(/^@/, '')).filter(h => HANDLE.test(h)).slice(0, 3);
    if (t === 'parent') parents.push({name, ids, x});
    else if (t === 'gallery' || t === 'multi_gallery') others.push({name, type: t, ids});
    else skipped.push({name, why: 'a kind of entry the portal does not know (' + clean(t).slice(0, 20) + ')'});
  }

  // each parent, on ordinals.com: it is there, and it has children (asked once: both stay on the chain for good)
  const ids = {}, named = [], notProven = [];
  let asked = 0, silent = 0, down = false;
  const noAnswer = () => { silent++; if (silent >= 5) down = true; };
  for (const p of parents) {
    const nums = []; let why = null;
    for (const id of p.ids) {
      let s = ids[id] || (seen[id] && seen[id].ok && typeof seen[id].num === 'number' ? seen[id] : null);   // (a parent two collections share is asked once)
      if (!s) {
        if (down) { why = why || NOT_ASKED; continue; }
        asked++;
        const a = await ord('/r/inscription/' + id);
        if (a.status === 404) s = {ok: false, why: 'ordinals.com does not have the parent ' + id, at: made};
        else if (a.status !== 200 || !a.json || typeof a.json.number !== 'number') { noAnswer(); why = why || NOT_ASKED; continue; }
        else {
          const c = await ord('/r/children/' + id);
          if (c.status !== 200 || !c.json || !Array.isArray(c.json.ids)) { noAnswer(); why = why || NOT_ASKED; continue; }
          silent = 0;
          s = c.json.ids.length ? {ok: true, num: a.json.number, at: made} : {ok: false, num: a.json.number, why: 'the parent #' + a.json.number + ' has no children on ordinals.com', at: made};
        }
      }
      ids[id] = s;
      if (s.ok) nums.push(s.num); else why = why || s.why;
    }
    if (!why && nums.length === p.ids.length) named.push(Object.assign({name: p.name, ids: p.ids, nums}, p.x.length ? {x: p.x} : {}));
    else notProven.push({name: p.name, ids: p.ids, why: why || NOT_ASKED});
  }
  named.sort((a, b) => a.name.localeCompare(b.name, 'en'));

  const changedAt = prev && prev.source && prev.source.sha256 === sha ? prev.source.changedAt || made : made;
  const J = {
    about: ABOUT, licence: LICENCE, made,
    source: {list: LIST_HOME, by: '◉RD (ord.net)', licence: 'CC0-1.0', file: raw.from, sha256: sha, readAt: made, changedAt},
    checkedOn: 'ordinals.com: each parent is there, and has children',
    counts: {inList: list.length, parentChild: parents.length, named: named.length, notProven: notProven.length,
      galleries: others.filter(e => e.type === 'gallery').length, gallerySets: others.filter(e => e.type === 'multi_gallery').length, skipped: skipped.length, askedThisRun: asked},
    parents: named, notProven, others, skipped
  };
  fs.mkdirSync(o.out, {recursive: true});
  fs.writeFileSync(path.join(o.out, 'names.json'), lines(J));
  fs.writeFileSync(path.join(o.out, 'checked.json'), JSON.stringify({about: 'Each parent inscription the Collection Names job asked ordinals.com about: ok (it is there, with children) and its number. A proven one is not asked again.', made, ids}) + '\n');
  o.log('Collection names: ' + named.length + ' of ' + parents.length + ' parent/child collections named; ' + notProven.length + ' not proven; ' + others.length + ' galleries kept as names only; ' + skipped.length + ' skipped; asked ordinals.com about ' + asked + ' parents' + (down ? ' (it stopped answering, so the rest wait for the next run)' : ''));
  return J;
}

module.exports = {build, clean, lines, LIST, ORD};

if (require.main === module) {
  build({out: process.argv[2] || 'data'}).then(J => {
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '### Collection names\n\n' + J.counts.named + ' of ' + J.counts.parentChild + ' parent/child collections named, from ◉RD\'s list (' + J.source.sha256.slice(0, 12) + '). Not proven: ' + J.counts.notProven + '. Asked ordinals.com about ' + J.counts.askedThisRun + ' parents.\n');
  }).catch(e => { console.error('Collection names: ' + (e && e.message || e)); process.exit(1); });
}
