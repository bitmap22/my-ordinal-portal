/* Ord Portal charts, by bitmap22. Always free.
   Each chart is drawn once, on GitHub, as a picture (SVG) written straight into the page: it shows at once, with nothing to
   load and no code to run, and search engines and AI agents that read pages see it too (each part has its own words).
   Every size is honest: a wedge or a box is sized by its area, bars start at nought, one scale per chart.
   © 2026 bitmap22. All rights reserved. */
'use strict';

const C = {
  orange: '#f7931a', cyan: '#00d4ff', green: '#3ddc84', violet: '#9e6cf2', pink: '#e93d82', amber: '#ffc53d',
  teal: '#12a594', red: '#e5484d', blue: '#3e8bff', lime: '#b5e550', grey: '#7a7a7a', dark: '#2a2a2a'
};
// the order colours are given out in, so a kind keeps its colour wherever it is shown
const ORDER = ['orange', 'cyan', 'green', 'violet', 'pink', 'amber', 'teal', 'blue', 'lime', 'red'];

const esc = s => String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n0 = n => Number(n).toLocaleString('en-GB');
const r1 = n => Math.round(n * 10) / 10;
const fx = n => (Math.round(n * 10) / 10).toString();   // (coordinates, kept short)
const short = n => n >= 1e9 ? r1(n / 1e9) + 'B' : n >= 1e6 ? r1(n / 1e6) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : n >= 1e3 ? r1(n / 1e3) + 'k' : String(Math.round(n * 10) / 10);
let seq = 0;
const uid = p => p + (++seq).toString(36);

