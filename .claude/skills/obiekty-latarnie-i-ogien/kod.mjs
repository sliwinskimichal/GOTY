// Ogień i latarnie: tempo migotania wynika z wielkości ognia, płomień ma barwę zamiast bieli, a światło jest ciepłą plamą w chłodnym cieniu.
import { Zbior } from '../obiekty-zestaw-klockow/kod.mjs';
import { obrotowa } from '../obiekty-kopula-i-minaret/kod.mjs';
// tempo pulsowania ognia o średnicy D metrów: im większy ogień, tym wolniej oddycha (zależność znana z badań pożarów)
export const tempo = (D) => 1.5 / Math.sqrt(D);
export const OGIEN = `
float ogSz(float x, float z){ float i=floor(x), f=x-i; f=f*f*(3.-2.*f); return mix(los1(vec2(i,z)),los1(vec2(i+1.,z)),f)*2.-1.; }
// jasność ognia w chwili t, średnio 1: oddech o tempie 1,5/√D, na nim szum coraz słabszy ku górze pasma i rzadkie przygaśnięcia od podmuchu
float migot(float t, float D, float z){ float f=1.5/sqrt(D), fi=6.2832*(f*t+.10*ogSz(t*f*.35,z*37.+3.)+z); float o=sin(fi)*.5+sin(fi*2.+1.)*.16; float s=ogSz(t*f*.45,z*91.)*.55+ogSz(t*f*2.3,z*57.)*.22+ogSz(t*f*5.1,z*23.)*.10; float g=smoothstep(.62,.95,ogSz(t*f*.16,z*71.+9.)); return max(.25,1.+.30*o+.24*s-.42*g); }
// płomień: q.x −1…1, q.y 0…1 (podstawa → czubek). Zwraca barwę (liniową) i krycie
vec4 plomien(vec2 q, float t, float D, float z){ float v=1.5/sqrt(D), y=q.y, n1=fbm(vec2(q.x*1.1+z*7.,y*1.5-t*v*.9),3), n2=fbm(vec2(q.x*2.6-z*3.,y*3.4-t*v*1.5),3); float x=q.x+(n1*1.05+n2*.5)*y*y*1.1+(ogSz(t*v*.5,z*13.)*.18)*y; float sz=.60*pow(max(1.-y,0.),.72)*smoothstep(-.10,.20,y)+.02, j=1.-abs(x)/(sz*(1.+.55*n2)); j-=smoothstep(.22,1.,y)*(.20+1.35*max(n2+.18,0.)); float a=smoothstep(0.,.30,j)*smoothstep(0.,.09,y); float T=clamp(j*1.15-y*.42+.10+n1*.25,0.,1.); vec3 c=mix(vec3(.85,.085,.010),vec3(2.6,.62,.055),smoothstep(0.,.42,T)); c=mix(c,vec3(3.6,1.75,.36),smoothstep(.42,.92,T)); return vec4(c*mix(.75,1.,smoothstep(0.,.25,y)),a); }
// światło ognia w punkcie p: maleje z kwadratem odległości, r – promień płomienia (bez niego tuż obok robi się biała plama). moc w jednostkach słońca × m²
const vec3 OGN=vec3(1.,.37,.085);
vec3 blask(vec3 p, vec3 N, vec3 L, float moc, float r){ vec3 d=L-p; float k=dot(d,d); d/=sqrt(k); return OGN*moc*max(dot(N,d)*.88+.12,0.)/(k+r*r*4.); }
// misa zasłania światło pod spodem: d – kierunek od ognia do punktu
float misa(vec3 d){ return smoothstep(-.93,-.62,-abs(min(d.y,0.))); }
// ażurowa latarnia: dziurki w kształcie ośmioramiennych gwiazd rzucają wzór na ściany. d – kierunek od latarni, n – gwiazd w obwodzie, mg – rozmycie (rośnie z odległością)
float azur(vec3 d, float n, float mg){ float lo=atan(d.x,d.z)/6.2832*n, la=asin(clamp(d.y,-1.,1.))/1.5708*n*.25; float rz=floor(la); vec2 q=vec2(fract(lo+rz*.5)-.5,fract(la)-.5); q.x*=max(.25,sqrt(1.-d.y*d.y)); q=abs(q); float g=min(max(q.x,q.y),(q.x+q.y)*.7071), m=smoothstep(.20+mg,.20-mg,g); return m*smoothstep(.97,.80,abs(d.y)); }
`;
// misa na postumencie: K 1 – metal, 0 – kamień; ogień stawiaj na wysokości `ogien`
export function kosz({ r = .42, h = 1.25, ziarno = 1 } = {}) { const z = new Zbior(ziarno); z.blok([0, .10, 0], [r * .95, .10, r * .95], { f: .03 }).blok([0, .26, 0], [r * .72, .06, r * .72], { f: .02 }); z.walec([0, .32, 0], r * .34, r * .26, h - .32 - r * .5, { n: 14, f: .02 }); z.dodaj(obrotowa([[r * .28, 0, 0], [r * .34, r * .05, 0], [r * .74, r * .20, 0], [r * 1.02, r * .48, 0], [r * 1.08, r * .56, 0], [r * .98, r * .56, 0], [r * .60, r * .40, 0], [.01, r * .36, 0]], { n: 28, k: 1, g: .3 }), [0, h - r * .5, 0]); return { z, ogien: h + r * .02, r }; }
// wisząca latarnia: korpus z ażurem (K 5), okucia (K 1). Środek światła w (0, 0, 0)
export function latarnia({ r = .30 } = {}) { const z = new Zbior(3); z.dodaj(obrotowa([[.02, -1.25, 0], [.12, -1.15, 0], [.55, -.95, 0], [.62, -.86, 0]].map(([a, b, c]) => [a * r, b * r, c]), { n: 16, k: 1, g: .4 }), [0, 0, 0]); z.dodaj(obrotowa([[.62, -.86, 0], [.98, -.35, 0], [1.0, .25, 0], [.72, .78, 0]].map(([a, b, c]) => [a * r, b * r, c]), { n: 16, k: 5, g: .4 }), [0, 0, 0]); z.dodaj(obrotowa([[.78, .76, 0], [.82, .86, 0], [.50, 1.15, 0], [.20, 1.42, 0], [.08, 1.55, 0], [.03, 1.9, 0], [.025, 6, 0]].map(([a, b, c]) => [a * r, b * r, c]), { n: 16, k: 1, g: .4 }), [0, 0, 0]); return z; }
