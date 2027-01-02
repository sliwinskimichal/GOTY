// Wir piaskowy na jednej karcie: piksel przechodzi przez poziomy przekrój słupa w dziesięciu krokach. Wzór w każdym punkcie to miejsce i chwila, z których pył oderwał się od ziemi,
// więc każda smuga sama jedzie po linii śrubowej: środek obraca się szybciej niż brzeg, dół szybciej niż góra, a wzór nigdy nie skręca się w nieskończoność
export const DOMYSLNE = { R: 3.2, H: 70, V: 15, w: 6, rozchyl: 1.9, pochyl: [.10, .03] };
// szum 128 × 128 bez szwu: trzy oktawy, rozciągnięty do pełnego zakresu
export function szum(los, N = 128) { const o = new Float32Array(N * N); for (const [k, w] of [[6, .5], [13, .3], [29, .2]]) { const s = Float32Array.from({ length: k * k }, () => los()), g = (x) => x * x * (3 - 2 * x); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * k, v = y / N * k, i = u | 0, j = v | 0, a = g(u - i), b = g(v - j), c = (p, q) => s[(q % k) * k + p % k]; o[y * N + x] += w * ((c(i, j) * (1 - a) + c(i + 1, j) * a) * (1 - b) + (c(i, j + 1) * (1 - a) + c(i + 1, j + 1) * a) * b); } } const q = [...o].sort((a, b) => a - b), lo = q[N * N * .01 | 0], hi = q[N * N * .99 | 0]; return { dane: Uint8Array.from(o, (x) => 255 * Math.min(1, Math.max(0, (x - lo) / (hi - lo)))), w: N, h: N, kan: 1, zawin: true, mip: true }; }
const OS = `uniform vec4 uWr,uWp; // uWr [R u dołu, wysokość, prędkość obwodowa, prędkość w górę], uWp [rozchylenie, pochylenie x, z, czas]
float wirR(float y){return uWr.x*(1.+uWp.x*y/uWr.y+.45*exp(-y/2.5));}
// oś słupa w metrach na wysokości y: pochyla się z wiatrem i powoli faluje
vec2 wirOs(float y,float t,float l){float u=y/uWr.y;return uWp.yz*y+vec2(sin(u*5.1-t*.55+l*6.),cos(u*4.3-t*.47+l*9.))*uWr.x*1.5*u;}
`;
export const GLSL = OS + `uniform sampler2D tSz;
// na wysokości y i w odległości q promieni od osi: [ile obrotu w radianach, ile sekund] minęło, odkąd pył oderwał się od ziemi
vec2 wirDroga(float y,float q){float a=uWp.x/uWr.y,l=log(1.+a*y),m=log(1.+y);return vec2(uWr.z/(uWr.x*uWr.w)*(l/a+3./(1.-a)*(m-l))*2./(1.+q*q),(y+3.*m)/uWr.w);}
// x: odległość piksela od osi w metrach, y: wysokość, sl: kierunek słońca w układzie karty (w prawo, ku patrzącemu), pe: słońce, ot: otoczenie, zi: ziarno piksela 0…1. Zwraca barwę przemnożoną i krycie
vec4 wir(float x,float y,vec2 sl,vec3 pe,vec3 ot,float l,float sila,float zi){float R=wirR(y),u=y/uWr.y;x/=R;vec4 o=vec4(0);if(abs(x)>1.5)return o;
 float gest=sila*(.55+1.1*exp(-y/5.))*smoothstep(1.,.45,u)*smoothstep(-.3,.5,y)*R,h=sqrt(2.25-x*x),d=2.*h/10.;
 for(int i=0;i<10;i++){float z=-h+(float(i)+zi)*d,q=length(vec2(x,z));vec2 dr=wirDroga(y,.9+.05*(q-.9));float f=(atan(x,z)-dr.x)/6.2832,t0=uWp.w-dr.y;
  float n=texture(tSz,vec2(f+l,t0*.20)).r*.66+texture(tSz,vec2(f*2.+l+q*.22,t0*.55+.4)).r*.34,g=smoothstep(1.30,.78,q+(.5-n)*.8)*(.25+.75*smoothstep(.15,.75,q))*smoothstep(.30,.70,n);if(g<.01)continue;
  float b=x*sl.x+z*sl.y,dd=-b+sqrt(max(b*b+1.5-q*q,0.)),T=(.8*exp(-gest*dd*.42)+.2*exp(-gest*dd*.12))*smoothstep(.18,.80,n),a=1.-exp(-g*gest*d*2.6);o=o*(1.-a)+vec4(vec3(.74,.50,.28)*(ot*(.40+.45*n+.25*u)+pe*T*1.5)*a,a);} // zgęszczenia łapią słońce, szczeliny są ciemne: bez tego nie widać, że słup się kręci
 return o;}`;
