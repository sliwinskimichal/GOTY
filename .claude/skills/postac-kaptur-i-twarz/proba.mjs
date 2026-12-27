// Próba: zbliżenie z przodu, pięć kierunków głowy, trzy światła. Jak mała może być postać, żeby było widać, dokąd patrzy?
import { bryly, kopia, grunt, ubierz } from '../../warsztat/sceny/bryly.mjs';
import { model, MATJ } from '../../warsztat/sceny/jezdziec.mjs';
import { warstwy, maska, prog, trafne } from '../../warsztat/sceny/oko.mjs';
import { siatka } from '../obiekty-siatka-z-pola/kod.mjs';
import { ell, smin } from '../obiekty-pole-odleglosci/kod.mjs';
import { zegnij, kosci, obrot, zloz2, razy } from '../postac-szkielet-kosci/kod.mjs';
import { dosiad } from '../postac-poza-dosiadu/kod.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { GOGLE, zblizenie } from './kod.mjs';
const PX = 880, OKNO = .86, KATY = [-1.05, -.52, 0, .52, 1.05], SW = [[40, 26], [-62, 16], [150, 10]], { J, M, W } = model(), nazwy = J.C.map((c) => c.nazwa);
const GLOWA = ['kaptur', 'chusta', 'twarz', 'gogle', 'szkła', 'pasek gogli', 'sprzączka', 'koniec paska'], bez = (l) => { const T = []; for (let i = 0; i < M.T.length; i += 3) if (!l.includes(nazwy[M.B[M.T[i]]])) T.push(M.T[i], M.T[i + 1], M.T[i + 2]); return Uint32Array.from(T); };
// zwykła głowa: jajo, nos, łuki brwi i ciemne oczy, bez kaptura
let lg = null; const lysa = () => (lg ||= (() => { const f = (x, y, z) => { let d = smin(ell(x, y, z, 0, 1.665, 0, .078, .112, .098), ell(x, y, z, 0, 1.60, .03, .056, .066, .066), .05); d = smin(d, ell(x, y, z, 0, 1.645, .098, .013, .030, .020), .025); d = smin(d, ell(x, y, z, 0, 1.52, 0, .058, .09, .058), .03); for (const s of [-1, 1]) d = Math.max(d, -(Math.hypot(x - s * .031, (y - 1.672) * 1.5, z - .104) - .020)); return d; }; return ubierz(f, siatka(f, [-.12, 1.44, -.14], [.12, 1.80, .15], .0065), { s: .012, e: .003 }); })());
const poza = (y, T) => { const w = dosiad(J, { sila: 10, kuc: .1 }), K = kosci(J, { ...w.N, glowa: { R: zloz2(obrot(0, y, 0), w.N.glowa.R) } }), Z = { ...zegnij(M, W, K), T }; return { Z, K }; };
const glowa = (K) => { const L = lysa(), n = L.P.length / 3, P = new Float32Array(n * 3), N = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const p = razy(K[2].R, [0, 1, 2].map((k) => L.P[i * 3 + k] - K[2].s[k])); P.set(p.map((v, k) => v + K[2].o[k]), i * 3); N.set(razy(K[2].R, [L.N[i * 3], L.N[i * 3 + 1], L.N[i * 3 + 2]]), i * 3); } return { ...L, P, N }; };
const MAT = (g, bl) => (g ? GOGLE : '') + MATJ(PALETA3).replace(/\}$/, `${g ? 'if(los.w<.5) gogle(int(e.z+.5),normalize(uC-pw),uS,' + bl.toFixed(3) + ',m);' : ''} if(los.w<.5&&los.x>.5){ m.alb=vec3(.30,.165,.095); if(p.z>.05&&e.x<.62) m.alb*=.35; } }`);
async function klatka(lab, typ, y, az, el, tryb = 'obraz', px = PX, ss = 1, okno = OKNO, bl = 0) { const T = bez(typ === 'głowa' ? GLOWA : []), { Z, K } = poza(y, T), g = K[2].o, D = 5, w = Math.round(okno * px / 1.8 / 2) * 2, na = [g[0], g[1] + .10, g[2]]; return bryly(lab, { czesci: [{ M: Z, miejsca: [kopia(0, 0, 0)] }, ...(typ === 'głowa' ? [{ M: glowa(K), miejsca: [kopia(0, 0, 0, { los: [1, 0, 0, 0] })] }] : [])], ziemia: grunt((x) => -.4 - .05 * x * x, { r: 60, n: 60 }), mat: MAT(typ !== 'głowa', typ === 'jasne' ? 1 : bl), z: [na[0], na[1] + .15, na[2] + D], na, pole: 2 * Math.atan(okno / 2 / D) * 180 / Math.PI, az, el, w, h: w, ss, mgla: .003, tryb, licz: true }); }
let tl = null; const tla = async (lab) => { if (tl) return tl; tl = []; for (const [az, el] of SW) { const w = Math.round(1.2 * PX / 1.8 / 2) * 2; tl.push(warstwy((await bryly(lab, { czesci: [{ M: ubierz((x, y, z) => Math.hypot(x, y + 9, z) - 1, siatka((x, y, z) => Math.hypot(x, y + 9, z) - 1, [-1.2, -10.2, -1.2], [1.2, -7.8, 1.2], .5)), miejsca: [kopia(0, 0, 0)] }], ziemia: grunt((x) => -.4 - .05 * x * x, { r: 60, n: 60 }), z: [0, 1.6, 5], na: [0, 1.45, 0], pole: 2 * Math.atan(.12) * 180 / Math.PI, az, el, w, h: w, ss: 1, mgla: .003, licz: true })).d)); } return tl; };
const zmierz = async (lab, typ) => { const T = await tla(lab), k = []; for (const y of KATY) { const m = maska((await klatka(lab, typ, y, ...SW[0], 'sylwetka')).d), r = []; for (const s of SW) r.push({ ...warstwy((await klatka(lab, typ, y, ...s)).d), m }); k.push(r); } return [prog(k, T, PX, { od: 60, dokad: 480, n: 30, kroki: 4 }), trafne(k, T, PX, 180, { n: 30 }).p]; };
export default {
  pytanie: 'Czy bez modelowania twarzy widać, dokąd patrzy postać, i to z dalszego planu?',
  miary: [{ n: 'najmniejsza postać, przy której widać kierunek patrzenia', j: 'px CSS', cel: '<', prog: 200 }, { n: 'trafne odczytania przy 180 px', j: '%' }],
  warianty: { 'zwykła wersja': async (lab) => zmierz(lab, 'głowa'), 'gogle zawsze z jasnym odblaskiem': async (lab) => zmierz(lab, 'jasne'), przepis: async (lab) => zmierz(lab, 'przepis') },
  async obraz(lab) { const o = []; for (const [t, n] of [['głowa', 'goła głowa'], ['jasne', 'jasne gogle z daleka'], ['przepis', 'przepis z daleka']]) for (const y of [-.52, .4]) o.push({ plik: (await klatka(lab, t, y, ...SW[y < 0 ? 1 : 0], 'obraz', 660, 2)).plik, podpis: n }); o.push({ plik: (await klatka(lab, 'przepis', .3, ...SW[0], 'obraz', 900, 2, .62, zblizenie(700))).plik, podpis: 'przepis: zbliżenie' }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 200, kol: 7 }); },
};
