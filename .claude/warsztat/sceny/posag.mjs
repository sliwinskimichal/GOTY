// Posąg, który się wali (nagranie z fizyka-rozpad-z-podporami), jako warstwa stołu efektów. await posag() → { warstwa(t, co), poza, masy, r, U }
import fs from 'node:fs'; import zlib from 'node:zlib';
import { Nagranie, razem } from '../../skills/fizyka-rozpad-z-podporami/kod.mjs';
import { kawalki, SKALA } from '../../skills/fizyka-rozpad-z-podporami/proba.mjs';
import { BRYLY_VS, BRYLY_FS, uderzenia } from '../../skills/efekty-rozpad-budowli/kod.mjs';
let M = null; export function posag() {
  if (M) return M; const b = zlib.inflateRawSync(fs.readFileSync(new URL('../../skills/fizyka-rozpad-z-podporami/obalenie.bin', import.meta.url))), N = new Nagranie(new Uint8Array(b.buffer, b.byteOffset, b.length)), { K } = kawalki(), R = razem(K), n = R.nr.length, v = new Float32Array(n * 4), w = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) v.set([R.P[i * 3], R.P[i * 3 + 1], R.P[i * 3 + 2], R.nr[i]], i * 4);
  for (let t = 0; t < R.T.length; t += 3) { const [a, c, d] = [R.T[t], R.T[t + 1], R.T[t + 2]], e = [0, 1, 2].map((q) => v[c * 4 + q] - v[a * 4 + q]), f = [0, 1, 2].map((q) => v[d * 4 + q] - v[a * 4 + q]), x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; for (const q of [a, c, d]) { for (let k = 0; k < 3; k++) w[q * 4 + k] += x[k]; if (t >= R.nP) w[q * 4 + 3] = 1; } }
  const geom = { v, w, i: R.T }, poza = (t) => N.poza(t), masy = K.map((k) => k.V * SKALA ** 3 * 2300), r = K.map((k) => k.r * SKALA * .62), co = { obraz: BRYLY_FS, maska: 'in vec3 vP,vN,vL;in float vB,vG;out vec4 o;void main(){o=vec4(1);}', zaslona: 'in vec3 vP,vN,vL;in float vB,vG;out vec4 o;void main(){o=vec4(0);}' };
  return (M = { poza, masy, r, czas: N.czas, warstwa: (t, k = 'obraz') => ({ vs: BRYLY_VS, fs: co[k], geom, glab: k === 'obraz', mieszaj: 'kryje', u: { uS: SKALA }, tek: { tPoz: { dane: Float32Array.from(poza(t)), w: 2, h: K.length, kan: 4, ostro: true } } }) });
}
