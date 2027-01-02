import path from 'node:path';
import { zGry, postac, POZY6, MATJ, SWIATLA } from '../../warsztat/sceny/jezdziec.mjs';
import { PALETA3 } from '../postac-sylwetka-w-trzech-plamach/kod.mjs';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import { GLSL, DOMYSLNE, VS, FS } from './kod.mjs';
const D = { ...DOMYSLNE, ...JSON.parse(process.env.PYL || '{}') };
const v = (a) => `vec3(${a.map((x) => x.toFixed(3)).join(',')})`;
// pył dokładany do gotowej barwy każdej powierzchni: postaci i grzbietu czerwia pod nią
export const mat = (wz) => MATJ(PALETA3).replace('void kamien', GLSL + ' void kamien').replace('m.ao=1.; m.szor=.55; return; }', 'm.ao=1.; m.szor=.55; PY return; }').replace(/\}$/, 'PY }').replaceAll('PY', wz ? `{ vec4 q=${wz}; m.alb*=1.-q.a; m.szor=mix(m.szor,1.,q.a); m.swiec+=q.rgb; }` : '');
const SZ = `fbm(vec2(pw.x*1.6+.4*pw.y,pw.z*.45+3.),3)`, CI = `cienM(pw+vec3(0.,.25,0.))`, B = v(D.barwa);
export const wzor = (d) => `pylStop(uC,pw,${v(d.srodek)},${v(d.promienie)},${d.ile.toFixed(2)},${B},${SZ},uS,SL,NB,${CI})`;
export const WAR = { 'zwykła wersja': '',
  // płaska kałuża jasnego pyłu na ziemi, bez głębi: barwi tylko podłoże
  'jasna plama na ziemi': `(los.w>.5?vec4(${B}*(SL*.24*(.35+.65*${CI})+NB*1.05),1.)*(.75*exp(-dot(pw.xz*vec2(.9,.6),pw.xz*vec2(.9,.6)))):vec4(0))`,
  // mgła zależna tylko od wysokości: przykrywa tak samo nogi i tło
  'mgła od wysokości': `(vec4(${B}*(SL*.32*(.35+.65*${CI})+NB*1.05),1.)*(1.-exp(-1.6*max(0.,.55-pw.y))))`,
  przepis: wzor(D) };
// obrys ciemnych części dolnej połowy postaci: w ilu miejscach barwa po obu stronach różni się za mało, żeby go zobaczyć
const OK = (lab, d, i) => lab.o.oklab(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
function zlany(lab, d, m, w, h) { let y0 = h, y1 = 0; for (let i = 0; i < w * h; i++) if (m[i * 4] < .5) { const y = i / w | 0; y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const go = y0 + (y1 - y0) * .55, sr = (x, y, we) => { const s = [0, 0, 0]; let n = 0; for (let b = -4; b <= 4; b++) for (let a = -4; a <= 4; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const i = Y * w + X; if ((m[i * 4] < .5) === we) { const q = OK(lab, d, i); for (let c = 0; c < 3; c++) s[c] += q[c]; n++; } } return s.map((q) => q / n); }; let n = 0, z = 0; for (let y = Math.ceil(go); y < y1 - 1; y += 2) for (let x = 2; x < w - 2; x++) { const i = y * w + x; if (m[i * 4] < .5 && (m[i * 4 - 4] >= .5 || m[i * 4 + 4] >= .5)) { const a = sr(x, y, true), b = sr(x, y, false); if (a[0] > .7) continue; n++; if (Math.hypot(...a.map((q, c) => q - b[c])) < .09) z++; } } return 100 * z / n; }
const WID = []; for (const p of ['jazda', 'nurkowanie']) for (const [az, el] of SWIATLA) WID.push({ p, az, k: { udzial: .12, okno: 2.2, ss: 1, az, el } });
// sylwetka i obraz bez pyłu są wspólne dla wszystkich wersji
const wspolne = (lab, W) => (W.w ||= (async () => { const M = postac(POZY6[W.p]); return { M, s: (await zGry(lab, M, { ...W.k, tryb: 'sylwetka', zatlem: false })).d, c: (await zGry(lab, M, { ...W.k, mat: mat('') })).d }; })());
async function licz(lab, wz) {
  let z = 0, t = 0; for (const W of WID) { const { M, s, c } = await wspolne(lab, W), d = wz ? (await zGry(lab, M, { ...W.k, mat: mat(wz) })).d : c, a = zlany(lab, d, s, d.w, d.h); let g = 0, u = 0; for (let i = 0; i < d.w * d.h; i++) if (s[i * 4] < .5) { const q = OK(lab, d, i), r = OK(lab, c, i); g += Math.hypot(...q.map((x, j) => x - r[j])); u++; } z += a / WID.length; t += 100 * g / u / WID.length; if (process.env.PISZ) console.log(W.p, W.az, a.toFixed(1), (100 * g / u).toFixed(1)); }
  return [z, t]; }
export default { pytanie: 'Jak odciąć ciemne nogi postaci od ciemnego podłoża bez sztucznej obwódki?', miary: [{ n: 'obrys ciemnych nóg i szat, którego nie widać na tle', j: '%', cel: '<', prog: 20 }, { n: 'o ile zmienia się barwa samej postaci (ΔE×100)', cel: '<', prog: 5 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, w]) => [k, (lab) => licz(lab, w)])),
  async obraz(lab) { const o = []; for (const n of ['zwykła wersja', 'mgła od wysokości', 'przepis']) for (const [p, i] of [['jazda', 0], ['nurkowanie', 1]]) o.push({ plik: (await zGry(lab, postac(POZY6[p]), { udzial: .2, okno: 2.4, ss: 2, az: SWIATLA[i][0], el: SWIATLA[i][1], mat: mat(WAR[n]) })).plik, podpis: `${n}: ${p}` }); // ta sama mgła jako osobna warstwa nad dowolną sceną: ciemny słup wielkości człowieka na piasku
    const e = await efekt(lab, { ss: 2, w: 272, h: 272, oko: [0, 4.6, -6.2], na: [0, .8, .3], ognisko: 560, akt: AKTY.III, az: 205, el: 30, klocki: [{ s: [0, .85, 0], p: [.28, .85, .2] }] }), W = [{ vs: VS, fs: FS, inst: new Float32Array([...D.srodek, D.ile * .5, ...D.promienie, 0]), na: 2, mieszaj: 'dym', u: { uPr: [0, 0, -6], uBa: [.86, .66, .42] } }]; o.push({ plik: await e.plik(1, W, path.join(lab.tmp, 'ps9.png')), podpis: 'osobna warstwa w scenie' }); await e.zamknij();
    lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 272, kol: 7, limit: 88000 }); } };
