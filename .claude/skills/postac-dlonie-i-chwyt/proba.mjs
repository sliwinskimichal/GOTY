// Próba: dłonie w siedmiu sytuacjach jazdy. Lina w nieobróconej dłoni, dłoń obrócona do liny, przepis (poprzeczka na końcu liny).
import { bryly, kopia, ubierz } from '../../warsztat/sceny/bryly.mjs';
import { gra } from '../postac-siatka-z-pola-postaci/proba.mjs';
import { jezdziec } from '../postac-siatka-z-pola-postaci/kod.mjs';
import { siatka } from '../obiekty-siatka-z-pola/kod.mjs';
import { wagi, zegnij, razy } from '../postac-szkielet-kosci/kod.mjs';
import { MG } from '../postac-szkielet-kosci/proba.mjs';
import { rura, scal } from '../obiekty-szkielet-olbrzyma/kod.mjs';
import { lina } from '../postac-liny-napiecie/kod.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { STANY } from '../postac-poza-dosiadu/proba.mjs';
import { chwyt, osieDloni, uchwyt, wyjscieLiny } from './kod.mjs';
const J = jezdziec(), il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], je = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }, kat = (a, b) => Math.acos(Math.min(1, Math.abs(il(a, b)))) * 180 / Math.PI, dod = (a, b, t = 1) => a.map((q, i) => q + b[i] * t);
const gdzie = Object.values(STANY).flatMap((o) => { const w = dosiad(J, o); return ['L', 'P'].map((k, i) => ({ k, w, i, K: w.K[11 + i], reka: je(w.K[11 + i].o.map((v, j) => v - w.K[4 + i * 2].o[j])), lina: je(w.haki[k].map((v, j) => v - w.K[11 + i].o[j])) })); });
// obrót o najmniejszy kąt, który prowadzi wektor a na b
const naKier = (a, b, R) => { const v = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], c = il(a, b), k = 1 / (1 + c), Q = [[c + v[0] * v[0] * k, v[0] * v[1] * k - v[2], v[0] * v[2] * k + v[1]], [v[0] * v[1] * k + v[2], c + v[1] * v[1] * k, v[1] * v[2] * k - v[0]], [v[0] * v[2] * k - v[1], v[1] * v[2] * k + v[0], c + v[2] * v[2] * k]]; return [0, 1, 2].map((r) => [0, 1, 2].map((s) => Q[r][0] * R[0][s] + Q[r][1] * R[1][s] + Q[r][2] * R[2][s])); };
const doLiny = (g) => { const B = osieDloni(J, g.k), a = razy(g.K.R, B.bok), z = il(a, g.lina) < 0 ? a.map((q) => -q) : a; return naKier(z, g.lina, g.K.R); };
// wszystkie pola części dłoni w jej własnym układzie: ile powietrza zostaje między palcami a trzymaną rzeczą
const luz = (r) => { const c = J.C.find((q) => q.nazwa === 'dłońL'), B = osieDloni(J, 'L'), o = dod(J.S.nadgL, B.otwor); let s = 0, n = 0; for (let i = 0; i < 48; i++) { const f = i / 48 * 2 * Math.PI; for (const x of [-.035, -.012, .012, .033]) { const p = dod(dod(dod(o, B.bok, x * J.dl), B.w, Math.cos(f) * r), B.grz, Math.sin(f) * r), d = c.f(...p); s += Math.max(0, d); n++; } } return s / n * 1000; };
export default {
  pytanie: 'Czy nadgarstek jeźdźca zostaje w naturalnej pozycji, a to, co trzyma, naprawdę leży w otworze pięści?',
  miary: [{ n: 'największy błąd chwytu: zgięcie nadgarstka albo odchylenie trzymanej rzeczy od otworu pięści', j: '°', cel: '<', prog: 30 }, { n: 'średni luz między palcami a trzymaną rzeczą', j: 'mm' }],
  warianty: {
    'zwykła wersja': async () => [Math.max(...gdzie.map((g) => kat(razy(g.K.R, osieDloni(J, g.k).bok), g.lina))), luz(.011)],
    'dłoń obrócona do liny': async () => [Math.max(...gdzie.map((g) => Math.acos(Math.min(1, il(razy(doLiny(g), osieDloni(J, g.k).w), g.reka))) * 180 / Math.PI)), luz(.011)],
    przepis: async () => [Math.max(...gdzie.map((g) => chwyt(J, g.k, g.lina, g.reka).zgiecie)), luz(.0182)],
  },
  async obraz(lab) { const G = gra(), W = wagi(J, G.M), o = [], g = gdzie[2], g2 = gdzie[3], mat = MG.replace('void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){', 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ if(los.w>.5){ m.alb=paleta(int(los.x+.5),m); m.ao=1.; return; }');
    const U = uchwyt().map((q) => ({ mat: q.mat, M: ubierz(q.f, siatka(q.f, [-.11, -.04, -.04], [.11, .04, .17], .0032), { s: .02, e: .001 }) }));
    const rys = async (podpis, R, pop, kam) => { const K = g.w.K.map((k) => ({ ...k })), cz = []; for (const h of [g, g2]) { const r = R(h); K[11 + h.i] = { ...K[11 + h.i], R: r }; const B = osieDloni(J, h.k), sr = dod(K[11 + h.i].o, razy(r, B.otwor)); if (pop) { const os = razy(r, B.bok), x = je(os), z = h.lina, y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], Q = [0, 1, 2].map((i) => [x[i], y[i], z[i]]); for (const u of U) { const n = u.M.P.length / 3, P = new Float32Array(n * 3), N = new Float32Array(n * 3); for (let i = 0; i < n; i++) { P.set(dod(sr, razy(Q, [u.M.P[i * 3], u.M.P[i * 3 + 1], u.M.P[i * 3 + 2]])), i * 3); N.set(razy(Q, [u.M.N[i * 3], u.M.N[i * 3 + 1], u.M.N[i * 3 + 2]]), i * 3); } cz.push({ M: { P, N, T: u.M.T }, miejsca: [kopia(0, 0, 0, { los: [u.mat, 0, 0, 1] })] }); } }
        cz.push({ M: rura(lina(pop ? wyjscieLiny(sr, h.lina) : dod(sr, h.lina, -.10), h.w.haki[h.k], 0, { n: 20 }), () => [.011, .011], { n: 8 }), miejsca: [kopia(0, 0, 0, { los: [8, 0, 0, 1] })] }); }
      const c = K[11].o; o.push({ plik: (await bryly(lab, { czesci: [{ M: zegnij(G.M, W, K), miejsca: [kopia(0, 0, 0)] }, ...cz], mat, tek: { tM: G.tek }, z: dod(c, kam), na: dod(c, [.10, -.02, .06]), pole: 26, az: 215, el: 40, w: 300, h: 260, ss: 3, mgla: 0 })).plik, podpis }); };
    const kam = [-.85, .55, .55]; await rys('lina w nieobróconej dłoni', (h) => h.K.R, false, kam); await rys('dłoń obrócona do liny', doLiny, false, kam); await rys('przepis: poprzeczka', (h) => chwyt(J, h.k, h.lina, h.reka).R, true, kam); await rys('przepis z góry', (h) => chwyt(J, h.k, h.lina, h.reka).R, true, [-.15, 1.0, -.45]); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 300, kol: 4 }); },
};
