/* The Ord Portal in each language at its own address (/es/, /pt/, /zh/, /ja/, /ko/), by bitmap22. Always free.
   Google and other search engines list a page in a language only when that language has an address of its own. In the published
   copy only (main itself is never changed), each page in the sitemap is written again under each language's folder: the same page,
   with its name and description in that language, told to lang/lang.js, which puts the words in as it does when a person picks the
   language. Every version of a page names all the others (hreflang), English being the one for everyone else.
   The page's own files are asked for from the top of the site, so nothing is kept twice but the page itself. A link to another
   page that has the language goes to it in that language; any other link goes to the top of the site as it does now.
   The names and descriptions are in lang-heads.json (made from the pages' own English ones, which it keeps, to see when they change).
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const LANGS = [['es', 'es', 'es_ES'], ['pt', 'pt-BR', 'pt_BR'], ['zh', 'zh-Hans', 'zh_CN'], ['ja', 'ja', 'ja_JP'], ['ko', 'ko', 'ko_KR']];
const PORTAL = 'https://ordportal.com/';
const att = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const un = s => String(s).replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const addr = (dir, l, p) => PORTAL + dir + (l ? l + '/' : '') + (p === 'index.html' ? '' : p);

// the lines that name every version of a page
const alternates = (dir, p) => [['en', ''], ...LANGS.map(([l, code]) => [code, l]), ['x-default', '']]
  .map(([code, l]) => `<link rel="alternate" hreflang="${code}" href="${addr(dir, l, p)}">`).join('\n');
const withAlternates = (html, dir, p) => html.includes('hreflang="x-default"') ? html : html.replace(/(<link rel="canonical"[^>]*>|<\/title>)/, m => m + '\n' + alternates(dir, p));

// one page in one language. dir: '' (the site) or 'test/' (its test pages); has: the pages that have a language version
function inLanguage(html, p, [l, code, og], {dir = '', has, heads, there = () => true}) {
  const h = heads[p] || {}, w = h[l] || {}, here = addr(dir, l, p);
  // a link or a file named in the page: from the top of the site, unless it is a page that has this language
  const fix = u => {
    if (!u || u === './' || /^(?:[a-z][a-z0-9+.-]*:|\/|#|\?)/i.test(u)) return u;
    const m = /^([^?#]*)([\s\S]*)$/.exec(u); let full = path.posix.normalize('/' + dir + m[1]).slice(1);
    if (dir && !there(full) && there(path.posix.normalize(m[1]))) full = path.posix.normalize(m[1]);   // (a test page's menu: a page with no test copy is the live one)
    const own = full.startsWith(dir) && has.has(full.slice(dir.length)) ? full.slice(dir.length) : null;
    return own ? own + m[2] : '/' + full + m[2];
  };
  const tag = t => t.replace(/(\s(?:href|src|poster|data-src|data-url|action)=")([^"]*)(")/g, (x, a, u, z) => a + fix(u) + z)
    .replace(/(\ssrcset=")([^"]*)(")/g, (x, a, u, z) => a + u.split(',').map(s => { const q = s.trim().split(/\s+/); q[0] = fix(q[0]); return q.join(' '); }).join(', ') + z);
  // in the page's own code: a file or folder of the site's own, named on its own (not added on to an address before it)
  const js = s => s.replace(/\/\\\/test\\\/\/\.test\(location\.pathname\) \? '\.\.\/' : '\/?'/g, "'/'")
    .replace(/(\+\s*)?(['"`])((?:\.\.\/)?(?:agent-blockhall-mcp|vendor|common|people|brand|reports|hall-counter|test)\/[^'"`]*|(?:\.\.\/)?(?:llms\.txt|sitemap\.xml|404\.html))\2/g, (x, plus, q, u) => plus ? x : q + fix(u) + q)
    .replace(/(['"])\.\.\/\1 \+ f\b/g, '$1/$1 + f.replace(/^\\/+/, $1$1)')
    .replace(/(\b(?:href|src)=\\?["'])((?:\.\.\/)?(?:agent-blockhall-mcp|vendor|common|people|brand|reports)\/)/g, (x, a, u) => a + fix(u));
  const css = s => s.replace(/url\((['"]?)([^)'"]+)\1\)/g, (x, q, u) => /^(?:data:|#|https?:|\/)/.test(u.trim()) ? x : `url(${q}${fix(u.trim())}${q})`);
  let out = '', at = 0;
  for (const m of html.matchAll(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>|<!--[\s\S]*?-->/g)) {
    out += html.slice(at, m.index).replace(/<[a-zA-Z][^>]*>/g, tag);
    if (!m[1]) out += m[0];
    else { const open = m[0].slice(0, m[0].indexOf('>') + 1); out += tag(open) + (m[1] === 'style' ? css(m[2]) : /ld\+json/.test(open) ? m[2] : js(m[2])) + `</${m[1]}>`; }
    at = m.index + m[0].length;
  }
  out += html.slice(at).replace(/<[a-zA-Z][^>]*>/g, tag);
  // its head, in the language
  const meta = (name, v) => { if (v) out = out.replace(new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(")`), (x, a, z) => a + att(v) + z); };
  out = out.replace(/<html\b[^>]*>/, x => /\slang="/.test(x) ? x.replace(/\slang="[^"]*"/, ` lang="${code}"`) : x.replace('>', ` lang="${code}">`));
  if (w.title) { const short = w.title.replace(/ \| Ord Portal$/, ''); out = out.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${att(w.title)}</title>`); meta('og:title', short); meta('twitter:title', w.title); meta('og:image:alt', short); meta('twitter:image:alt', short); }
  meta('description', w.desc); meta('og:description', w.desc); meta('twitter:description', w.desc); meta('og:url', here);
  out = out.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${here}">`);
  out = withAlternates(out, dir, p);
  if (/property="og:title"/.test(out)) out = out.replace(/<meta property="og:title"/, `<meta property="og:locale" content="${og}">\n$&`);
  // the language, told to lang/lang.js before it starts
  const n = out.replace(/<script src="[^"]*lang\/lang\.js[^"]*"><\/script>/, x => `<script>window.PORTAL_LANG_PAGE = '${l}'; window.PORTAL_LANG_DIR = '/${dir}';</script>${x}`);
  return n === out ? null : n;   // (a page with no language switch: no version of its own)
}

// every page, in every language. Gives back the addresses made, for the sitemap
function make(site, {dir = '', pages, say = () => {}}) {
  const heads = JSON.parse(fs.readFileSync(path.join(__dirname, 'lang-heads.json'), 'utf8')), made = [];
  const has = new Set(pages.filter(p => { try { return /lang\/lang\.js/.test(fs.readFileSync(path.join(site, dir, p), 'utf8')); } catch (e) { return false; } }));
  for (const p of has) {
    const f = path.join(site, dir, p), html = fs.readFileSync(f, 'utf8'), h = heads[p];
    const T = un((/<title>([\s\S]*?)<\/title>/.exec(html) || [])[1] || ''), D = un((/<meta name="description" content="([^"]*)"/.exec(html) || [])[1] || '');
    if (!h) say(`Languages: ${p} has no name in the other languages yet (lang-heads.json)`);
    else if (!dir && (h.en.title !== T || h.en.desc !== D)) say(`Languages: ${p}: its English name or description has changed since the other languages were written (lang-heads.json)`);
    const versions = LANGS.map(L => [L[0], inLanguage(html, p, L, {dir, has, heads, there: u => fs.existsSync(path.join(site, u))})]);
    if (versions.some(([, v]) => !v)) { say(`Languages: ${p} could not be written`); continue; }
    for (const [l, v] of versions) { const g = path.join(site, dir, l, p); fs.mkdirSync(path.dirname(g), {recursive: true}); fs.writeFileSync(g, v); made.push(`${dir}${l}/${p === 'index.html' ? '' : p}`); }
    fs.writeFileSync(f, withAlternates(html, dir, p));
  }
  say(`Languages: ${has.size} ${dir ? 'test ' : ''}pages, in ${LANGS.length} languages, each at its own address`);
  return made;
}
module.exports = {LANGS, make, inLanguage};
