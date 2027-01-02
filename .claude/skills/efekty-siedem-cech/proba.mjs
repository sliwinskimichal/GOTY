import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import { uderzenie } from '../../warsztat/sceny/uderzenie.mjs';
import { wymiary } from '../efekty-fazy-uderzenia/kod.mjs';
import * as C from './kod.mjs';
// Zdrowy efekt (całe uderzenie z gotowych przepisów) psujemy na dwanaście sposobów. Wiadomo, co zepsuto, więc wiadomo, czy przegląd nazwał właściwą wadę.
const owin = (l, kod) => ({ ...l, fs: l.fs.replace(/void\s+main\s*\(\s*\)/, 'void glowny()') + `\nvoid main(){glowny();float C=T+${(l.od || 0).toFixed(4)};${kod}}` }), dziur = (f) => `{vec2 q=floor(gl_FragCoord.xy);if(fract(sin(dot(q,vec2(12.99,78.23)))*43758.)>${f})discard;}`;
const wsz = (W, f) => W.map((l) => owin(l, l.mieszaj === 'kryje' ? f(true) : f(false)));
const lustrzane = (W) => W.map((l) => { const o = new Float32Array(l.inst), n = (l.na || 3) * 4, k = o.length / n; if (l.rola === 'sciana' || l.rola === 'ziarna') { const g = (s) => s.replace('(1.+.10*sin(3.*f+uB3.z*1.7)+.09*sin(5.*f+uB3.z*4.1)+.07*sin(8.*f+uB3.z*2.3))', '(1.+.16*cos(4.*f))').replace('vec2 c=vec2(cos(vD.x),sin(vD.x));', 'vec2 c=vec2(abs(cos(vD.x)),sin(vD.x));'); if (l.rola === 'ziarna') for (let i = 0; i < k >> 1; i++) { o.set(o.subarray(i * n, i * n + n), (i + (k >> 1)) * n); o[(i + (k >> 1)) * n] = Math.PI - o[i * n]; } return { ...l, inst: o, vs: g(l.vs), fs: g(l.fs) }; } for (let i = 0; i < k >> 1; i++) { const a = i * n, b = (i + (k >> 1)) * n; if (l.rola === 'styk') { o.set([Math.PI / 2 + (i + .5) / (k >> 1) * Math.PI, .75, .7, .35], a); o.set(o.subarray(a, a + n), b); o[b] = Math.PI - o[a]; } else { o.set(o.subarray(a, a + n), b); o[b] = -o[a]; o[b + 4] = -o[a + 4]; } } return { ...l, inst: o, u: l.rola === 'pyl' ? { uWi: [0, 0] } : l.u }; });
export const WADLIWE = {
  rozsypane: (u) => u().filter((l) => l.rola === 'ziarna'), blade: (u) => wsz(u().filter((l) => l.rola !== 'ziarna'), () => 'o*=.10;'), 'za małe': (u) => u({ L: 1 }), 'za wielkie': (u) => u({ L: 13 }),
  'nic nie zostaje': (u) => u().filter((l) => l.rola !== 'pyl'), 'nie dotyka ziemi': (u) => u({ p: [0, 10, 0] }).filter((l) => l.rola !== 'pyl'), narasta: (u) => wsz(u(), (k) => (k ? dziur('smoothstep(0.,.7,C)') : 'o*=smoothstep(0.,.7,C);')),
  'nie widzi słońca': (u) => wsz(u(), () => 'o.rgb=mix(vec3(.55,.33,.15),vec3(.8,.52,.27),.5)*2.1*o.a;'), wypalone: (u) => wsz(u(), () => 'o.rgb=mix(vec3(12.),o.rgb,smoothstep(.35,.6,C))*mix(o.a,1.,smoothstep(.35,.6,C));'),
  symetryczne: (u) => lustrzane(u()), miga: (u) => wsz(u(), (k) => (k ? dziur('(mod(floor(C*60.+.5),2.)<.5?1.:.4)') : 'o*=mod(floor(C*60.+.5),2.)<.5?1.:.4;')), ucięte: (u) => wsz(u(), () => 'if(C>.95)discard;'),
};
const Q = 2, SC = (o = {}) => ({ w: 412 / Q, h: 420 / Q, ognisko: 618 / Q, na: [0, 7, 0], ...o });
// zestaw: [akt, ziarno, siła]; progi były dobierane na zestawie strojenia, wynik liczy się na innym akcie, innych ziarnach i innych siłach
export const STROJENIE = [['III', 3, 1], ['III', 4, .5]], OCENA = [['I', 21, .85], ['I', 22, .6], ['V', 23, .7]];
export async function zbadaj(lab, zestaw, jak) {
  let dobre = 0, ile = 0, zarzuty = 0, falszywe = 0, zdrowe = 0, klatek = 0; const opis = [];
  await Promise.all(zestaw.map(async ([akt, z, s]) => { const e = await efekt(lab, SC({ akt: AKTY[akt] })), e2 = await efekt(lab, SC({ akt: AKTY[akt], az: AKTY[akt].az + 150 })), pusta = await e.klatka(0, []), pusta2 = await e2.klatka(0, []), c = e.rzut([0, 0, 0]), u = (o) => uderzenie(lab.los(z), s, o), px = wymiary(s).R * 618 / Q / c[2];
    for (const [n, f] of [['zdrowy', (q) => q()], ...Object.entries(WADLIWE)]) { const W = f(u); let m = 0; const r = await jak({ klatka: (T) => { m++; return e.klatka(T + 1e-4, W); }, pusta, srodek: [c[0], c[1]], promien: px, drugie: { klatka: (T) => { m++; return e2.klatka(T + 1e-4, W); }, pusta: pusta2 } }); klatek = Math.max(klatek, m); opis.push([akt, s, n, r.wady.map((v) => v.klucz).join(', ') || '-', r.liczby]); if (n === 'zdrowy') { zdrowe++; falszywe += r.wady.length; } else { ile++; zarzuty += r.wady.length; if (r.wady.some((v) => v.klucz === n)) dobre++; } }
    await e.zamknij(); await e2.zamknij(); })); return { trafione: 100 * dobre / ile, zarzuty: zarzuty / ile, falszywe: falszywe / zdrowe, klatek, opis };
}
// sześć flag ze zbioru effekseer-vfx-skill (MIT): próg widoczności, wypalenie, martwy ogon, ucięcie, spóźniony szczyt, długa biel
const flagi = async (o) => { const r = await C.przeglad({ ...o, drugie: null }), M = r.pasek, Em = Math.max(...M.map((m) => m.E)), w = []; if (Math.max(...M.map((m) => m.P)) < .0025) w.push('blade'); if (M.filter((m) => m.B > .1).length > 2) w.push('wypalone'); if (M.at(-1).E < .05 * Em) w.push('nic nie zostaje'); if (M.at(-1).P > .0025 && M.at(-1).E > .35 * Em) w.push('ucięte'); if (M.find((m) => m.E >= .999 * Em).T > .1 + 1 / 60) w.push('narasta'); return { wady: w.map((klucz) => ({ klucz })), liczby: r.liczby }; };
const SPOSOBY = { 'zwykła wersja: jedna klatka': (o) => C.przeglad({ ...o, drugie: null, tylko: [.5] }), 'sześć flag z paska klatek': flagi, przepis: (o) => C.przeglad(o) };
export default {
  pytanie: 'Efekt zepsuto na jeden z dwunastu sposobów. Czy da się automatem nazwać, co jest nie tak, zanim ktoś go obejrzy?',
  miary: [{ n: 'nazwana właściwa wada (% z 36 zepsutych efektów)', cel: '>', prog: 85 }, { n: 'fałszywe zarzuty na jeden zdrowy efekt', cel: '<', prog: .4 }, { n: 'zarzutów na jeden zepsuty efekt' }, { n: 'klatek do narysowania na jeden przegląd' }],
  warianty: Object.fromEntries(Object.entries(SPOSOBY).map(([n, f]) => [n, async (lab) => { const r = await zbadaj(lab, OCENA, f); return [r.trafione, r.falszywe, r.zarzuty, r.klatek]; }])),
};
