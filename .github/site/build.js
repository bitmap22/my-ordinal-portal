/* The Ord Portal's published copy, by bitmap22. Always free.
   Takes the site as it is on main and, in the published copy only (main itself is never changed), writes into each tool page
   a Data section from its GitHub job's newest report, makes a page for every dated report (reports/<tool>/<day>.html), a page
   listing each tool's days, and plain JSON for AI agents (reports/latest.json, reports/<tool>/index.json). The front page's
   tool cards get their fact of the day written in, so pages that are read without running code see it too.
   A section that can't be made is left out and said in the run's log; the rest of the site is published as it is.
   Usage: node build.js <site folder (a copy of main, changed in place)> <data folder: reports/, daily-data/, hall-visits/,
          highlights/, safety-scan/, source-health/, truth-league/>
   © 2026 bitmap22. All rights reserved. */
'use strict';
const fs = require('fs'), path = require('path');
const T = require('./tools.js');
const L = require('./look.js');
const {esc} = require('./charts.js');
const LANGS = require('./langs.js'), LANG_LIVE = true, LANG_TEST = false, DATA_TEST = true;   // (22 Dec 2026: the languages' own addresses: tried on the test pages first, live the same day)

const VERSION = '1.0.0', PORTAL = 'https://ordportal.com/';
const LICENCE = '© 2026 bitmap22. All rights reserved. Free to download and use, for people and AI agents; not to be republished or sold without permission (https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE). What each site said is its own answer; Bitcoin\'s own data is public.';
const START = '<!-- data: start -->', END = '<!-- data: end -->';
const log = [];
const say = s => { log.push(s); console.log(s); };
const plain = h => String(h).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const write = (f, s) => { fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, s); };
const BUILT = new Date().toISOString();

// links written for a page at the site's top level are moved down for a page two folders down (reports/<tool>/)
const down = (html, base) => base ? html.replace(/(href=")(?!https?:|#|\.\.\/|mailto:)([^"]+)/g, `$1${base}$2`) : html;