export const u = (t, o = {}) => { const b = { ...DOMYSLNE, ...o }; return { uWr: [b.R, b.H, b.V, b.w], uWp: [b.rozchyl, b.pochyl[0], b.pochyl[1], t] }; };
// karta: i0 [x, y, z, los], i1 [start, koniec (0 = trwa), siła, –]
export const SIATKA = [1, 14];
const LOS = `float wl(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}`;
export const VS = OS + `out vec2 vX;flat out vec2 vL;out float vZ;void main(){float y=(aP.y*.5+.5)*uWr.y;vec2 k=normalize(i0.xz-uOko.xz),b=vec2(k.y,-k.x),os=wirOs(y,uWp.w,i0.w);float x=aP.x*1.5*wirR(y);vec3 p=i0.xyz+vec3(os.x,y,os.y)+vec3(b.x,0.,b.y)*x;vX=vec2(x,y);float s=i1.z*smoothstep(i1.x,i1.x+4.,T);if(i1.y>0.)s*=1.-smoothstep(i1.y,i1.y+5.,T);vL=vec2(i0.w,s);vZ=dot(p-uOko,uF);gl_Position=ekran(p);}`;
export const FS = GLSL + LOS + `in vec2 vX;flat in vec2 vL;in float vZ;out vec4 o;void main(){vec2 k=normalize(uF.xz),sl=vec2(dot(uSun.xz,vec2(k.y,-k.x)),-dot(uSun.xz,k));float hg=.62+.8*pow(max(dot(normalize(uSun),uF)*.5+.5,0.),3.);vec4 c=wir(vX.x,vX.y,sl,uSunC*hg*.72,uAmb,vL.x,vL.y,wl(gl_FragCoord.xy));c*=clamp((glebia()-vZ)/3.+1.,0.,1.);if(c.a<.004)discard;float m=exp(-vZ*uDen);o=vec4(c.rgb*m+uHaze*.82*c.a*(1.-m),c.a);}`;
// smugi na ziemi: piasek wciągany po spirali logarytmicznej, coraz szybciej ku środkowi. Jasna i ciemna smuga na zmianę, bo jasny pył na jasnym piasku jest niewidoczny
export const ZIEMIA_VS = OS + `out vec2 vX;flat out vec2 vL;void main(){vX=aP*uWr.x*6.5;vL=vec2(i0.w,i1.z*smoothstep(i1.x,i1.x+3.,T));gl_Position=ekran(i0.xyz+vec3(vX.x,.06,vX.y));}`;
export const ZIEMIA_FS = `uniform sampler2D tSz;uniform vec4 uWr,uWp;in vec2 vX;flat in vec2 vL;out vec4 o;void main(){float r=length(vX)/uWr.x;if(r>6.5)discard;float f=atan(vX.x,vX.y)+1.9*log(max(r,.3)),t=uWp.w+r*r*uWr.x/34.;float n=texture(tSz,vec2(f/6.2832*3.+vL.x,t*.35)).r*.65+texture(tSz,vec2(f/6.2832*7.,t*.8+.3)).r*.35-.5,a=smoothstep(.03,.22,abs(n))*smoothstep(6.5,1.6,r)*.8*vL.y;vec3 c=(n>0.?vec3(1.02,.80,.52):vec3(.44,.28,.14))*(uAmb+uSunC*max(uSun.y,.2)*.9);o=vec4(c*a,a);}`;
// cień słupa na piasku: pas od podstawy w stronę przeciwną do słońca
export const CIEN_VS = OS + `out vec2 vX;flat out float vS;void main(){float y=(aP.y*.5+.5)*uWr.y*.8;vec2 l=uSun.xz/max(uSun.y,.1),d=normalize(uSun.xz),os=wirOs(y,uWp.w,i0.w);vec2 q=os-l*y+vec2(d.y,-d.x)*aP.x*1.3*wirR(y);vX=vec2(aP.x*1.3,y);vS=i1.z;gl_Position=ekran(i0.xyz+vec3(q.x,.05,q.y));}`;
export const CIEN_FS = `uniform vec4 uWr;in vec2 vX;flat in float vS;out vec4 o;void main(){float u=vX.y/uWr.y;o=vec4(0,0,0,.46*vS*smoothstep(1.3,.2,abs(vX.x))*smoothstep(.8,.2,u)*smoothstep(-.02,.05,u));}`;
// kłęby u stóp słupa: wciągane po spirali z odległości 2,8 R do 1 R, tam unoszą się i nikną. i0 [x, y, z, start], i1 [kąt, okres obiegu życia, wielkość, los], i2 [siła, –, –, –]
export function kleby(los, { p = [0, 0, 0], ile = 26, wielkosc = [2.2, 4.2], zyje = [2.4, 3.8], sila = 1 } = {}) { const o = []; for (let i = 0; i < ile; i++) { const L = zyje[0] + (zyje[1] - zyje[0]) * los(); o.push(...p, i / ile * L, i * 2.39996, L, wielkosc[0] + (wielkosc[1] - wielkosc[0]) * los(), los(), sila, 0, 0, 0); } return new Float32Array(o); }
export const KLEBY_VS = OS + `out vec2 vU;out float vA,vZ,vS,vD;out vec3 vP;void main(){float u=fract((uWp.w+i0.w)/i1.y),nr=floor((uWp.w+i0.w)/i1.y),r=mix(2.8,.95,pow(u,.8)),f=i1.x+nr*2.1+uWr.z/uWr.x*.62*i1.y*(u-.22*(1.-u)*(1.-u)),s=i1.z*(.7+.6*u)*uWr.x/3.2;vec3 p=i0.xyz+vec3(sin(f),0.,cos(f))*r*uWr.x;p.y+=s*.45+6.5*pow(u,3.)*uWr.x/3.2;vU=aP;vS=i1.w;vD=.22+.78*smoothstep(.35,1.,u);vA=i2.x*.5*smoothstep(0.,.2,u);p+=uP*aP.x*s*1.35+uG*aP.y*s*.8;vP=p;gl_Position=ekran(p);vZ=gl_Position.w;}`;
// wszystko naraz, w dobrej kolejności: cień, smugi na ziemi, słup. Kłęby u stóp (kleby + KLEBY_VS) idą na końcu, z FS z przepisu efekty-pyl-uderzenia
export const warstwy = (gdzie, t, o, sz) => { const inst = new Float32Array(gdzie.flatMap(({ p = [0, 0, 0], los = .3, od = -9, koniec = 0, sila = 1 }) => [...p, los, od, koniec, sila, 0, 0, 0, 0, 0])), w = u(t, o), tek = { tSz: sz }; return [{ vs: CIEN_VS, fs: CIEN_FS, inst, u: w, siatka: SIATKA }, { vs: ZIEMIA_VS, fs: ZIEMIA_FS, inst, u: w, tek }, { vs: VS, fs: FS, inst, u: w, tek, siatka: SIATKA }]; };
