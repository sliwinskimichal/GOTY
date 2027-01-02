import path from 'node:path';
import { efekt, jasnosc } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as D from '../../warsztat/sceny/efekt-dzis.mjs';
import * as K from '../efekty-pyl-uderzenia/kod.mjs';
import * as F from './kod.mjs';
// Uderzenie 45 m od kamery. Blisko kamery stoi głaz, za uderzeniem dwie wieże. Front fali: okrąg na ziemi o znanym promieniu.
const KL = [{ s: [-7, 3, -24], p: [2.6, 5, 2] }, { s: [24, 12, 22], p: [4, 12, 4] }, { s: [-15, 7, 12], p: [3, 7, 3] }], SC = (o = {}) => ({ h: 420, na: [0, 7, 0], klocki: KL, akt: AKTY.III, ...o }), SR = [0, 0, 0];
// zwykły sposób z poradników: koło na ekranie, stała prędkość, samo przesunięcie obrazu, bez patrzenia na głębię
const KOLO = `uniform vec4 uFa,uFb;vec3 po(vec2 p){if(uFb.w<.5)return scena(p).rgb;vec3 m=uFa.xyz-uOko;vec2 sr=(vec2(dot(m,uP),dot(m,uG))/dot(m,uF))*uF0+R*.5;float r=uFa.w*uF0/dot(m,uF),b=distance(p,sr),q=(b-r)/(uFb.x*uF0/dot(m,uF)),a=uFb.y*q*exp(-q*q)*1.6;return scena(p+normalize(p-sr+1e-3)*a*R.x/412.).rgb;}`;
const LAM = F.GLSL.replace(/ \/\/ ziemia i mury[^]*? return c.rgb;/, ' return c.rgb;'), kurz = (r) => [{ vs: K.VS, fs: K.FS, inst: K.kleby(r, { ...K.DOMYSLNE, R: 24, T: F.DOMYSLNE.T, niesie: [0, 0] }), u: { uWi: [1.2, 0] } }];
const WAR = { 'zwykła wersja': { l: (r) => D.warstwy(D.ring(r)) }, 'koło na ekranie': { po: KOLO }, 'samo załamanie, z głębią': { po: LAM }, przepis: { po: F.GLSL, l: kurz } };
const klatka = (e, n, t, r) => e.klatka(t, WAR[n].l ? WAR[n].l(r) : [], WAR[n].po ? { glsl: WAR[n].po, u: F.wektory(t, SR) } : null);
const wariant = (n) => async (lab) => {
  const e = await efekt(lab, SC()), j0 = jasnosc(await e.klatka(0, [])), w = e.w, h = e.h; let wid = 0, m = 0, obce = 0, ob = 0;
  const rozm = (j) => { const o = new Float32Array(w * h); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let s = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) s += (j[(y + b) * w + x + a] - j0[(y + b) * w + x + a]) * (a ? 1 : 2) * (b ? 1 : 2); o[y * w + x] = Math.abs(s / 16); } return o; };
  // głaz przy kamerze: jego piksele (prostokąt rzutu przedniej ściany, lekko zwężony)
  const A = e.rzut([-9.2, 7.6, -26]), B = e.rzut([-4.8, .6, -26]); for (const t of [.05, .1, .17, .25]) { const d = rozm(jasnosc(await klatka(e, n, t, lab.los(5)))), r = F.promien(t);
    for (let i = 0; i < 72; i++) { const a = i / 72 * 6.2832, q = e.rzut([Math.cos(a) * r, .1, Math.sin(a) * r]); if (q[2] < 3 || q[0] < 6 || q[0] > w - 7 || q[1] < 6 || q[1] > h - 7 || (q[0] > A[0] - 4 && q[0] < B[0] + 4 && q[1] > A[1])) continue; m++; let c = 0; for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) c = Math.max(c, d[((q[1] | 0) + y) * w + (q[0] | 0) + x]); if (c > .045) wid++; }
    }
  // front dochodzi do głazu po 0,11 s; wcześniej nic na głazie nie ma prawa drgnąć
  for (const t of [.02, .035, .05, .06]) { const d = rozm(jasnosc(await e.klatka(t, [], WAR[n].po ? { glsl: WAR[n].po, u: F.wektory(t, SR) } : null))); for (let y = Math.max(1, A[1] | 0); y < Math.min(h - 1, B[1]); y++) for (let x = Math.max(1, A[0] | 0); x < B[0]; x++) { ob++; if (d[y * w + x] > .02) obce++; } }
  const k = rozm(jasnosc(await klatka(e, n, .5, lab.los(5)))); let poz = 0; for (let i = 0; i < k.length; i++) if (k[i] > .045) poz++; await e.zamknij(); return [100 * wid / m, 100 * obce / ob, 100 * poz / k.length]; };
export default {
  pytanie: 'Coś wielkiego uderza w pustynię. Jak pokazać falę, która biegnie po ziemi, skoro piasek i niebo nie mają wzoru, który mogłaby wygiąć?',
  miary: [{ n: 'front fali widoczny we właściwym miejscu (% okręgu, pierwsze 0,25 s)', cel: '>', prog: 80 }, { n: 'głaz przy kamerze, przed falą: zmieniony choć nie powinien (% pikseli)', cel: '<', prog: 2 }, { n: 'kadr zmieniony pół sekundy po uderzeniu (%)' }],
  warianty: Object.fromEntries(Object.keys(WAR).map((n) => [n, wariant(n)])),
  async obraz(lab) { const o = [], e = await efekt(lab, SC({ ss: 2 })); for (const [n, t] of [['zwykła wersja', .1], ['koło na ekranie', .1], ['samo załamanie, z głębią', .1], ['przepis', .05], ['przepis', .1], ['przepis', .25]]) o.push({ plik: await e.plik(t, WAR[n].l ? WAR[n].l(lab.los(5)) : [], path.join(lab.tmp, `u${o.length}.png`), WAR[n].po ? { glsl: WAR[n].po, u: F.wektory(t, SR) } : null), podpis: `${n === 'zwykła wersja' ? 'dziś' : n}, ${String(t).replace('.', ',')} s` }); await e.zamknij(); lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 300, kol: 3 }); },
};
