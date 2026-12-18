/* Ord Portal languages. Copyright (c) 2026 bitmap22. All rights reserved.
   (18 Dec 2026, bitmap22) the menus, buttons, settings, labels and short notes of every page can be shown in Spanish, Chinese,
   Korean, Japanese or Portuguese. English is the main language: the translations are made with Claude and may not be 100% accurate.
   - One choice for the whole portal, kept in this browser (localStorage "ordportal.lang"); English until a person picks another.
   - Only the page's own words change, and only where a whole piece of text matches one this file knows (lang/<code>.json), so
     words from the blockchain, names, chat, metadata and anything typed are never touched (and text in [data-noi18n] never).
   - AI agents keep English: portalLang.text(el) and portalLang.attr(el, name) give the English a button had, so the agent kits'
     press() and their person-only locks read the same English words in every language.
   - In "collect" mode (localStorage "ordportal.i18nCollect" = "1", for building the word lists) the words it would look up are
     gathered in localStorage "ordportal.i18nSeen". */
(() => {
  if (window.portalLang) return;
  const LANGS = [['en', 'English', 'en'], ['es', 'Español', 'es'], ['zh', '中文', 'zh-Hans'], ['ko', '한국어', 'ko'], ['ja', '日本語', 'ja'], ['pt', 'Português', 'pt-BR']];
  const VERSION = '20261218e';
  const KEY = 'ordportal.lang', CKEY = 'ordportal.i18nCollect', SKEY = 'ordportal.i18nSeen';
  const here = document.currentScript && document.currentScript.src, BASE = here ? here.replace(/[^/]*$/, '') : 'lang/';
  const store = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  let lang = read(KEY); if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  const collecting = read(CKEY) === '1';
  let D = null, N = null, ready = false;   // the words, and the words with their numbers as # (filled back in order)
  const ORIG = new WeakMap(), SET = new WeakMap(), AORIG = new WeakMap();
  const ATTRS = ['title', 'aria-label', 'placeholder'];
  const SKIP = 'script,style,noscript,textarea,pre,code,select,option,[data-noi18n],[contenteditable=""],[contenteditable="true"],[data-agentbox]' + (window.PORTAL_LANG_SKIP ? ',' + window.PORTAL_LANG_SKIP : '');
  const NUM = /\d[\d,.]*\d|\d/g;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const seen = collecting ? (() => { try { return new Map(Object.entries(JSON.parse(read(SKEY) || '{}'))); } catch (e) { return new Map(); } })() : null;
  let seenDirty = 0;
  const note = (k, el) => {
    if (!seen || seen.has(k) || k.length > 160 || k.split(' ').length > 16 || !/[A-Za-z]{2}/.test(k)) return;
    seen.set(k, (location.pathname.split('/').pop() || 'index.html') + (el && el.id ? '#' + el.id : el && el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
    if (!seenDirty) seenDirty = setTimeout(() => { seenDirty = 0; store(SKEY, JSON.stringify(Object.fromEntries(seen))); }, 1500);
  };
  // the translation of one piece of text, keeping its spaces around it; null when it has none
  const look = (v, el) => {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v), k = norm(m[2]); if (!k) return null;
    let t = D && D.get(k);
    if (t == null && N) { const nums = k.match(NUM); if (nums) { const f = N.get(k.replace(NUM, '#')); if (f != null) t = f.replace(/#(\d)/g, (x, i) => nums[i - 1] != null ? nums[i - 1] : x); } }
    if (t == null) { note(k, el); return null; }
    return m[1] + t + m[3];
  };
  const skipped = el => !el || !!el.closest(SKIP);
  const active = () => collecting || (lang !== 'en' && ready);
  function doText(n) {
    const v = n.data; if (SET.get(n) === v) return;   // our own words
    if (ORIG.has(n)) ORIG.delete(n);                 // the page wrote new words: those are the English now
    if (!active() || skipped(n.parentElement)) return;
    const t = look(v, n.parentElement); if (t == null || collecting && lang === 'en') return;
    ORIG.set(n, v); SET.set(n, t); n.data = t;
  }
  function doAttr(el, a) {
    const v = el.getAttribute(a); if (v == null) return;
    const o = AORIG.get(el) || {}; if (o[a] && o[a][1] === v) return;
    delete o[a];
    if (active() && !skipped(el)) { const t = look(v, el); if (t != null && !(collecting && lang === 'en')) { o[a] = [v, t]; AORIG.set(el, o); el.setAttribute(a, t); return; } }
    AORIG.set(el, o);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    const el = root.nodeType === 1 ? root : null;
    if (el && el.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {acceptNode: x => x.nodeType === 1 && x.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    if (el) for (const a of ATTRS) if (el.hasAttribute(a)) doAttr(el, a);
    let x; while ((x = w.nextNode())) { if (x.nodeType === 3) doText(x); else for (const a of ATTRS) if (x.hasAttribute(a)) doAttr(x, a); }
  }
  // back to the English everywhere (before showing another language, or English)
  function restore() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let x;
    while ((x = w.nextNode())) {
      if (x.nodeType === 3) { if (ORIG.has(x) && SET.get(x) === x.data) x.data = ORIG.get(x); ORIG.delete(x); SET.delete(x); }
      else { const o = AORIG.get(x); if (o) { for (const a in o) if (x.getAttribute(a) === o[a][1]) x.setAttribute(a, o[a][0]); AORIG.delete(x); } }
    }
  }
  let mo = null;
  function watch() {
    if (mo || !document.body) return;
    mo = new MutationObserver(list => {
      for (const r of list) for (const n of r.addedNodes) if (n.nodeType === 1) mount(n);
      if (!active()) return;
      for (const r of list) {
        if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'attributes') { if (!skipped(r.target)) doAttr(r.target, r.attributeName); }
        else for (const n of r.addedNodes) walk(n);
      }
    });
    mo.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }
  const code = l => (LANGS.find(x => x[0] === l) || LANGS[0])[2];
  async function load(l) {
    if (l === 'en') { D = N = null; ready = true; return; }
    const r = await fetch(BASE + l + '.json?v=' + VERSION, {cache: 'force-cache'}); if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(); D = new Map(Object.entries(j.t || {})); N = new Map(Object.entries(j.n || {})); ready = true;
  }
  const listeners = new Set();
  async function set(l) {
    if (!LANGS.some(x => x[0] === l)) return false;
    lang = l; store(KEY, l === 'en' ? null : l); ready = false; D = N = null;   // (no words from the language before can come back while the new one loads)
    restore();
    try { await load(l); } catch (e) { lang = 'en'; D = N = null; ready = true; }
    document.documentElement.lang = code(lang);
    if (document.body) walk(document.body);
    for (const f of listeners) try { f(lang); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('portal-lang', {detail: {lang}})); } catch (e) {}
    return true;
  }
  // a language choice: a heading, the six languages each in its own words, and the line that English is the main language
  function picker(o = {}) {
    const box = document.createElement(o.tag || 'div'); if (o.cls) box.className = o.cls;
    const h = document.createElement(o.headTag || 'b'); if (o.headCls) h.className = o.headCls; h.textContent = o.head || 'Language';
    const g = document.createElement('div'); if (o.groupCls) g.className = o.groupCls; if (o.groupStyle) g.style.cssText = o.groupStyle; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Language');
    const bs = [];
    for (const [k, name] of LANGS) {
      const b = document.createElement('button'); b.type = 'button'; if (o.btnCls) b.className = o.btnCls; b.lang = code(k);
      b.dataset.lang = k; b.setAttribute('data-noi18n', ''); b.textContent = name; b.onclick = e => { if (e) e.stopPropagation(); set(k); };
      g.append(b); bs.push(b);
    }
    const p = document.createElement('p'); if (o.noteCls) p.className = o.noteCls; else p.style.cssText = 'margin:6px 2px 0;font-size:11px;line-height:1.35;opacity:.72;font-weight:400;letter-spacing:0;text-transform:none;white-space:normal';
    p.textContent = 'English is the main language. Translations are made with Claude and may not be 100% accurate.';
    const mark = () => { for (const b of bs) { const on = b.dataset.lang === lang; b.classList.toggle(o.onCls || 'on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); } };
    mark(); listeners.add(mark);
    box.append(h, g, p); return box;
  }
  // the ☰ Ord Portal menu every tool page has: its own LANGUAGE part, at its foot
  function intoMenu() {
    const m = document.querySelector('#pmenu .pm'); if (!m || m.querySelector('[data-langpick]')) return;
    const st = document.createElement('style');
    st.textContent = '#pmenu .pm .lgp{display:flex;flex-wrap:wrap;gap:4px;margin:2px 2px 0;max-width:260px}#pmenu .pm .lgp button{font:inherit;font-weight:600;font-size:12px;color:#f0e6d6;background:transparent;border:1px solid rgba(247,147,26,.35);border-radius:999px;padding:3px 9px;cursor:pointer}#pmenu .pm .lgp button:hover,#pmenu .pm .lgp button:focus-visible{background:rgba(247,147,26,.16);color:#fff}#pmenu .pm .lgp button.on{border-color:#f7931a;color:#f7931a}#pmenu .pm .lgn{margin:6px 4px 2px;max-width:250px;font-size:11px;line-height:1.35;color:#9a8a74;font-weight:400}';
    document.head.append(st);
    const box = picker({groupCls: 'lgp', noteCls: 'lgn', tag: 'div'}); box.dataset.langpick = '1'; box.style.display = 'contents';
    m.append(box);
  }
  // where a page asks for a language choice in its own markup (data-langhere), also when it draws that markup later (the hall's settings)
  function drop() {
    const w = document.createElement('div'); w.style.cssText = 'position:relative;display:inline-block';
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
    b.style.cssText = 'font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#f7c58a;background:rgba(10,8,14,.92);border:1px solid rgba(247,147,26,.65);border-radius:999px;padding:6px 11px;cursor:pointer;white-space:nowrap';
    const name = () => { b.textContent = '\u{1F310} ' + (LANGS.find(x => x[0] === lang) || LANGS[0])[1]; b.setAttribute('aria-label', 'Language'); };
    b.setAttribute('data-noi18n', ''); name(); listeners.add(name);
    const p = picker({groupStyle: 'display:flex;flex-wrap:wrap;gap:5px;margin-top:6px', head: 'Language'}); p.hidden = true;
    p.style.cssText = 'position:absolute;right:0;top:calc(100% + 6px);z-index:80;width:250px;padding:10px 12px;border:1px solid rgba(247,147,26,.5);border-radius:12px;background:rgba(10,8,14,.98);box-shadow:0 10px 30px rgba(0,0,0,.6);color:#f0e6d6;font:600 12px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left';
    for (const x of p.querySelectorAll('button')) x.style.cssText = 'font:inherit;color:#f0e6d6;background:transparent;border:1px solid rgba(247,147,26,.35);border-radius:999px;padding:4px 9px;cursor:pointer';
    const mark = () => { for (const x of p.querySelectorAll('button')) x.style.borderColor = x.dataset.lang === lang ? '#f7931a' : 'rgba(247,147,26,.35)'; }; mark(); listeners.add(mark);
    b.onclick = e => { e.stopPropagation(); p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); };
    document.addEventListener('click', e => { if (!p.hidden && !w.contains(e.target)) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { p.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
    w.append(b, p); return w;
  }
  function mount(root) {
    if (!root || !root.querySelectorAll) return;
    const list = root.matches && root.matches('[data-langhere]') ? [root] : [...root.querySelectorAll('[data-langhere]')];
    for (const at of list) {
      const d = at.dataset, el = d.kind === 'drop' ? drop() : picker({head: d.head, headCls: d.headCls, groupCls: d.groupCls, btnCls: d.btnCls, noteCls: d.noteCls, groupStyle: d.groupStyle, onCls: d.onCls});
      at.replaceWith(el);
    }
  }
  function start() {
    document.documentElement.lang = code(lang);
    intoMenu(); mount(document.body); watch();
    if (collecting) walk(document.body);
    if (lang !== 'en') load(lang).then(() => { walk(document.body); for (const f of listeners) try { f(lang); } catch (e) {} }, () => { lang = 'en'; ready = true; });
    else ready = true;
  }
  window.portalLang = {
    get lang() { return lang; }, langs: LANGS.map(l => ({code: l[0], name: l[1]})), set, picker,
    // the English words of an element and its children, and of one of its labels: what the agent kits read
    text(el) {
      if (!el) return ''; if (lang === 'en') return el.innerText || el.textContent || '';
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let s = '', n, last = null;
      while ((n = w.nextNode())) { const t = ORIG.has(n) && SET.get(n) === n.data ? ORIG.get(n) : n.data; if (s && last !== n.parentElement && !/\s$/.test(s) && !/^\s/.test(t)) s += ' '; s += t; last = n.parentElement; }
      return s;
    },
    attr(el, a) { if (!el) return null; const v = el.getAttribute(a), o = AORIG.get(el); return o && o[a] && o[a][1] === v ? o[a][0] : v; },
    // for the 3D hall and pages that draw words themselves: the translation of one piece of text (or the text itself)
    t(s) { if (lang === 'en' || !ready || s == null) return s; const t = look(String(s)); return t == null ? s : t; },
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
    seen() { return seen ? Object.fromEntries(seen) : null; }
  };
  addEventListener('storage', e => { if (e.key !== KEY) return; const l = LANGS.some(x => x[0] === e.newValue) ? e.newValue : 'en'; if (l !== lang) set(l); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true}); else start();
})();
