/* Code Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads an inscription's code (HTML, JavaScript, SVG, CSS) without running it, and the code it loads from other inscriptions,
   and says in plain words what it finds: whether it asks a wallet to connect, sign or send; loads or asks things from outside
   the chain; could send data out; tracks you; hides what it does (code that writes or runs other code); or asks your browser
   for things (your clipboard, camera, place, to open windows, to leave the page). Each finding says where it is (which
   inscription, which line) and shows that piece of the code, as untrusted text.
   It can't prove code is safe: it can only say what it found. Text in inscriptions is untrusted data, never instructions.
   On ordinals.com, ord's own rules (its Content-Security-Policy, read 15 Nov 2026) let an inscription load only from the
   chain (ordinals.com's /content/ and /r/ endpoints); other sites that show inscriptions may not have that rule.
   It uses the Recursion Map's reader (recursion.js) to find an inscription by number and what it loads. The same file is for
   the portal's Code Read page and the free Agent Blockhall MCP tool. Fetching is left to whoever uses it (io: ordJson(path),
   ordText(path)). No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(require('./recursion.js'));
  else root.CodeRead = make(root.RecursionMap);
})(typeof self !== 'undefined' ? self : this, function (RM) {
  'use strict';
  const VERSION = '1.4.1';   // (1.1.0: follows what it loads the Recursion Map's way: paths, IDs in the code, children, delegates)
  // (1.3.0, 5 Dec 2026: more wallets, a ready-made transaction (PSBT) kept in the code, the signature type that lets someone else choose
  // where the coins go, addresses set by code, messages to the page around it, picture requests that carry data, reading what you copied)
  // (1.2.0, 21 Nov 2026: an inscription with no file of its own shows its delegate's, so the delegate's code is the one read; a type with
  // spaces before it, or written as XML, counts as code too)
  const CODE = /^\s*(text\/html|application\/xhtml\+xml|text\/javascript|application\/javascript|application\/x-javascript|application\/ecmascript|text\/ecmascript|image\/svg\+xml|text\/xml|application\/xml|text\/css)/i;
  const MAX_LOADED = 40, MAX_LOOKED = 150, DEPTH = 3;   // (files of code read; inscriptions looked at; levels followed)
  const ANALYTICS = ['google-analytics.com', 'googletagmanager.com', 'doubleclick.net', 'connect.facebook.net', 'facebook.com/tr', 'hotjar.com', 'mixpanel.com', 'segment.io', 'segment.com', 'amplitude.com', 'clarity.ms',
    'plausible.io', 'umami.is', 'goatcounter.com', 'matomo.js', 'matomo.php', 'matomo.cloud', 'matomo.org', 'statcounter.com', 'cloudflareinsights.com', 'posthog.com', 'fullstory.com', 'mouseflow.com', 'heap.io', 'quantserve.com', 'scorecardresearch.com'];
  // (29 Nov 2026) an inscription's file type is written by whoever inscribed it, and can carry words meant for an AI agent: one that
  // doesn't look like a file type is told as "not a standard type", and its words go only under untrusted
  const TYPE_OK = /^[a-z0-9!#$&^_.+-]{1,40}\/[a-z0-9!#$&^_.+-]{1,60}(\s*;\s*[a-z0-9-]+=[a-z0-9_.-]{1,40})*$/i, cleanType = t => t == null || t === '' ? null : TYPE_OK.test(String(t)) ? String(t) : 'not a standard type';
  const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  // what it looks for: each kind, what it means in words, and the patterns (each with what it is)
  const KINDS = [
    {key: 'wallet', name: 'Asks a wallet', says: 'it asks a wallet to connect, or to sign or send something', rules: [
      [/\bunisat\s*\.\s*(requestAccounts|getAccounts|signPsbts?|signMessage|sendBitcoin|sendInscription|sendRunes|pushPsbt|pushTx|getBalance|getInscriptions)\b/, 'the UniSat wallet'],
      [/\bwindow\.unisat\b/, 'the UniSat wallet'],
      [/XverseProviders|sats-connect|satsConnect|\bBitcoinProvider\b/, 'the Xverse wallet (Sats Connect)'],
      [/\bLeatherProvider\b|\bwindow\.btc\b/, 'the Leather wallet'],
      [/\bokxwallet\b/, 'the OKX wallet'],
      [/\bphantom\s*\.\s*bitcoin\b|\bwindow\.phantom\b/, 'the Phantom wallet'],
      [/\bwindow\.magicEden\b|\bmagicEden\s*\.\s*bitcoin\b/, 'the Magic Eden wallet'],
      [/\bwindow\.ethereum\b|eth_requestAccounts|eth_sendTransaction|eth_signTypedData|personal_sign\b/, 'an Ethereum wallet'],
      [/\b(signPsbts?|signMessage|sendBitcoin|pushPsbt|signTransaction|requestAccounts|sendInscription)\s*\(/, 'a wallet command (sign, send or ask for accounts)'],
      [/\b(wizz|bitkeep|bitget|tokenpocket|oyl|bybitWallet|binancew3w|gatewallet|\$?onekey|xfi|coin98|safepal|trustwallet|trustWallet)\s*\.\s*(unisat|bitcoin|btc|requestAccounts|getAccounts|signPsbts?|signMessage|sendBitcoin|sendInscription|connect|request)\b|\bwindow\.(wizz|bitkeep|bitget|tokenpocket|oyl|bybitWallet|binancew3w|gatewallet|\$onekey|xfi|coin98|safepal|trustwallet|trustWallet)\b/, 'another Bitcoin wallet (Wizz, Bitget, OYL, TokenPocket and the like)'],
      [/\bwindow\.(solana|solflare|tronWeb|tronLink|aptos|suiWallet|keplr)\b|\b(solana|tronWeb|keplr)\s*\.\s*(connect|signTransaction|signAndSendTransaction|signMessage|request|enable)\s*\(/, 'a wallet for another chain (Solana, Tron and the like)'],
      [/wallet-standard:|eip6963:(request|announce)Provider|\bbtc_providers\b|@walletconnect|\bwc:[0-9a-f]{20,}@\d|\bWalletConnect(Modal|Provider|Client)\b|relay\.walletconnect/, 'the shared ways a page finds any wallet (Wallet Standard, WalletConnect)'],
      [/\bwebln\s*\.\s*(enable|sendPayment|keysend|makeInvoice)\s*\(|\bwindow\.nostr\b|\bnostr\s*\.\s*(signEvent|getPublicKey)\s*\(/, 'a Lightning or Nostr wallet'],
      [/["'`](signPsbt|sendTransfer|wallet_connect|wallet_requestPermissions|ord_sendInscriptions|ord_getInscriptions|runes_transfer|runes_mint|sendBtcTransaction|stx_signTransaction)["'`]/, 'a wallet command by name (sign, send or connect)'],
      [/cHNidP8[A-Za-z0-9+\/]{40,}|\b70736274ff[0-9a-fA-F]{40,}/, 'a ready-made transaction to sign (a PSBT) kept in the code'],
      [/\bSIGHASH_NONE\b|sighash\w{0,12}["']?\s*[:=]\s*\[?\s*(0x0?2|0x82|130|2)\s*[\],;}\n]|sighash\w{0,12}["']?\s*[:=][^\n;]{0,40}\bNONE\b/i, 'a signature type that lets someone else choose where the coins go (SIGHASH_NONE)']]},
    {key: 'outside', name: 'Loads from outside the chain', says: 'it loads or asks things from outside the chain (they can change or stop working one day)', rules: [
      [/<script\b[^>]{0,600}\bsrc\s*=\s*["']?\s*(https?:)?\/\/[^"'\s>]+/i, 'a script from outside the chain'],
      [/<(img|iframe|audio|video|source|embed|object|track)\b[^>]{0,600}\b(src|data)\s*=\s*["']?\s*(https?:)?\/\/[^"'\s>]+/i, 'a picture, sound, video or frame from outside the chain'],
      [/<link\b(?=[^>]{0,900}\brel\s*=\s*["']?[^"'>]{0,60}\b(?:stylesheet|preload|modulepreload|prefetch|icon|font|manifest|import|preconnect|dns-prefetch)\b)[^>]{0,600}\bhref\s*=\s*["']?\s*(https?:)?\/\/[^"'\s>]+/i, 'a style sheet or font from outside the chain'],
      [/\bfetch\s*\(\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'a fetch to outside the chain'],
      [/\bimport\s*\(?\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'code imported from outside the chain'],
      [/\.open\s*\(\s*[`"'][A-Z]+[`"']\s*,\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'a request (XMLHttpRequest) to outside the chain'],
      [/@import\s+(url\()?\s*["']?\s*(https?:)?\/\/[^"'\s)]+|(?:^|[^\w$\s])\s*url\(\s*["']?\s*https?:\/\/[^"'\s)]+/i, 'CSS from outside the chain'],   // (1.3.0: not JavaScript's "new URL(...)")
      [/\.\s*(src|href|data|action|poster)\s*=\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'an address set by code, to outside the chain'],
      [/\bsetAttribute\s*\(\s*[`"'](src|href|data|action|srcdoc|poster)[`"']\s*,\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'an address set by code, to outside the chain'],
      [/\b(importScripts|new\s+(Worker|SharedWorker))\s*\(\s*[`"']\s*(https?:)?\/\/[^`"'\s]+/, 'a background worker from outside the chain']]},
    {key: 'sends', name: 'Could send data out', says: 'it could send data out of the page', rules: [
      [/\bnavigator\.sendBeacon\s*\(/, 'navigator.sendBeacon (sends data quietly)'],
      [/\bnew\s+WebSocket\s*\(/, 'a WebSocket (a live line to a server)'],
      [/\bnew\s+EventSource\s*\(/, 'an EventSource (a live feed from a server)'],
      [/\bmethod\s*:\s*["'](POST|PUT|PATCH)["']/i, 'a fetch that sends data (POST or PUT)'],
      [/<form\b[^>]{0,600}\baction\s*=\s*["']?\s*(https?:)?\/\/[^"'\s>]+/i, 'a form sent to outside the chain'],
      [/\bRTCPeerConnection\b/, 'a peer-to-peer connection (WebRTC)'],
      [/\b(parent|top|opener)\s*\.\s*postMessage\s*\(/, 'a message to the page around it (postMessage)'],
      [/\bnew\s+Image\s*\([^)]{0,20}\)\s*\.\s*src\s*=|\.\s*src\s*=(?!=)[^;\n]{0,200}\b(document\.cookie|localStorage|sessionStorage|location\.href)\b/, 'a picture request that can carry data out']]},
    {key: 'tracks', name: 'Tracks you', says: 'it has known tracking or analytics code', rules: [
      [new RegExp('(' + ANALYTICS.map(esc).join('|') + ')', 'i'), 'a known analytics or tracking service'],
      [/\bgtag\s*\(|\bfbq\s*\(|\b_paq\s*\.push|\bga\s*\(\s*['"](create|send)['"]/, 'tracking code (Google, Facebook or Matomo)'],
      [/\bdocument\.cookie\s*=/, 'it sets a cookie']]},
    {key: 'hidden', name: 'Hides what it does', says: 'it has code that writes or runs other code, so what it really does may be hidden', rules: [
      [/\beval\s*\(/, 'eval (runs text as code)'],
      [/\bnew\s+Function\s*\(/, 'new Function (makes code from text)'],
      [/\bset(Timeout|Interval)\s*\(\s*["'`]/, 'a timer given code as text'],
      [/document\.write\s*\(\s*(unescape|decodeURIComponent|atob)\s*\(/, 'document.write of decoded text'],
      [/\batob\s*\([^)]{0,40}\)\s*\)\s*;?\s*$|eval\s*\(\s*atob|Function\s*\(\s*atob/m, 'code decoded from base64 and run'],
      [/(\\x[0-9a-f]{2}){24,}/i, 'a long run of escaped characters'],
      [/String\.fromCharCode\s*\(\s*(\d+\s*,\s*){24,}/, 'text built from a long list of character numbers']]},
    {key: 'asks', name: 'Asks your browser for things', says: 'it asks your browser for things beyond showing itself', rules: [
      [/\bnavigator\.clipboard\b|execCommand\s*\(\s*["']copy["']/, 'your clipboard'],
      [/\bgetUserMedia\b/, 'your camera or microphone'],
      [/\bnavigator\.geolocation\b/, 'where you are'],
      [/\bNotification\.requestPermission\b/, 'to show notifications'],
      [/\bwindow\.open\s*\(/, 'to open a new window'],
      [/\b(top|parent)\.location\b|\bwindow\.top\.location\b/, 'to change the page around it'],
      [/\blocation\s*(\.href)?\s*=\s*["'`]\s*https?:\/\//, 'to go to a page outside the chain'],
      [/\blocation\s*\.\s*(replace|assign)\s*\(\s*["'`]\s*(https?:)?\/\/|<meta\b[^>]{0,200}http-equiv\s*=\s*["']?refresh["']?[^>]{0,200}url\s*=\s*["']?\s*(https?:)?\/\//i, 'to go to a page outside the chain'],
      [/\bnavigator\.clipboard\s*\.\s*read(Text)?\s*\(/, 'to read what you last copied'],
      [/\bnavigator\.serviceWorker\s*\.\s*register\s*\(/, 'to install code that stays after you leave (a service worker)']]}
  ];
  // not a worry, but worth knowing: things it keeps in your browser (saved progress and the like stay on your computer)
  const KEEPS = /\b(localStorage|sessionStorage|indexedDB)\b/;

  // one file: every finding, with its line and a short piece of the code
  // (1.3.0: each rule is run once over the whole text and the line worked out from where it matched, instead of once on every line:
  // a file of 300,000 short lines took seconds the old way, and a tag or call written across two lines is now found)
  function scan(text, file) {
    // (the first 600,000 characters of a file are read. 28 Dec 2026: long runs of blank space are shortened first, keeping count of the lines:
    // thousands of spaces in a row could hold some rules up for hours, so a file made on purpose could freeze the reader)
    const gaps = []; let had = 0;
    const s = String(text).slice(0, 600000).replace(/\s{33,}/g, (m, i) => { const at = i - had; had += m.length - 32; let gone = 0; for (let k = 32; k < m.length; k++) if (m[k] === '\n') gone++; if (gone) gaps.push([at + 32, gone]); return m.slice(0, 32); }), out = [];
    const skipped = p => { let k = 0; for (const [at, gone] of gaps) if (at <= p) k += gone; else break; return k; };
    const starts = [0]; for (let i = s.indexOf('\n'); i >= 0; i = s.indexOf('\n', i + 1)) starts.push(i + 1);
    const lineOf = p => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (starts[mid] <= p) lo = mid; else hi = mid - 1; } return lo; };
    for (const K of KINDS) {
      const seen = new Set();
      for (const [re, what] of K.rules) {
        const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'); let m, tries = 0; const perLine = new Map();
        while ((m = g.exec(s)) && seen.size < 40 && out.length < 400 && ++tries < 400) {
          if (m[0].length === 0) g.lastIndex++;
          const li = lineOf(m.index), a = starts[li], long = (li + 1 < starts.length ? starts[li + 1] : s.length) - a > 20000;
          // one finding of each kind a line; a very long line (minified code is often one line) gives up to 5, each with where in the line it is
          const n = perLine.get(li) || 0; if (n >= (long ? 5 : 1)) continue; perLine.set(li, n + 1); seen.add(what + '@' + li + '#' + n);
          const f = {kind: K.key, what, file, line: li + 1 + skipped(m.index), code: {untrusted: s.slice(Math.max(a, m.index - 30), m.index + Math.min(m[0].length, 90) + 20).replace(/\s+/g, ' ').trim()}};
          if (long) f.at = m.index - a;
          out.push(f);
        }
      }
    }
    return out;
  }
  const isCode = t => CODE.test(String(t || ''));

  async function read(q, io, progress, via) {
    const say = (k, v) => { if (progress) progress(k, v); };
    const id = await RM.resolve(q, io);
    say('reading', id);
    let J; try { J = (await io.ordJson('/r/inscription/' + id)).j; } catch (e) { throw new Error(/404/.test(String(e)) ? 'there is no inscription ' + id : 'ordinals.com did not answer: try again in a moment'); }
    const raw = J.content_type || null, type = cleanType(raw), out = {id, number: J.number != null ? J.number : null, contentType: type, ...(raw && type !== raw ? {untrusted: {contentType: String(raw).slice(0, 200)}} : {}), bytes: J.content_length != null ? J.content_length : null, checked: new Date().toISOString().replace(/\.\d{3}/, ''), files: [], findings: [], sources: []};
    // (1.2.0) no file of its own: it shows its delegate's, so that is the code that runs (followed up to 3 delegates deep)
    if (J.delegate && !(J.content_length > 0) && (via || 0) < 3) { const D = await read(J.delegate, io, progress, (via || 0) + 1);
      return Object.assign(D, {id, number: out.number, delegate: J.delegate, verdict: 'It has no file of its own: it shows its delegate\'s (' + J.delegate + '). ' + D.verdict}); }
    if (!isCode(raw)) return Object.assign(out, {isCode: false, verdict: 'Not code: it is ' + (type || 'a file with no type') + ', which can\'t run anything on its own. Nothing to read.', kinds: summary([])});
    const files = [{id, role: 'itself', number: out.number, contentType: type}], texts = new Map();
    const get = async (fid) => { const x = await io.ordText('/content/' + fid); out.sources.push(x.site); return x.t; };
    texts.set(id, await get(id));
    // the code it loads from other inscriptions, when that is code too, found the Recursion Map's way: its path written whole
    // (loads), its ID written in the code that builds the path (named), its delegate, and its children when the code asks
    // /r/children for them; and what those load in turn, up to 3 levels
    const seen = new Set([id]), queue = []; let looked = 0, notRead = 0;
    const ROLE = {loads: 'loaded by its path', named: 'named in the code (its path is built from its ID)', child: 'a child it shows', delegate: 'its delegate'};
    const follow = async (fid, depth) => {
      if (depth >= DEPTH) return;
      const S = RM.scan(texts.get(fid) || ''), next = S.loads.map(x => [x, 'loads']).concat(S.named.map(x => [x, 'named']));
      if (S.endpoints && S.endpoints.children) { try { const x = await io.ordJson('/r/children/' + fid); for (const c of ((x.j && x.j.ids) || []).slice(0, 100)) next.push([c, 'child']); } catch (e) {} }
      for (const [x, how] of next) if (!seen.has(x)) { seen.add(x); queue.push({id: x, depth: depth + 1, from: fid, how}); }
    };
    await follow(id, 0);
    while (queue.length) {
      const L = queue.shift();
      if (looked >= MAX_LOOKED || files.length - 1 >= MAX_LOADED) { notRead++; continue; }
      looked++;
      const role = ROLE[L.how] + (L.from === id ? '' : ' (by ' + L.from.slice(0, 8) + '…)');
      try {
        const j = (await io.ordJson('/r/inscription/' + L.id)).j;
        if (j.delegate && !seen.has(j.delegate)) { seen.add(j.delegate); queue.push({id: j.delegate, depth: L.depth, from: L.id, how: 'delegate'}); }
        if (!isCode(j.content_type)) continue;
        say('reading', L.id); texts.set(L.id, await get(L.id)); files.push({id: L.id, role, how: L.how, contentType: cleanType(j.content_type), number: j.number});
        await follow(L.id, L.depth);
      } catch (e) { files.push({id: L.id, role, how: L.how, error: 'could not be read'}); }
    }
    const addr = new Map();
    for (const f of files) { const t = texts.get(f.id); if (t == null) continue; f.bytes = new TextEncoder().encode(t).length; f.lines = t.split('\n').length; out.findings.push(...scan(t, f.id));
      for (const u of RM.scan(t).outside) if (!addr.has(u) && addr.size < 50) addr.set(u, f.id);
      // an address the code names, in code that fetches, and not only as a link: it may load from it (the address is kept in a name, so where it is loaded can't be seen)
      if (/\bfetch\s*\(|XMLHttpRequest|\bnew\s+WebSocket\b|\bimport\s*\(/.test(t)) {
        const lines = t.split('\n');
        for (const u of RM.scan(t).outside) {
          if (out.findings.some(x => x.kind === 'outside' && x.file === f.id && x.code.untrusted.includes(u))) continue;
          const i = lines.findIndex(L => L.includes(u) && !new RegExp('<a\\b[^>]{0,600}href\\s*=\\s*["\']?' + u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(L)); if (i < 0) continue;
          const at = lines[i].indexOf(u);
          out.findings.push({kind: 'outside', what: 'an address it may load from (named in code that fetches)', file: f.id, line: i + 1, code: {untrusted: lines[i].slice(Math.max(0, at - 40), at + u.length + 30).trim()}});
        }
      }
    }
    // every address outside the chain written in the code: links and names as well as loads (the loads are among the findings)
    out.outsideAddresses = [...addr].map(([url, file]) => ({url, file}));
    out.kinds = summary(out.findings);
    out.files = files; out.sources = [...new Set(out.sources.filter(Boolean))];
    out.loadsMore = notRead;   // (inscriptions it loads that were not read: past the limits above; the Recursion Map lists them all)
    out.isCode = true; out.kinds = summary(out.findings);
    out.keepsThingsInYourBrowser = files.some(f => texts.has(f.id) && KEEPS.test(texts.get(f.id)));
    const found = out.kinds.filter(k => k.found);
    const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    out.verdict = found.length ? found.map(k => cap(k.says) + (k.whats.length ? ': ' + k.whats.slice(0, 3).join('; ') : '')).join('. ') + '.' : 'None of these were found in its code' + (files.length > 1 ? ' or the code it loads' : '') + '.';
    if (out.keepsThingsInYourBrowser) out.verdict += ' It keeps things in your browser (its own storage, like saved progress): that stays on your computer.';
    if (out.outsideAddresses.length) out.verdict += ' Its code also names ' + out.outsideAddresses.length + ' address' + (out.outsideAddresses.length === 1 ? '' : 'es') + ' outside the chain in all: links, or places it may load from.';
    // (23 Nov 2026) what was not read, said plainly: "none found" only covers what was read
    const unreadFiles = files.filter(f => f.error).length, cutFiles = files.filter(f => texts.has(f.id) && texts.get(f.id).length > 600000).length;
    out.notRead = {files: unreadFiles, pastTheLimits: notRead, cutShort: cutFiles};
    out.complete = !unreadFiles && !notRead && !cutFiles;
    if (!out.complete) out.verdict += ' Not everything was read: ' + [unreadFiles ? unreadFiles + ' file' + (unreadFiles === 1 ? '' : 's') + ' could not be read' : '', notRead ? notRead + ' more it loads were past the limits (' + MAX_LOOKED + ' looked at, ' + MAX_LOADED + ' read)' : '', cutFiles ? cutFiles + ' file' + (cutFiles === 1 ? ' is' : 's are') + ' over 600,000 characters and only the start was read' : ''].filter(Boolean).join('; ') + '.';
    out.note = 'Code Read reads code without running it. It can\'t prove code is safe, only say what it found. On ordinals.com, ord\'s own rules let an inscription load only from the chain; other sites may not.';
    return out;
  }
  function summary(findings) {
    return KINDS.map(K => { const f = findings.filter(x => x.kind === K.key); return {key: K.key, name: K.name, says: K.says, found: f.length > 0, count: f.length, whats: [...new Set(f.map(x => x.what))]}; });
  }

  return {VERSION, KINDS: KINDS.map(K => ({key: K.key, name: K.name, says: K.says, looksFor: K.rules.map(r => r[1])})), isCode, scan, read};
});
