/* Collection names, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   (11 Dec 2026, bitmap22: "i like being factual as you know so do whats best for us")
   The names of Bitcoin collections that have a parent inscription, so a collection room or a check can say "Quantum Cats" and
   not only "#53,347,010". They come from ◉RD's open list of collections (ord.net: https://github.com/ord-net/ordinals-collections),
   which is CC0 (free for any use), and every page says that is where a name came from. Who belongs to a collection is never
   taken from the list: that is proven on the chain, from each child's own transaction, as before. The list gives only the
   name, and the collection's X account when it has one.
   A GitHub job (collection-names.yml) copies the list into the portal's own collection-names-data branch once a day (names.json). It
   keeps the list's parent/child collections only when ordinals.com shows every parent they name, with children: one it could
   not check is left out, never guessed. A parent the list gives to two collections (a parent they share) gets neither name.
   The list's galleries (one inscription that lists other pieces: anyone can inscribe one, so the chain does not prove who made
   it) are not used as collections. Their names are kept only for clash(): a parent that is not on the list but calls itself by a
   name the list gives to another inscription (a copycat, or a second parent the list does not have) does not get that name
   shown as its own. The list's legacy folder (data that came from Magic Eden) is not used at all.
   It reads names.json from raw.githubusercontent.com, then jsDelivr, when first asked, and again at most once every 6 hours.
   Until it is read (or if it can't be), it knows no names, and every page shows what it showed before.
   The same file is for the portal's pages and the free Agent Blockhall MCP tool. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent).
   The names themselves are ◉RD's list's, which is CC0. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.ColNames = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.0';
  const URLS = ['https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/collection-names-data/names.json', 'https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@collection-names-data/names.json'];
  const SOURCE = {name: '◉RD\'s collections list (ord.net)', short: 'ord.net list', url: 'https://github.com/ord-net/ordinals-collections', licence: 'CC0 1.0 (free for any use)',
    copy: 'https://github.com/bitmap22/my-ordinal-portal/blob/collection-names-data/names.json'};
  const KEEP_MS = 6 * 3600e3, RETRY_MS = 60e3, WAIT_MS = 8000, ID = /^[0-9a-f]{64}i\d+$/, HANDLE = /^[A-Za-z0-9_]{1,15}$/;
  let P = null, at = 0, D = null, err = null;

  // a name with only its letters and digits, small, accents gone: how two names are compared ("Quantum Cats" = "QUANTUM-CATS")
  const norm = s => String(s == null ? '' : s).normalize('NFKD').replace(/\p{M}+/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  // what a page may show: no hidden characters that could turn the text round or hide letters; at most 64 characters
  const clean = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f-\u009f​‎‏‪-‮⁦-⁩﻿]/g, '').replace(/\s+/g, ' ').trim().slice(0, 64);

  function index(j) {
    if (!j || !Array.isArray(j.parents)) throw new Error('not a names file');
    const by = new Map(), names = new Map();
    const addName = (n, e) => { const k = norm(n); if (!k) return; let a = names.get(k); if (!a) names.set(k, a = []); a.push(e); };
    for (const p of j.parents) {
      if (!p || typeof p.name !== 'string' || !Array.isArray(p.ids)) continue;
      const e = {kind: 'parent', name: clean(p.name), ids: p.ids.filter(i => ID.test(i)), nums: Array.isArray(p.nums) ? p.nums.slice() : [],
        x: (Array.isArray(p.x) ? p.x : []).filter(h => HANDLE.test(h)).slice(0, 3)};
      if (!e.name || !e.ids.length) continue;
      for (const i of e.ids) { const had = by.get(i); by.set(i, !had ? e : had.shared ? (had.shared.push(e), had) : {shared: [had, e]}); }
      addName(e.name, e);
    }
    for (const o of (Array.isArray(j.others) ? j.others : [])) {
      if (o && typeof o.name === 'string' && Array.isArray(o.ids)) addName(o.name, {kind: o.type === 'multi_gallery' ? 'gallery set' : 'gallery', name: clean(o.name), ids: o.ids.filter(i => ID.test(i))});
    }
    return {j, by, names};
  }
  async function get(u) {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, t = ctl && setTimeout(() => ctl.abort(), WAIT_MS);
    try { const r = await fetch(u, ctl ? {signal: ctl.signal} : {}); if (!r.ok) throw new Error('http ' + r.status); return index(await r.json()); }
    finally { if (t) clearTimeout(t); }
  }
  // read the names: once, then again after 6 hours (after a minute, if they could not be read). Gives what it knows (or null)
  function load(force) {
    if (P && !force && Date.now() - at < KEEP_MS) return P;
    at = Date.now();
    P = (async () => {
      for (const u of URLS) { try { const d = await get(u); d.from = u; d.readAt = Date.now(); D = d; err = null; return D; } catch (e) { err = (e && e.message) || String(e); } }
      at = Date.now() - KEEP_MS + RETRY_MS; return D;
    })();
    return P;
  }
  // the list's collection whose parent is pid: {name, x[], ids[], nums[], from, url}; {shared: [names]} when the list gives that
  // parent to more than one collection (then no name is given); null when it is not on the list, or the list is not read yet
  function of(pid) {
    if (!D) return null; const e = D.by.get(String(pid || '').trim().toLowerCase()); if (!e) return null;
    if (e.shared) return {shared: e.shared.map(s => s.name)};
    return {name: e.name, x: e.x.slice(), ids: e.ids.slice(), nums: e.nums.slice(), from: SOURCE.name, url: SOURCE.url};
  }
  // a parent that is not on the list but calls itself name, a name the list gives to another inscription: what the list gives
  // it to ({name, kind: 'parent' | 'gallery' | 'gallery set', ids[]}); null if not (or names under 3 letters, or not read yet)
  function clash(name, pid) {
    if (!D || !name) return null; const k = norm(name); if (k.length < 3) return null; pid = String(pid || '').trim().toLowerCase();
    if (D.by.has(pid)) return null;
    const L = (D.names.get(k) || []).filter(e => !e.ids.includes(pid));
    return L.length ? {name: L[0].name, kind: L[0].kind, ids: L[0].ids.slice(0, 3)} : null;
  }
  // collections with a parent, found by name: the same name first (letters and digits; small and capital letters and accents
  // are the same), then names that start with it, then names that hold it. At most max (8). [{name, ids[], nums[], x[]}]
  function find(q, max) {
    if (!D) return []; const k = norm(q); if (k.length < 2) return [];
    const out = [], seen = new Set(), add = e => { if (e.kind !== 'parent' || seen.has(e)) return; seen.add(e); out.push({name: e.name, ids: e.ids.slice(), nums: e.nums.slice(), x: e.x.slice()}); };
    for (const e of (D.names.get(k) || [])) add(e);
    const all = [...D.names.entries()];
    for (const [n, L] of all) if (n.startsWith(k)) L.forEach(add);
    for (const [n, L] of all) if (n.includes(k)) L.forEach(add);
    return out.slice(0, max || 8);
  }
  // of a collection found by name, the parent to check: the first one the list does not give to another collection too
  function parentOf(e) { if (!e || !Array.isArray(e.ids) || !e.ids.length) return null; const own = e.ids.find(i => { const o = of(i); return o && !o.shared; }); return own || e.ids[0]; }
  // what it knows now
  function now() {
    const j = D && D.j;
    return {version: VERSION, read: !!D, from: D ? D.from : null, made: j ? j.made || null : null, listReadAt: j && j.source ? j.source.readAt || null : null,
      named: j ? j.parents.length : 0, error: D ? null : err, source: SOURCE};
  }
  return {VERSION, URLS, SOURCE, norm, clean, load, of, clash, find, parentOf, now};
});
