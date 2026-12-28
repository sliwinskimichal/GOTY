// Dwie próby naraz. Fizyka: osoba, która tylko zbiera bursztyn, przejeżdża albo się rozbija. Obraz: prawdziwa gra z podmienionym bursztynem (w pamięci przeglądarki) i model oka: czy na 2 s przed ruchem widać, dokąd prowadzi trasa.
import path from 'node:path';
import { lab } from '../../warsztat/lab.mjs';
import { gra, los, normalny } from '../../warsztat/sceny/uczen.mjs';
import { poziom } from '../../warsztat/poziom.mjs';
import { zywa, naUlamki } from '../../warsztat/sceny/zywa.mjs';
import { warstwy } from '../../warsztat/sceny/oko.mjs';
import { katemS } from '../../warsztat/sceny/oko-szybkie.mjs';
import { uklad, podPiaskiem, GLSL } from './kod.mjs';
const S = 1400, SR = 1805, V = 60, cias = (v, a, b) => Math.max(a, Math.min(b, v)), f3 = (v) => v.toFixed(3);
const linia = (s0, a, b, n, y) => Array.from({ length: n }, (_, i) => ({ s: s0 + a + (b - a) * i / (n - 1), u: 0, y })), luk = (s0) => Array.from({ length: 7 }, (_, i) => { const t = i / 6 * 2 - 1; return { s: s0 + t * 48, u: 0, y: 15.5 - 9 * t * t }; });
export const UKLADY = {
  'zwykła wersja (bursztyn na stałej wysokości)': { slab: (s) => linia(s, -70, 70, 7, 4.2), ridge: (s) => linia(s, -140, 48, 10, 4.2) },
  'dziś w grze (niżej, ale nad piaskiem)': { slab: (s) => linia(s, -70, 70, 7, 1), ridge: (s) => [...linia(s, -140, -57, 5, 1), ...luk(s)] },
  'zjazd pod piasek bez bruzdy': { slab: (s) => uklad('slab', s).bursztyn, ridge: (s) => uklad('ridge', s).bursztyn },
  przepis: { slab: (s) => uklad('slab', s).bursztyn, ridge: (s) => uklad('ridge', s).bursztyn, bruzda: true },
};
const TR = {};
// jeden przejazd przez jedną przeszkodę. dive(m) → czy trzymać „Nurkuj”; bez: ta sama trasa bez przeszkody
async function jedz(k, B, v, dive, bez = false) {
  const { T, Course, Sim } = await gra(), e = k === 'slab' ? { k, u: 0, s: S, len: 270, clear: 4.8, h: 10.8, r: 6, hit: false } : { k, u: 0, s: S, len: 270, h: 5.5, r: 4, hit: false };
  const L = { solids: bez ? [] : [e], amber: B.map((q) => ({ ...q, got: false })).sort((a, b) => a.s - b.s), prompts: [], strikes: [], bells: [], mesas: [], events: [], flats: [k === 'slab' ? [S, 130, .3] : [S, 150, .38]] }, C = TR[k] ||= new Course(T.h, L.flats), m = new Sim(C, L);
  m.s = S - 300; m.x = C.center(m.s); m.psi = C.tangent(m.s); m.v = v; m.y = C.body(m.x, m.s) + .9; m.S = m.s - 700; m.pi = 511; for (let i = 0; i < 512; i++) { const d = (511 - i) * .75; m.ps[i] = m.s - d; m.px[i] = C.center(m.s - d); m.py[i] = C.body(m.px[i], m.ps[i]) + .9; }
  let ok = true; for (let i = 0; i < 3000 && m.s < S + 120; i++) { m.step(1 / 60, { steer: cias(-(m.x - C.center(m.s)) * .055 - (m.psi - C.tangent(m.s + 18)) * 1.1 - m.psiV * .15, -1, 1), dive: dive(m), spur: false }); if (m.ev.some((q) => q.t === 'crash')) ok = false; m.ev.length = 0; }
  return { ok, zebrane: L.amber.filter((q) => q.got).length / L.amber.length * 100 };
}
// osoba zbierająca bursztyn: nurkuje tam, gdzie uzna, że leży pod piaskiem. Każda ma swoją granicę „pod piaskiem”, spóźnienie 0–0,35 s i drżenie ręki 0,05–0,18 s
export async function fizyka(U, n = 40, ziarno = 5) {
  const r = los(ziarno), w = { zbieracz: 0, darmo: 0, dobry: 0 };
  for (const k of ['slab', 'ridge']) { const B = U[k](S), wz = uklad(k, S).zyla;
    for (let i = 0; i < n; i++) { const lag = r() * .35, sg = .05 + r() * .13, seg = podPiaskiem(B, -1.75 + 2 * normalny(r)), a = lag + sg * normalny(r), b = lag + sg * normalny(r); w.zbieracz += (await jedz(k, B, [48, 60, 72][i % 3], (m) => seg.some(([x, y]) => m.s > x - 12 + m.v * a && m.s < y + m.v * b))).ok / n / 2 * 100; }
    for (const v of [48, 60, 72]) { w.darmo += (await jedz(k, B, v, () => false, true)).zebrane / 6; w.dobry += (await jedz(k, B, v, (m) => m.s > wz[0] && m.s < wz[1])).zebrane / 6; } }
  return w;
}
// oś bruzdy: parabola przez trzy punkty trasy, wpisana do shadera piasku
const wShader = (P, l) => [['\nin vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;\nvoid main(){', (t) => t.replace('\nvoid main(){', '\n' + GLSL + '\nvoid main(){')], [' // Solnisko za Wrotami: płytka woda jak lustro', (t) => l.map(([a, b]) => { const [x0, x1, x2] = [a, (a + b) / 2, b].map((s) => P.trasa(s)), c = 2 * x1 - (x0 + x2) / 2, d = b - a; return `if(vS.y>${f3(a - 14)}&&vS.y<${f3(b + 14)}){float k=(vS.y-${f3(a)})/${f3(d)},ax=mix(mix(${f3(x0)},${f3(c)},k),mix(${f3(c)},${f3(x2)},k),k);c=zyla(c,vec2(vS.x-ax,vS.y-${f3(a)}),${f3(d)},uCam.w,1.);}`; }).join('\n') + '\n' + t]].map(([a, f]) => [a, f(a)]);
const wstaw = (G, b) => { const L = G.m.L; L.st ||= L.amber; L.amber = L.st.filter((q) => q.s < 1270 || q.s > 1860 || (q.s > 1490 && q.s < 1620)).concat(b.map((q) => ({ ...q, got: false }))).sort((a, c) => a.s - c.s); G.m.la = 0; };
let Z = null; const gry = (dpr = 1) => (Z ||= (async () => { await lab.strona(64, 64); const P = await poziom(), zyly = [uklad('slab', S).zyla, uklad('ridge', SR).zyla]; const [A, B] = await Promise.all([zywa({ dpr }), zywa({ dpr, podmiany: wShader(P, zyly) })]); return { A, B, P }; })());
// Trzy możliwe kierunki w tym samym miejscu trasy: pod piasek, prosto, w powietrze. Zwraca % trafnych (33 = zgadywanie) na 2 s i 1 s przed ruchem
let K = null; async function kadry() { if (K) return K; const { A, B, P } = await gry(), w = {}; K = w;
  for (const [k, s0] of [['slab', S], ['ridge', SR]]) for (const przed of [2, 1]) for (const dr of [0, 9]) { const zy = uklad(k, s0).zyla[0], s = zy - V * przed + dr; await Promise.all([A.jedz(s), B.jedz(s)]);
    const cam = await A.zrob((G, a) => { const c = G.S.cam, N = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); }, X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], D = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], e = [c.eye[0], c.eye[1], -c.eye[2]], t = [c.at[0], c.at[1], -c.at[2]], f = N([t[0] - e[0], t[1] - e[1], t[2] - e[2]]), r = N(X(f, [0, 1, 0])), u = X(r, f), n = Math.tan(c.fov / 2), C = G.m.C, rz = (ss, y) => { const x = C.center(ss), d = [x - e[0], C.height(x, ss) + y - e[1], -ss - e[2]], z = D(d, f); return [(D(d, r) / (z * n * G.w / G.h) * .5 + .5) * G.w, (.5 - D(d, u) / (z * n) * .5) * G.h]; }; return { cel: rz(a[0], 3), wzrok: rz(a[1], 2) }; }, [zy, s + 2 * V]);
    const x = Math.round(cias(cam.cel[0] - 80, 0, 252)), y = Math.round(cias(cam.cel[1] - 90, 0, 700)), wy = [x, y, 160, 160], E = Math.hypot(x + 80 - cam.wzrok[0], y + 80 - cam.wzrok[1]) / 37, a = uklad(k, s0).zyla, zdj = async (g, b) => { await g.zrob(wstaw, b); return warstwy(naUlamki(await g.kadr(wy))); };
    const dl = [a[0] - s0, a[1] - s0], prosto = await zdj(A, linia(s0, dl[0], dl[1], 8, 4.2)), nad = await zdj(A, luk((a[0] + a[1]) / 2)), pelne = (o) => ({ ...o, m: new Float32Array(o.w * o.h).fill(1) });
    const pod = { 'zwykła wersja (bursztyn na stałej wysokości)': prosto, 'dziś w grze (niżej, ale nad piaskiem)': await zdj(A, linia(s0, dl[0], dl[1], 8, 1)), 'zjazd pod piasek bez bruzdy': await zdj(A, uklad(k, s0).bursztyn.filter((q) => q.s < a[1] + 60)), przepis: await zdj(B, uklad(k, s0).bursztyn.filter((q) => q.s < a[1] + 60)) };
    for (const [n, o] of Object.entries(pod)) { const q = (w[n] ||= {}); (q[przed] ||= []).push({ k, dr, E, kl: [o, prosto, nad].map(pelne) }); } }
  return w; }
