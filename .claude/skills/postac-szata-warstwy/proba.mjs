// Próba: szata i peleryna w czterech sytuacjach jazdy. Przybite do kości, klatka bez zderzeń, przepis (klatka ze zderzeniami i wiatrem).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { gra } from '../postac-siatka-z-pola-postaci/proba.mjs';
import { jezdziec } from '../postac-siatka-z-pola-postaci/kod.mjs';
import { wagi, zegnij } from '../postac-szkielet-kosci/kod.mjs';
import { MG } from '../postac-szkielet-kosci/proba.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { STANY } from '../postac-poza-dosiadu/proba.mjs';
import { powierzchnia } from '../postac-szal-symulacja/kod.mjs';
import { Szaty, kapsuly, KLATKA } from './kod.mjs';
const J = jezdziec(), GR = (x) => -.03 * x * x, WI = [-2.5, .6, -9.5], KTO = ['luz', 'jazda', 'mocny ciąg', 'nurkowanie'];
const zbuduj = () => { const M = gra().M, s = new Szaty(J).podlacz(M); return { M, W: wagi(J, M), s }; };
// ile procent wierzchołków luźnych warstw tkwi w ciele albo pod ziemią (głębiej niż centymetr)
const LUZ = new Set(J.C.map((c, i) => (c.nazwa === 'szata' || c.nazwa === 'peleryna' ? i : -1)));
const zle = (M, Z, K) => { const b = kapsuly(J, K); let n = 0, m = 0; for (let i = 0; i < M.B.length; i++) { if (!LUZ.has(M.B[i])) continue; n++; const p = [Z.P[i * 3], Z.P[i * 3 + 1], Z.P[i * 3 + 2]]; let d = p[1] - GR(p[0]) + .01; for (const c of b) { const u = c.b.map((v, k) => v - c.a[k]), t = Math.max(0, Math.min(1, u.reduce((s, v, k) => s + v * (p[k] - c.a[k]), 0) / u.reduce((s, v) => s + v * v, 0))); d = Math.min(d, Math.hypot(...p.map((v, k) => v - c.a[k] - u[k] * t)) - (c.ra + (c.rb - c.ra) * t) + .018); } if (d < 0) m++; } return m / n * 100; };
const wynik = (kolizje) => { const { M, W, s } = zbuduj(); let m = 0, r = 0, tm = 0; for (const n of KTO) { const K = dosiad(J, STANY[n]).K; s.uloz(K, { wiatr: WI, grunt: GR, kolizje }, 2); const t0 = performance.now(); for (let i = 0; i < 60; i++) s.krok(1 / 60, K, { wiatr: WI, grunt: GR, kolizje }); tm += (performance.now() - t0) / 60 / KTO.length; m = Math.max(m, zle(M, s.rozwin(zegnij(M, W, K)), K)); r = Math.max(r, ...s.T.map((t) => t.rozciagniecie())); } return [m, r, tm * 1000]; };
async function karta(lab) { const { s } = zbuduj(); const K = dosiad(J, STANY.jazda).K; s.uloz(K, { wiatr: WI, grunt: GR }, .5); let mx = 0; for (const [r, t] of s.T.entries()) { const L = s.zb.filter((q) => q.k === r).slice(0, 1024), w = 32, h = 32, tK = new Float32Array(w * h * 4), tW = new Float32Array(t.n * t.m * 4); L.forEach((q, i) => tK.set([q.u, q.v, 0, 0], i * 4)); for (let i = 0; i < t.n * t.m; i++) tW.set([t.p[i * 3], t.p[i * 3 + 1], t.p[i * 3 + 2], 0], i * 4); const d = await lab.licz(`uniform sampler2D tK; ${KLATKA} void main(){ vec3 P; mat3 O; klatka(texelFetch(tK,ivec2(gl_FragCoord.xy),0).xy,${t.n},${t.m},0,${t.zamkniety},P,O); o=vec4(P,1.); }`, { w, h, tek: { tK: { w, h, dane: tK, ostro: true }, tWe: { w: t.n * t.m, h: 1, dane: tW, ostro: true } } }); L.forEach((q, i) => { const z = powierzchnia(t.p, t.n, t.m, q.u, q.v, t.zamkniety).P; mx = Math.max(mx, Math.hypot(d[i * 4] - z[0], d[i * 4 + 1] - z[1], d[i * 4 + 2] - z[2]) * 1000); }); } return mx; }
export default {
  pytanie: 'Czy szata i peleryna układają się na zgiętych nogach i ramionach, zamiast przechodzić przez ciało i ziemię?',
  miary: [{ n: 'część materiału schowana w ciele albo w ziemi, najgorsza z czterech póz', j: '%', cel: '<', prog: 4 }, { n: 'największe rozciągnięcie', j: '%' }, { n: 'czas liczenia jednej klatki (serwer)', j: 'µs' }, { n: 'różnica między shaderem a procesorem', j: 'mm' }],
  warianty: {
    'zwykła wersja': async () => { const M = gra().M, W = wagi(J, M); return [Math.max(...KTO.map((n) => { const K = dosiad(J, STANY[n]).K; return zle(M, zegnij(M, W, K), K); })), 0, 0, 0]; },
    'klatka bez zderzeń': async () => [...wynik(false), 0],
    przepis: async (lab) => [...wynik(true), await karta(lab)],
  },
  async obraz(lab) { const G = gra(), { M, W, s } = zbuduj(), o = [], rys = async (Z, podpis, kam = [-4.6, 1.5, -2.4]) => o.push({ plik: (await bryly(lab, { czesci: [{ M: Z, miejsca: [kopia(0, 0, 0)] }], ziemia: grunt(GR, { r: 12, n: 60 }), mat: MG, tek: { tM: G.tek }, z: kam, na: [0, .80, .1], pole: 23, az: 215, el: 34, w: 270, h: 300, ss: 3, mgla: .002 })).plik, podpis });
    { const K = dosiad(J, STANY['mocny ciąg']).K; await rys(zegnij(M, W, K), 'przybite do kości'); } for (const n of ['luz', 'mocny ciąg', 'nurkowanie']) { const K = dosiad(J, STANY[n]).K; s.uloz(K, { wiatr: WI, grunt: GR }, 2.4); await rys(s.rozwin(zegnij(M, W, K)), 'przepis: ' + n); } { const K = dosiad(J, STANY.jazda).K; s.uloz(K, { wiatr: WI, grunt: GR }, 2.4); await rys(s.rozwin(zegnij(M, W, K)), 'przepis: jazda, od tyłu', [.6, 2.0, -5.0]); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 260, kol: 5 }); },
};
