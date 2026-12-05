// TEMPORARY, read-only: the 3D model inscriptions in block 978,903, read from the block's own bytes: what each file is, and what it
// needs to be drawn. Removed afterwards.
const zlib = require('zlib');
const A = 'https://mempool.space/api';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(u, as) { for (let k = 0; k < 5; k++) { try { const r = await fetch(u, {headers: {'user-agent': 'ordportal-look'}}); if (r.status === 404) return null; if (r.ok) return as === 'bytes' ? new Uint8Array(await r.arrayBuffer()) : (await r.text()).trim(); } catch (e) {} await sleep(1500 * (k + 1)); } return undefined; }
const QV = require('../../agent-blockhall-mcp/server/vault.js');
function ops(b) { const o = []; let p = 0; while (p < b.length) { const c = b[p++]; let l = -1; if (c >= 1 && c <= 75) l = c; else if (c === 76) { l = b[p++]; } else if (c === 77) { l = b[p] | b[p + 1] << 8; p += 2; } else if (c === 78) { l = (b[p] | b[p + 1] << 8 | b[p + 2] << 16 | b[p + 3] << 24) >>> 0; p += 4; } if (l >= 0) { if (p + l > b.length) return null; o.push([c, b.subarray(p, p + l)]); p += l; } else o.push([c, null]); } return o; }
function glbInfo(u) {
  const dv = new DataView(u.buffer, u.byteOffset, u.byteLength), out = {};
  if (u.length < 20 || dv.getUint32(0, true) !== 0x46546c67) return {notGlb: Buffer.from(u.subarray(0, 24)).toString('hex')};
  out.version = dv.getUint32(4, true); out.headerLength = dv.getUint32(8, true); out.fileLength = u.length; out.chunks = [];
  let p = 12, j = null; while (p + 8 <= u.length) { const L = dv.getUint32(p, true), T = dv.getUint32(p + 4, true); out.chunks.push((T === 0x4e4f534a ? 'JSON' : T === 0x004e4942 ? 'BIN' : '0x' + T.toString(16)) + ':' + L); if (T === 0x4e4f534a && !j) { try { j = JSON.parse(Buffer.from(u.subarray(p + 8, p + 8 + L)).toString('utf8')); } catch (e) { out.jsonError = e.message; } } p += 8 + L; }
  out.endsExactly = p === u.length;
  if (j) { out.generator = j.asset && j.asset.generator; out.gltfVersion = j.asset && j.asset.version; out.extensionsUsed = j.extensionsUsed || []; out.extensionsRequired = j.extensionsRequired || [];
    out.meshes = (j.meshes || []).length; let prims = 0, modes = {}, draco = 0, attrs = {}; for (const m of j.meshes || []) for (const q of m.primitives || []) { prims++; modes[q.mode == null ? 4 : q.mode] = (modes[q.mode == null ? 4 : q.mode] || 0) + 1; if (q.extensions && q.extensions.KHR_draco_mesh_compression) draco++; for (const a in q.attributes || {}) attrs[a] = 1; if (q.extensions) for (const e in q.extensions) attrs['ext:' + e] = 1; }
    out.primitives = prims; out.modes = modes; out.dracoPrims = draco; out.attributes = Object.keys(attrs);
    out.accessors = (j.accessors || []).length; out.maxCount = Math.max(0, ...(j.accessors || []).map(a => a.count || 0)); out.sparse = (j.accessors || []).filter(a => a.sparse).length;
    out.componentTypes = [...new Set((j.accessors || []).map(a => a.componentType + (a.normalized ? 'n' : '')))];
    out.bufferViewExt = [...new Set((j.bufferViews || []).flatMap(v => v.extensions ? Object.keys(v.extensions) : []))];
    out.buffers = (j.buffers || []).map(b => (b.uri == null ? 'inside' : String(b.uri).slice(0, 30)) + ':' + b.byteLength);
    out.images = (j.images || []).map(i => (i.mimeType || '?') + (i.uri ? ' uri:' + String(i.uri).slice(0, 40) : ' view:' + i.bufferView));
    out.textures = (j.textures || []).length; out.textureExt = [...new Set((j.textures || []).flatMap(t => t.extensions ? Object.keys(t.extensions) : []))];
    out.materials = (j.materials || []).length; out.materialExt = [...new Set((j.materials || []).flatMap(m => m.extensions ? Object.keys(m.extensions) : []))];
    out.nodes = (j.nodes || []).length; out.scenes = (j.scenes || []).length; out.scene = j.scene; out.skins = (j.skins || []).length; out.animations = (j.animations || []).length; out.cameras = (j.cameras || []).length;
    out.rootExt = j.extensions ? Object.keys(j.extensions) : []; out.jsonBytes = JSON.stringify(j).length; }
  return out;
}
(async () => {
  const h = 978903, hash = await get(A + '/block-height/' + h), X = await get(A + '/block/' + hash + '/raw', 'bytes');
  let p = 80; const f = X[p++]; let ntx = f; if (f >= 253) { const n = f === 253 ? 2 : 4; ntx = 0; for (let i = 0; i < n; i++) ntx += X[p++] * 2 ** (8 * i); }
  let n = 0; const summary = {};
  for (let t = 0; t < ntx; t++) {
    const T = QV.readTx(X, p); p = T.end;
    for (let i = 0; i < T.ins.length; i++) { const x = T.ins[i]; if (!x.w || x.w.length < 2) continue;
      const last = x.w[x.w.length - 1], ll = last[1] - last[0]; if (!(ll >= 33 && (ll - 33) % 32 === 0 && (X[last[0]] & 0xfe) === 0xc0)) continue;
      const scr = x.w[x.w.length - 2], s = X.subarray(scr[0], scr[1]), o = ops(s); if (!o) continue;
      for (let q = 0; q + 2 < o.length; q++) { if (!(o[q][0] === 0 && !o[q][1] && o[q + 1][0] === 0x63 && o[q + 2][1] && Buffer.from(o[q + 2][1]).toString('latin1') === 'ord')) continue;
        const tags = {}; let k = q + 3, body = null;
        for (; k < o.length && o[k][0] !== 0x68; k += 2) { const tg = o[k]; if (tg[0] === 0 && !tg[1]) { body = []; k++; for (; k < o.length && o[k][0] !== 0x68; k++) if (o[k][1]) body.push(o[k][1]); else if (o[k][0] === 0) body.push(new Uint8Array(0)); break; }
          const tag = tg[1] ? (tg[1].length === 1 ? tg[1][0] : -1) : tg[0] >= 0x51 && tg[0] <= 0x60 ? tg[0] - 0x50 : -1, v = o[k + 1] && o[k + 1][1] ? o[k + 1][1] : new Uint8Array(0); (tags[tag] = tags[tag] || []).push(v); }
        const ct = tags[1] ? Buffer.from(tags[1][0]).toString('latin1') : '';
        if (!/^model\//.test(ct)) { q = k; continue; }
        const enc = tags[9] ? Buffer.from(tags[9][0]).toString('latin1') : null, raw = body ? Buffer.concat(body.map(b => Buffer.from(b))) : Buffer.alloc(0);
        let file = raw, encNote = 'none'; if (enc) { try { file = enc === 'br' ? zlib.brotliDecompressSync(raw) : enc === 'gzip' ? zlib.gunzipSync(raw) : enc === 'deflate' ? zlib.inflateSync(raw) : raw; encNote = enc + ' (' + raw.length + ' -> ' + file.length + ' bytes)'; } catch (e) { encNote = enc + ' (could not be unpacked: ' + e.message + ')'; } }
        const info = glbInfo(new Uint8Array(file.buffer, file.byteOffset, file.length));
        const tagNames = Object.keys(tags).map(Number), extra = {}; if (tags[3]) extra.parent = tags[3].length; if (tags[11]) extra.delegate = true; if (tags[7]) extra.metaprotocol = Buffer.from(tags[7][0]).toString('latin1').slice(0, 30); if (tags[5]) extra.metadataBytes = tags[5].reduce((a, b) => a + b.length, 0); if (tags[2]) extra.pointer = true;
        console.log('FILE ' + T.id() + 'i' + 0 + ' ' + file.toString('base64'));
        n++; const key = JSON.stringify([ct, enc, info.extensionsRequired, info.extensionsUsed, info.chunks && info.chunks.map(c => c.split(':')[0]), info.endsExactly, info.headerLength === info.fileLength, info.generator]); summary[key] = (summary[key] || 0) + 1;
        console.log('MODEL #' + n + ' tx ' + t + ' ' + T.id() + ' input ' + i + ' | type "' + ct + '" | content-encoding: ' + encNote + ' | tags ' + JSON.stringify(tagNames) + ' ' + JSON.stringify(extra) + ' | body ' + raw.length + 'B | ' + JSON.stringify(info).slice(0, 1500));
        q = k; }
    }
  }
  console.log('MODELS ' + n);
  for (const [k, c] of Object.entries(summary)) console.log('KIND x' + c + ' ' + k);
  console.log('DONE');
})().catch(e => { console.log('ERR ' + (e && e.stack || e)); process.exit(1); });
