// Czyta siatkę z binarnego FBX: pozycje, normalne, UV i trójkąty (bez zależności).
import fs from 'fs'; import zlib from 'zlib';
function nodes(b) {
  const ver = b.readUInt32LE(23), big = ver >= 7500; let p = 27; const rd = () => (big ? Number(b.readBigUInt64LE((p += 8) - 8)) : b.readUInt32LE((p += 4) - 4));
  const prop = () => { const t = String.fromCharCode(b[p++]); switch (t) { case 'Y': p += 2; return b.readInt16LE(p - 2); case 'C': return b[p++]; case 'I': p += 4; return b.readInt32LE(p - 4); case 'F': p += 4; return b.readFloatLE(p - 4); case 'D': p += 8; return b.readDoubleLE(p - 8); case 'L': p += 8; return Number(b.readBigInt64LE(p - 8)); case 'S': case 'R': { const n = b.readUInt32LE(p); p += 4 + n; return t === 'S' ? b.toString('latin1', p - n, p) : b.subarray(p - n, p); }
    default: { const n = b.readUInt32LE(p), enc = b.readUInt32LE(p + 4), len = b.readUInt32LE(p + 8); p += 12; let d = b.subarray(p, p + len); p += len; if (enc) d = zlib.inflateSync(d); const T = { f: ['readFloatLE', 4], d: ['readDoubleLE', 8], i: ['readInt32LE', 4], l: ['readBigInt64LE', 8], b: ['readInt8', 1] }[t]; const o = new Array(n); for (let i = 0; i < n; i++) o[i] = Number(d[T[0]](i * T[1])); return o; } } };
  const list = (end) => { const L = []; while (p < end) { const e = rd(), n = rd(); rd(); const l = b[p++], name = b.toString('latin1', p, p + l); p += l; if (!e) break; const q = { name, p: [], c: [] }; for (let i = 0; i < n; i++) q.p.push(prop()); if (p < e) q.c = list(e); p = e; L.push(q); } return L; }; return list(b.length);
}
const find = (n, k) => n.c.find((q) => q.name === k);
export function fbx(file) {
  const R = nodes(fs.readFileSync(file)), O = R.find((n) => n.name === 'Objects'), out = []; for (const g of O.c.filter((n) => n.name === 'Geometry' && find(n, 'Vertices'))) {
    const V = find(g, 'Vertices').p[0], I = find(g, 'PolygonVertexIndex').p[0]; const layer = (k, d, ix) => { const L = find(g, k); if (!L) return null; const D = find(L, d).p[0], X = find(L, ix), map = find(L, 'MappingInformationType').p[0], w = d === 'UV' ? 2 : 3; return (pv, vi) => { let i = map.startsWith('ByPolygonVertex') ? pv : vi; if (X && find(L, 'ReferenceInformationType').p[0].startsWith('Index')) i = X.p[0][i]; return D.slice(i * w, i * w + w); }; };
    const N = layer('LayerElementNormal', 'Normals', 'NormalsIndex') || layer('LayerElementNormal', 'Normals', 'NormalIndex'), U = layer('LayerElementUV', 'UV', 'UVIndex'); const P = [], NN = [], UV = [], T = [], mp = new Map(); let poly = [];
    I.forEach((q, pv) => { const end = q < 0, vi = end ? ~q : q, u = U ? U(pv, vi) : [0, 0], n = N ? N(pv, vi) : [0, 1, 0], k = vi + '/' + u.map((a) => a.toFixed(5)) + '/' + n.map((a) => a.toFixed(3)); let id = mp.get(k); if (id === undefined) { mp.set(k, id = P.length / 3); P.push(V[vi * 3], V[vi * 3 + 1], V[vi * 3 + 2]); UV.push(u[0], u[1]); NN.push(...n); } poly.push(id); if (end) { for (let i = 1; i < poly.length - 1; i++) T.push(poly[0], poly[i], poly[i + 1]); poly = []; } }); out.push({ P, N: NN, UV, T, src: V.length / 3 });
  }
  const up = (R.find((n) => n.name === 'GlobalSettings') || { c: [] }).c.flatMap((n) => n.c).filter((n) => /Axis|Unit/.test(n.p[0])).map((n) => n.p[0] + '=' + n.p[n.p.length - 1]).join(' '); return { M: out, up };
}
