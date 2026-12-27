// Próba: siedem sytuacji na grzbiecie. Stała poza, odchylenie wprost od siły, przepis (poza wyliczona z momentu sił).
import { bryly, kopia, grunt } from '../../warsztat/sceny/bryly.mjs';
import { gra } from '../postac-siatka-z-pola-postaci/proba.mjs';
import { jezdziec } from '../postac-siatka-z-pola-postaci/kod.mjs';
import { wagi, zegnij, kosci, obrot, zloz2 } from '../postac-szkielet-kosci/kod.mjs';
import { MG } from '../postac-szkielet-kosci/proba.mjs';
import { rura, scal } from '../obiekty-szkielet-olbrzyma/kod.mjs';
import { lina } from '../postac-liny-napiecie/kod.mjs';
import { dosiad, nacisk } from './kod.mjs';
const J = jezdziec(), I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const STANY = { luz: { sila: 10, kuc: .35 }, jazda: { sila: 120, kuc: .3 }, 'mocny ciąg': { sila: 230, kuc: .15 }, skręt: { sila: 150, skret: .9, a: [2.5, 0, 0] }, nurkowanie: { sila: 140, kuc: .95 }, przyspieszenie: { sila: 170, a: [0, 0, 2.2] }, hamowanie: { sila: 40, kuc: .5, a: [0, 0, -2.5] } };
const HAKI = { L: [-1.0, .15, 5.0], P: [1.0, .15, 5.0] };
// stała poza i poza przechylona sztywno wokół kostek o kąt proporcjonalny do siły
const sztywna = (o, kat) => { const K = kosci(J, { biodra: { o: J.S.biodra, R: I } }), R = obrot(-kat, 0, 0), p = [0, .10, 0]; return K.map((k) => { const v = k.o.map((q, i) => q - p[i]); return { R: zloz2(R, k.R), o: [0, 1, 2].map((i) => p[i] + R[i][0] * v[0] + R[i][1] * v[1] + R[i][2] * v[2]), s: k.s }; }); };
const sily = (K, o) => Object.fromEntries(['L', 'P'].map((k, i) => { const v = HAKI[k].map((q, j) => q - K[11 + i].o[j]), l = Math.hypot(...v), m = k === (o.skret > 0 ? 'P' : 'L') ? 1 + .8 * Math.abs(o.skret || 0) : 1 - .5 * Math.abs(o.skret || 0); return [k, v.map((q) => q / l * o.sila * m)]; }));
const mija = (poza) => { let m = 0; for (const o of Object.values(STANY)) { const { K, F, sr = [0, 0, .03] } = poza(o), r = nacisk(J, K, F, sr, { a: o.a || [0, 0, 0] }); m = Math.max(m, Math.hypot(r.x, r.z)); } return m * 100; };
const kat = (w) => { let lo = 180, hi = 0; for (const [a, b, c] of [[7, 8, 13], [9, 10, 14]]) { const u = w.K[a].o.map((v, i) => v - w.K[b].o[i]), v = w.K[c].o.map((q, i) => q - w.K[b].o[i]), k = Math.acos((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; lo = Math.min(lo, k); hi = Math.max(hi, k); } return [lo, hi]; };
export default {
  pytanie: 'Czy jeździec wygląda, jakby naprawdę trzymał ciągnące go liny, czyli czy siły przechodzą przez jego stopy w każdej sytuacji?',
  miary: [{ n: 'o ile środek nacisku mija środek stóp, najgorsza z siedmiu sytuacji (powyżej 13 cm człowiek upada)', j: 'cm', cel: '<', prog: 5 }, { n: 'najmniejszy kąt w kolanie', j: '°' }, { n: 'największy kąt w kolanie', j: '°' }],
  warianty: {
    'zwykła wersja': async () => [mija((o) => { const K = sztywna(o, 0); return { K, F: sily(K, o) }; }), 0, 0],
    'przechył wprost od siły': async () => [mija((o) => { const K = sztywna(o, o.sila / 230 * .38); return { K, F: sily(K, o) }; }), 0, 0],
    przepis: async () => { const W = Object.values(STANY).map((o) => dosiad(J, o)), k = W.map(kat); return [mija((o) => { const w = dosiad(J, o); return { K: w.K, F: w.F, sr: w.srodek }; }), Math.min(...k.map((q) => q[0])), Math.max(...k.map((q) => q[1]))]; },
  },
  async obraz(lab) { const G = gra(), W = wagi(J, G.M), o = [], liny = (K, L) => scal(['L', 'P'].map((k, i) => rura(lina(K[11 + i].o, HAKI[k], L, { n: 20 }), () => [.014, .014], { n: 6, k: 7 }))), rys = async (K, podpis, L) => { const M = zegnij(G.M, W, K); o.push({ plik: (await bryly(lab, { czesci: [{ M, miejsca: [kopia(0, 0, 0)] }, { M: liny(K, L), miejsca: [kopia(0, 0, 0, { los: [0, 0, 0, 1] })] }], ziemia: grunt((x, z) => -.03 * x * x + .0 * z, { r: 14, n: 70 }), mat: MG.replace('void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){', 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ if(los.w>.5){ m.alb=vec3(.10,.07,.045); m.ao=1.; return; }'), tek: { tM: G.tek }, z: [-4.6, 1.5, -2.2], na: [0, .85, .35], pole: 27, az: 215, el: 34, w: 320, h: 340, ss: 3, mgla: .002 })).plik, podpis }); };
    await rys(sztywna({}, 0), 'stała poza', 5.2); await rys(sztywna({}, .38), 'przechył sztywny', 5.6); for (const n of ['luz', 'jazda', 'mocny ciąg', 'nurkowanie']) { const w = dosiad(J, STANY[n]); await rys(w.K, 'przepis: ' + n, n === 'luz' ? 5.6 : 0); } lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 300, kol: 3 }); },
};
