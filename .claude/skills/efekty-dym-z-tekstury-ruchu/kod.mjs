// Dym, który naprawdę się kłębi: 16 klatek z pieca (piec.mjs) i przy każdej mapa drogi, więc między klatkami kawałki dymu jadą, zamiast się przenikać.
// Plik dym.webp: osiem szarych obrazów obok siebie, 86 KB. Po wczytaniu rozpakuj() robi z nich dwie tekstury RGBA8 512×512: tDa = światło z prawej, lewej, góry, przodu; tDb = światło z tyłu, pył, droga x, droga y. uKa[i] = kwadrat, który pokazuje klatka i (x, y, bok; 0…1 karty). uDy = [kolumny, wiersze, klatek, największa droga]
export const WYPIEK = {"K":128,"kol":4,"wie":4,"n":16,"droga":0.09375,"ka":[0.3525,0.0356,0.3027,0.3525,0.0385,0.3038,0.3523,0.0491,0.3081,0.3488,0.0632,0.3199,0.3381,0.0715,0.3414,0.32,0.0729,0.3736,0.3009,0.0753,0.408,0.2859,0.0852,0.437,0.2731,0.1012,0.4606,0.2636,0.119,0.4768,0.2551,0.1321,0.4907,0.2483,0.1428,0.5122,0.2467,0.1564,0.5251,0.2453,0.1671,0.5358,0.2429,0.1818,0.5455,0.2458,0.2052,0.5466]};
// px: piksele RGBA z canvasu, na który narysowano dym.webp → { a, b, w, h } i stałe. Wiersze zostają w kolejności pliku, więc wgrywaj bez UNPACK_FLIP_Y
export function rozpakuj(px, W) { const w = W / 4, h = px.length / W / 8, a = new Uint8Array(w * h * 4), b = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) { a[(y * w + x) * 4 + c] = px[(y * W + c * w + x) * 4]; b[(y * w + x) * 4 + c] = px[((y + h) * W + c * w + x) * 4]; } return { ...WYPIEK, a, b, w, h }; }
export const GLSL = (n = 16) => `uniform sampler2D tDa,tDb;uniform vec3 uKa[${n}];uniform vec4 uDy;
vec2 kratka(vec2 p,int k,out float w){vec3 a=uKa[k];vec2 q=(p-a.xy)/a.z,d=abs(q-.5);w=step(max(d.x,d.y),.5);ivec2 K=ivec2(uDy.xy);return(vec2(k%K.x,k/K.x)+clamp(q,.004,.996))/uDy.xy;}
vec2 droga(vec2 p,int k){float w;return(texture(tDb,kratka(p,k,w)).ba*2.-1.)*uDy.w;}
// p: miejsce na karcie 0…1 (y w górę), s: klatka 0…n−1 z ułamkiem → a: światło z prawej, lewej, góry, przodu; b: z tyłu i ilość pyłu
void dym(vec2 p,float s,out vec4 a,out vec2 b){s=clamp(s,0.,uDy.z-1.001);int k=int(s);float f=s-float(k),w0,w1;vec2 m=droga(p,k),n=droga(p,k+1);m=droga(p-m*f,k);n=droga(p+n*(1.-f),k+1);vec2 u=kratka(p-m*f,k,w0),v=kratka(p+n*(1.-f),k+1,w1);
 vec4 B0=texture(tDb,u),B1=texture(tDb,v);float t0=-2.*log(1.-min(B0.g,.996))*w0*(1.-f),t1=-2.*log(1.-min(B1.g,.996))*w1*f,q=t1/(t0+t1+1e-5);a=mix(texture(tDa,u),texture(tDa,v),q);b=vec2(mix(B0.r,B1.r,q),t0+t1);}
// światło na dymie dla kierunku słońca L w osiach karty (x w prawo, y w górę, z do kamery)
float naDymie(vec4 a,float tyl,vec3 L){vec3 w=L*L;return(L.x>0.?a.x:a.y)*w.x+a.z*w.y*step(0.,L.y)+(L.z>0.?a.w:tyl)*w.z;}
`;
// klatka dla wieku 0…1: pierwsze klatki leżą gęściej, bo na początku wszystko dzieje się szybko
export const klatka = (u, n = 16, g = 2.2) => (n - 1) * Math.min(1, Math.max(0, u)) ** (1 / g);
// kłąb stoi na ziemi i nie obraca się za kamerą w pionie. Sztuka: [x, y, z, los], [pęd x, y, z, życie], [bok karty w m (ujemny: lustro), gęstość, początek, przechył]
export const VS = `uniform vec2 uWi;out vec2 vU;out vec3 vL;flat out vec3 vD;out vec3 vP;out float vZ;void main(){float t=T-i2.z,L=i1.w,b=abs(i2.x),m=sign(i2.x),c=cos(i2.w),s=sin(i2.w);vU=aP*.5+.5;vL=vec3(0);vD=vec3(0);vP=vec3(0);vZ=0.;if(t<0.||t>L){gl_Position=vec4(2,2,2,1);return;}
 vec3 p=i0.xyz+i1.xyz*(1.-exp(-1.1*t))/1.1+vec3(uWi.x,0.,uWi.y)*t*smoothstep(0.,2.5,t);vec2 q=vU-vec2(.5,.15);q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);q.x*=m;p+=(uP*q.x+vec3(0,1,0)*q.y)*b;
 vec3 l=vec3(dot(uSun,uP)*m,uSun.y,-dot(uSun,uF));vL=normalize(vec3(c*l.x+s*l.y,-s*l.x+c*l.y,l.z));float u=t/L;vD=vec3(pow(u,.4545),i2.y*(1.-smoothstep(.45,1.,u)),b*.22);vP=p;gl_Position=ekran(p);vZ=gl_Position.w;}`;