function dataset(tool, o, url) {
  const days = tool.days;
  return {'@context': 'https://schema.org', '@type': 'Dataset', name: `${tool.name}${o.d ? ', ' + T.dLong(o.d) : ''} (Ord Portal)`,
    description: plain(o.lead).slice(0, 4900), url, creator: {'@type': 'Person', name: 'bitmap22', url: 'https://x.com/AgentBlockhall'},
    license: 'https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE', isAccessibleForFree: true,
    dateModified: o.when || tool.when(o.d), temporalCoverage: o.d ? o.d : (days.length ? `${days[0]}/${days[days.length - 1]}` : undefined),
    distribution: [{'@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: o.json || tool.index}].concat(o.x && tool.slug === 'daily-data' ? [{'@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/days/${o.d}.csv`}] : [])};
}

// The Data section: the newest report first, then every past one by date.
function section(tool, o, {onPage}) {
  const at = o.when || tool.when(o.d);
  const hist = tool.days.slice().reverse();
  // (each month in its own fold, the newest open)
  const months = []; for (const d of hist) { const m = d.slice(0, 7); if (!months.length || months[months.length - 1].m !== m) months.push({m, days: []}); months[months.length - 1].days.push(d); }
  const chip = d => `<li><a${d === hist[0] ? ' class="new"' : ''} href="reports/${tool.slug}/${d}.html">${esc(T.dShort(d))}</a></li>`;
  const days = hist.length ? `<div class="pd-hist"><h3>Every report, by date</h3>${months.map((g, i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(T.dLong(g.m + '-01').replace(/^1 /, ''))} (${g.days.length})</summary><ul class="pd-days">${g.days.map(chip).join('')}</ul></details>`).join('')}</div>` : '';
  const url = PORTAL + tool.page + '#data';
  return `${START}\n<section class="pd" id="data" aria-labelledby="pd-h"><style>${L.CSS}</style>` +
    `<div class="pd-head"><h2 id="pd-h">Data</h2>${T.when(at, tool.whenWords, tool.late)}</div>` +
    `<p class="pd-lead">${o.lead}</p>${o.tiles ? `<div class="pd-tiles">${o.tiles}</div>` : ''}` +
    (o.figs.length ? `<div class="pd-figs">${o.figs.join('')}</div>` : '').replace(/href="\.\.\/\.\.\//g, 'href="') + (o.extra || '').replace(/href="\.\.\/\.\.\//g, 'href="') + days +   // (23 Dec 2026: links written for a report two folders down, from the tool's own page: so a language's page leads to that language's page)
    `<p class="pd-foot">${tool.keeps ? `Reports are kept for ${tool.keeps} days` : 'Every report, kept for good'}: <a href="reports/${tool.slug}/">all ${tool.days.length} day${tool.days.length === 1 ? '' : 's'}</a> · for AI agents and spreadsheets: <a href="reports/latest.json">newest numbers (JSON)</a>, <a href="reports/${tool.slug}/index.json">every day (JSON)</a>, <a href="${esc(tool.raw)}">the raw files on GitHub</a>. Free to download and use. © 2026 bitmap22.</p>` +
    `<script type="application/ld+json">${JSON.stringify(dataset(tool, o, url)).replace(/</g, '\\u003c')}</script>${L.AGO}</section>\n${END}`;
}

// The menu at the top of every page, from a tool page, with its links moved down two folders.
function menu(site) {
  const s = fs.readFileSync(path.join(site, 'daily.html'), 'utf8');
  const a = s.indexOf('<!-- portal-menu: start -->'), b = s.indexOf('<!-- portal-menu: end -->');
  return a < 0 || b < 0 ? '' : down(s.slice(a, b + '<!-- portal-menu: end -->'.length), '../../').replace(/href="\.\.\/\.\.\/index\.html"/, 'href="../../"');
}
// (13 Dec 2026) The visitor counter every tool page carries, taken from a tool page, for the report pages: they had none, so visits
// to them were not counted. A report is counted under its own whole address (/reports/daily-data/2026-12-12.html), not its
// file name alone, which many reports share. If the counter's own lines ever change so that this can't be done, the report
// pages go without one (never with one that counts them under the wrong page).
let COUNTER = '';
// (18 Dec 2026) The language switch every tool page carries (lang/lang.js), taken from a tool page, so a report page can be read in the
// language a person picked too, and its menu's Language button works. If a tool page ever has none, the report pages go without it.
let LANG = '';
function langTag(site) { const m = fs.readFileSync(path.join(site, 'daily.html'), 'utf8').match(/<script src="lang\/lang\.js\?v=[0-9a-z]+"><\/script>/); return m ? m[0] : ''; }
function counter(site) {
  const s = fs.readFileSync(path.join(site, 'daily.html'), 'utf8');
  const a = s.indexOf('<!-- visitor counter: start -->'), b = s.indexOf('<!-- visitor counter: end -->');
  if (a < 0 || b < 0) return '';
  const block = s.slice(a, b + '<!-- visitor counter: end -->'.length);
  const OLD = "var page = file.replace(/\\.html?$/, '') || 'index', path = page === 'index' ? '/' : '/' + page + '.html';";
  const NEW = "var path = location.pathname.replace(/[^A-Za-z0-9._\\/-]/g, '').replace(/index\\.html?$/, ''), page = path.replace(/^\\/+|\\/+$/g, '').replace(/\\.html?$/, '') || 'index';   // (a report page: its whole address, for its visit and for anything else counted on it)";
  return block.split(OLD).length === 2 ? block.replace(OLD, () => NEW) : '';
}
function page({title, desc, canonical, h1, sub, crumbs, body, nav, menuHtml, depth = 2}) {
  const up = '../'.repeat(depth), shelf = /\/(safety-scan|source-health|truth-league)\//.test(canonical) ? 'pink' : 'cyan';   // (23 Dec 2026: lit as its tool is)
  return `<!DOCTYPE html>
<!-- ${esc(title)}: made by GitHub from the Ord Portal's saved data. © 2026 bitmap22. All rights reserved. https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE -->
<html lang="en" data-shelf="${shelf}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Ord Portal</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<link rel="alternate" type="text/plain" href="${up}llms.txt" title="A plain guide to this portal for AI agents">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta name="twitter:site" content="@AgentBlockhall">
<meta name="author" content="bitmap22">
<link rel="icon" href="${up}favicon.ico">
<link rel="stylesheet" href="${'../'.repeat(depth - 1)}look.css">
<link rel="stylesheet" href="${up}common/tool-look.css?v=20261223b">
</head>
<body>
${LANG.replace('src="lang/', 'src="' + up + 'lang/')}
${menuHtml}
<main class="rp">
<p class="crumbs">${crumbs}</p>
<h1>${esc(h1)}</h1>
<p class="sub">${esc(sub)}</p>
${body}
</main>
${nav ? `<nav class="rp-nav" aria-label="Days">${nav}</nav>` : ''}
${COUNTER}
<footer>Made by GitHub from the Ord Portal's own saved data, ${esc(T.whenWords(BUILT))}. Free to use in your browser; the data files are free to download and use, under the <a href="https://github.com/bitmap22/my-ordinal-portal/blob/main/LICENCE">Ord Portal's licence</a>. Bitcoin's data is public and isn't part of it.<br><a href="${up}">Back to the Ord Portal</a> · <a href="${up}block-cube.html">Agent Blockhall</a> · <a href="${up}reports/">Every report</a> · by bitmap22 · <a href="https://x.com/AgentBlockhall" rel="me noopener noreferrer">@AgentBlockhall</a> on X<br>© 2026 bitmap22. All rights reserved. <a href="${up}legal.html">Terms and disclaimer</a>.</footer>
</body>
</html>
`;
}

function reportPages(site, tool, menuHtml) {
  const out = [];
  tool.days.forEach((d, i) => {
    let o; try { o = tool.day(d); } catch (e) { say(`${tool.name} ${d}: could not be made (${e.message})`); return; }
    if (!o) { say(`${tool.name} ${d}: could not be read`); return; }
    const at = tool.when(d), prev = tool.days[i - 1], next = tool.days[i + 1];
    const canonical = `${PORTAL}reports/${tool.slug}/${d}.html`;
    const body = `<section class="pd" aria-label="${esc(tool.name)}, ${esc(T.dLong(d))}"><div class="pd-head"><h2>${esc(T.dLong(d))}</h2>${T.when(at, tool.whenWords, 1e9)}</div>` +
      `<p class="pd-lead">${o.lead}</p>${o.tiles ? `<div class="pd-tiles">${o.tiles}</div>` : ''}${o.figs.length ? `<div class="pd-figs">${o.figs.join('')}</div>` : ''}${o.extra || ''}` +
      `<p class="pd-foot">This day's data: <a href="${esc(o.json)}">JSON</a>${o.x && tool.slug === 'daily-data' ? ` · <a href="https://raw.githubusercontent.com/bitmap22/my-ordinal-portal/daily-data/days/${d}.csv">CSV</a>` : ''} · <a href="./">every day</a> · <a href="../latest.json">the newest numbers of every tool (JSON)</a> · <a href="../../${tool.page}">${esc(tool.name)}</a>. Free to download and use. © 2026 bitmap22.</p>` +
      `<script type="application/ld+json">${JSON.stringify(dataset(tool, o, canonical)).replace(/</g, '\\u003c')}</script>${L.AGO}</section>`;
    const nav = `${prev ? `<a href="${prev}.html" rel="prev">‹ ${esc(T.dShort(prev))}</a>` : '<span>‹</span>'}<a href="./">All days</a>${next ? `<a href="${next}.html" rel="next">${esc(T.dShort(next))} ›</a>` : '<span>›</span>'}`;
    write(path.join(site, 'reports', tool.slug, d + '.html'), page({title: `${tool.name}, ${T.dLong(d)}`, desc: plain(o.lead).slice(0, 300), canonical,
      h1: tool.name, sub: T.dLong(d), crumbs: `<a href="../../">Ord Portal</a> › <a href="../">Reports</a> › <a href="./">${esc(tool.name)}</a>`, body, nav, menuHtml}));
    out.push({day: d, page: canonical, json: o.json, numbers: o.head || {}, fact: plain(o.lead)});
  });
  // the list of every day
  const rows = out.slice().reverse();
  const K = require('./charts.js');
  const chart = out.length > 1 ? `<figure class="pd-fig wide"><figcaption>${esc(tool.name)}: ${esc(tool.valueName)} each day<small>Tap a day for its report.</small></figcaption>${K.columns({labels: out.map(r => T.dShort(r.day)), values: out.map(r => tool.value(r.day)), label: `${tool.name}: ${tool.valueName} each day`, tip: i => `${T.dLong(out[i].day)}: ${K.n0(tool.value(out[i].day))} ${tool.valueName}`, links: out.map(r => r.day + '.html'), fmt: K.short})}</figure>` : '';
  const body = `<section class="pd"><div class="pd-head"><h2>Every day kept</h2>${out.length ? T.when(tool.when(out[out.length - 1].day), tool.whenWords, tool.late) : ''}</div>` +
    `<p class="pd-lead">${out.length ? `<b>${out.length}</b> day${out.length === 1 ? '' : 's'} of ${esc(tool.name)}, from ${esc(T.dLong(out[0].day))} to ${esc(T.dLong(out[out.length - 1].day))}, each kept for ${tool.keeps ? tool.keeps + ' days' : 'good'}.` : 'No days kept yet.'}</p>${chart}` +
    `<div class="pd-tw"><table><thead><tr><th scope="col" class="l">Day</th><th scope="col" class="l">What it found</th></tr></thead><tbody>${rows.map(r => `<tr><td class="l"><a href="${r.day}.html">${esc(T.dShort(r.day))} ${r.day.slice(0, 4)}</a></td><td class="l">${esc(r.fact)}</td></tr>`).join('')}</tbody></table></div>` +
    `<p class="pd-foot">As JSON: <a href="index.json">every day</a> · <a href="${esc(tool.raw)}">the raw files on GitHub</a> · <a href="../../${tool.page}">${esc(tool.name)}</a>. Free to download and use. © 2026 bitmap22.</p></section>`;
  write(path.join(site, 'reports', tool.slug, 'index.html'), page({title: `${tool.name}: every day`, desc: `Every ${tool.name} report the Ord Portal has kept, one a day, each free to read and download.`, canonical: `${PORTAL}reports/${tool.slug}/`,
    h1: tool.name, sub: 'Every day kept', crumbs: `<a href="../../">Ord Portal</a> › <a href="../">Reports</a>`, body, nav: '', menuHtml}));
  write(path.join(site, 'reports', tool.slug, 'index.json'), JSON.stringify({data: 'Ord Portal Reports ' + VERSION, tool: tool.name, page: PORTAL + tool.page, made: BUILT, days: out, licence: LICENCE}) + '\n');
  return out;
}

// The front page: each tool card gets its fact of the day written in, the same way the page's own script shows it.
function frontPage(site, hl) {
  const f = path.join(site, 'index.html'); let s = fs.readFileSync(f, 'utf8');
  const F = (hl && hl.cur && hl.cur.facts) || {};
  const when = p => { if (!p) return ''; const dOnly = /^\d{4}-\d{2}-\d{2}$/.test(p); const d = new Date(dOnly ? p + 'T12:00:00Z' : p); if (isNaN(d)) return ''; const day = `${d.getUTCDate()} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getUTCMonth()]}`; return dOnly ? day : day + ', ' + d.toISOString().slice(11, 16) + ' UTC'; };
  let n = 0;
  for (const [url, fact] of Object.entries(F)) {
    if (!fact || !fact.text) continue;
    const re = new RegExp(`(<div class="(?:card|hall twin-card)"[^>]*data-url="${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>[\\s\\S]*?<p class="card-note">[\\s\\S]*?</p>)`);
    const m = s.match(re); if (!m || m[1].includes('class="card-fact')) continue;
    const box = `<p class="card-fact${fact.about ? ' about' : ''}">${esc(fact.text)} ${fact.link ? `<a href="${esc(fact.link.replace(/^https:\/\/ordportal\.com\//, ''))}">${esc((fact.linkText || 'See it') + ' →')}</a>` : ''}${fact.about ? '' : `<span class="when">${esc((fact.period ? when(fact.period) : '') + (fact.kept ? ' (the newest one found)' : '') + ' · found by GitHub with the tool’s own code')}</span>`}</p>`;
    s = s.replace(m[1], m[1] + box); n++;
  }
  // the Reports card, with the other data tools
  const anchor = s.match(/<div class="card" data-category="tools" data-title="Hall Visits"[^\n]*<\/div>\n/);
  if (anchor && !s.includes('data-url="reports/"')) {
    s = s.replace(anchor[0], anchor[0] + anchor[0].match(/^\s*/)[0] + `<div class="card" data-category="tools" data-title="Reports" data-url="reports/" data-aliases="reports, history, every day, data, archive, JSON, charts"><div class="card-top"><span class="card-number">#066</span><span class="card-tag">Tool</span></div><h3>Reports</h3><div class="button-row"><a href="reports/">Open</a><button type="button" class="open-in-portal">Open in portal</button></div><p class="card-note">The dated reports the portal's GitHub jobs make: each day's data, charts and numbers, for people and AI agents.</p><p class="card-fact about">No fact of the day for this one: it keeps the dated reports the other tools make. <a href="reports/">See the reports →</a></p></div>\n`);   // (13 Dec 2026: its line, so the card is not left bare)
    n++;
  }
  fs.writeFileSync(f, s);
  say(`Front page: ${n} card${n === 1 ? '' : 's'} written in.`);
}

// Each tool that has no job of its own gets its fact of the day, and the earlier ones, written in.
function factSection(tool, page, facts) {
  if (!facts.length) return null;
  const [first, ...rest] = facts;
  const link = f => f.link ? ` <a href="${esc(f.link.replace(/^https:\/\/ordportal\.com\//, ''))}">${esc(f.linkText || 'See it')} →</a>` : '';
  const per = f => f.period ? (/T/.test(f.period) ? T.whenWords(f.period) : T.dLong(f.period)) : '';
  return `${START}\n<section class="pd" id="data" aria-labelledby="pd-h"><style>${L.CSS}</style><div class="pd-head"><h2 id="pd-h">Fact of the day</h2>${T.when(first.f.found || first.d, 'Found by GitHub at', 30)}</div>` +
    `<p class="pd-fact">${esc(first.f.text)}${link(first.f)}<span>${esc(per(first.f))}${first.f.kept ? ' (the newest one found)' : ''} · found with this tool's own code, on real blocks</span></p>` +
    (rest.length ? `<details><summary>Earlier facts (${Math.min(rest.length, 30)})</summary><ol class="pd-facts">${rest.slice(0, 30).map(r => `<li><time>${esc(per(r.f) || T.dLong(r.d))}</time>${esc(r.f.text)}${link(r.f)}</li>`).join('')}</ol></details>` : '') +
    `<p class="pd-foot">Every day's facts, for every tool: <a href="reports/highlights/">Facts of the day</a> · as JSON: <a href="reports/latest.json">newest</a>, <a href="reports/highlights/index.json">every day</a>. Free to use. © 2026 bitmap22.</p>${L.AGO}</section>\n${END}`;
}

function inject(site, file, html) {
  const f = path.join(site, file); let s;
  try { s = fs.readFileSync(f, 'utf8'); } catch (e) { say(`${file}: not found`); return false; }
  const a = s.indexOf(START), b = s.indexOf(END);
  if (a < 0 || b < a) { say(`${file}: has no place for the data (${START})`); return false; }
  fs.writeFileSync(f, s.slice(0, a) + html + s.slice(b + END.length));
  if (DATA_TEST && !/^test\//.test(file) && fs.existsSync(path.join(site, 'test', file))) try { inject(site, 'test/' + file, down(html, '../')); } catch (e) {}   // (23 Dec 2026: the test copy of a tool shows its box too)
  return true;
}

function main() {
  const site = process.argv[2], src = process.argv[3];
  if (!site || !src) { console.error('Usage: node build.js <site folder> <data folder>'); process.exit(2); }
  const menuHtml = menu(site);
  try { COUNTER = counter(site); } catch (e) { COUNTER = ''; }
  try { LANG = langTag(site); } catch (e) { LANG = ''; }
  write(path.join(site, 'reports', 'look.css'), '/* The look of the Ord Portal\'s report pages. © 2026 bitmap22. All rights reserved. */\n' + L.PAGE_CSS + L.CSS);
  const tools = [T.dailyData(src), T.blockspace(src), T.safetyScan(src), T.sourceHealth(src), T.truthLeague(src), T.hallVisits(src)];
  const hl = T.highlights(src);
  const latest = {}, sitemap = [];
  for (const tool of tools.concat([hl])) {
    let out = [];
    try { out = reportPages(site, tool, menuHtml); } catch (e) { say(`${tool.name}: its report pages could not be made (${e.message})`); console.error(e.stack); }
    sitemap.push(`reports/${tool.slug}/`, ...out.map(r => `reports/${tool.slug}/${r.day}.html`));
    if (tool === hl) continue;
    let o = null;
    try { o = tool.overview(); } catch (e) { say(`${tool.name}: its section could not be made (${e.message})`); console.error(e.stack); }
    if (!o) { say(`${tool.name}: no section this time (its data could not be read)`); continue; }
    if (inject(site, tool.page, section(tool, o, {onPage: true}))) say(`${tool.name}: section written into ${tool.page} (${tool.days.length} days)`);
    latest[tool.slug] = {name: tool.name, page: PORTAL + tool.page, reports: `${PORTAL}reports/${tool.slug}/`, newestDay: tool.days[tool.days.length - 1] || null,
      at: o.when || tool.when(o.d), fact: plain(o.lead), newestDayNumbers: out.length ? Object.assign({day: out[out.length - 1].day}, out[out.length - 1].numbers) : {}, everyDay: `${PORTAL}reports/${tool.slug}/index.json`};
  }
  // the tools without a job of their own: their fact of the day
  // (not the front page or Agent Blockhall, which show theirs their own way, nor the Inscription Cost Calculator, which has its
  // own light look and works out live prices)
  const own = new Set(tools.map(t => t.page).concat(['index.html', 'block-cube.html', 'inscription-cost-calculator.html']));
  const pages = Object.keys((hl.cur && hl.cur.facts) || {}).filter(p => !own.has(p));
  for (const p of pages) {
    const facts = hl.factsFor(p), html = factSection(hl, p, facts);
    if (html && inject(site, p, html)) say(`Fact of the day: written into ${p} (${facts.length})`);
  }
  if (hl.cur) latest.highlights = {name: 'Facts of the day', page: PORTAL, reports: `${PORTAL}reports/highlights/`, newestDay: hl.cur.day, at: hl.cur.made,
    facts: Object.fromEntries(Object.entries(hl.cur.facts || {}).filter(([, f]) => !f.about).map(([k, f]) => [k, {tool: f.tool, text: f.text, period: f.period || null, link: f.link || null}])), everyDay: `${PORTAL}reports/highlights/index.json`};
  try { frontPage(site, hl); } catch (e) { say(`Front page: could not be written in (${e.message})`); }

  // the hub: every tool's newest report, and the JSON for agents
  const cards = Object.entries(latest).map(([slug, t]) => `<a class="rp-card" href="${slug}/"><b>${esc(t.name)}</b><span>${esc(slug === 'highlights' ? `One real fact for each tool, found by GitHub each day. Newest: ${T.dLong(t.newestDay)}.` : t.fact)}</span><small>${esc(T.whenWords(t.at))} · every day →</small></a>`).join('');
  write(path.join(site, 'reports', 'index.html'), page({title: 'Reports: one a day from every tool', desc: 'The dated reports the Ord Portal\'s GitHub jobs make, one a day. Kept for good: Blockspace Share, the Safety Scan, Source Health, the Truth League, Hall Visits and each tool\'s fact of the day. Kept for 31 days: Daily Data.',
    canonical: PORTAL + 'reports/', h1: 'Reports', sub: 'One a day from every tool', crumbs: '<a href="../">Ord Portal</a>', depth: 1, menuHtml: menuHtml.replace(/href="\.\.\/\.\.\//g, 'href="../'),
    body: `<section class="pd"><div class="pd-head"><h2>The newest of each</h2>${T.when(BUILT, 'This page made at')}</div><p class="pd-lead">The portal's GitHub jobs check Bitcoin and the free data sites all day. The dated reports they make are here, one a day, each with its data as JSON: Daily Data's are kept for 31 days, all the others for good.</p><div class="rp-cards">${cards}</div>` +
      `<p class="pd-foot">For AI agents: <a href="latest.json">latest.json</a> has every tool's newest numbers and fact in one file; each tool's <code>index.json</code> lists every day. The raw files are on GitHub: <a href="https://github.com/bitmap22/my-ordinal-portal/tree/reports">reports</a>, <a href="https://github.com/bitmap22/my-ordinal-portal/tree/daily-data">daily-data</a>, <a href="https://github.com/bitmap22/my-ordinal-portal/tree/hall-visits">hall-visits</a>. Free to download and use. © 2026 bitmap22.</p></section>`}));
  write(path.join(site, 'reports', 'latest.json'), JSON.stringify({data: 'Ord Portal Reports ' + VERSION, made: BUILT, what: 'The newest report of each of the Ord Portal\'s GitHub jobs, in one file: when its data is from (at: it is not live, but as of that time), its main fact in plain words (fact), the numbers of its newest dated report (newestDayNumbers: sats, bytes and percentages say so in their names), and where every day is kept (reports, everyDay).', tools: latest, licence: LICENCE}, null, 1) + '\n');
  sitemap.unshift('reports/');

  // (22 Dec 2026) every page in the sitemap, in each other language, at that language's own address (/es/, /ja/ …: langs.js)
  try {
    const list = [...fs.readFileSync(path.join(site, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/ordportal\.com\/([^<\/]*)<\/loc>/g)].map(m => m[1] || 'index.html');
    if (LANG_TEST) LANGS.make(site, {dir: 'test/', pages: list, say});
    if (LANG_LIVE) sitemap.push(...LANGS.make(site, {pages: list, say}));
  } catch (e) { say(`Languages: their own addresses could not be made (${e.message})`); console.error(e.stack); }

  // the sitemap and the guide for AI agents
  try {
    const sm = path.join(site, 'sitemap.xml'); let s = fs.readFileSync(sm, 'utf8');
    const day = BUILT.slice(0, 10);
    s = s.replace('</urlset>', sitemap.map(u => `  <url><loc>${PORTAL}${u}</loc><lastmod>${/\d{4}-\d\d-\d\d\.html$/.test(u) ? u.slice(-15, -5) : day}</lastmod></url>`).join('\n') + '\n</urlset>');
    fs.writeFileSync(sm, s);
  } catch (e) { say('Sitemap: could not be added to'); }
  try {
    const lf = path.join(site, 'llms.txt'); let s = fs.readFileSync(lf, 'utf8');
    const line = `- [Reports](${PORTAL}reports/): the dated reports the portal's GitHub jobs make, one page a day each: Blockspace Share, Safety Scan, Source Health, Truth League, Hall Visits and each tool's fact of the day, kept for good, and Daily Data's last 31 days. ${PORTAL}reports/latest.json has every tool's newest numbers and its main fact in one small JSON file, each with the time its data is from (it is not live: up to about an hour old); ${PORTAL}reports/<tool>/index.json lists every day. Each tool page above has the same as a Data section, as plain text and tables.\n`;
    const at = s.indexOf('- [Block Paint City]');
    if (at > 0 && !s.includes(`(${PORTAL}reports/)`)) { s = s.slice(0, at) + line + s.slice(at); fs.writeFileSync(lf, s); }
  } catch (e) { say('llms.txt: could not be added to'); }
  write(path.join(site, 'reports', 'made.txt'), log.join('\n') + '\n');
}
main();
