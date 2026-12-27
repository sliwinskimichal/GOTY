// Wszystkie elementy piasku naraz: ten sam kadr z wersji zwykłych i z przepisów. Uruchom: node wiedza/proby/pary/caly-piasek/proba.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lab } from '../../../../.claude/warsztat/lab.mjs';
import { relief, kadr } from '../../../../.claude/warsztat/sceny/relief.mjs';
const S = async (n) => import(`../../../../.claude/skills/piasek-${n}/kod.mjs`), TU = path.dirname(fileURLToPath(import.meta.url));
const [{ ZMARSZCZKI }, { CIEN_ZMARSZCZEK }, { ZANIK }, { BARWA }, { TERMINATOR }, { TAFLA }, { DALEKO }, { ISKRY }, { SMUGI }, { WYDMA }, { OSYP }, { ZASPA }, { PIORO }, { PYL }, { ODBICIE }, { KAMYKI }] = await Promise.all(['zmarszczki-wiatrowe', 'cien-w-zmarszczkach', 'zanikanie-zmarszczek', 'barwa-dwutonowa', 'miekki-terminator', 'polysk-pod-slonce', 'daleka-powierzchnia', 'polysk-ziaren', 'smugi-nawiewu', 'ostra-gran', 'osypywanie', 'zaspa-za-obiektem', 'pioropusz-z-grani', 'pelzajacy-pyl', 'cieple-odbicie', 'zwir-i-kamyki'].map(S));
const W = 'const vec2 W=vec2(.86,.5), KAM=vec2(110.2,66.5); const float KR=1.25, KH=4.4;\n';
// zwietrzały słup: pole odległości, pasy warstw, wyszczerbiony wierzch
const slup = (y) => `float ob(vec3 p){ vec3 q=vec3(p.x-KAM.x,p.y-(${y}),p.z-KAM.y); float r=length(q.xz); if(r>KR+1.5) return r-KR-1.; float a=atan(q.z,q.x), w=KR*(1.-.035*q.y)*(1.+.05*sin(a*3.+1.)+.03*sin(a*7.+q.y))+.05*sin(q.y*3.1+szum(q.xz)*2.)+.03*szum(vec2(a*3.,q.y*4.)); return max((r-w)*.8,(q.y-KH-.5*szum(q.xz*1.3))*.7); }\n`;
// PRZEPISY
const pelna = relief({ kroki: 170, wys: WYDMA + ZMARSZCZKI + CIEN_ZMARSZCZEK + ZANIK + BARWA + TERMINATOR + TAFLA + DALEKO + ISKRY + SMUGI + OSYP + ZASPA + PIORO + PYL + ODBICIE + KAMYKI + W + `
float teren(vec2 p){ vec4 d=wydma(p,W); float h=d.x+zaspa(p-KAM,W,KR,KH); if(d.y>.5) h+=osyp(d.z*1.18,dot(p,vec2(-W.y,W.x)),d.w,31.).x*smoothstep(0.,.6,d.w-d.z*1.18); return h; }
float wys(vec2 p){ return teren(p); }`, ob: slup('wydma(KAM,W).x'),
  mat: `void material(vec3 p, vec3 V, float t, float px, inout Mat m){ vec2 q=p.xz-KAM; vec3 N0=m.N; m.alb=vec3(0); m.szor=1.;
 if(ob(p)<.012+.001*t){ vec3 sk=vec3(.43,.29,.19)*(1.+.22*szum(vec2(p.y*2.6,q.x))); vec3 C=vec3(KAM.x,wydma(KAM,W).x+1.4,KAM.y); float o_=odbicie(vec3(p.x,p.y-C.y+1.4,p.z),N0,vec3(C.x,1.4,C.z),KR,uS); m.dod=sk*(vec3(3.35,2.45,1.42)*max(dot(N0,uS),0.)*m.cien+vec3(.35,.38,.58)*(.5+.5*N0.y))+sk*odbicieBarwa(o_,vec3(3.35,2.45,1.42),vec3(.72,.45,.235),uS)*1.2; return; }
 vec4 d=wydma(p.xz,W); vec3 sn=smugaNa(smugi(p.xz,W,0.)); float sila=sn.y*(1.-d.y)*smoothstep(.80,.95,N0.y)*smoothstep(.0,.8,abs(d.z)); mat2 J=sladPiksela(-V,N0,t,2.*tan(uF*.5)/R.y); vec3 a,b; vec2 mm; zmFazy(p.xz,W,ZM_DL,a,b,mm); float z=zanikFali(J,mix(b.yz,a.yz,mm.x)); vec3 zm=zmarszczki(p.xz,W,sila); vec3 N=normalize(vec3(N0.x/N0.y-zm.y*z,1.,N0.z/N0.y-zm.z*z));
 float cz=mix(1.,cienZmarszczek(p.xz,W,uS,sila),z); vec3 s=zawin(mix(nlDaleko(N0,V,uS,W,ZM_WYS*sila,ZM_DL,1.-z),dot(N,uS),z),.45)*m.cien*cz; float nie=.5+.5*N.y+.42*dot(N.xz,normalize(uS.xz)); vec3 c=barwaPiasku(s.g,nie,.5-.35*N.y,sn.x)+vec3(.72,.45,.235)*vec3(3.35,2.45,1.42)*(s-s.g);
 c+=tafla(N0,V,uS,m.cien*cz,sn.z)+vec3(6.,4.6,3.)*.55*iskry(p.xz,J,N,V,uS,m.cien*cz); float py=pylWarstwy(p.xz,V,W,14.,8.)*(1.-d.y)*.38*mix(.30,1.,m.cien), co=max(dot(-V,uS),0.); c=mix(c,vec3(1.75,1.28,.84)*(.40+.9*co*co)*mix(.42,1.,m.cien),py); m.dod=c; }`,
  po: `vec3 po(vec3 c, vec3 dd, float t){ float a=1.; vec3 s=vec3(0); float m=min(t,130.), dt=(m-6.)/70., x=6.+dt*los1(gl_FragCoord.xy); if(m<8.) return c; float co=dot(dd,uS); vec3 bw=pioroBarwa(co,vec3(3.35,2.45,1.42),vec3(.35,.40,.6)); for(int i=0;i<70;i++){ vec3 p=uC+dd*x; vec4 d=wydma(p.xz,W); if(d.z>0.&&d.z<26.){ vec2 g=p.xz-W*(d.z+.3); float H=wydma(g,W).x; float r=pioro(vec3(d.z,p.y-H,dot(p.xz,vec2(-W.y,W.x))),6.,9.)*.30*smoothstep(3.5,8.,H); float e=exp(-r*dt); s+=a*(1.-e)*bw; a*=e; } x+=dt; } return c*a+s; }` });
