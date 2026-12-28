// Dalekie góry bez siatki: osiem szczytów stojących w prawdziwych miejscach świata, rysowanych w shaderze nieba. Rosną i rozsuwają się przed jadącym, a nad celem zostaje przerwa.
import { szum, GLSL as SZUM } from '../teren-szum-bez-kratki/kod.mjs';
// x: metry w bok od osi świata, s: metry wzdłuż trasy, H: wysokość, W: połowa szerokości u podstawy, T: ile rysunku zostaje w mgle, z: ziarno. Od najdalszego do najbliższego
export const SZCZYTY = [
  { x: -11600, s: 54000, H: 6700, W: 10500, T: .30, z: 1.7 }, { x: 11200, s: 50000, H: 5400, W: 9500, T: .33, z: 6.2 }, { x: -5200, s: 46000, H: 2300, W: 5200, T: .38, z: 3.9 }, { x: 6100, s: 44000, H: 2700, W: 5200, T: .42, z: 8.4 },
  { x: -8300, s: 35000, H: 3300, W: 6400, T: .52, z: 5.1 }, { x: 9000, s: 33000, H: 2900, W: 6000, T: .55, z: 2.6 }, { x: -6400, s: 24500, H: 1500, W: 4000, T: .68, z: 9.3 }, { x: 7300, s: 23000, H: 1700, W: 4200, T: .70, z: 4.4 }];
// raz na klatkę: [azymut, połowa szerokości, wysokość (radiany), T] każdego szczytu widzianego z (x, s)
export function rzut(x, s, szczyty = SZCZYTY, o = new Float32Array(szczyty.length * 4)) { szczyty.forEach((p, i) => { const a = p.x - x, b = p.s - s, r = Math.hypot(a, b); o[i * 4] = Math.atan2(a, b); o[i * 4 + 1] = Math.atan(p.W / r); o[i * 4 + 2] = Math.atan(p.H / r); o[i * 4 + 3] = p.T; }); return o; }
// kształt grani w układzie szczytu: v od −1 do 1, wynik 0…1. Szczyt lekko z boku, stoki poszarpane, podstawa schodzi do zera
export function gran(v, z) { const c = .18 * Math.sin(z * 7), t = v < c ? (v + 1) / (c + 1) : (1 - v) / (1 - c); if (t <= 0) return 0; const a = 1 - Math.abs(szum(v * 2.3 + z * 3, z)), b = 1 - Math.abs(szum(v * 6.1 - z, z + 4)); return Math.max(0, Math.min(1.08, t ** 1.15 * (.66 + .4 * a) + .07 * (b - .6) * Math.min(1, t * 4))); }
export function elewacja(az, r, szczyty = SZCZYTY) { let m = 0; szczyty.forEach((p, i) => { const v = (az - r[i * 4]) / r[i * 4 + 1]; if (Math.abs(v) < 1) m = Math.max(m, r[i * 4 + 2] * gran(v, p.z)); }); return m; }
export const GLSL = SZUM + `
const float ZIARNA[8]=float[8](${SZCZYTY.map((p) => p.z.toFixed(2)).join(',')});uniform vec4 uSzczyty[8];
float graN(float v,float z){float c=.18*sin(z*7.),t=v<c?(v+1.)/(c+1.):(1.-v)/(1.-c);if(t<=0.)return 0.;float a=1.-abs(szumB(vec2(v*2.3+z*3.,z)).x),b=1.-abs(szumB(vec2(v*6.1-z,z+4.)).x);return clamp(pow(t,1.15)*(.66+.4*a)+.07*(b-.6)*min(1.,t*4.),0.,1.08);}
// c: barwa nieba w tym pikselu; az, el: kierunek promienia w radianach; slonce: z której strony świeci (+1 z prawej); cien, swiatlo: przez co mnożyć niebo na stoku ciemnym i jasnym, na przykład (.42,.44,.54) i (.90,.80,.70)
// Góra bierze barwę z nieba, które zasłania, więc nigdy nie jest od niego jaśniejsza i przy podstawie w nim niknie
vec3 gory(vec3 c,float az,float el,float slonce,vec3 cien,vec3 swiatlo){if(el>.32||el<-.02)return c;vec3 n=c;
 for(int i=0;i<8;i++){vec4 p=uSzczyty[i];float v=(az-p.x)/p.y;if(abs(v)>=1.||el>p.z*1.1)continue;float z=ZIARNA[i],H=p.z*graN(v,z),q=smoothstep(-.0009,.0009,H-el);if(q<=0.)continue;
  float k=clamp(el/p.z,0.,1.),f=(v-.18*sin(z*7.))/(1.12-k),r=szumB(vec2(f*2.7+z,k*.5+z)).x+.45*szumB(vec2(f*7.3-z,k*1.1)).x,lit=smoothstep(-.75,.75,r+slonce*clamp(f*1.4,-.45,.45)),T=min(1.,p.w*1.25)*smoothstep(-.15,.75,k); // f: żebra rozchodzą się od szczytu jak wachlarz
  c=mix(c,n*mix(vec3(1.),mix(cien,swiatlo,lit),T),q);}return c;}
`;