// lighter and darker shades of a colour, for the gradients
function shade(hex, f) {
  const v = parseInt(hex.slice(1), 16), c = [v >> 16, (v >> 8) & 255, v & 255];
  const o = c.map(x => Math.round(f >= 0 ? x + (255 - x) * f : x * (1 + f)));
  return '#' + o.map(x => x.toString(16).padStart(2, '0')).join('');
}
// the shared look of each chart: a soft shadow under marks, a glow for the one that matters, and a gradient per colour
function defs(id, colours) {
  let g = `<filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#000" flood-opacity=".65"/></filter>`;
  g += `<filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  for (const c of colours) {
    const h = C[c] || c, k = c.replace('#', '');
    g += `<linearGradient id="${id}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(h, .28)}"/><stop offset="1" stop-color="${shade(h, -.28)}"/></linearGradient>`;
  }
  return `<defs>${g}</defs>`;
}
const fill = (id, c) => `url(#${id}${c.replace('#', '')})`;
const svg = (id, w, h, label, body) => `<svg class="pdc" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}t"><title id="${id}t">${esc(label)}</title>${body}</svg>`;
const T = (x, y, s, o = {}) => `<text x="${fx(x)}" y="${fx(y)}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.c ? ` class="${o.c}"` : ''}${o.s ? ` font-size="${o.s}"` : ''}${o.f ? ` fill="${o.f}"` : ''}${o.full != null && o.full !== s ? ` data-i18n-full="${esc(o.full)}" data-i18n-max="${o.max}"` : ''}>${esc(s)}</text>`;   // (18 Dec 2026: words cut short to fit keep their whole English, so a language picked can fit its own words)

/* A rose (Florence Nightingale's kind): one wedge per slice of a cycle, each wedge's AREA showing its number (so its radius
   grows with the square root). The wedges start at the edge of the middle circle (where the total is written), so no wedge is
   hidden under it, and the area outside that circle is what shows the number. values: numbers; labels: a name per wedge;
   tip(i): the words for wedge i. */
function rose({values, labels, tip, label, centre, centreSub, mark = 'max', colour = 'orange', hot = 'cyan', every = 6}) {
  const id = uid('r'), W = 360, H = 360, cx = 180, cy = 182, R = 136, n = values.length, mx = Math.max(1, ...values);
  const hi = mark === 'max' ? values.indexOf(Math.max(...values)) : mark;
  let b = defs(id, [colour, hot]);
  b += `<radialGradient id="${id}bg"><stop offset="0" stop-color="#1b1408"/><stop offset="1" stop-color="#050505"/></radialGradient>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${R + 6}" fill="url(#${id}bg)" stroke="#3a2a12"/>`;
  const R0 = 29, rad = f => Math.sqrt(R0 * R0 + (R * R - R0 * R0) * f);
  for (const f of [.25, .5, .75]) b += `<circle cx="${cx}" cy="${cy}" r="${fx(rad(f))}" fill="none" stroke="#3b3b3b" stroke-dasharray="2 3"/>`;
  for (let i = 0; i < n; i += every) {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    b += `<line x1="${cx}" y1="${cy}" x2="${fx(cx + (R + 6) * Math.cos(a))}" y2="${fx(cy + (R + 6) * Math.sin(a))}" stroke="#333"/>`;
    b += T(cx + (R + 17) * Math.cos(a), cy + (R + 17) * Math.sin(a) + 4, labels[i], {a: 'middle', c: 'ax'});
  }
  b += `<g filter="url(#${id}s)">`;
  values.forEach((v, i) => {
    const r = rad(v / mx), a0 = (i / n) * 2 * Math.PI - Math.PI / 2 + .012, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2 - .012;
    if (!v) return;
    const P = (rr, a) => `${fx(cx + rr * Math.cos(a))},${fx(cy + rr * Math.sin(a))}`;
    const p = `M${P(R0, a0)}L${P(r, a0)}A${fx(r)},${fx(r)} 0 0 1 ${P(r, a1)}L${P(R0, a1)}A${R0},${R0} 0 0 0 ${P(R0, a0)}Z`;
    b += `<path d="${p}" fill="${fill(id, i === hi ? hot : colour)}" stroke="#0a0a0a" stroke-width=".8"${i === hi ? ` filter="url(#${id}g)"` : ''}><title>${esc(tip(i))}</title></path>`;
  });
  b += '</g>';
  b += `<circle cx="${cx}" cy="${cy}" r="${R0 - 1.5}" fill="#070707" stroke="#4a3514"/>`;
  b += T(cx, cy + 2, centre, {a: 'middle', c: 'big', s: String(centre).length > 6 ? '12' : '15'}) + T(cx, cy + 15, centreSub, {a: 'middle', c: 'ax'});
  return svg(id, W, H, label, b);
}

// Squarified boxes (Bruls, Huizing and van Wijk): boxes as near square as they can be, each sized by its area.
function squarify(items, x, y, w, h) {
  const out = [], total = items.reduce((s, it) => s + it.value, 0);
  if (!total) return out;
  const scale = (w * h) / total;
  let rest = items.map(it => Object.assign({}, it, {area: it.value * scale}));
  const worst = (row, side) => { const s = row.reduce((a, r) => a + r.area, 0), mx = Math.max(...row.map(r => r.area)), mn = Math.min(...row.map(r => r.area)); return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn)); };
  while (rest.length) {
    const side = Math.min(w, h);
    let row = [rest[0]], i = 1;
    while (i < rest.length && worst(row.concat(rest[i]), side) <= worst(row, side)) { row.push(rest[i]); i++; }
    const s = row.reduce((a, r) => a + r.area, 0);
    if (w >= h) { const cw = s / h; let yy = y; for (const r of row) { const rh = r.area / cw; out.push(Object.assign(r, {x, y: yy, w: cw, h: rh})); yy += rh; } x += cw; w -= cw; }
    else { const rh = s / w; let xx = x; for (const r of row) { const rw = r.area / rh; out.push(Object.assign(r, {x: xx, y, w: rw, h: rh})); xx += rw; } y += rh; h -= rh; }
    rest = rest.slice(i);
  }
  return out;
}
/* Boxes: each item's box sized by its share of the whole. items: [{name, value, colour, tip}] (biggest first is best).
   (13 Dec 2026) A box too small to carry its name (it shows its % alone, or nothing) is named in a key under the boxes, with its
   colour, amount and %, so a phone, which can't show the box's own words, still says what every box is. */