// WERSJE ZWYKŁE
const zwykla = relief({ kroki: 170, wys: `vec3 zmarszczki(vec2 p, vec2 w){ float f=dot(p,w)/.42*6.2831853; return .014*vec3(1.+sin(f), cos(f)*w/.42*6.2831853); }
float fale(vec2 p, vec2 w){ vec2 q=vec2(dot(p,w),dot(p,vec2(-w.y,w.x))); return 5.2+5.2*sin(q.x/64.*6.283+1.9*szum(q*.012)); }\n` + W + 'float wys(vec2 p){ vec2 q=p-KAM; return fale(p,W)+.6*exp(-dot(q,q)*.3); }', ob: slup('fale(KAM,W)'),
  mat: 'void material(vec3 p, vec3 V, float t, float px, inout Mat m){ vec2 q=p.xz-KAM; vec3 al=vec3(.72,.45,.235); if(ob(p)<.012+.001*t) al=vec3(.43,.29,.19); else { vec3 z=zmarszczki(p.xz,W); m.N=normalize(vec3(m.N.x/m.N.y-z.y,1.,m.N.z/m.N.y-z.z)); } m.alb=vec3(0); m.szor=1.; m.dod=al*vec3(2.6)*(max(dot(m.N,uS),0.)*m.cien+.16); }' });
const K = { z: [124, 0, 36], na: [104, 0, 72], az: -68, el: 11.5, zasieg: 520, mgla: .0013, pole: 44 }, h = async (kod, x, z) => (await lab.licz(kod, { w: 1, u: { uC: [x, 0, z], uD: [0, 0, 0], uS: [0, 1, 0], uF: 1, uZas: 1, uMg: 0 } }))[0];
const q = { w: 412, h: 560 }, O = [];
for (const [n, s] of [['wersje zwykłe', zwykla], ['same przepisy', pelna]]) { const y = await h('#version 300 es\n#define LICZBY\n' + `precision highp float; precision highp int; uniform vec2 R; uniform float T; out vec4 o;\n` + s + 'void main(){ o=vec4(wys(uC.xz)); }', K.z[0], K.z[2]); const t0 = Date.now(); O.push({ plik: await lab.rysuj(s, { ...q, u: kadr({ ...K, z: [K.z[0], y + 3.4, K.z[2]], na: [K.na[0], y + 1.6, K.na[2]] }) }), podpis: n }); console.log(n, 'wysokość kamery', y.toFixed(2), Date.now() - t0, 'ms'); }
lab.arkusz(path.join(TU, 'wynik.webp'), O, { limit: 88000 }); await lab.koniec(); process.exit(0);
