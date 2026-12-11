/* The Truth League's order, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   For the portal's tools and both halls: ask the data sites that tell the truth and keep up first. A site with a wrong answer in
   the Truth League's last 7 days (an answer that differs from a block proved from its own bytes), or 2 or more blocks behind, or
   with a file copy that did not match, at Source Health's last hourly check, is asked last. No site is ever dropped: it is only
   moved to the end of the list, and every tool still falls back to it. ord's own site (ordinals.com) stays first in its list,
   because its "there is none" is the one the tools trust. Until the order is read (or if it can't be), every list stays as it is.
   It reads two small files from the portal's own repository: the Truth League's order.json (truth-league branch) and Source
   Health's latest.json (source-health branch, used only if it is less than 3 hours old), at most once every 30 minutes (a
   browser keeps a copy for that long).
   (11 Dec 2026, bitmap22: "i just want to make sure im kinda ready to just plug in") bitmap22's own node, once there is one: a
   third small file, node.json (main branch), holds the address of its ord (Bitcoin Core with ord, the same program ordinals.com
   runs, so it answers the same questions the same way). Empty, as it is until the node exists: nothing changes anywhere. With an
   address, the node is put into every list of ord sites: straight after ordinals.com ("role": "backup", asked only when
   ordinals.com does not answer), or before it ("role": "first"). It is put in only while it is known to be up and caught up:
   it is asked for its newest block when a page opens and every 5 minutes after (4 seconds to answer), and it is left out while
   it does not answer, while its newest block is 2 or more behind the newest at Source Health's last check (if that check is
   less than 3 hours old), or while its newest block is more than 3 hours old (still catching up). Until that first answer (at
   most 4 seconds) it is in the lists, so a page that opens while ordinals.com is down already has its back-up; a browser keeps
   the last answer for 5 minutes, so the next page knows at once. Only an https address is used (an http one only on a page
   opened from this computer itself, for testing).
   The same file is for the portal's pages and the free Agent Blockhall MCP tool. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make();
  else root.SiteOrder = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.1.0';
  const URLS = {
    league: ['https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/truth-league/order.json', 'https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@truth-league/order.json'],
    health: ['https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/source-health/latest.json', 'https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@source-health/latest.json'],
    node: ['https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/main/node.json', 'https://cdn.jsdelivr.net/gh/bitmap22/my-ordinal-portal@main/node.json']
  };
  const ORD = 'https://ordinals.com';
  const KEEP_MS = 30 * 60000, KEY = 'portal-site-order', NKEY = 'portal-site-node', PROBE_MS = 5 * 60000, PROBE_WAIT = 4000, OLD_S = 3 * 3600;
  const LOCAL = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname || '');
  let state = {at: 0, last: new Map(), from: null, node: null, tip: null}, loading = null;
  // a copy this browser kept in the last 30 minutes, so a page has the order at once
  try { const c = typeof localStorage !== 'undefined' && JSON.parse(localStorage.getItem(KEY) || 'null'); if (c && Date.now() - c.at < KEEP_MS) state = {at: c.at, last: new Map(c.last), from: c.from, node: nodeOf(c.node), tip: c.tip >= 0 ? c.tip : null}; } catch (e) {}
  async function get(list) {
    for (const u of list) {
      try {
        const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
        const r = await fetch(u + (u.includes('raw.githubusercontent') ? '?t=' + Math.floor(Date.now() / 600000) : ''), {signal: ctl.signal}); clearTimeout(t);
        if (r.ok) return await r.json();
      } catch (e) {}
    }
    return null;
  }
  // node.json: {"ord": "https://…", "role": "backup" | "first"}; anything else, or no address, is no node
  function nodeOf(j) {
    const s = j && typeof j.ord === 'string' ? j.ord.trim() : '';
    if (!s) return null;
    let p; try { p = new URL(s); } catch (e) { return null; }
    const ok = p.protocol === 'https:' || (LOCAL && p.protocol === 'http:' && /^(localhost|127\.0\.0\.1)$/.test(p.hostname));
    if (!ok || p.username || p.password || p.search || p.hash) return null;
    return {url: p.origin + p.pathname.replace(/\/+$/, ''), role: j.role === 'first' ? 'first' : 'backup'};
  }
  // read the order again (if the copy is 30 minutes old or more, or when asked)
  function load(force) {
    if (loading) return loading;
    if (!force && state.at && Date.now() - state.at < KEEP_MS) return Promise.resolve(now());
    loading = (async () => {
      try {
        const [o, h, nd] = await Promise.all([get(URLS.league), get(URLS.health), get(URLS.node)]), last = new Map(), add = (s, why) => last.set(s, (last.has(s) ? last.get(s) + '; ' : '') + why);
        if (o && Array.isArray(o.wrong)) for (const w of o.wrong) add(w.site, 'a wrong answer in the Truth League’s last 7 days (' + w.wrong + ' of ' + w.answered + ')');
        const fresh = h && Array.isArray(h.results) && Date.now() - Date.parse(h.at) < 3 * 3600000;   // (an hourly check more than 3 hours old is not used)
        if (fresh) for (const r of h.results) {
          if (r.behind >= 2) add(r.site, r.behind + ' blocks behind at Source Health’s last hourly check (' + h.at + ')');
          else if (r.sameAs && r.sameAs.same === false) add(r.site, 'its file copy did not match at Source Health’s last hourly check (' + h.at + ')');
        }
        if (o || h || nd) {
          const was = state.node, nn = nd ? nodeOf(nd) : was;   // (node.json not read this time: the node kept as it was)
          state = {at: Date.now(), last, from: {league: o ? o.made : null, health: h ? h.at : null}, node: nn, tip: fresh && h.newest && h.newest.bitcoin >= 0 ? h.newest.bitcoin : null};
          try { if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify({at: state.at, last: [...last], from: state.from, node: nn ? {ord: nn.url, role: nn.role} : null, tip: state.tip})); } catch (e) {}
          if (JSON.stringify(was) !== JSON.stringify(nn)) { NODE.up = null; NODE.height = null; NODE.at = 0; NODE.why = 'not asked yet'; probe(); }   // (a new address: not known yet, so asked now)
        }
      } catch (e) {}
      loading = null; return now();
    })();
    return loading;
  }
  // the node: is it up and caught up? (asked when a page opens and every 5 minutes; nobody waits on this)
  const NODE = {up: null, height: null, at: 0, why: 'not asked yet'}, watchers = [];   // (up: null until its first answer)
  try { const c = typeof localStorage !== 'undefined' && JSON.parse(localStorage.getItem(NKEY) || 'null'); if (c && state.node && c.url === state.node.url && Date.now() - c.at < PROBE_MS) Object.assign(NODE, {up: !!c.up, height: c.height, at: c.at, why: c.why}); } catch (e) {}
  const usable = () => !!state.node && NODE.up !== false;
  let probing = null, timer = null;
  async function ask(u) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), PROBE_WAIT);
    try { const r = await fetch(u, Object.assign({signal: ctl.signal}, typeof window !== 'undefined' ? {cache: 'no-store'} : {})); if (!r.ok) throw new Error('http ' + r.status); return await r.json(); } finally { clearTimeout(t); }
  }
  function setNode(up, height, why) {
    const was = usable(); NODE.up = up; NODE.height = height; NODE.at = Date.now(); NODE.why = why;
    try { if (typeof localStorage !== 'undefined' && state.node) localStorage.setItem(NKEY, JSON.stringify({url: state.node.url, up, height, at: NODE.at, why})); } catch (e) {}
    if (usable() !== was) for (const f of watchers.slice()) { try { f(node()); } catch (e) {} }
  }
  function probe() {
    const n = state.node;
    if (!n) { if (timer) { clearInterval(timer); timer = null; } NODE.up = null; NODE.height = null; NODE.at = 0; NODE.why = 'no node is set (node.json has no address)'; for (const f of watchers.slice()) { try { f(node()); } catch (e) {} } return Promise.resolve(node()); }
    if (!timer) { timer = setInterval(probe, PROBE_MS); if (timer && timer.unref) timer.unref(); }
    if (probing) return probing;
    probing = (async () => {
      try {
        const h = await ask(n.url + '/r/blockheight');
        if (!(Number.isInteger(h) && h >= 0)) throw new Error('no block height');
        const b = await ask(n.url + '/r/blockinfo/' + h), ts = b && b.timestamp;
        if (state.node !== n) return;
        if (state.tip != null && h < state.tip - 1) setNode(false, h, 'catching up: block ' + h + ', and Source Health last saw ' + state.tip);
        else if (!(ts > 0) || Date.now() / 1000 - ts > OLD_S) setNode(false, h, 'catching up: its newest block (' + h + ') is more than 3 hours old');
        else setNode(true, h, 'up and caught up (block ' + h + ')');
      } catch (e) { if (state.node === n) setNode(false, null, 'not answering (' + String(e && e.name === 'AbortError' ? 'no answer in 4 seconds' : (e && e.message) || e).slice(0, 80) + ')'); }
      finally { probing = null; }
      return node();
    })();
    return probing;
  }
  // what is known about the node now
  function node() { const n = state.node; return {set: !!n, ord: n ? n.url : null, role: n ? n.role : null, used: usable(), height: NODE.height, checkedAt: NODE.at ? new Date(NODE.at).toISOString() : null, why: n ? NODE.why : 'no node is set (node.json has no address)'}; }
  // tell f whenever the node starts or stops being used
  function onNode(f) { if (typeof f === 'function') watchers.push(f); }
  const host = u => String(u || '').replace(/^\w+:\/\//, '').replace(/[:/?#].*$/, '');
  const stale = () => { if (!state.at || Date.now() - state.at >= KEEP_MS) load(); };
  const last = u => state.last.has(host(u));
  // the node put into a list of ord sites (one with ordinals.com in it), while it is up: after ordinals.com, or before it
  function withNode(l) {
    const n = state.node; if (!n || !usable() || !Array.isArray(l)) return l;
    const i = l.indexOf(ORD); if (i < 0 || l.includes(n.url)) return l;
    const out = l.slice(); out.splice(n.role === 'first' ? i : i + 1, 0, n.url); return out;
  }
  // a list of site addresses, in the order to ask them (keepFirst: the first stays first)
  function list(l, keepFirst) { stale(); l = withNode(l); if (!state.last.size || !Array.isArray(l)) return l; const head = keepFirst ? l.slice(0, 1) : [], rest = keepFirst ? l.slice(1) : l; return head.concat(rest.filter(u => !last(u)), rest.filter(u => last(u))); }
  // the same, for a list of things that each have an address (key gives it)
  function by(l, key) { stale(); if (!state.last.size || !Array.isArray(l)) return l; return l.filter(x => !last(key(x))).concat(l.filter(x => last(key(x)))); }
  // the same, for a list of places (indexes) in a list of addresses
  function idx(L, order) { stale(); if (!state.last.size || !Array.isArray(order)) return order; return order.filter(i => !last(L[i])).concat(order.filter(i => last(L[i]))); }
  // what the order is now: which sites are asked last, and why; and the node
  function now() { return {readAt: state.at ? new Date(state.at).toISOString() : null, from: state.from, askedLast: [...state.last].map(([site, why]) => ({site, why})), node: node()}; }
  load();
  if (state.node) probe();
  return {VERSION, URLS, list, by, idx, load, now, node, onNode, probe};
});