function boxes({items, label, unit = '', W = 360, H = 250, fmt = n0}) {
  const id = uid('b'), total = items.reduce((s, it) => s + it.value, 0);
  const cols = [...new Set(items.map(i => i.colour))], small = [];
  let b = defs(id, cols) + `<g filter="url(#${id}s)">`;
  for (const r of squarify(items.filter(i => i.value > 0), 2, 2, W - 4, H - 4)) {
    const pc = total ? (r.value / total) * 100 : 0, g = 2;
    const rx = r.x + g / 2, ry = r.y + g / 2, rw = Math.max(0, r.w - g), rh = Math.max(0, r.h - g);
    b += `<g><rect x="${fx(rx)}" y="${fx(ry)}" width="${fx(rw)}" height="${fx(rh)}" rx="5" fill="${fill(id, r.colour)}" stroke="rgba(255,255,255,.18)"><title>${esc(r.tip || `${r.name}: ${fmt(r.value)}${unit} (${pc < 1 ? pc.toFixed(2) : pc.toFixed(1)}%)`)}</title></rect>`;
    const dark = ['#3ddc84', '#ffc53d', '#b5e550', '#00d4ff', '#f7931a'].includes(C[r.colour] || r.colour) ? 'ink' : 'lite';
    // (words are made to fit their box: smaller, or cut short with "…"; the box's own words always say it in full)
    const fit = (str, size) => { const m = Math.floor((rw - 10) / (size * .6)); return str.length <= m ? str : m > 3 ? str.slice(0, m - 1) + '…' : ''; };
    const big = Math.min(15, Math.max(11, Math.sqrt(rw * rh) / 9)), name = fit(r.name, big) ? r.name : r.name;
    const line2 = `${fmt(r.value)}${unit} · ${pc < 1 ? pc.toFixed(1) : Math.round(pc)}%`, pcOnly = `${pc < 1 ? pc.toFixed(1) : Math.round(pc)}%`;
    if (rw > 50 && rh > 34) {
      let fs = big; while (fs > 10.5 && fit(r.name, fs) !== r.name) fs -= .5;
      const fs2 = Math.max(10, fs - 2.5);
      b += T(rx + 6, ry + fs + 5, fit(r.name, fs), {c: 'tb ' + dark, s: fx(fs), full: r.name, max: Math.floor((rw - 10) / (fs * .6))});
      b += T(rx + 6, ry + fs + fs2 + 9, fit(line2, fs2) === line2 ? line2 : fit(pcOnly, fs2), {c: 'ts ' + dark, s: fx(fs2)});
    } else { if (rw > 26 && rh > 16 && fit(pcOnly, 10)) b += T(rx + 4, ry + 13, pcOnly, {c: 'ts ' + dark, s: '10'}); small.push({r, line2}); }
    b += '</g>';
  }
  b += '</g>';
  if (!small.length) return svg(id, W, H, label, b);
  // the key: one line per box too small for its name, in the boxes' own order (biggest first), never cut short in its own words
  const m = Math.floor((W - 26) / 6.6), row = 17;
  small.forEach(({r, line2}, i) => {
    const y = H + 8 + i * row, full = `${r.name} · ${line2}`, shown = full.length <= m ? full : full.slice(0, m - 1) + '…';
    b += `<g><title>${esc(r.tip || full)}</title><rect x="4" y="${fx(y)}" width="11" height="11" rx="3" fill="${fill(id, r.colour)}" stroke="rgba(255,255,255,.18)"/>${T(21, y + 9.5, shown, {full, max: m})}</g>`;
  });
  return svg(id, W, H + 8 + small.length * row, label, b);
}

