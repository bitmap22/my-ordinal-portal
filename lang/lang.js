/* Ord Portal languages. Copyright (c) 2026 bitmap22. All rights reserved.
   (18 Dec 2026, bitmap22: "obviously translation means translation") every word of every page a person sees can be shown in
   Spanish, Chinese, Korean, Japanese or Portuguese. English is the main language: the translations are made with Claude and may
   not be 100% accurate.
   - One choice for the whole portal, kept in this browser (localStorage "ordportal.lang"); English until a person picks another.
   - Only the page's own words change, and only where a whole piece of text matches one this file knows (lang/<code>.json):
     a label, a whole sentence (its links and bold words kept, moved to where the language puts them), or a word drawn on a
     canvas (the 3D hall's signs: pages that set window.PORTAL_LANG_CANVAS). So words from the blockchain, names, chat,
     metadata and anything typed are never touched (and text in [data-noi18n] never).
   - AI agents keep English: portalLang.text(el) and portalLang.attr(el, name) give the English a button had, so the agent kits'
     press() and their person-only locks read the same English words in every language.
   - In "collect" mode (localStorage "ordportal.i18nCollect" = "1", for building the word lists) the words it would look up are
     gathered in localStorage "ordportal.i18nSeen". */
(() => {
  if (window.portalLang) return;
  const LANGS = [['en', 'English', 'en'], ['es', 'Español', 'es'], ['zh', '中文', 'zh-Hans'], ['ko', '한국어', 'ko'], ['ja', '日本語', 'ja'], ['pt', 'Português', 'pt-BR']];
  const VERSION = '20261224c';
  const KEY = 'ordportal.lang', CKEY = 'ordportal.i18nCollect', SKEY = 'ordportal.i18nSeen';
  const here = document.currentScript && document.currentScript.src, BASE = here ? here.replace(/[^/]*$/, '') : 'lang/';
  const store = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  // (22 Dec 2026) a page at a language's own address (/es/, /ja/ …: made when the site is published): that language, whatever was picked before.
  // Picking another there goes to that language's address, at the same place in the page. The rest of the visit (this tab) stays in the
  // language too, on the few pages with no address of their own for it; nothing picked before is changed by opening a link.
  const PL = LANGS.some(l => l[0] !== 'en' && l[0] === window.PORTAL_LANG_PAGE) ? window.PORTAL_LANG_PAGE : null;
  const visit = v => { try { if (v === undefined) return sessionStorage.getItem(KEY); if (v == null) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, v); } catch (e) {} return null; };
  let lang = PL || read(KEY) || visit(); if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  if (PL) visit(PL);
  const go = l => { try { if (typeof window.bcSaveBack === 'function') window.bcSaveBack(); } catch (e) {} const p = location.pathname.split('/').pop(); location.href = (window.PORTAL_LANG_DIR || '/') + (l === 'en' ? '' : l + '/') + (p === 'index.html' ? '' : p) + location.search + location.hash; };
  const collecting = read(CKEY) === '1';
  let D = null, N = null, W = [], ready = false;   // the words; the words with their numbers as #; the words with a name in them as *
  const ORIG = new WeakMap(), SET = new WeakMap(), AORIG = new WeakMap(), SENT = new Map();
  const ATTRS = ['title', 'aria-label', 'placeholder'];
  const SKIP = 'script,style,noscript,textarea,pre:not([data-i18n]),code,select,option,[data-noi18n],#for-ai-agents,[contenteditable=""],[contenteditable="true"],[data-agentbox]' + (window.PORTAL_LANG_SKIP ? ',' + window.PORTAL_LANG_SKIP : '');
  const INLINE = new Set(['A', 'B', 'STRONG', 'EM', 'I', 'CODE', 'SPAN', 'SMALL', 'KBD', 'SUP', 'SUB', 'MARK', 'U', 'S', 'TIME', 'ABBR', 'Q', 'BR']);
  const TAG = /<[A-Z]\/?>/;   // (22 Dec 2026) a sentence with links or bold words in it: with a piece it doesn't know, its parts are looked up one by one instead
  const ENG = /^[a-z]+ [a-z]|(?:^|[\s(,])(?:the|of|and|it|its|is|are|was|to|in|on|for|from|with|this|that|then|or|by|at|as|an?|not|no|your?)(?=[\s,.;:)]|$)/;   // (words of an English sentence, not a name)
  const NUM = /\d[\d,.]*\d|\d/g;
  const norm = s => s.replace(/\s+/g, ' ').trim();
  const seen = collecting ? (() => { try { return new Map(Object.entries(JSON.parse(read(SKEY) || '{}'))); } catch (e) { return new Map(); } })() : null;
  let seenDirty = 0;
  const note = (k, el, tag) => {
    if (!seen || seen.has(k) || k.length > 2500 || !/[A-Za-z]{2}/.test(k) || (lang !== 'en' && !ready)) return;
    seen.set(k, (tag || '') + (location.pathname.split('/').pop() || 'index.html') + (el && el.id ? '#' + el.id : el && el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
    if (!seenDirty) seenDirty = setTimeout(() => { seenDirty = 0; store(SKEY, JSON.stringify(Object.fromEntries(seen))); }, 1500);
  };
  // the translation of a whole piece of text (no spaces round it): exact, then with its numbers as #, then with a name in it as *
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const DATE = /^(?:(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*, )?(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December)(?: (\d{4}))?(?:,? (\d{1,2}):(\d{2})( UTC)?)?( \(UTC\))?$/;
  const find = (k, depth = 0) => {
    if (k.charCodeAt(0) === 0x2060) return null;   // (18 Dec 2026: words from the chain marked by the page, as a rune's name in a line of its own words: kept as they are)
    let t = D && D.get(k); if (t != null) return t;
    const nums = k.match(NUM) || [];
    if (N) { const f = N.get(nums.length ? k.replace(NUM, '#') : k); if (f != null) return nums.length ? f.replace(/#(\d+)/g, (x, i) => nums[i - 1] != null ? nums[i - 1] : x) : f; }
    if (/: the link says .*; .*: the link says /.test(k) && !/[.] [A-Z]/.test(k) && !/^(Not as|Checked)/.test(k)) { const ps = k.split(/; (?=[^;]*: the link says )/), rs = ps.map(p => find(p, depth + 1)); if (rs.every(r => r != null)) return rs.join(/^(zh|ja)$/.test(lang) ? '；' : '; '); }
    if (/^Says: /.test(k) && D && D.has('Says:')) { const a = D.get('Says:'), v = k.slice(6); return a + (/：$/.test(a) ? '' : ' ') + (find(v, depth + 1) ?? v); }
    const vs = depth === 0 && /^(Chain:|ord's code:|Worked out here from ord's rules:) (.+?) ordinals\.com: (.+)$/.exec(k);
    if (vs && D && D.has(vs[1])) { const v = x => find(x, 1) ?? x.split(', ').map(y => find(y, 1) ?? y).join(', '), a = D.get(vs[1]); return a + (/：$/.test(a) ? '' : ' ') + v(vs[2]) + '\nordinals.com: ' + v(vs[3]); }
    for (const [re, kinds, tr, few] of W) {
      const m = re.exec(k); if (!m) continue;
      // (a * is a name or a piece that changes: kept as it is, or put in the language too where it is one of the known pieces, as "19 min ago" or "DEC")
      const got = {'#': [], '*': []}; let half = false; kinds.forEach((kd, i) => { const v = m[i + 1], tv = kd === '*' && depth < 3 ? find(v, depth + 1) : null; if (kd === '*' && tv == null && few && ENG.test(v)) half = true; got[kd].push(tv != null ? tv : v); });
      if (half) continue;   // (22 Dec 2026: a line known only by a word or two, "asks …" or "…, then …", never leaves the rest in English)
      return tr.replace(/([#*])(\d+)/g, (x, kd, i) => got[kd][i - 1] != null ? got[kd][i - 1] : x);
    }
    // (22 Dec 2026) the same words known with a small first letter, or a big one
    if (D && k.length < 60 && /^[A-Za-z][a-z]/.test(k)) { const f = k[0], g = f === f.toUpperCase() ? f.toLowerCase() : f.toUpperCase(), r = D.get(g + k.slice(1)); if (r != null) return (f === f.toUpperCase() ? r[0].toUpperCase() : r[0].toLowerCase()) + r.slice(1); }
    if (depth > 2) return null;
    // a date ("14 Dec 2022, 20:32 UTC"): written the language's own way
    const dm = DATE.exec(k);
    if (dm) { const wd = dm[1], mo = MONTHS.indexOf(dm[3].slice(0, 3)), long = dm[3].length > 3, y = dm[4] ? +dm[4] : 2000, hm = dm[5] != null;
      try { const f = new Intl.DateTimeFormat(code(lang), {day: 'numeric', month: long ? 'long' : 'short', ...(dm[4] ? {year: 'numeric'} : {}), ...(wd ? {weekday: /^[A-Z][a-z]{2},/.test(k) ? 'short' : 'long'} : {}), timeZone: 'UTC'}).format(new Date(Date.UTC(y, mo, +dm[2])));
        return f + (hm ? (/^(zh|ja|ko)$/.test(lang) ? ' ' : ', ') + dm[5] + ':' + dm[6] + (dm[7] || '') : '') + (dm[8] || ''); } catch (e) {} }
    // a known piece with a mark after it ("Found it ✓", "Reading…", "Its claim:") or a mark before it ("· in #12"): the piece put in the language, the mark kept
    if (depth < 2 && !k.includes(' · ')) {
      let m = /^([\s\S]*?[^\s…✓✗–:▾▴↗])(\s*(?:…|✓|✗|–|:|▾|▴|↗|×\d[\d,]*)+)$/.exec(k);   // (a count after it, as "May be adult ×2", is kept too)
      if (m) { const r = find(m[1], depth + 1); if (r != null) return r + (m[2] === ':' && /^(zh|ja)$/.test(lang) ? '：' : m[2]); }
      m = /^((?:·|✓|✗|–|…|◈|⬡|\p{Extended_Pictographic}\uFE0F?)\s*)([\s\S]*[A-Za-z]{2}[\s\S]*)$/u.exec(k);   // (a mark or a picture-letter before it, as "⚠️ Risky code")
      if (m) { const r = find(m[2], depth + 1); if (r != null) return m[1] + r; }
    }
    // words in capitals (a sign, a chip): the same words as they are known in small letters, put in capitals
    if (/[A-Z]{2}/.test(k) && !/[a-z]/.test(k)) {
      // (22 Dec 2026: a line of pieces whose every piece is known as it stands, and a date, "22 DEC 2026")
      if (k.includes(' · ')) { const ps = k.split(' · ').map(p => /[A-Z]{2}/.test(p) ? find(p, depth + 1) : p); if (ps.every(p => p != null)) return ps.join(' · '); }
      if (/^\d{1,2} [A-Z]{3,9} \d{4}$/.test(k)) { const d = find(k.replace(/[A-Z]+/, w => w[0] + w.slice(1).toLowerCase()), depth + 1); if (d != null) return d.toLocaleUpperCase(code(lang)); }
      const lo = k.toLowerCase(), r = find(lo, depth + 1) ?? find(lo.charAt(0).toUpperCase() + lo.slice(1), depth + 1);
      if (r != null) return r.toLocaleUpperCase(code(lang));
    }
    // (22 Dec 2026) a kind and how many of it ("text: 1", "3D models: 26"): the kind put in the language
    if (depth < 3) { const m = /^([^:]*[A-Za-z]{2}[^:]*): (\d[\d,.]*%?)$/.exec(k), r = m && find(m[1], depth + 1); if (r) return r + (/^(zh|ja)$/.test(lang) ? '：' : ': ') + m[2]; }
    if (depth < 3 && k.length < 260 && k.includes(': ') && !TAG.test(k) && !k.includes(' · ')) { const i = k.indexOf(': '), l = k.slice(0, i), a = /[.!?;(]|, /.test(l) ? D && D.get(l) : find(l, depth + 1), b = a != null ? find(k.slice(i + 2), depth + 1) : null; if (b != null) return a + (/^(zh|ja)$/.test(lang) ? '：' : ': ') + b; }
    if (depth < 3 && /^[a-z][a-z']* .{18,}[^.!?:;…]$/.test(k)) { const b = find(k[0].toUpperCase() + k.slice(1) + '.', 3); if (b != null) return (/^(es|pt)$/.test(lang) && /^[A-ZÁÉÍÓÚÑ¿][a-záéíóúñãõç]/.test(b) ? b[0].toLowerCase() + b.slice(1) : b).replace(/[.。]$/, ''); }
    if (depth < 2 && k.includes(' — ') && !TAG.test(k)) { const i = k.indexOf(' — '), a = k.slice(0, i), b = k.slice(i + 3), rb = find(b, depth + 1), ra = find(a, depth + 1); if (rb != null && (ra != null || !ENG.test(a))) return (ra ?? a) + ' — ' + rb; }
    if (depth < 3 && k.includes(' / ') && k.length < 90 && !TAG.test(k)) { const ps = k.split(' / '), rs = ps.map(p => find(p, depth + 1)); if (rs.some(r => r != null) && ps.every((p, i) => rs[i] != null || !ENG.test(p))) return rs.map((r, i) => r ?? ps[i]).join(' / '); }
    if (depth < 2 && /\), /.test(k) && !/; | · /.test(k)) { const ps = k.split(/(?<=\)), /), rs = ps.map(p => /[A-Za-z]{2}/.test(p) ? find(p, depth + 1) : p); if (ps.length > 1 && rs.every(r => r != null)) return rs.join(/^(zh|ja)$/.test(lang) ? '、' : ', '); }
    // a line made of pieces with · between them: each piece the language knows is put in it, the others stay as they are
    if (k.includes(' · ')) {
      let any = false; const ps = k.split(' · ').map(p => { const r = p && /[A-Za-z]{2}/.test(p) ? find(p, depth + 1) : null; if (r != null) { any = true; return r; } return p; });
      if (any && !(TAG.test(k) && ps.some((p, i) => p === k.split(' · ')[i] && /[A-Za-z]{2}/.test(p)))) return ps.join(' · ');
    }
    // a short list ("taproot payments, segwit payments and messages"): each item the language knows is put in it
    if (depth < 3 && /, | and /.test(k) && !/[.;:]/.test(k.replace(/\.\w/g, '').replace(' not looked at: ', ' '))) {
      const items = k.split(/, and |, | and /);
      const most = Math.max(...items.map(x => x.split(' ').length));   // (22 Dec 2026: longer items too, when every one of them is known)
      if (items.length > 1 && most <= 14) {
        let any = false, all = true, known = true; const rs = items.map(x => { const r = /[A-Za-z]{2}/.test(x) ? find(x, depth + 1) : null; if (r != null) any = true; else if (/[A-Za-z]{2}/.test(x)) { all = false; if (ENG.test(x)) known = false; } return r != null ? r : x; });
        if (any && known && (most <= 5 || all)) { const sep = {es: [', ', ' y '], pt: [', ', ' e '], zh: ['、', '和'], ja: ['、', 'と'], ko: [', ', ', ']}[lang] || [', ', ' and ']; return rs.length > 1 ? rs.slice(0, -1).join(sep[0]) + (/ and /.test(k) ? sep[1] : sep[0]) + rs[rs.length - 1] : rs[0]; }
      }
    }
    // a run of whole sentences ("Read block 5. Every check agreed."): put in the language one by one, when every one of them is known
    if (depth < 2 && /[.!?)] (?:[A-Z“"(\d]|iPhone |ord(?:inals\.com)? )/.test(k)) {
      const ss = k.split(/(?<=different now\.)\s+|(?<=[.!?])\s+(?=[A-Z“"(\d]|iPhone |ord(?:inals\.com)? )|(?<=\))\s+(?=[A-Z“"]|ord(?:inals\.com)? )/)   /* (22 Dec 2026: a sentence can start with ord or ordinals.com) */;
      if (ss.length > 1) { const rs = ss.map(x => find(x, depth + 1)); if (rs.every(r => r != null)) return rs.join(/^(zh|ja)$/.test(lang) ? '' : ' '); }
    }
    // (18 Dec 2026) a line of findings with ; between them ("a fetch that sends data (…); a peer-to-peer connection (…)"): the same, piece by piece
    if (k.includes('; ') && depth < 3) {
      let any = false; const ps = k.split('; ').map(p => { const r = p && /[A-Za-z]{2}/.test(p) ? find(p, depth + 1) : null; if (r != null) { any = true; return r; } return p; });
      if (any && !(TAG.test(k) && ps.some((p, i) => p === k.split('; ')[i] && /[A-Za-z]{2}/.test(p)))) return ps.join(/^(zh|ja)$/.test(lang) ? '；' : '; ');
    }
    return null;
  };
  // the translation of one piece of text, keeping its spaces round it; null when it has none
  const look = (v, el, tag) => {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v), k = norm(m[2]); if (!k) return null;
    const t = find(k);
    if (t == null && m[2].includes('\n')) {   // (words on several lines, "Chain: …" over "ordinals.com: …": each line the language knows put in it, the lines kept)
      const ls = m[2].split('\n'), rs = ls.map(l => { const q = norm(l); if (!q || !/[A-Za-z]{2}/.test(q)) return null; const r = find(q); if (r != null || !el || !el.matches('pre')) return r; const i = q.indexOf(': '); if (i < 1) return null; const a = find(q.slice(0, i)), b = find(q.slice(i + 2)); return a == null && b == null ? null : (a ?? q.slice(0, i)) + (/^(zh|ja)$/.test(lang) ? '：' : ': ') + (b ?? q.slice(i + 2)); });
      if (rs.some(r => r != null)) return m[1] + ls.map((l, i) => rs[i] != null ? l.match(/^\s*/)[0] + rs[i] : l).join('\n') + m[3];
    }
    if (t == null) { note(k, el, tag); return null; }
    return m[1] + t + m[3];
  };
  const skipped = el => !el || !!el.closest(SKIP);
  const active = () => collecting || (lang !== 'en' && ready);
  const writing = () => lang !== 'en' && ready;
  function doText(n) {
    let v = n.data; if (SET.get(n) === v) return;   // our own words
    if (ORIG.has(n)) {                                // the page wrote new words: those are the English now,
      // unless it only added a mark to our words ("Found it" made "Found it ✓"): then the English gets the same mark
      const o = ORIG.get(n), t = SET.get(n), cut = x => x.replace(/\s*(?:…|✓|✗|–)+\s*$/, '');
      const tb = cut(t); if (tb && v.startsWith(tb) && /^[\s…✓✗–]+$/.test(v.slice(tb.length))) v = cut(o) + v.slice(tb.length);
      ORIG.delete(n);
    }
    if (!active() || skipped(n.parentElement) || inSent(n.parentElement)) return;
    // (18 Dec 2026) words a chart cut short to fit ("inscripti…"): its whole English put in the language, then cut to the same room
    const pe = n.parentElement, full = pe && pe.getAttribute && pe.getAttribute('data-i18n-full');
    if (full) { const r = look(full, pe), max = +pe.getAttribute('data-i18n-max') || 0; if (r == null || !writing()) return;
      let w = 0, cut = ''; for (const ch of r) { const cw = /[\u1100-\u11ff\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/.test(ch) ? 1.8 : 1; if (w + cw > max) { cut = cut.slice(0, -1) + '…'; break; } w += cw; cut += ch; }
      if (max > 3 || cut === r) { ORIG.set(n, v); SET.set(n, cut); n.data = cut; } return; }
    const t = look(v, n.parentElement); if (t == null || !writing()) return;
    ORIG.set(n, v); SET.set(n, t); n.data = t;
  }
  function doAttr(el, a) {
    const v = el.getAttribute(a); if (v == null) return;
    const o = AORIG.get(el) || {}; if (o[a] && o[a][1] === v) return;
    delete o[a];
    if (active() && !(el.matches && el.matches(FIELD) ? el.matches(SKIP_NF) || skipped(el.parentElement) : skipped(el))) { const t = look(v, el); if (t != null && writing()) { o[a] = [v, t]; AORIG.set(el, o); el.setAttribute(a, t); return; } }
    AORIG.set(el, o);
  }
  // a whole sentence: text with links, bold words or line breaks inside it, looked up as one ("Read <1>the guide</1> first."),
  // its own elements kept (and moved to where the language puts them), so nothing the page does with them is lost
  // (the English of a piece already put in the language on its own, so a sentence is always looked up by its English)
  const enText = n => ORIG.has(n) && SET.get(n) === n.data ? ORIG.get(n) : n.data;
  function sentKey(el) {
    if (!el.firstChild || el.childNodes.length > 80) return null;
    let key = '', hasText = false; const inl = [];
    for (const c of el.childNodes) {
      if (c.nodeType === 3) { const d = enText(c); if (/[A-Za-z]{2}/.test(d)) hasText = true; key += d; }
      else if (c.nodeType === 1) {
        if (!INLINE.has(c.tagName)) return null;
        const keep = c.matches(SKIP); if (keep && c.tagName !== 'CODE' && !c.hasAttribute('data-noi18n')) return null;
        if (inl.length >= 26) return null;
        const L = String.fromCharCode(65 + inl.length);   // (the pieces are lettered A, B, C…, so no number in a tag is mistaken for a number in the words)
        if (c.tagName === 'BR') { inl.push(c); key += '<' + L + '/>'; continue; }
        if (c.children.length) return null;
        inl.push(c); key += '<' + L + '>' + (c.childNodes.length === 1 && c.firstChild.nodeType === 3 ? enText(c.firstChild) : c.textContent) + '</' + L + '>';
      } else if (c.nodeType !== 8) return null;
    }
    if (!inl.length || !hasText || inl.every(e => e.tagName !== 'BR' && !/[A-Za-z]{2}/.test(e.textContent)) && !/<[A-Z]>[^<]*[0-9A-Za-z][^<]*<\/[A-Z]>/.test(key) && inl.length === 1) return null;
    return {key: norm(key), inl};
  }
  const sig = el => el.childNodes.length + '|' + el.textContent;
  function undoSent(el, st) {
    const same = sig(el) === st.sig;   // (looked at before its links get their English back, which changes it)
    for (const [e, [o, t]] of st.inner) if (e.textContent === t) e.textContent = o;
    if (same) el.replaceChildren(...st.kids);
    SENT.delete(el);
  }
  function inSent(el) { for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) if (SENT.has(p)) return true; return false; }
  function trySent(el) {
    if (!active()) return false;
    const st = SENT.get(el); if (st) { if (sig(el) === st.sig) return true; undoSent(el, st); }
    const s = sentKey(el); if (!s) return false;
    const tr = find(s.key); if (tr == null) { note(s.key, el, 'S:'); return false; }
    if (!writing()) return false;
    const parts = [], used = new Set(), re = /<([A-Z])>([\s\S]*?)<\/\1>|<([A-Z])\/>/g; let m, i = 0;
    while ((m = re.exec(tr))) { if (m.index > i) parts.push(tr.slice(i, m.index)); const k = (m[1] || m[3]).charCodeAt(0) - 65, e = s.inl[k]; if (!e || used.has(k)) return false; used.add(k); parts.push([e, m[1] ? m[2] : null]); i = re.lastIndex; }
    if (i < tr.length) parts.push(tr.slice(i));
    if (used.size !== s.inl.length) return false;
    const kids = [...el.childNodes], inner = new Map(), en = s.key.replace(/<\/?[A-Z]\/?>/g, '');
    const out = parts.map(p => { if (typeof p === 'string') return document.createTextNode(p); const [e, t] = p; if (t != null && !e.matches(SKIP) && e.textContent !== t) { inner.set(e, [e.childNodes.length === 1 && e.firstChild.nodeType === 3 ? enText(e.firstChild) : e.textContent, t]); e.textContent = t; } return e; });
    el.replaceChildren(...out);
    SENT.set(el, {kids, inner, en, sig: sig(el)});
    return true;
  }
  // (18 Dec 2026) a text box or a pick list: what is typed or picked in it stays as it is, but its label and its hint ("Paste the invite code") are put in the language
  const FIELD = 'textarea,select', SKIP_NF = SKIP.replace('textarea,', '').replace('select,option,', '');
  const fieldAttrs = x => { if (x.matches(FIELD) && !x.matches(SKIP_NF) && !(x.parentElement && x.parentElement.closest(SKIP))) for (const a of ATTRS) if (x.hasAttribute(a)) doAttr(x, a); };
  const accept = x => { if (x.nodeType !== 1) return NodeFilter.FILTER_ACCEPT; if (x.matches(SKIP)) { fieldAttrs(x); return NodeFilter.FILTER_REJECT; } return trySent(x) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; };
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    const el = root.nodeType === 1 ? root : null;
    if (el && el.closest(SKIP)) { fieldAttrs(el); return; }
    if (el && trySent(el)) return;
    if (el && inSent(el.parentElement)) { const c = sentOf(el.parentElement); if (c) { trySent(c); return; } }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {acceptNode: accept});
    if (el) for (const a of ATTRS) if (el.hasAttribute(a)) doAttr(el, a);
    let x; while ((x = w.nextNode())) { if (x.nodeType === 3) doText(x); else for (const a of ATTRS) if (x.hasAttribute(a)) doAttr(x, a); }
  }
  function sentOf(el) { for (let p = el, i = 0; p && i < 3; p = p.parentElement, i++) if (SENT.has(p)) return p; return null; }
  // back to the English everywhere (before showing another language, or English)
  function restore() {
    for (const [el, st] of [...SENT]) undoSent(el, st);
    SENT.clear();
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
      const again = new Set();
      for (const r of list) {
        const t = r.target, host = t.nodeType === 3 ? t.parentElement : t, c = host && sentOf(host);
        if (c) { again.add(c); continue; }
        if (r.type === 'characterData') { doText(t); if (host && host.parentElement) again.add(host.parentElement); }
        else if (r.type === 'attributes') { if (!skipped(t)) doAttr(t, r.attributeName); }
        else { for (const n of r.addedNodes) walk(n); if (t.nodeType === 1 && r.addedNodes.length) again.add(t); }
      }
      for (const c of again) if (c.isConnected && !skipped(c)) { if (!trySent(c) && SENT.has(c)) SENT.delete(c); }
    });
    mo.observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }
  // words drawn on a canvas (the 3D hall's signs and boards): on pages that ask for it, every piece of text drawn, measured or
  // outlined is looked up whole, as any other piece of text is
  // (18 Dec 2026) portalLang.raw(fn): what fn draws is drawn as it is (a parcel's own words, a person's name, words already in the language)
  let RAW = 0;
  if (window.PORTAL_LANG_CANVAS) for (const C of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D]) {
    if (!C || !C.prototype) continue;
    for (const m of ['fillText', 'strokeText', 'measureText']) {
      const f = C.prototype[m]; if (typeof f !== 'function') continue;
      C.prototype[m] = function (t, ...a) {
        if (t != null && t !== '' && !RAW && active()) { const s = String(t), k = norm(s); if (k && /[A-Za-z]{2}/.test(k)) { const r = find(k); if (r == null) note(k, null, 'C:'); else if (writing()) t = r; } }
        return f.call(this, t, ...a);
      };
    }
  }
  const code = l => (LANGS.find(x => x[0] === l) || LANGS[0])[2];
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  async function load(l) {
    if (l === 'en') { D = N = null; W = []; ready = true; return; }
    const r = await fetch(BASE + l + '.json?v=' + VERSION, {cache: 'force-cache'}); if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(); D = new Map(Object.entries(j.t || {})); N = new Map(Object.entries(j.n || {}));
    const own = j.p && j.p[location.pathname.split('/').pop() || 'index.html']; if (own) for (const k in own) D.set(k, own[k]);   // (22 Dec 2026) words that mean another thing on this page ("Day" is the light in Block Paint City, a date elsewhere)
    // (in a line with a name in it: # is a number, * a name or a piece that changes, and ## a # sign before a number, as in #1000)
    // (a * never runs over ". ", nor over " · " unless the line itself has one: a line of pieces is put in the language piece by piece)
    W = (j.w || []).map(([p, tr]) => { const kinds = []; const src = p.split(/(##|#|\*)/).map(x => x === '##' ? (kinds.push('#'), '#(\\d[\\d,.]*\\d|\\d)') : x === '#' ? (kinds.push('#'), '(\\d[\\d,.]*\\d|\\d)') : x === '*' ? (kinds.push('*'), p.includes(' · ') ? '((?:(?!\\. ).)+?)' : '((?:(?!\\. | · ).)+?)') : esc(x)).join(''); return [new RegExp('^' + src + '$'), kinds, tr, p.replace(/[^A-Za-z]/g, '').length < 13]; });
    ready = true;
  }
  // (18 Dec 2026) the page's name in the browser's tab: "Name: what it does | Ord Portal", each piece the language knows put in it
  let TITLE0 = null, TITLE1 = null;
  function doTitle() {
    if (TITLE0 == null || document.title !== TITLE1) TITLE0 = document.title;   // (a page that renames itself: its new name is the English one)
    if (lang === 'en' || !ready || !D) { if (TITLE1 != null && document.title === TITLE1) document.title = TITLE0; TITLE1 = document.title; return; }
    const one = p => { const k = norm(p), r = k ? find(k) : null; if (r != null) return r; const i = k.indexOf(': '); if (i > 0) { const a = find(k.slice(0, i)), b = find(k.slice(i + 2)); if (a != null || b != null) return (a != null ? a : k.slice(0, i)) + (/^(zh|ja)$/.test(lang) ? '：' : ': ') + (b != null ? b : k.slice(i + 2)); } return p; };
    document.title = TITLE0.split(' | ').map(one).join(' | '); TITLE1 = document.title;
  }
  const listeners = new Set();
  async function set(l) {
    if (!LANGS.some(x => x[0] === l)) return false;
    store(KEY, l === 'en' ? null : l); visit(null);
    if (PL && l !== PL) { go(l); return true; }
    lang = l; ready = false; D = N = null; W = [];   // (no words from the language before can come back while the new one loads)
    restore();
    try { await load(l); } catch (e) { lang = 'en'; D = N = null; W = []; ready = true; }
    document.documentElement.lang = code(lang);
    if (document.body) walk(document.body);
    try { doTitle(); } catch (e) {}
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
    for (const x of p.querySelectorAll('button')) { x.style.cssText = 'font:inherit;color:#f0e6d6;background:transparent;border:1px solid rgba(247,147,26,.35);border-radius:999px;padding:4px 9px;cursor:pointer'; x.addEventListener('click', () => { p.hidden = true; b.setAttribute('aria-expanded', 'false'); }); }   // (a language picked: the list closes)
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
    if (collecting && lang === 'en') walk(document.body);
    if (lang !== 'en') load(lang).then(() => { walk(document.body); try { doTitle(); } catch (e) {} for (const f of listeners) try { f(lang); } catch (e) {} try { window.dispatchEvent(new CustomEvent('portal-lang', {detail: {lang}})); } catch (e) {} }, () => { lang = 'en'; ready = true; });
    else ready = true;
  }
  window.portalLang = {
    get lang() { return lang; }, langs: LANGS.map(l => ({code: l[0], name: l[1]})), set, picker,
    // the English words of an element and its children, and of one of its labels: what the agent kits read
    text(el) {
      if (!el) return ''; if (lang === 'en') return el.innerText || el.textContent || '';
      let s = '', last = null;
      const add = (t, p) => { if (s && last !== p && !/\s$/.test(s) && !/^\s/.test(t)) s += ' '; s += t; last = p; };
      if (SENT.has(el)) return SENT.get(el).en;
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {acceptNode: x => { if (x.nodeType === 1 && SENT.has(x)) { add(SENT.get(x).en, x); return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_ACCEPT; }});
      let n; while ((n = w.nextNode())) if (n.nodeType === 3) add(ORIG.has(n) && SET.get(n) === n.data ? ORIG.get(n) : n.data, n.parentElement);
      return s;
    },
    attr(el, a) { if (!el) return null; const v = el.getAttribute(a), o = AORIG.get(el); return o && o[a] && o[a][1] === v ? o[a][0] : v; },
    // for pages that draw words themselves: the translation of one piece of text (or the text itself)
    t(s) { if (lang === 'en' || !ready || s == null) return s; const t = look(String(s)); return t == null ? s : t; },
    raw(fn) { RAW++; try { return fn(); } finally { RAW--; } },
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
    seen() { return seen ? Object.fromEntries(seen) : null; },
    clearSeen() { if (seen) { seen.clear(); store(SKEY, null); } }
  };
  addEventListener('storage', e => { if (e.key !== KEY || PL) return; const l = LANGS.some(x => x[0] === e.newValue) ? e.newValue : 'en'; if (l !== lang) set(l); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true}); else start();
})();
