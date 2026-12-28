// Czy dalekie góry rosną i rozsuwają się przed jadącym jak prawdziwe, bez ani jednego trójkąta?
import path from 'node:path';
import { SZCZYTY, rzut, gran, elewacja, GLSL } from './kod.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
const PX = 630, W = 412, az = (i) => (i + .5 - W / 2) / PX, MIEJSCA = [[0, 0], [60, 3500], [-80, 7000], [100, 10500], [0, 13500]];
const linia = (r) => Array.from({ length: W }, (_, i) => elewacja(az(i), r));
const start = rzut(0, 0), WAR = {
  'zwykła wersja': () => linia(start), // jeden obraz na niebie
  'dwie warstwy przewijane': (x, s) => { const a = start.slice(); for (let i = 0; i < 8; i++) a[i * 4] *= 1 + s * (i < 4 ? 1 / 70000 : 1 / 32000); return linia(a); },
  przepis: (x, s) => linia(rzut(x, s)),
};
// prawda: obrys stożków o tym samym zarysie, każdy punkt grani rzucony osobno z prawdziwego miejsca w świecie
function prawda(x, s) { const o = new Array(W).fill(0); for (const p of SZCZYTY) { const a = p.x - x, b = p.s - s, r = Math.hypot(a, b); let i0 = null, e0 = 0; for (let v = -1; v <= 1; v += .002) { const u = a + b / r * v * p.W, w = b - a / r * v * p.W, i = Math.atan2(u, w) * PX + W / 2 - .5, e = Math.atan(p.H * gran(v, p.z) / Math.hypot(u, w)); if (i0 !== null) for (let k = Math.max(0, Math.ceil(Math.min(i0, i))); k <= Math.min(W - 1, Math.max(i0, i)); k++) o[k] = Math.max(o[k], e0 + (e - e0) * (i === i0 ? 0 : (k - i0) / (i - i0))); i0 = i; e0 = e; } } return o; }
export const blad = (f) => { let e = 0, n = 0; for (const [x, s] of MIEJSCA) { const a = f(x, s), b = prawda(x, s); for (let i = 0; i < W; i++) { e += Math.abs(a[i] - b[i]) * PX; n++; } } return e / n; };
const przerwa = (f) => Math.min(...MIEJSCA.map(([x, s]) => { const a = f(x, s); let c = 0, m = 0, b = 0, n = 0; a.forEach((v, i) => { if (Math.abs(az(i)) < .05) { c += v; m++; } else if (Math.abs(az(i)) > .12) { b += v; n++; } }); return (b / n - c / m) * 57.3; }));
const rosnie = (f) => Math.max(...f(...MIEJSCA[4])) / Math.max(...f(0, 0));
const FS = (a) => GLSL + `void main(){vec2 p=(gl_FragCoord.xy-vec2(206.,80.))/${PX}.;float el=p.y;vec3 M=vec3(${a.haze.map((v) => (v * .86).toFixed(3))}),N=vec3(${a.niebo.map((v) => v.toFixed(3))}),c=mix(M,N,clamp(el/.244,0.,1.));
 c=gory(c,p.x,el,1.,M,vec3(${a.niebo.map((v, i) => (v * [.40, .36, .42][i]).toFixed(3))}),vec3(${a.haze.map((v, i) => (v * [.62, .56, .54][i]).toFixed(3))}));if(el<0.)c=mix(M,vec3(.80,.52,.26),clamp(-el*9.,0.,1.));c*=${(a.exp * .98).toFixed(3)};c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);o=vec4(pow(c,vec3(1./2.2)),1.);}`;
export default {
  pytanie: 'Czy dalekie góry rosną i rozsuwają się przed jadącym jak prawdziwe, bez ani jednego trójkąta?',
  miary: [{ n: 'błąd linii gór wobec prawdziwej perspektywy, średnio na trasie', j: 'px', cel: '<', prog: 2 }, { n: 'ile razy najwyższy szczyt rośnie od startu do mety', cel: '>', prog: 1.3 }, { n: 'przerwa nad celem: o ile boki stoją wyżej, najgorsze miejsce', j: '°', cel: '>', prog: 1 }, { n: 'liczby wysyłane na klatkę' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, async () => [blad(f), rosnie(f), przerwa(f), { przepis: 32, 'zwykła wersja': 0 }[k] ?? 2]])),
  async obraz(lab) { const o = []; for (const [k, s] of [['II', 1500], ['III', 7000], ['V', 13000]]) o.push({ plik: await lab.rysuj(FS(AKTY[k]), { w: 412, h: 260, u: { uSzczyty: [...rzut(0, s)] } }), podpis: `akt ${k}, ${s} m trasy` }); await lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 330, kol: 3, limit: 60000 }); },
};