export async function obrazem(n) { const w = await kadry(), o = {}; for (const przed of [2, 1]) { let s = 0, i = 0; for (const k of ['slab', 'ridge']) { const l = w[n][przed].filter((q) => q.k === k), kl = [0, 1, 2].map((j) => l.map((q) => q.kl[j])); s += katemS(kl, kl.flat(), l[0].E, { n: 300, ujec: 4 }).M[0][0]; i++; } o[przed] = s / i; } return o; }
export default {
  pytanie: 'Czy ktoś, kto tylko zbiera bursztyn i nie czyta ani słowa, przejedzie płytę i grzbiet?',
  miary: [{ n: 'osoby jadące za bursztynem, które przejeżdżają płytę i grzbiet za pierwszym razem', j: '%', cel: '>', prog: 85 }, { n: 'o ile więcej bursztynu zbiera ten, kto zrobi właściwy ruch', j: 'punktów %', cel: '>', prog: 40 }, { n: 'kierunek „pod piasek” odczytany z kadru gry 1 s przed ruchem (ok. 50 = zgadywanie)', j: '%', cel: '>', prog: 90 }, { n: 'to samo 2 s przed ruchem', j: '%' }],
  warianty: Object.fromEntries(Object.entries(UKLADY).map(([n, U]) => [n, async () => { const f = await fizyka(U), o = await obrazem(n); return [f.zbieracz, f.dobry - f.darmo, o[1], o[2]]; }])),
  // prawdziwa gra: ta sama chwila z dzisiejszym bursztynem i z układem z przepisu, przed płytą i przed grzbietem
  async obraz(lab) {
    Z = null; const { A, B } = await gry(2), L = [], fs = await import('node:fs');
    for (const [k, s0, s, n] of [['slab', S, 1262, 'płyta'], ['ridge', SR, 1600, 'grzbiet']]) { await Promise.all([A.jedz(s), B.jedz(s)]); for (const [g, N, kto] of [[A, 'dziś w grze (niżej, ale nad piaskiem)', 'dziś'], [B, 'przepis', 'przepis']]) { await g.zrob(wstaw, UKLADY[N][k](s0)); const p = path.join(lab.tmp, `ukl-${k}-${kto}.png`); await g.plik(p); L.push({ plik: p, podpis: `${kto}, ${n}`, k }); } }
    const { spawnSync } = await import('node:child_process'); for (const o of L) { const r = spawnSync('python3', ['-I', '-c', "import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]).convert('RGB');w,h=im.size\nim.crop((int(w*.30),int(h*.24),int(w*.92),int(h*.24)+int(w*.52))).save(sys.argv[1])", o.plik]); if (r.status) throw new Error(String(r.stderr)); }
    return lab.arkusz(path.join(lab.dir, 'wynik.webp'), L.map(({ plik, podpis }) => ({ plik, podpis })), { szer: 412, kol: 2, limit: 88000 });
  },
};
