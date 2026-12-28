// Dwanaście prawdziwych kadrów z trasy, w których niebo za plecami sceny można podmienić własnym shaderem: cel na horyzoncie, chmury, burza, gwiazdy. Kadry robi niebo.cjs i niebo.py.
import { lab } from '../lab.mjs';
import { OPIS, tlo } from './ekran.mjs';
export const MIEJSCA = Array.from({ length: 12 }, (_, i) => OPIS['niebo-' + i].s), W = 412, H = 915;
const N = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const PIX = new Map(); let S = null;
// plik z sceny/ekrany → { dane: Uint8Array RGBA od góry, w, h }
export function piksele(n) { if (!PIX.has(n)) PIX.set(n, (async () => { S ||= lab.strona(64, 64); const p = await S, s = await p.evaluate(async (u) => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let t = ''; for (let k = 0; k < d.length; k += 32768) t += String.fromCharCode.apply(null, d.subarray(k, k + 32768)); return [btoa(t), c.width, c.height]; }, tlo(n)); return { dane: new Uint8Array(Buffer.from(s[0], 'base64')), w: s[1], h: s[2] }; })()); return PIX.get(n); }
export const kamera = (i) => { const o = OPIS['niebo-' + i], { oko: e, na: t, pole } = o.kamera, f = N([t[0] - e[0], t[1] - e[1], e[2] - t[2]]), r = N(X(f, [0, 1, 0])), g = X(r, f); return { s: o.s, oko: e, f, r, g, k: Math.tan(pole / 57.29578 / 2), wrota: o.wrota }; };
export const NAGL = `uniform sampler2D tT,tM;uniform vec3 uF,uP,uG,uOko;uniform float uK,uS;
vec3 lin(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}vec3 srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
vec3 kier(vec2 p){vec2 q=p/R*2.-1.;return normalize(uF+uP*q.x*uK*R.x/R.y+uG*q.y*uK);}`;
// glsl: vec3 niebo(vec3 c, vec3 d) – c barwa nieba w tym miejscu (liniowo), d kierunek (y w górę, −z w stronę wrót). Uniformy: uOko (x, y, s), uS metry trasy
export async function zNiebem(i, glsl, { u = {}, tek = {}, rysuj = false, w = W, h = H } = {}) {
  const K = kamera(i), f = NAGL + glsl + `
void main(){vec2 v=gl_FragCoord.xy/R;v.y=1.-v.y;vec3 b=texture(tT,v).rgb;float m=texture(tM,v).r;vec3 c=m>.002?srgb(niebo(lin(b),kier(gl_FragCoord.xy))):b;o=vec4(mix(b,c,m),m);}`;
  const q = { w, h, u: { uF: K.f, uP: K.r, uG: K.g, uK: K.k, uS: K.s, uOko: K.oko, ...u }, tek: { tT: await piksele('niebo-' + i), tM: await piksele(`niebo-${i}-m`), ...tek } }; return rysuj ? lab.rysuj(f, q) : lab.licz(f, q);
}