/* A landscape (Luigi Perozzo's kind, 1880): one ridge per day, the newest in front, each ridge's height the number that hour.
   rows: [{name, values}] oldest first; cols: labels along the front. One honest scale for every ridge. */
function ridges({rows, cols, label, tip, unit = '', W = 360}) {
  const id = uid('l'), n = rows.length, m = cols.length, mx = Math.max(1, ...rows.flatMap(r => r.values));
  const left = 46, w = W - left - 14 - (n - 1) * 6, dx = 6, dy = Math.min(17, 160 / Math.max(1, n - 1)), peak = 130;
  // (only as tall as the highest ridge needs: no empty sky above it)
  const need = Math.max((n - 1) * dy + 8, ...rows.map((r, j) => (n - 1 - j) * dy + peak * Math.max(0, ...r.values) / mx));
  const H = 26 + need + 30, base = H - 30;
  let names = '';
  const every = dy < 14 ? 2 : 1;   // (day names on every other ridge when they would touch)
  let b = defs(id, ['orange', 'cyan']);
  b += `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1408"/><stop offset="1" stop-color="#060606"/></linearGradient>`;
  let top = null;
  rows.forEach((r, j) => {
    const depth = n - 1 - j, ox = left + depth * dx, oy = base - depth * dy, front = j === n - 1;
    const pts = r.values.map((v, i) => [ox + (i / (m - 1)) * w, oy - (v / mx) * peak]);
    const col = front ? C.orange : shade(C.cyan, -0.55 + 0.45 * (j / Math.max(1, n - 1)));
    b += `<path d="M${fx(ox)},${fx(oy)}L${pts.map(p => fx(p[0]) + ',' + fx(p[1])).join('L')}L${fx(ox + w)},${fx(oy)}Z" fill="url(#${id}f)" fill-opacity=".96"/>`;
    b += `<polyline points="${pts.map(p => fx(p[0]) + ',' + fx(p[1])).join(' ')}" fill="none" stroke="${col}" stroke-width="${front ? 2.2 : 1.3}" stroke-linejoin="round"${front ? ` filter="url(#${id}g)"` : ''}><title>${esc(tip ? tip(j) : r.name)}</title></polyline>`;
    b += `<line x1="${fx(ox)}" y1="${fx(oy)}" x2="${fx(ox + w)}" y2="${fx(oy)}" stroke="#2c2c2c"/>`;
    if (front || (n - 1 - j) % every === 0) names += T(ox - 5, oy + 3.5, r.name, {a: 'end', c: front ? 'ax hi' : 'ax', s: '10.5'});
    r.values.forEach((v, i) => { if (v === mx && !top) top = {x: pts[i][0], y: pts[i][1], text: `${r.name} ${cols[i]} · ${n0(v)}${unit}`}; });
  });
  b += names;   // (the day names last, so no ridge covers them)
  if (top) { const right = top.x > W * .5; b += `<circle cx="${fx(top.x)}" cy="${fx(top.y)}" r="3.2" fill="${C.cyan}" filter="url(#${id}g)"/>` + T(right ? top.x - 6 : top.x + 6, Math.max(top.y - 6, 12), top.text, {a: right ? 'end' : 'start', c: 'tb lite', s: '11'}); }
  const ox = left;
  [0, Math.floor(m / 4), Math.floor(m / 2), Math.floor((3 * m) / 4), m - 1].forEach(i => { b += T(ox + (i / (m - 1)) * w, base + 15, cols[i], {a: 'middle', c: 'ax'}); });
  return svg(id, W, H, label, b);
}

