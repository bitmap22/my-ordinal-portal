/* Meshopt Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Unpacks the numbers of a 3D model that was squeezed the "meshopt" way: the glTF add-on EXT_meshopt_compression, designed by
   Arseny Kapoulkine and published by the Khronos Group. Many 3D model inscriptions are squeezed this way (glTF-Transform and
   gltfpack write it), for their shapes and for their movements.
   Written for the portal from the published format alone, nothing copied from anyone's code:
     https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Vendor/EXT_meshopt_compression  (Appendix A and B)
   It reads the three kinds of squeezed run the format has:
     - ATTRIBUTES: any run of same-sized things (corners, normals, texture places, movement keys), a byte at a time
     - TRIANGLES: the corner numbers of a list of triangles
     - INDICES: any other run of whole numbers
   and the three "filters" a run of ATTRIBUTES may be stored through: OCTAHEDRAL (directions), QUATERNION (turns) and
   EXPONENTIAL (decimal numbers). The three runs come out exactly, byte for byte. The filters are sums on decimal numbers, which
   the format itself only fixes to within one step of the smallest size the answer can hold.
   It only turns bytes into other bytes: nothing in a model runs. A run that is not exactly as the format says is refused
   (unpack throws), never guessed at.
   The same file is for the portal's pages and its checks. No other packages.
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.MeshoptRead = make();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VERSION = '1.0.0';
  const MODES = {ATTRIBUTES: 1, TRIANGLES: 1, INDICES: 1}, FILTERS = {NONE: 1, OCTAHEDRAL: 1, QUATERNION: 1, EXPONENTIAL: 1};
  const no = why => { throw new Error('this squeezed run cannot be read: ' + why); };

  // may a run be laid out this way at all? (the format's own rules for count, stride, mode and filter) -> null, or why not
  function layout(count, stride, mode, filter) {
    if (!Number.isSafeInteger(count) || !Number.isSafeInteger(stride) || count < 0 || stride < 1) return 'its count and stride must be whole numbers';
    if (MODES[mode] !== 1) return 'its mode is not one the format has';
    if (FILTERS[filter] !== 1) return 'its filter is not one the format has';
    if (mode === 'ATTRIBUTES') {
      if (stride % 4 || stride > 256) return 'a run of attributes has a stride that is a multiple of 4, at most 256';
      if (filter === 'OCTAHEDRAL' && stride !== 4 && stride !== 8) return 'the octahedral filter is for a stride of 4 or 8';
      if (filter === 'QUATERNION' && stride !== 8) return 'the quaternion filter is for a stride of 8';
    } else {
      if (stride !== 2 && stride !== 4) return 'a run of whole numbers has a stride of 2 or 4';
      if (filter !== 'NONE') return 'a run of whole numbers has no filter';
      if (mode === 'TRIANGLES' && count % 3) return 'a run of triangles has its numbers in threes';
    }
    return null;
  }

  // a byte's change, as the format folds it: even numbers go up, odd numbers go down
  const unfold = d => (d & 1) ? ~(d >> 1) : (d >> 1);

  /* ATTRIBUTES. The run is: one byte 0xa0; blocks of elements; then a tail holding one whole element (the one the first
     element is counted from), with zeros in front of it to make the tail at least 32 bytes.
     Inside a block the bytes are stored by their place in the element: all the first bytes, then all the second bytes, and so on.
     Each place has two bits for every 16 elements saying how their changes are stored (all nought; 2 bits each; 4 bits each;
     a byte each), then the changes. In the 2-bit and 4-bit ways a change of all ones means "a whole byte follows". */
  function attributes(out, count, stride, src) {
    const n = src.length, tail = Math.max(stride, 32);
    if (n < 1 + tail) no('it is too short');
    if (src[0] !== 0xa0) no('it does not start as a run of attributes does');
    const end = n - tail, was = src.slice(n - stride, n), most = Math.min(((8192 / stride) | 0) & ~15, 256), d16 = new Uint8Array(16);
    let p = 1, done = 0;
    while (done < count) {
      const here = Math.min(count - done, most), groups = (here + 15) >> 4, marks = (groups + 3) >> 2;
      for (let k = 0; k < stride; k++) {
        if (p + marks > end) no('it stops too soon');
        const m = p; p += marks; let v = was[k];
        for (let g = 0; g < groups; g++) {
          const how = (src[m + (g >> 2)] >> ((g & 3) * 2)) & 3;
          if (how === 0) d16.fill(0);
          else if (how === 1) {
            if (p + 4 > end) no('it stops too soon');
            let q = p + 4;
            for (let i = 0; i < 16; i++) { let d = (src[p + (i >> 2)] >> (6 - (i & 3) * 2)) & 3; if (d === 3) { if (q >= end) no('it stops too soon'); d = src[q++]; } d16[i] = d; }
            p = q;
          } else if (how === 2) {
            if (p + 8 > end) no('it stops too soon');
            let q = p + 8;
            for (let i = 0; i < 16; i++) { let d = (src[p + (i >> 1)] >> (4 - (i & 1) * 4)) & 15; if (d === 15) { if (q >= end) no('it stops too soon'); d = src[q++]; } d16[i] = d; }
            p = q;
          } else {
            if (p + 16 > end) no('it stops too soon');
            for (let i = 0; i < 16; i++) d16[i] = src[p + i];
            p += 16;
          }
          const first = done + g * 16, real = Math.min(16, here - g * 16);   // (a last group is filled out to 16: the extra ones are read and dropped)
          for (let i = 0; i < real; i++) { v = (v + unfold(d16[i])) & 255; out[(first + i) * stride + k] = v; }
        }
        was[k] = v;   // (the next block counts on from this block's last element)
      }
      done += here;
    }
    if (p !== end) no('it has bytes left over');
  }

  // a whole number written 7 bits to a byte, smallest part first, a set top bit meaning "more follows" (at most 5 bytes: 32 bits)
  function number7(src, at, end) {
    let v = 0, p = at;
    for (let i = 0; i < 5; i++) { if (p >= end) no('it stops too soon'); const b = src[p++]; v |= (b & 127) << (7 * i); if (b < 128) break; }
    return [v >>> 0, p];
  }
  const put = (out, i, stride, v) => { const o = i * stride; out[o] = v & 255; out[o + 1] = (v >>> 8) & 255; if (stride === 4) { out[o + 2] = (v >>> 16) & 255; out[o + 3] = (v >>> 24) & 255; } };

  /* TRIANGLES. The run is: one byte 0xe1; one code byte for every triangle; extra bytes for the triangles that need them; and
     a tail of 16 bytes, a small table. The reader keeps: the next new corner number; the last number written out in full; the
     last 16 edges; the last 16 corners. A code says which remembered edge the triangle shares and where its third corner comes
     from (new, remembered, next to the last one, or written out), or that all three corners are given another way. */
  function triangles(out, count, stride, src) {
    const n = src.length, tris = count / 3;
    if (n < 1 + tris + 16) no('it is too short');
    if (src[0] !== 0xe1) no('it does not start as a run of triangles does');
    const table = n - 16, edges = new Uint32Array(32).fill(0xffffffff), corners = new Uint32Array(16).fill(0xffffffff);
    let p = 1 + tris, eo = 0, co = 0, next = 0, last = 0;
    const edge = (a, b) => { edges[eo * 2] = a; edges[eo * 2 + 1] = b; eo = (eo + 1) & 15; }, corner = v => { corners[co] = v; co = (co + 1) & 15; };
    const full = () => { const r = number7(src, p, table), v = r[0]; p = r[1]; last = (last + ((v & 1) ? ~(v >>> 1) : (v >>> 1))) >>> 0; return last; };   // (written out: a change, up or down, from the last one written out)
    for (let t = 0; t < tris; t++) {
      const code = src[1 + t]; let a, b, c;
      if (code < 0xf0) {   // a remembered edge, and a third corner
        const e = ((eo - 1 - (code >> 4)) & 15) * 2, y = code & 15; a = edges[e]; b = edges[e + 1];
        if (y === 0) { c = next++; corner(c); }
        else if (y < 13) c = corners[(co - 1 - y) & 15];
        else if (y < 15) { c = last = (last + (y === 13 ? -1 : 1)) >>> 0; corner(c); }
        else { c = full(); corner(c); }
        edge(c, b); edge(a, c);
      } else if (code < 0xfe) {   // a new first corner; the other two as the table says
        const zw = src[table + (code & 15)], z = zw >> 4, w = zw & 15;
        a = next++; b = z === 0 ? next++ : corners[(co - z) & 15]; c = w === 0 ? next++ : corners[(co - w) & 15];
        corner(a); if (z === 0) corner(b); if (w === 0) corner(c);
        edge(b, a); edge(c, b); edge(a, c);
      } else {   // all three, as one more byte says
        if (p >= table) no('it stops too soon');
        const zw = src[p++], z = zw >> 4, w = zw & 15;
        if (zw === 0) next = 0;
        a = code === 0xfe ? next++ : 0; b = z === 0 ? next++ : z < 15 ? corners[(co - z) & 15] : 0; c = w === 0 ? next++ : w < 15 ? corners[(co - w) & 15] : 0;
        if (code === 0xff) a = full(); if (z === 15) b = full(); if (w === 15) c = full();
        corner(a); if (z === 0 || z === 15) corner(b); if (w === 0 || w === 15) corner(c);
        edge(b, a); edge(c, b); edge(a, c);
      }
      put(out, t * 3, stride, a); put(out, t * 3 + 1, stride, b); put(out, t * 3 + 2, stride, c);
    }
    if (p !== table) no('it has bytes left over');
  }

  /* INDICES. The run is: one byte 0xd1; a number for every index; and a tail of 4 bytes. Each number's lowest bit picks one of
     two running values; the rest is the change to it. */
  function indices(out, count, stride, src) {
    const n = src.length;
    if (n < 1 + count + 4) no('it is too short');
    if (src[0] !== 0xd1) no('it does not start as a run of whole numbers does');
    const end = n - 4, last = [0, 0]; let p = 1;
    for (let i = 0; i < count; i++) {
      const r = number7(src, p, end), v = r[0], k = v & 1; p = r[1];
      last[k] = (last[k] + ((v & 2) ? ~(v >>> 2) : (v >>> 2))) >>> 0;
      put(out, i, stride, last[k]);
    }
    if (p !== end) no('it has bytes left over');
  }

  // ---- the filters: sums done on the unpacked numbers, in the 32-bit decimal numbers the format names
  const f = Math.fround, whole = (v, max) => v !== v ? 0 : Math.max(-max, Math.min(max, v < 0 ? -Math.floor(-v + .5) : Math.floor(v + .5)));   // (to the nearest whole number, a half going away from nought; kept inside what the answer can hold)
  // OCTAHEDRAL: a direction kept as two numbers on a folded-flat octahedron, the third number saying how big "one" is; a fourth
  // number passes through untouched. Out comes the direction's x, y and z.
  function octahedral(out, count, stride) {
    const dv = new DataView(out.buffer, out.byteOffset, out.byteLength), wide = stride === 8, max = wide ? 32767 : 127;
    for (let i = 0; i < count; i++) {
      const o = i * stride, one = f(wide ? dv.getInt16(o + 4, true) : dv.getInt8(o + 2));
      let x = f((wide ? dv.getInt16(o, true) : dv.getInt8(o)) / one), y = f((wide ? dv.getInt16(o + 2, true) : dv.getInt8(o + 1)) / one);
      let z = f(f(1 - Math.abs(x)) - Math.abs(y));
      const t = Math.min(z, 0);   // (the far side of the octahedron is folded back)
      x = f(x - (x < 0 ? t : -t)); y = f(y - (y < 0 ? t : -t));
      const len = f(Math.sqrt(f(f(f(x * x) + f(y * y)) + f(z * z))));
      x = whole(f(f(x / len) * max), max); y = whole(f(f(y / len) * max), max); z = whole(f(f(z / len) * max), max);
      if (wide) { dv.setInt16(o, x, true); dv.setInt16(o + 2, y, true); dv.setInt16(o + 4, z, true); } else { dv.setInt8(o, x); dv.setInt8(o + 1, y); dv.setInt8(o + 2, z); }
    }
  }
  // QUATERNION: a turn kept as its three smaller numbers; the fourth number says how big "one" is and, in its lowest two
  // bits, which of the four was left out (always the biggest, always positive). Out come all four.
  function quaternion(out, count) {
    const dv = new DataView(out.buffer, out.byteOffset, out.byteLength), range = f(1 / Math.sqrt(2));
    for (let i = 0; i < count; i++) {
      const o = i * 8, last = dv.getInt16(o + 6, true), one = f(last | 3), big = last & 3;
      const x = f(f(dv.getInt16(o, true) / one) * range), y = f(f(dv.getInt16(o + 2, true) / one) * range), z = f(f(dv.getInt16(o + 4, true) / one) * range);
      const w = f(Math.sqrt(Math.max(0, f(f(f(1 - f(x * x)) - f(y * y)) - f(z * z)))));
      dv.setInt16(o + ((big + 1) & 3) * 2, whole(f(x * 32767), 32767), true);
      dv.setInt16(o + ((big + 2) & 3) * 2, whole(f(y * 32767), 32767), true);
      dv.setInt16(o + ((big + 3) & 3) * 2, whole(f(z * 32767), 32767), true);
      dv.setInt16(o + big * 2, whole(f(w * 32767), 32767), true);
    }
  }
  // EXPONENTIAL: a decimal number kept as a whole number (its low 24 bits) times two to a power (its top 8 bits)
  function exponential(out, count, stride) {
    const dv = new DataView(out.buffer, out.byteOffset, out.byteLength);
    for (let o = 0, e = count * stride; o < e; o += 4) { const v = dv.getInt32(o, true); dv.setFloat32(o, Math.pow(2, v >> 24) * ((v << 8) >> 8), true); }
  }

  // one squeezed run, unpacked: count elements of stride bytes each, from the bytes in source. mode: 'ATTRIBUTES', 'TRIANGLES' or
  // 'INDICES'; filter: 'NONE' (or left out), 'OCTAHEDRAL', 'QUATERNION' or 'EXPONENTIAL'. Gives a new Uint8Array of
  // count x stride bytes, or throws when the run is not as the format says.
  function unpack(count, stride, source, mode, filter) {
    const fl = filter == null ? 'NONE' : filter, why = layout(count, stride, mode, fl);
    if (why) no(why);
    if (!(source instanceof Uint8Array)) no('its bytes were not given');
    if (count * stride > 0x7fffffff) no('it is too big');
    const out = new Uint8Array(count * stride);
    if (mode === 'ATTRIBUTES') attributes(out, count, stride, source); else if (mode === 'TRIANGLES') triangles(out, count, stride, source); else indices(out, count, stride, source);
    if (fl === 'OCTAHEDRAL') octahedral(out, count, stride); else if (fl === 'QUATERNION') quaternion(out, count); else if (fl === 'EXPONENTIAL') exponential(out, count, stride);
    return out;
  }

  return {VERSION, unpack, layout};
});
