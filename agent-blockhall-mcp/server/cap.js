/* Ord Portal: limits on inscription files a page reads. © 2026 bitmap22. All rights reserved.

   (29 Nov 2026) Anyone can inscribe anything, and a file can be made to hurt the browser that reads it:
   - Packed files. A file can be stored packed (Brotli or gzip), and the browser unpacks it as it comes in. A few hundred bytes can
     unpack to gigabytes. So every file a page reads from a /content/ address is counted as it is unpacked, and stopped past MAX
     (24 MB, the same as the Agent Blockhall MCP tool): the read then fails ("over 24 MB once unpacked"), as if the site had not
     answered, and nothing is guessed. Pictures and films the browser shows by itself (an <img> or <video>) are not read this way.
   - Huge pictures. A picture's file can be small and still say it is 16,000 x 16,000 dots, which takes a gigabyte to open. dims()
     reads how big a picture says it is from the start of its file (PNG, GIF, JPEG, WebP, BMP, ICO, AVIF and HEIC), before it is
     opened, so a page can leave one that is too big (over PIX_MAX dots) unopened, and say so.
   Loaded first by every page that reads inscription files; in Node.js (the MCP tool) it only gives dims() and the numbers. */
(function (G) {
  'use strict';
  var MAX = 24e6, PIX_MAX = 24e6, PATH = /\/(-\/)?(content|r\/undelegated-content)\//;

  // a reply whose body is counted as it comes in, and stopped past max (its bytes as unpacked)
  function cap(r, max) {
    if (!r || !r.body || typeof ReadableStream === 'undefined' || typeof Response === 'undefined' || [101, 204, 205, 304].indexOf(r.status) >= 0) return r;
    var n = 0, rd = r.body.getReader(), over = function () { var e = new Error('this file is over ' + Math.round(max / 1e6) + ' MB once unpacked, so it is not read here'); e.tooBig = true; return e; };
    var body = new ReadableStream({
      pull: function (c) {
        return rd.read().then(function (x) {
          if (x.done) { c.close(); return; }
          n += x.value.length;
          if (n > max) { var e = over(); try { rd.cancel(e).catch(function () {}); } catch (q) {} c.error(e); return; }
          c.enqueue(x.value);
        }, function (e) { c.error(e); });
      },
      cancel: function (why) { return rd.cancel(why); }
    });
    var out = new Response(body, {status: r.status, statusText: r.statusText, headers: r.headers});
    try { Object.defineProperty(out, 'url', {value: r.url}); Object.defineProperty(out, 'redirected', {value: r.redirected}); Object.defineProperty(out, 'type', {value: r.type}); } catch (e) {}
    return out;
  }
  function wanted(u) { try { return PATH.test(new URL(String(u), G.location ? G.location.href : 'https://ordinals.com/').pathname); } catch (e) { return false; } }

  // how big a picture says it is ({w, h, type}), from the start of its file; null when it can't be told
  function dims(b) {
    if (!b || b.length < 12) return null;
    var u16 = function (o) { return b[o] << 8 | b[o + 1]; }, u16l = function (o) { return b[o] | b[o + 1] << 8; }, u24l = function (o) { return b[o] | b[o + 1] << 8 | b[o + 2] << 16; };
    var u32 = function (o) { return (b[o] * 16777216) + (b[o + 1] << 16 | b[o + 2] << 8 | b[o + 3]); }, i32l = function (o) { return b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24; };
    var at = function (o, s) { for (var i = 0; i < s.length; i++) if (b[o + i] !== s.charCodeAt(i)) return false; return true; };
    if (b[0] === 0x89 && at(1, 'PNG') && b.length >= 24) return {w: u32(16), h: u32(20), type: 'png'};
    if (at(0, 'GIF8')) return {w: u16l(6), h: u16l(8), type: 'gif'};
    if (b[0] === 0xff && b[1] === 0xd8) {   // JPEG: the frame's size, in its start-of-frame marker
      for (var p = 2; p + 9 < b.length;) {
        if (b[p] !== 0xff) { p++; continue; }
        var m = b[p + 1]; if (m === 0xff) { p++; continue; }
        if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { p += 2; continue; }
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return {w: u16(p + 7), h: u16(p + 5), type: 'jpeg'};
        p += 2 + u16(p + 2);
      }
      return null;
    }
    if (at(0, 'RIFF') && at(8, 'WEBP') && b.length >= 30) {
      if (at(12, 'VP8 ')) return {w: u16l(26) & 0x3fff, h: u16l(28) & 0x3fff, type: 'webp'};
      if (at(12, 'VP8L')) return {w: 1 + ((b[22] & 0x3f) << 8 | b[21]), h: 1 + ((b[24] & 0xf) << 10 | b[23] << 2 | (b[22] & 0xc0) >> 6), type: 'webp'};
      if (at(12, 'VP8X')) return {w: 1 + u24l(24), h: 1 + u24l(27), type: 'webp'};
      return null;
    }
    if (b[0] === 0x42 && b[1] === 0x4d && b.length >= 26) return {w: Math.abs(i32l(18)), h: Math.abs(i32l(22)), type: 'bmp'};
    if (b[0] === 0 && b[1] === 0 && b[2] === 1 && b[3] === 0) {   // ICO: each picture in it, the biggest counts (one stored as a PNG says its own size)
      var n = u16l(4), big = null; if (!(n > 0) || n > 256 || 6 + 16 * n > b.length) return null;
      for (var k = 0; k < n; k++) {
        var e = 6 + 16 * k, w = b[e] || 256, h = b[e + 1] || 256, off = i32l(e + 12);
        if (off >= 0 && off + 24 <= b.length && b[off] === 0x89 && b[off + 1] === 0x50) { w = u32(off + 16); h = u32(off + 20); }
        if (!big || w * h > big.w * big.h) big = {w: w, h: h, type: 'ico'};
      }
      return big;
    }
    if (at(4, 'ftyp')) {   // AVIF or HEIC: the 'ispe' box near the start says the picture's size (the biggest one there counts)
      var top = Math.min(b.length - 20, 262144), bestP = null;
      for (var q = 8; q < top; q++) if (b[q] === 0x69 && at(q, 'ispe')) { var W = u32(q + 8), H = u32(q + 12); if (!bestP || W * H > bestP.w * bestP.h) bestP = {w: W, h: H, type: 'avif'}; }
      return bestP;
    }
    return null;
  }
  // a picture too big to open here (its file says more than PIX_MAX dots)
  function bigPic(b) { var d = dims(b); return !!d && d.w * d.h > PIX_MAX; }

  var C = {MAX: MAX, PIX_MAX: PIX_MAX, cap: cap, wanted: wanted, dims: dims, bigPic: bigPic};
  if (typeof module !== 'undefined' && module.exports) { module.exports = C; return; }
  if (G.fetch && !G.fetch.__capped) {   // every read of an inscription's file in this page, counted as it is unpacked
    var raw = G.fetch;
    var f = function (input) { var u = input && typeof input === 'object' && 'url' in input ? input.url : String(input); var p = raw.apply(G, arguments); return wanted(u || '') ? p.then(function (r) { return cap(r, MAX); }) : p; };
    f.__capped = true; G.fetch = f;
  }
  G.ContentCap = C;
})(typeof self !== 'undefined' ? self : this);