// the gridlines and axis words shared by the bar and line charts
function grid(id, x0, y0, w, h, mx, fmt, whole) {
  let b = '';
  const step = whole ? Math.max(1, niceStep(mx / 4)) : niceStep(mx / 4);
  for (let v = 0; v <= mx + 1e-9; v += step) { const y = y0 + h - (v / mx) * h; b += `<line x1="${x0}" y1="${fx(y)}" x2="${x0 + w}" y2="${fx(y)}" stroke="${v ? '#222' : '#444'}"/>` + T(x0 - 4, y + 3.5, fmt(v), {a: 'end', c: 'ax', s: '10'}); }
  return b;
}
function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(x || 1))), f = x / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
const niceMax = (mx, whole) => { const s = whole ? Math.max(1, niceStep(mx / 4)) : niceStep(mx / 4); return Math.max(s, Math.ceil(mx / s) * s); };
const allWhole = a => a.every(v => v === null || v === undefined || Number.isInteger(v));

/* Columns: one bar per label (days, most often). hi: the bar that matters (lit). avg: a dashed line at the average. */
function columns({labels, values, label, tip, hi = values.length - 1, colour = 'cyan', hot = 'orange', avg = true, W = 360, H = 210, fmt = short, links}) {
  const whole = allWhole(values), id = uid('c'), x0 = 40, y0 = 10, w = W - x0 - 6, h = H - y0 - 30, mx = niceMax(Math.max(1, ...values), whole), n = values.length;
  const bw = Math.min(26, (w / n) * .72), gap = w / n;
  let b = defs(id, [colour, hot]) + grid(id, x0, y0, w, h, mx, fmt, whole) + `<g filter="url(#${id}s)">`;
  values.forEach((v, i) => {
    const bh = (v / mx) * h, x = x0 + gap * i + (gap - bw) / 2, y = y0 + h - bh;
    const bar = `<path d="M${fx(x)},${fx(y0 + h)}V${fx(y + Math.min(3, bh))}Q${fx(x)},${fx(y)} ${fx(x + Math.min(3, bw / 2))},${fx(y)}H${fx(x + bw - Math.min(3, bw / 2))}Q${fx(x + bw)},${fx(y)} ${fx(x + bw)},${fx(y + Math.min(3, bh))}V${fx(y0 + h)}Z" fill="${fill(id, i === hi ? hot : colour)}"${i === hi ? ` filter="url(#${id}g)"` : ''}><title>${esc(tip(i))}</title></path>`;
    b += links && links[i] ? `<a href="${esc(links[i])}">${bar}</a>` : bar;
  });
  b += '</g>';
  if (avg && n > 2) { const a = values.reduce((s, v) => s + v, 0) / n, y = y0 + h - (a / mx) * h; b += `<line x1="${x0}" y1="${fx(y)}" x2="${x0 + w}" y2="${fx(y)}" stroke="${C.amber}" stroke-dasharray="4 3" stroke-opacity=".8"><title>Average: ${esc(n0(Math.round(a)))}</title></line>`; }
  const every = Math.ceil(n / 6);
  labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) { if (i !== n - 1 && n - 1 - i < every) return; b += T(x0 + gap * i + gap / 2, H - 12, l, {a: 'middle', c: i === hi ? 'ax hi' : 'ax'}); } });
  return svg(id, W, H, label, b);
}

