import path from 'node:path';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import { ZIARNA, PYL } from '../../warsztat/sceny/efekt-dzis.mjs';
import { nagranie, naDarmo, krycia } from '../../warsztat/sceny/uderzenia.mjs';
import * as K from './kod.mjs';
// 220 prawdziwych uderzeń ze 148 s jazdy w grze i prawdziwa kamera: zmienia się tylko czas życia i krycie kłębów
const s = (a, b, v) => { const q = Math.min(1, Math.max(0, (v - a) / (b - a))); return q * q * (3 - 2 * q); }, los = (a) => (Math.abs(a[0] * 12.9898 + a[7] * 78.233) * 43.7585) % 1;
const mojaOkno = (r) => (a, u, co) => K.okno({ p: [a[0] - r.kam[u.k][7], a[1] - r.kam[u.k][8], a[2] - u.s - u.v * (a[3] - u.t)], w: [a[4], a[5], a[6]], R: co === 'z' ? .1 : a[7], opor: co === 'z' ? a[9] : 1.5 }, { ...K.KAMERA, v: u.v });
const DZIS = { krycie: (x) => s(0, .1, x) * (1 - x) ** 1.25, blisko: (z, R) => s(R * .35, R * 1.5 + 3, z) };
export const WAR = { 'zwykła wersja': () => ({ ...DZIS, zycie: (a) => a[8] }), 'wszystko trzy razy krócej': () => ({ ...DZIS, zycie: (a) => a[8] / 3 }),
  przepis: (r) => { const o = mojaOkno(r); return { zycie: (a, u, co = 'p') => K.zycie(co === 'z' ? 'ziarna' : 'pyl', o(a, u, co), los(a)), krycie: K.krycie, blisko: K.blisko, pas: K.pas }; } };
async function licz(f) { const r = await nagranie(), W = f(r), k = krycia(r, W), g = k.filter((a) => a[1] > .3).length / k.length * 60; let si = 0, n = 0, po = 0, p0 = 0; for (const u of r.ud) { for (let i = 1; i <= 9; i++) { const q = (u.k >> 1) + i; if (q < k.length) { si += k[q][0]; n++; } } for (const a of u.p) { po += W.zycie(a, u); p0 += a[8]; } } return [naDarmo(r, 'p', W.zycie), 100 * po / p0, g, 100 * si / n]; }
// obraz: lądowanie z 38 kłębami na stole efektów, kamera z nagrania
async function klatki(lab, n, czasy) { const r = await nagranie(), u = r.ud.find((q) => q.rodz === 'krąg' && q.p.length > 30 && q.s > 800), W = WAR[n](r), y0 = Math.min(...u.p.map((a) => a[1])) - 1, x0 = u.p.reduce((a, q) => a + q[0], 0) / u.p.length, pr = (a) => [a[0] - x0, a[1] - y0, a[2] - u.s], tab = (L, f) => { const d = new Float32Array(L.length * 12); L.forEach((a, i) => d.set(f(a), i * 12)); return d; };
  const z = tab(u.z, (a) => { const L = W.zycie(a, u, 'z'); return [...pr(a), a[3] - u.t, a[4], a[5], a[6], n === 'przepis' ? L || 1e-3 : a[8], a[7], a[10], 0, los(a)]; }), p = tab(u.p, (a) => [...pr(a), a[3] - u.t, a[4], a[5], a[6], W.zycie(a, u) || 1e-3, a[7], 0, a[10], los(a)]);
  const vs = n === 'przepis' ? K.GLSL + PYL.vs.replace('smoothstep(0.,.1,t)*pow(1.-t,1.25)', 'krycieZycia(t,fract(i2.w*5.3))*przedKamera(vZ,r)*pasDrogi(gl_Position.xy/gl_Position.w)') : PYL.vs.replace('pow(1.-t,1.25)', 'pow(1.-t,1.25)*smoothstep(r*.35,r*1.5+3.,vZ)'), kl = (t) => { const c = r.kam[u.k + Math.round(t * 60)]; return [[c[0] - x0, c[1] - y0, c[2] - u.s], [c[3] - x0, c[4] - y0, c[5] - u.s]]; }, e = await efekt(lab, { ss: 2, w: 206, h: 458, ognisko: 229 / Math.tan(r.kam[u.k][6] / 2), oko: kl(0)[0], na: kl(0)[1], akt: AKTY.I, az: 62, el: 34 }), o = [];
  for (const t of czasy) { e.kamera(...kl(t)); o.push({ plik: await e.plik(t, [{ ...ZIARNA, inst: z }, { ...PYL, vs, inst: p }], path.join(lab.tmp, `cz-${n.length}-${o.length}.png`)), podpis: `${n}: ${String(t).replace('.', ',')} s` }); } await e.zamknij(); return o; }
export default { pytanie: 'Jak długo ma żyć efekt, obok którego kamera przelatuje w pół sekundy?', miary: [{ n: 'życie kłębów pyłu, które mija poza kadrem', j: '%', cel: '<', prog: 10 }, { n: 'ile sekund życia kłębów trzeba policzyć (dzisiaj = 100)', j: '%', cel: '<', prog: 25 }, { n: 'pył zasłania drogę przed jeźdźcem (ponad 30 %), na minutę jazdy', j: 's', cel: '<', prog: 3.6 }, { n: 'krycie całego kadru w pierwszych 0,3 s po uderzeniu', j: '%', cel: '>', prog: 7.5 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, () => licz(f)])),
  async obraz(lab) { const o = [...await klatki(lab, 'zwykła wersja', [.1, .3, .5, .8]), ...await klatki(lab, 'przepis', [.1, .3, .5, .8])]; lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 206, kol: 8, limit: 88000 }); } };
