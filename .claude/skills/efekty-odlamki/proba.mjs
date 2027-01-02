import path from 'node:path';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import { kostka } from '../../warsztat/sceny/kostki.mjs';
import * as O from './kod.mjs';
// Prawda: ten sam odłamek jako sztywny klocek liczony krokiem 1/600 s (tarcie 0,7, odbicie 0,15, piasek hamuje 2,5/s). Stałe przepisu dobrane na innym zestawie (ziarno 3), wynik z zestawu 11.
const mem = {}, zbior = (z = 11, n = 60) => (mem[z] ||= (() => { const r = { los: null }; let s = z; const los = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; const d = O.odlamki(los, { ile: n, od: .15 }); return Array.from({ length: n }, (_, i) => { const q = d.subarray(i * 16, i * 16 + 16); return { q, S: kostka({ p: [q[0], q[1], q[2]], v: [q[4], q[5], q[6]], w: [q[8] * q[11], q[9] * q[11], q[10] * q[11]], a: [q[12] * q[7] * .78, q[13] * q[7] * .78, q[14] * q[7] * .78], czas: 6, co: .1 }) }; }); })());
const upadek = (q) => (q[5] + Math.sqrt(q[5] ** 2 + 19.6 * (q[1] - q[7] * .62))) / 9.8;
// każdy wariant: miejsce i kąt obrotu odłamka w chwili t
const WAR = {
  // dzisiejszy wzór z gry (opór 0,25, po upadku y zatrzymane na ziemi, reszta leci dalej, obrót z zegara), tu z prawdziwym ciążeniem, żeby porównać sam upadek
  'zwykła wersja': (q, t) => { const e = (1 - Math.exp(-.25 * t)) / .25; return [q[0] + q[4] * e, Math.max(q[7] * .3, q[1] + q[5] * e - 4.9 * t * t), q[2] + q[6] * e, q[11] * t]; },
  'staje tam, gdzie spadł': (q, t) => { const u = Math.min(t, upadek(q)); return [q[0] + q[4] * u, q[1] + q[5] * u - 4.9 * u * u, q[2] + q[6] * u, q[11] * u]; },
  'jedno odbicie, prędkość × 0,5': (q, t) => { const T = upadek(q), w = 9.8 * T - q[5], a = Math.max(0, t - T), x = Math.min(t, T) + .5 * (1 - Math.exp(-.25 * a)) / .25; return [q[0] + q[4] * x, t < T ? q[1] + q[5] * t - 4.9 * t * t : Math.max(q[7] * .62, q[7] * .62 + .3 * w * a - 4.9 * a * a), q[2] + q[6] * x, q[11] * t]; },
  przepis: (q, t) => { const m = O.miejsce([q[0], q[1], q[2]], [q[4], q[5], q[6]], q[7], q[11], t); return [...m.p, m.lot + m.tocz]; },
};
const wariant = (n) => async (lab) => {
  const f = WAR[n], Z = zbior(); let s = 0, k = 0, dr = 0, dp = 0, zle = 0, lezy = 0;
  for (const { q, S } of Z) { const z = Math.hypot(S.at(-1).p[0] - q[0], S.at(-1).p[2] - q[2]); for (const c of S) { const m = f(q, c.t); s += Math.hypot(m[0] - c.p[0], m[1] - c.p[1], m[2] - c.p[2]) / z; k++; }
    const a = S.find((c) => c.styk); if (a) { const b = S.at(-1), x = f(q, a.t), y = f(q, 6); dr += Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]); dp += Math.hypot(y[0] - x[0], y[2] - x[2]); }
    const c = S[50]; if (Math.hypot(...c.v) < .1) { lezy++; const u = f(q, 5), v = f(q, 5.1); if (Math.hypot(v[0] - u[0], v[1] - u[1], v[2] - u[2]) > .02 || Math.abs(v[3] - u[3]) > .05) zle++; } }
  let mm = null; if (n === 'przepis') { // ten sam wzór w shaderze: 60 odłamków × 60 chwil
    const d = new Float32Array(60 * 4 * 4); Z.forEach(({ q }, i) => d.set(q, i * 16)); const g = await lab.licz(O.GLSL() + `uniform sampler2D tD;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(tD,ivec2(p.x*4,0),0),b=texelFetch(tD,ivec2(p.x*4+1,0),0),c=texelFetch(tD,ivec2(p.x*4+2,0),0);vec3 k;vec3 m=odlamek(a.xyz,b.xyz,b.w,c.w,float(p.y)*.1,k);o=vec4(m,k.y);}`, { w: 60, h: 60, tek: { tD: { dane: d, w: 240, h: 1 } } }); mm = 0;
    Z.forEach(({ q }, i) => { for (let j = 0; j < 60; j++) { const m = f(q, j * .1), e = (j * 60 + i) * 4; mm = Math.max(mm, 1000 * Math.hypot(m[0] - g[e], m[1] - g[e + 1], m[2] - g[e + 2])); } }); }
  return [100 * Math.abs(dp - dr) / dr, 100 * zle / lezy, 100 * s / k, mm]; };
export default {
  pytanie: 'Z rozbitego muru leci 60 odłamków. Jak policzyć upadek jednym wzorem, żeby wyglądał jak upadek kamienia, a nie jak ślizg po lodzie?',
  miary: [{ n: 'droga po pierwszym uderzeniu w ziemię: różnica od prawdziwego klocka (%)', cel: '<', prog: 20 }, { n: 'rusza się albo kręci, gdy prawdziwy klocek już leży (% w 5. sekundzie)', cel: '<', prog: 5 }, { n: 'średni błąd położenia przez 6 s (% zasięgu)', cel: '<', prog: 13 }, { n: 'największa różnica między wzorem w JS a shaderem (mm)', cel: '<', prog: 20 }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = []; for (const [n, T] of [['dziś', 2], ['przepis', .6], ['przepis', 2], ['przepis', 5]]) { const e = await efekt(lab, { h: 420, oko: [0, 8, -36], na: [0, 4, 0], klocki: [{ s: [-13, 9, 14], p: [4, 9, 4] }], akt: AKTY.III, ss: 2 }), i = O.odlamki(lab.los(5), { ile: 70, od: .14, do: 1.3, v: 10, R: 3, y: 5 });
    // dzisiejszy tor tym samym rysunkiem kamieni, żeby porównać sam ruch
    const W = O.warstwy(i); if (n === 'dziś') for (const w of W) w.vs = w.vs.replace(/vec3 odlamek\([\s\S]*?\n return [^\n]*\n/, 'vec3 odlamek(vec3 p0,vec3 v0,float r,float ob,float t,out vec3 a){float e=(1.-exp(-.25*t))/.25;a=vec3(ob*t,0.,0.);vec3 p=p0+v0*e;p.y=max(r*.3,p.y-4.9*t*t);return p;}\n'); o.push({ plik: await e.plik(T, W, path.join(lab.tmp, `o${o.length}.png`)), podpis: `${n}, ${String(T).replace('.', ',')} s` }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 412, kol: 2 }); },
};