/* Stacked columns: series stacked in each column. series: [{name, colour, values}]. */
function stacked({labels, series, label, W = 360, H = 220, fmt = short, links}) {
  const id = uid('k'), x0 = 40, y0 = 10, w = W - x0 - 6, h = H - y0 - 30, n = labels.length;
  const tot = labels.map((_, i) => series.reduce((s, se) => s + (se.values[i] || 0), 0)), whole = allWhole(tot), mx = niceMax(Math.max(1, ...tot), whole);
  const bw = Math.min(26, (w / n) * .72), gap = w / n;
  let b = defs(id, series.map(s => s.colour)) + grid(id, x0, y0, w, h, mx, fmt, whole) + `<g filter="url(#${id}s)">`;
  labels.forEach((l, i) => {
    let y = y0 + h; const x = x0 + gap * i + (gap - bw) / 2;
    let g = '';
    series.forEach(se => {
      const v = se.values[i] || 0; if (!v) return;
      const bh = (v / mx) * h; y -= bh;
      g += `<rect x="${fx(x)}" y="${fx(y)}" width="${fx(bw)}" height="${fx(Math.max(.6, bh - .6))}" rx="1.5" fill="${fill(id, se.colour)}"><title>${esc(`${l}: ${se.name} ${n0(v)} (of ${n0(tot[i])})`)}</title></rect>`;
    });
    b += links && links[i] ? `<a href="${esc(links[i])}">${g}</a>` : g;
  });
  b += '</g>';
  const every = Math.ceil(n / 6);
  labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) { if (i !== n - 1 && n - 1 - i < every) return; b += T(x0 + gap * i + gap / 2, H - 12, l, {a: 'middle', c: 'ax'}); } });
  return svg(id, W, H, label, b);
}