export const FS = (n = 16) => GLSL(n) + `in vec2 vU;in vec3 vL;flat in vec3 vD;in vec3 vP;in float vZ;out vec4 o;void main(){vec4 a;vec2 b;dym(vU,vD.x*(uDy.z-1.),a,b);
 // gaśnie ilość pyłu, a nie krycie: cienkie miejsca znikają pierwsze. Mur i ziemia ucinają tylko tę część kłębu, która jest za nimi
 float t=b.y*vD.y*clamp((glebia()-vZ)/vD.z*.5+.5,0.,1.),al=1.-exp(-t);if(al<.004)discard;vec3 c=vec3(.80,.52,.27)*(uSunC*naDymie(a,b.x,vL)*1.15+uAmb*(.35+.65*a.z));o=vec4(mgla(c,vZ)*al,al);}`;
// chmura po zawaleniu: kilkanaście kłębów z jednego wypieku, każdy inny przez lustro, przechył, wielkość i opóźnienie
export function kleby(los, { ile = 16, R = 8, glab = 6, bok = [16, 28], zyje = [4, 6], opoznij = .3, gest = .28, p = [0, 0, 0] } = {}) { const o = []; for (let i = 0; i < ile; i++) { const f = (i + los()) / ile * 6.2832, r = Math.sqrt((i + .5) / ile), b = bok[0] + (bok[1] - bok[0]) * los(), x = Math.cos(f) * r, z = Math.sin(f) * r; o.push([p[0] + x * R, p[1], p[2] + z * glab, los(), x * 7, 0, z * 7, (zyje[0] + (zyje[1] - zyje[0]) * los()), b * (los() < .5 ? -1 : 1), gest * (.8 + .5 * los()), r * opoznij * los(), (los() - .5) * .5]); } return Float32Array.from(o.sort((a, b) => b[2] - a[2]).flat()); } // od najdalszego
// cień chmury na ziemi: miękka plama pod każdym kłębem, odsunięta od słońca. Rysuj przed kłębami, te same sztuki
export const CIEN_VS = `uniform vec2 uWi;out vec2 vU;out float vA;void main(){float t=T-i2.z,L=i1.w,b=abs(i2.x),u=clamp(t/L,0.,1.);vU=aP;vA=0.;if(t<0.||t>L){gl_Position=vec4(2,2,2,1);return;}float r=b*mix(.17,.30,sqrt(u));vec3 p=i0.xyz+i1.xyz*(1.-exp(-1.1*t))/1.1+vec3(uWi.x,0.,uWi.y)*t*smoothstep(0.,2.5,t);p.xz-=uSun.xz/max(uSun.y,.25)*r*.55;p.xz+=aP*r*1.35;p.y=i0.y+.05;vA=.16*(1.-u)*smoothstep(0.,.05,u);gl_Position=ekran(p);}`;
export const CIEN_FS = `in vec2 vU;in float vA;out vec4 o;void main(){float d=1.-dot(vU,vU);if(d<=0.)discard;o=vec4(0,0,0,vA*d);}`;
// wypiek → tekstury i stałe warstwy
export const tekstury = (w) => ({ tek: { tDa: { dane: w.a, w: w.w, h: w.h, kan: 4 }, tDb: { dane: w.b, w: w.w, h: w.h, kan: 4 } }, u: { uKa: [...w.ka], uDy: [w.kol, w.wie, w.n, w.droga], uWi: [1.2, 0] } });
