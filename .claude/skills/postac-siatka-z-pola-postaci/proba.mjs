// Próba: postać z rur i kul, postać z warstwami bez fałd, przepis (warstwy, fałdy, siatka 9 tys. trójkątów i własna mapa). Wzorzec: rzeźbiona szata Ateny ze skanu.
import { bryly, kopia, grunt, ubierz } from '../../warsztat/sceny/bryly.mjs';
import { pamiec } from '../../warsztat/pamiec.mjs';
import { skan, Z_MAPY } from '../../warsztat/skany.mjs';
import { siatka } from '../obiekty-siatka-z-pola/kod.mjs';
import { cap, ell } from '../obiekty-pole-odleglosci/kod.mjs';
import { PLAT } from '../obiekty-mapa-cienia-i-normalnych/kod.mjs';
import { pakuj } from '../obiekty-pakowanie-siatek/kod.mjs';
import { webp } from '../obiekty-skan-do-gry/kod.mjs';
import { jezdziec, doGry, zloz, stawy } from './kod.mjs';
const SK = 'postac-siatka-z-pola-postaci';
// barwy na czas próby; k – materiał z siatki (w części całkowitej uv.x)
export const PALETA = 'vec3 paleta(int k, inout Mt m){ m.szor=.95; if(k==1) return vec3(.34,.265,.175); if(k==2) return vec3(.060,.046,.040); if(k==3){ m.szor=.55; return vec3(.135,.066,.030); } if(k==4) return vec3(.30,.16,.09); if(k==5){ m.szor=.4; m.metal=.7; return vec3(.16,.13,.11); } if(k==6){ m.szor=.12; return vec3(.06,.03,.01); } if(k==7) return vec3(.16,.09,.05); if(k==8) return vec3(.38,.27,.16); return vec3(.155,.095,.058); }';
const MG = 'uniform sampler2D tM;' + PLAT + PALETA + 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ int k=int(floor(uv.x)); vec2 u=vec2(uv.x-float(k),uv.y); vec4 z=zPlata(tM,u,e,OBR); m.N=z.xyz; m.ao=z.w; m.alb=paleta(k,m)*mix(.72,1.22,texture(tM,u).a); }';
const MS = PALETA + 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ m.alb=paleta(int(e.z+.5),m)*mix(.72,1.22,e.y); }', MP = 'uniform sampler2D tS;' + Z_MAPY + 'void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ vec4 k=texture(tS,uv); vec4 q=zMapy(tS,uv,m.N,pw,1.); m.N=q.xyz; m.ao=k.z; m.alb=vec3(.34,.265,.175)*mix(.7,1.25,k.w); }';
const normalna = (mat) => mat.replace(/\}$/, ' m.alb=m.N*.5+.5; }');
export const gra = () => pamiec(SK, 'gra', () => { const G = doGry(jezdziec()); for (let i = 0; i < G.M.K.length; i++) G.M.U[i * 2] += G.M.K[i]; return G; });
const bezFald = () => pamiec(SK, 'gladka', () => { const J = jezdziec({ faldy: 0 }), M = zloz(J, { q: 1.25 }), U = ubierz(J.pole, M, { s: .012, e: .004 }); U.K = M.K; return U; });
// kule i rury, jak w pierwszej wersji gry
const rury = () => pamiec(SK, 'rury', () => { const S = stawy(), C = [[(x, y, z) => ell(x, y, z, 0, 1.23, 0, .21, .27, .14), 0], [(x, y, z) => ell(x, y, z, 0, .92, 0, .20, .16, .16), 0], [(x, y, z) => ell(x, y, z, 0, 1.66, 0, .125, .155, .14), 1], [(x, y, z) => cap(x, y, z, [0, .95, 0], [0, .55, 0], .17, .27), 0]]; for (const k of ['L', 'P']) C.push([(x, y, z) => cap(x, y, z, S['bark' + k], S['lokiec' + k], .07, .06), 0], [(x, y, z) => cap(x, y, z, S['lokiec' + k], S['nadg' + k], .055, .045), 3], [(x, y, z) => ell(x, y, z, S['nadg' + k][0] * 1.06, S['nadg' + k][1] - .05, S['nadg' + k][2] + .02, .05, .07, .055), 3], [(x, y, z) => cap(x, y, z, S['biodro' + k], S['kolano' + k], .10, .08), 2], [(x, y, z) => cap(x, y, z, S['kolano' + k], S['kostka' + k], .07, .055), 3], [(x, y, z) => ell(x, y, z, S['kostka' + k][0], .05, .05, .055, .05, .13), 3]); const P = [], T = [], K = []; for (const [f, m] of C) { const M = siatka(f, [-.7, -.02, -.4], [.7, 1.9, .4], .022), o = P.length / 3; for (const v of M.P) P.push(v); for (const t of M.T) T.push(t + o); for (let i = 0; i < M.P.length / 3; i++) K.push(m); } const pole = (x, y, z) => { let d = 9; for (const [f] of C) d = Math.min(d, f(x, y, z)); return d; }, U = ubierz(pole, { P: Float32Array.from(P), T: Uint32Array.from(T) }, { s: .012, e: .004 }); U.K = Float32Array.from(K); return U; });
const W = 300, H = 480, kadr = (lab, M, mat, tek, o = {}) => bryly(lab, { czesci: [{ M, miejsca: [kopia(0, 0, 0, { ob: o.ob || 0 })] }], mat, tek, z: [0, 1.15, -5.2], na: [0, .96, 0], pole: 23, az: 215, el: 32, w: W, h: H, ss: 3, mgla: 0, ...o });
// średni kąt między normalną a jej otoczeniem (promień 2% wzrostu), tylko daleko od obrysu: tyle „dzieje się” na materiale
export function rzezba(d, r) { const w = d.w, h = d.h, n = w * h, V = [0, 1, 2, 3].map(() => new Float32Array(n)); for (let i = 0; i < n; i++) { const a = d[i * 4] * 2 - 1, b = d[i * 4 + 1] * 2 - 1, c = d[i * 4 + 2] * 2 - 1, l = Math.hypot(a, b, c); if (l > .8) { V[0][i] = a / l; V[1][i] = b / l; V[2][i] = c / l; V[3][i] = 1; } } const roz = (a) => { let b = a; for (const k of [1, w]) { const c = new Float32Array(n), W2 = k === 1 ? w : h, H2 = k === 1 ? h : w, q = k === 1 ? w : 1; for (let j = 0; j < H2; j++) { let s = 0; const at = (i) => (i < 0 || i >= W2 ? 0 : b[j * q + i * k]); for (let i = -r; i <= r; i++) s += at(i); for (let i = 0; i < W2; i++) { c[j * q + i * k] = s / (2 * r + 1); s += at(i + r + 1) - at(i - r); } } b = c; } return b; }, B = V.map(roz); let s = 0, m = 0; for (let i = 0; i < n; i++) if (V[3][i] && B[3][i] > .985) { const l = Math.hypot(B[0][i], B[1][i], B[2][i]); s += Math.acos(Math.min(1, (V[0][i] * B[0][i] + V[1][i] * B[1][i] + V[2][i] * B[2][i]) / l)); m++; } return s / m * 180 / Math.PI; }
const miara = async (lab, M, mat, tek) => { let s = 0; for (const ob of [0, 1.2, 3.5]) s += rzezba((await kadr(lab, M, normalna(mat), tek, { ob, tryb: 'barwa', licz: true })).d, Math.round(H * 3 * .0175)); return s / 3; };
const wzor = async (lab) => lab._wz ||= await (async () => { const S = skan('Athena', { H: 1.8 }); return miara(lab, S.M, MP, { tS: S.tek }); })();
const waga = (lab, G) => (pakuj({ P: G.M.P, T: G.M.T, U: G.M.U, N: null, bajty: [0, 1, 2, 3].map((k) => Float32Array.from({ length: G.M.K.length }, (_, i) => G.M.E[i * 4 + k] * .5 + .5)) }).length / 1024 + webp(lab, G.tek, 65).kb);
export default {
  pytanie: 'Czy postać zrobiona wyłącznie kodem może mieć tyle fałd i warstw, ile rzeźbiona szata prawdziwego posągu, i zmieścić się w wadze jednego zdjęcia?',
  miary: [{ n: 'różnica bogactwa powierzchni wobec szaty Ateny ze skanu', j: '%', cel: '<', prog: 25 }, { n: 'trójkąty', j: '' }, { n: 'waga siatki i mapy', j: 'KB', cel: '<', prog: 200 }],
  warianty: {
    'zwykła wersja': async (lab) => { const M = rury(); return [Math.abs(await miara(lab, M, MS, {}) / await wzor(lab) - 1) * 100, M.T.length / 3, 0]; },
    'warstwy bez fałd': async (lab) => { const M = bezFald(); return [Math.abs(await miara(lab, M, MS, {}) / await wzor(lab) - 1) * 100, M.T.length / 3, 0]; },
    przepis: async (lab) => { const G = gra(); return [Math.abs(await miara(lab, G.M, MG, { tM: G.tek }) / await wzor(lab) - 1) * 100, G.M.T.length / 3, waga(lab, G)]; },
  },
  async obraz(lab) { const o = [], z = { ziemia: grunt(() => 0, { r: 12, n: 60 }), mgla: .002 }, G = gra(); o.push({ plik: (await kadr(lab, rury(), MS, {}, z)).plik, podpis: 'rury i kule' }, { plik: (await kadr(lab, bezFald(), MS, {}, z)).plik, podpis: 'warstwy bez fałd' }, { plik: (await kadr(lab, G.M, MG, { tM: G.tek }, z)).plik, podpis: 'przepis, 9 tys. trójkątów' }, { plik: (await kadr(lab, G.M, MG, { tM: G.tek }, { ...z, ob: 3.5 })).plik, podpis: 'przepis z przodu' }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 300, kol: 4 }); },
};