/* Lines: one line per series over the same labels. series: [{name, colour, values (null: no value)}]. */
function lines({labels, series, label, W = 360, H = 220, fmt = short, unit = ''}) {
  const id = uid('n'), x0 = 40, y0 = 12, w = W - x0 - 10, h = H - y0 - 30, n = labels.length;
  const mx = niceMax(Math.max(1, ...series.flatMap(s => s.values.filter(v => v !== null && v !== undefined))));
  let b = defs(id, []) + grid(id, x0, y0, w, h, mx, fmt);
  const X = i => x0 + (n === 1 ? w / 2 : (i / (n - 1)) * w), Y = v => y0 + h - (v / mx) * h;
  for (const s of series) {
    const col = C[s.colour] || s.colour;
    let d = '', on = false;
    s.values.forEach((v, i) => { if (v === null || v === undefined) { on = false; return; } d += (on ? 'L' : 'M') + fx(X(i)) + ',' + fx(Y(v)); on = true; });
    b += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" filter="url(#${id}s)"><title>${esc(s.name)}</title></path>`;
    s.values.forEach((v, i) => { if (v !== null && v !== undefined) b += `<circle cx="${fx(X(i))}" cy="${fx(Y(v))}" r="${i === n - 1 ? 3.4 : 2}" fill="${col}" stroke="#050505" stroke-width="1"><title>${esc(`${s.name}, ${labels[i]}: ${n0(v)}${unit}`)}</title></circle>`; });
  }
  const every = Math.ceil(n / 6);
  labels.forEach((l, i) => { if (i % every === 0 || i === n - 1) { if (i !== n - 1 && n - 1 - i < every) return; b += T(X(i), H - 12, l, {a: 'middle', c: 'ax'}); } });
  return svg(id, W, H, label, b);
}

/* A strip: one row per thing (a site), coloured by its state over time. runs: per row [{from, to, state, tip}] (0..1 of the
   width). states: {state: colour}. */
function strip({rows, label, states, W = 360, rowH = 22, ticks = []}) {
  const id = uid('s'), left = 112, w = W - left - 6, H = rows.length * (rowH + 5) + 22;
  let b = defs(id, Object.values(states));
  rows.forEach((r, j) => {
    const y = 4 + j * (rowH + 5);
    b += T(left - 6, y + rowH / 2 + 4, r.name, {a: 'end', c: 'ax', s: '10.5'});
    b += `<rect x="${left}" y="${y}" width="${w}" height="${rowH}" rx="4" fill="#111"/>`;
    b += `<g filter="url(#${id}s)">`;
    for (const u of r.runs) b += `<rect x="${fx(left + u.from * w)}" y="${y}" width="${fx(Math.max(1.2, (u.to - u.from) * w - .4))}" height="${rowH}" rx="${(u.to - u.from) * w > 6 ? 3 : 0}" fill="${fill(id, states[u.state])}"><title>${esc(u.tip)}</title></rect>`;
    b += '</g>';
  });
  const y = 4 + rows.length * (rowH + 5) + 10;
  for (const t of ticks) b += `<line x1="${fx(left + t.at * w)}" y1="2" x2="${fx(left + t.at * w)}" y2="${y - 8}" stroke="rgba(255,255,255,.12)"/>` + T(left + t.at * w, y + 2, t.text, {a: 'middle', c: 'ax', s: '10'});
  return svg(id, W, H + 4, label, b);
}

/* Paired bars: for each kind, two bars side by side (for example its share of the space and its share of the fees). */
function pairs({items, label, aName, bName, aColour = 'cyan', bColour = 'orange', W = 360, fmt = v => (v < 1 ? v.toFixed(1) : Math.round(v)) + '%'}) {
  const id = uid('p'), left = 104, w = W - left - 40, rowH = 26, H = items.length * rowH + 30;
  const mx = Math.max(1, ...items.flatMap(i => [i.a, i.b]));
  let b = defs(id, [aColour, bColour]);
  b += `<rect x="${left}" y="3" width="9" height="9" rx="2" fill="${fill(id, aColour)}"/>` + T(left + 13, 11.5, aName, {c: 'ax', s: '10.5'});
  b += `<rect x="${left + 120}" y="3" width="9" height="9" rx="2" fill="${fill(id, bColour)}"/>` + T(left + 133, 11.5, bName, {c: 'ax', s: '10.5'});
  b += `<g filter="url(#${id}s)">`;
  items.forEach((it, j) => {
    const y = 22 + j * rowH;
    b += T(left - 6, y + 13, it.name, {a: 'end', c: 'ax', s: '10.5'});
    b += `<rect x="${left}" y="${y + 1}" width="${fx(Math.max(1, (it.a / mx) * w))}" height="9" rx="2" fill="${fill(id, aColour)}"><title>${esc(`${it.name}: ${fmt(it.a)} ${aName.toLowerCase()}`)}</title></rect>`;
    b += `<rect x="${left}" y="${y + 12}" width="${fx(Math.max(1, (it.b / mx) * w))}" height="9" rx="2" fill="${fill(id, bColour)}"><title>${esc(`${it.name}: ${fmt(it.b)} ${bName.toLowerCase()}`)}</title></rect>`;
    b += T(left + Math.max(1, (it.a / mx) * w) + 4, y + 9.5, fmt(it.a), {c: 'ax', s: '10'}) + T(left + Math.max(1, (it.b / mx) * w) + 4, y + 20.5, fmt(it.b), {c: 'ax', s: '10'});
  });
  return svg(id, W, H, label, b + '</g>');
}

/* Cells: one small square per thing (a block), lit in a colour when something was found. cells: [{colour|null, tip, link}] */
function cells({cells: list, label, per = 24, W = 360, size = null}) {
  const id = uid('q'), s = size || (W - 4) / per, rows = Math.ceil(list.length / per), H = rows * s + 4;
  const cols = [...new Set(list.map(c => c.colour).filter(Boolean))];
  let b = defs(id, cols);
  list.forEach((c, i) => {
    const x = 2 + (i % per) * s, y = 2 + Math.floor(i / per) * s;
    const r = `<rect x="${fx(x + 1)}" y="${fx(y + 1)}" width="${fx(s - 2)}" height="${fx(s - 2)}" rx="2.5" fill="${c.colour ? fill(id, c.colour) : '#1a1a1a'}" stroke="${c.colour ? 'rgba(255,255,255,.35)' : '#262626'}"${c.colour ? ` filter="url(#${id}g)"` : ''}><title>${esc(c.tip)}</title></rect>`;
    b += c.link ? `<a href="${esc(c.link)}">${r}</a>` : r;
  });
  return svg(id, W, H, label, b);
}

module.exports = {C, ORDER, esc, n0, short, shade, rose, boxes, ridges, columns, stacked, lines, strip, pairs, cells, squarify};
