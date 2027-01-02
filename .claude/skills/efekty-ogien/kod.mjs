// Ogień z symulacji zamkniętej w jednej małej teksturze: 32 klatki w pętli, a w każdym pikselu temperatura i droga do następnej klatki. Barwa powstaje z temperatury, więc ogień da się przygasić, nie tylko rozjaśnić
// stałe pieca (node piec.mjs 7 ogien.webp): okno karty ±pol × wys w średnicach ognia, okres pętli w sekundach dla ognia o średnicy 1 m
export const WYPIEK = { KW: 64, KH: 128, kol: 8, wie: 4, n: 32, okres: 1.75, pol: .95, wys: 3.8, droga: .7 };
// szary plik 2 × 2 warstwy → jedna tekstura RGBA8: ilość żaru, temperatura, droga x i y
export function rozpakuj({ px, w: W, h: H }) { const w = W / 2, h = H / 2, a = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) a[(y * w + x) * 4 + c] = px[((y + (c >> 1) * h) * W + (c & 1) * w + x) * 4]; return { dane: a, w, h, kan: 4 }; }
// faza ognia w klatkach. Większy ogień oddycha wolniej, jak √średnicy; los 0…1 rozsuwa sąsiadów w czasie
export const faza = (t, D, los) => ((t / (WYPIEK.okres * Math.sqrt(D)) + los) % 1) * WYPIEK.n;
const z = (x) => x.toFixed(4);
export const GLSL = `uniform sampler2D tOg;vec4 ogR(vec2 u,float f){u=clamp(u,vec2(.0079,.004),vec2(.9921,.996));return texture(tOg,(vec2(mod(f,8.),floor(f/8.))+u)/vec2(8.,4.));}
// u: miejsce na karcie 0…1, f: faza 0…32 → [ilość żaru, temperatura]. Obie sąsiednie klatki suną po drodze gazu i spotykają się w pół drogi
vec2 ogM(vec2 u,float f){float a=floor(f),w=f-a,b=mod(a+1.,32.);const vec2 s=vec2(${z(WYPIEK.droga / (2 * WYPIEK.pol))},${z(WYPIEK.droga / WYPIEK.wys)});vec2 A=(ogR(u,a).zw*2.-1.)*s,B=(ogR(u,b).zw*2.-1.)*s;A=(ogR(u-A*w,a).zw*2.-1.)*s;B=(ogR(u+B*(1.-w),b).zw*2.-1.)*s;return mix(ogR(u-A*w,a).xy,ogR(u+B*(1.-w),b).xy,w);}
// sila 1…0: ogień gaśnie od czubka i od chłodnych miejsc, nie przezroczystością. Zwraca barwę (liniową, przemnożoną przez krycie) i krycie
vec4 ogien(vec2 u,float f,float sila){vec2 m=ogM(u,f);float T=m.y-(1.-sila)*(.18+.95*u.y),g=m.x*smoothstep(.02,.20,T);vec3 c=mix(vec3(.62,.045,.004),vec3(2.3,.50,.040),smoothstep(.04,.40,T));c=mix(c,vec3(3.4,1.55,.28),smoothstep(.38,.90,T));return vec4(c*g,g*.88);}`;
// karty: i0 [x, y, z, średnica], i1 [los 0…1 (ujemny: odbicie), siła 0…1, jasność, zapłon w sekundach], i2 [wiatr x, wiatr z, gaśnie po s (0 = nigdy), –]
export const SIATKA = [1, 8];
export const VS = `out vec2 vU;out float vZ;flat out vec4 vD;void main(){float D=i0.w,t=T-i1.w;vU=aP*.5+.5;if(t<0.){gl_Position=vec4(2,2,2,1);vZ=0.;vD=vec4(0);return;}
 float y=vU.y*${z(WYPIEK.wys)}*D;vec2 k=normalize(i0.xz-uOko.xz);vec3 p=i0.xyz+vec3(k.y,0.,-k.x)*aP.x*${z(WYPIEK.pol)}*D*(i1.x<0.?-1.:1.);p.y+=y;p.xz+=i2.xy*.2*y/sqrt(y+.8); // wiatr kładzie płomień: gaz na górze leci już od pół sekundy
 float s=i1.y*smoothstep(0.,.5,t);if(i2.z>0.)s*=1.-smoothstep(i2.z,i2.z+1.2*sqrt(D),t);vD=vec4(fract(t/(${z(WYPIEK.okres)}*sqrt(D))+abs(i1.x))*32.,s,i1.z,D);vec4 q=ekran(p);vZ=dot(p-uOko,uF);gl_Position=q;}`;
export const FS = GLSL + `in vec2 vU;in float vZ;flat in vec4 vD;out vec4 o;void main(){if(vD.y<.01)discard;vec4 c=ogien(vU,vD.x,vD.y);c*=clamp((glebia()-vZ)/(.3*vD.w)+1.,0.,1.);if(c.a<.003)discard;float m=exp(-vZ*uDen);o=vec4(c.rgb*vD.z*m+uHaze*c.a*(1.-m),c.a);}`;
// ogień w misie lub na gruzie o średnicy D: jeden duży płomień w środku i mniejsze, szybsze przy brzegu, każdy w innej chwili pętli
export function plomienie(los, { p = [0, 0, 0], D = 1, ile = 3, sila = 1, jasnosc = 1, wiatr = [0, 0], od = 0, gasnie = 0 } = {}) { const o = []; for (let i = 0; i < ile; i++) { const f = i ? (i / (ile - 1) + los() * .2) * 6.2832 : 0, r = i ? D * .30 : 0, d = D * (i ? .42 + .16 * los() : .78); o.push([p[0] + Math.cos(f) * r, p[1], p[2] + Math.sin(f) * r, d, (los() * .96 + .02) * (los() < .5 ? -1 : 1), sila * (i ? .92 : 1), jasnosc, od + (i ? .1 + .25 * los() : 0), wiatr[0], wiatr[1], gasnie * (i ? .7 : 1), 0]); } return new Float32Array(o.flat()); }
