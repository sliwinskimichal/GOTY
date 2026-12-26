// Mały dekompresor DEFLATE (RFC 1951): synchroniczny, bez zależności od przeglądarki.
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], CO = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
// Tablica bezpośrednia: 15 bitów wejścia → symbol i długość kodu.
function table(L) { const n = new Uint16Array(16), nx = new Uint16Array(16); let mx = 1; for (const l of L) { n[l]++; if (l > mx) mx = l; } n[0] = 0; for (let i = 1, c = 0; i < 16; i++) { c = (c + n[i - 1]) << 1; nx[i] = c; } const T = new Uint32Array(1 << mx); for (let s = 0; s < L.length; s++) { const l = L[s]; if (!l) continue; let c = nx[l]++, r = 0; for (let i = 0; i < l; i++) { r = (r << 1) | (c & 1); c >>= 1; } for (let i = r; i < T.length; i += 1 << l) T[i] = (s << 4) | l; } return { T, m: (1 << mx) - 1 }; }
let FX = null;
export function inflate(src, size) {
  const out = new Uint8Array(size); let p = 0, b = 0, n = 0, o = 0, last = 0;
  const need = (k) => { while (n < k) { b |= src[p++] << n; n += 8; } }, bits = (k) => { if (!k) return 0; need(k); const v = b & ((1 << k) - 1); b >>>= k; n -= k; return v; }, sym = (t) => { while (n < 15 && p < src.length) { b |= src[p++] << n; n += 8; } const e = t.T[b & t.m], l = e & 15; b >>>= l; n -= l; return e >> 4; };
  while (!last) {
    last = bits(1); const ty = bits(2); if (ty === 0) { p -= n >> 3; b = n = 0; const l = src[p] | (src[p + 1] << 8); p += 4; out.set(src.subarray(p, p + l), o); p += l; o += l; continue; } if (ty === 3) throw new Error('dane');
    let A, B; if (ty === 1) { if (!FX) { const l = new Uint8Array(288).fill(8); l.fill(9, 144, 256); l.fill(7, 256, 280); FX = [table(l), table(new Uint8Array(30).fill(5))]; } [A, B] = FX; } else {
      const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, c = new Uint8Array(19); for (let i = 0; i < hc; i++) c[CO[i]] = bits(3); const t = table(c), L = new Uint8Array(hl + hd); for (let i = 0; i < hl + hd;) { const s = sym(t); if (s < 16) L[i++] = s; else { const v = s === 16 ? L[i - 1] : 0; let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); while (r--) L[i++] = v; } } A = table(L.subarray(0, hl)); B = table(L.subarray(hl)); }
    for (;;) { let s = sym(A); if (s < 256) { out[o++] = s; continue; } if (s === 256) break; s -= 257; const l = LB[s] + bits(LE[s]), d = sym(B), q = DB[d] + bits(DE[d]); for (let i = 0; i < l; i++, o++) out[o] = out[o - q]; }
  }
  if (o !== size) throw new Error('dane: ' + o); return out;
}
export function base64(s) { const T = new Uint8Array(128); 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'.split('').forEach((c, i) => { T[c.charCodeAt(0)] = i; }); let n = s.length; while (s[n - 1] === '=') n--; const o = new Uint8Array(Math.floor(n * 3 / 4)); for (let i = 0, k = 0; i < n; i += 4) { const v = (T[s.charCodeAt(i)] << 18) | (T[s.charCodeAt(i + 1)] << 12) | (i + 2 < n ? T[s.charCodeAt(i + 2)] << 6 : 0) | (i + 3 < n ? T[s.charCodeAt(i + 3)] : 0); o[k++] = v >> 16; if (k < o.length) o[k++] = (v >> 8) & 255; if (k < o.length) o[k++] = v & 255; } return o; }
