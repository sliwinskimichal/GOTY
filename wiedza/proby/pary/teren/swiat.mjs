// Teren „Przed burzą” złożony z przepisów `teren-*`. Ten sam plik liczy świat w Node (boty, rysunki) i w przeglądarce (gra), więc wysokość pod kamerą, pod ruiną i w shaderze jest ta sama.
import { Fale } from '../../../../.claude/skills/teren-wielkie-wydmy/kod.mjs';
import { szum } from '../../../../.claude/skills/teren-szum-bez-kratki/kod.mjs';
import { grzbietyN, kafelFazy, wydmyZFazy, wydmyGLSL, GLSL as NORMALNE } from '../../../../.claude/skills/teren-normalne-z-wysokosci/kod.mjs';
import { horyzont, doTekstury, GLSL as CIEN } from '../../../../.claude/skills/teren-cien-terenu/kod.mjs';
import { niebo, GLSL as DOLINKI } from '../../../../.claude/skills/teren-zaglebienia/kod.mjs';
import { Wachlarz, wezly, kolumnaW, wBok, rzedy, glsl as SIATKA } from '../../../../.claude/skills/teren-siatka-wachlarz/kod.mjs';
import { GLSL as KRAJ } from '../../../../.claude/skills/teren-kraj-swiata/kod.mjs';
import { rzut, GLSL as GORY } from '../../../../.claude/skills/teren-dalekie-gory/kod.mjs';
import { ostaniec, siatka } from '../../../../.claude/skills/teren-plaskowyz-i-ostance/kod.mjs';
const sat = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), sm = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ZASIEG = 7168, KRAWEDZ = [4, 60]; // na ilu metrach za pasem jazdy wchodzą średnie i małe wydmy
// przed Wrotami pustynia opada: od 12 900 do 13 800 m grzbiety i wydmy schodzą do zera, bo dalej stoją klify i solnisko
export const KONIEC = [12900, 13800], przedWrotami = (s) => 1 - sm(...KONIEC, s);
export const POLE = { x0: -3104, s0: -1024, nx: 777, ns: 1057, kx: 8, ks: 16 }, POLE_NIEBA = { x0: -3104, s0: -1024, nx: 195, ns: 529, kx: 32, ks: 32 };
const pole = ({ x0, s0, nx, ns, kx, ks }) => [x0 - kx / 2, s0 - ks / 2, 1 / (nx * kx), 1 / (ns * ks)];
// trzy odmiany skały (ostaniec, płaskowyż, iglica, mały ostaniec) i miejsca wybrane przepisem `teren-plaskowyz-i-ostance`
export const SKALY = [[.4, 80, 1.3], [.75, 95, 1.5], [.12, 80, 1.2], [.55, 70, 1]];
export class Teren {
  // C: trasa z gry (center(s), at(tablica, s), height(x, s)); slonca: azymuty w stopniach, dla których liczone są cienie
  constructor(C, { slonca = [62, 8], fale } = {}) {
    const pas = (s) => C.at(C.W, s), stara = C.height.bind(C); this.C = C; this.pas = pas; this.srodek = (s) => C.center(s);
    this.grunt = (x, s) => { const d = sat((Math.abs(x - C.center(s)) - pas(s)) / 150); return stara(x, s) - d * d * (3 - 2 * d) * C.at(C.V, s); }; // dzisiejszy teren bez podnoszenia za pasem jazdy
    const F = this.F = new Fale(pas, fale); for (let g = 0; g < F.n; g++) for (let i = 0; i < F.ile; i++) F.t[(g * F.ile + i) * 4 + 1] = Math.max(.5, F.t[(g * F.ile + i) * 4 + 1] * przedWrotami(F.od + i * F.krok));
    this.K = kafelFazy(szum); this.b = [0, 0, 0]; this.slonca = slonca; this.kol = wezly(F); this.W = new Wachlarz({ zasieg: ZASIEG }); this.na = kolumnaW(F, this.kol, this.srodek);
  }
  wolno(u, s) { const p = this.pas(s); return sm(p + KRAWEDZ[0], p + KRAWEDZ[1], Math.abs(u)) * przedWrotami(s); }
  wysokosc(x, s) { const u = x - this.srodek(s), y = this.grunt(x, s); if (Math.abs(u) <= this.pas(s) + KRAWEDZ[0]) return y; const g = grzbietyN(this.F, u, s), w = this.wolno(u, s) * g[3]; return y + g[0] + (w > 0 ? w * wydmyZFazy(this.K, x, s, undefined, undefined, this.b)[0] : 0); }
  siatkaWysokosci({ x0, s0, nx, ns, kx, ks }) { const o = new Float32Array(nx * ns), F = this.F; for (let j = 0; j < ns; j++) { const s = s0 + j * ks, c = this.srodek(s); for (let i = 0; i < nx; i++) { const x = x0 + i * kx; o[j * nx + i] = this.grunt(x, s) + F.wysokosc(x - c, s); } } return o; }
  // mapy liczone raz: dalekie cienie dla dwóch kierunków słońca i ile nieba widać
  mapy() { const P = POLE, N = POLE_NIEBA, W = this.siatkaWysokosci(P), [a, b] = this.slonca.map((z) => horyzont(W, P.nx, P.ns, P.kx, P.ks, z * Math.PI / 180)), w = new Float32Array(N.nx * N.ns); for (let j = 0; j < N.ns; j++) for (let i = 0; i < N.nx; i++) w[j * N.nx + i] = W[Math.min(P.ns - 1, j * 2) * P.nx + i * 4]; return { cien: doTekstury(a, b), niebo: niebo(w, N.nx, N.ns, N.kx, N.ks) }; }
}
// skały jako siatki do rysowania: [x, y, z, nx, ny, nz] w układzie, w którym najwyższa ściana ma wysokość 1
export const bryly = (ile = 1500) => SKALY.map(([zostaje, R, wydl], i) => { const o = ostaniec({ zostaje, R, wydl, ziarno: i + 1 }), S = siatka(o, ile), n = S.P.length / 3, v = new Float32Array(n * 6); for (let q = 0; q < n; q++) { for (let k = 0; k < 3; k++) { v[q * 6 + k] = S.P[q * 3 + k] / o.H; v[q * 6 + 3 + k] = S.N[q * 3 + k]; } } return { v, id: Uint16Array.from(S.T), stopa: o.stopa / o.H, czapa: o.czapa / o.H }; });
export { rzut, wBok, rzedy };
// ---- shadery
const f = (v) => (Number.isInteger(v) ? v + '.' : String(+v.toFixed(8))), WSPOLNE = (T) => `uniform sampler2D tGrz,tFaza;const float OD=${f(T.F.od)},KR=${f(T.F.krok)};
float przedW(float s){return 1.-smoothstep(${f(KONIEC[0])},${f(KONIEC[1])},s);}
`;
// wierzchołki: kolumny siatki biegną po graniach, wysokość czyta się dopiero w tym miejscu
export const VS = (T) => { const n = T.kol.length; return WSPOLNE(T) + `uniform vec3 uOko;const int GR[${n}]=int[${n}](${T.kol.map((k) => k[1])});const float KO[${n}]=float[${n}](${T.kol.map((k) => f(k[0]))});
` + SIATKA(n) + KRAJ + NORMALNE + wydmyGLSL() + `
out vec4 vT,vD0,vD1;
void main(){
 vec2 q=wachlarz(aP,iN,uOko);float s=q.y,fi=clamp((s-OD)/KR,1.,${f(T.F.ile - 2)});int i=int(fi+.5);float z=fi-float(i)+.5;vec3 B=vec3(.5*(1.-z)*(1.-z),.5+z-z*z,.5*z*z);vec2 w[${n}];vec4 d0=vec4(-1e6),d1=d0;
 for(int j=0;j<${n};j++){int g=GR[j];w[j]=vec2(KO[j]);if(g<0)continue;w[j].y=dot(B,vec3(texelFetch(tGrz,ivec2(i-1,g),0).x,texelFetch(tGrz,ivec2(i,g),0).x,texelFetch(tGrz,ivec2(i+1,g),0).x));if(g<4)d0[g]=-w[j].y;else d1[g-4]=-w[j].y;}
 float u=wzdluzGrani(q.x,w);d0+=u;d1+=u;vD0=d0;vD1=d1;vec4 c=course(s);float x=u+c.x,h=tileH(vec2(x,s))*c.y,k=oczko(iN),D=length(vec2(x-uCam.x,uOrg.x-s-uCam.z)),e=sat((abs(u)-c.z-${f(KRAWEDZ[0])})/${f(KRAWEDZ[1] - KRAWEDZ[0])});
 if(e>0.){vec3 m,g=grzbietyD(tGrz,d0,d1,s,OD,KR,m);vec4 fz;vec2 gf;vec3 d=wydmyZFazy(tFaza,vec2(x,s),vec2(0),vec2(0),ileWydm(D),fz,gf);
  h+=zapad(D,${f(ZASIEG)})*(g.x+e*e*(3.-2.*e)*przedW(s)*m.x*(fz.w*smoothstep(48.,20.,k)+(d.x-fz.w)*smoothstep(6.,3.,k)));} // wydmy mniejsze od oczka siatki zostają tylko w świetle
 vec2 t=vec2(x,s)-uOrg.yz;float tr=smoothstep(124.,108.,max(abs(t.x),abs(t.y)));if(tr>0.)h+=textureLod(tTrail,vec2(x,s)/256.,0.).r*tr;
 vP=vec3(x,h,uOrg.x-s);vS=vec2(x,s);vC=vec4(c.y,0.,smoothstep(14190.,14330.,s),tr);vT=vec4(u,(course(s+4.).x-course(s-4.).x)/8.,c.z,D);
 gl_Position=uVP*vec4(vP,1.);}`; };
// piksele: do nachylenia drobnego terenu gry dochodzą nachylenia wydm, maska według pochodnej iloczynu
export const FS = (T) => WSPOLNE(T) + `uniform sampler2D tHor,tNieba;in vec4 vT,vD0,vD1;const vec4 PC=vec4(${pole(POLE).map(f)}),PN=vec4(${pole(POLE_NIEBA).map(f)});
` + NORMALNE + wydmyGLSL() + CIEN + DOLINKI + KRAJ + `
vec2 wielkie(vec2 px,vec2 ps,out float dol){dol=1.;vec4 fz;float e=sat((abs(vT.x)-vT.z-${f(KRAWEDZ[0])})/${f(KRAWEDZ[1] - KRAWEDZ[0])});if(e<=0.)return vec2(0);
 vec3 m,g=grzbietyD(tGrz,vD0,vD1,vS.y,OD,KR,m);vec2 gf;vec3 d=wydmyZFazy(tFaza,vS,px,ps,ileWydm(vT.w),fz,gf);float p=przedW(vS.y),w=e*e*(3.-2.*e)*p,dw=6.*e*(1.-e)/${f(KRAWEDZ[1] - KRAWEDZ[0])}*sign(vT.x)*p;
 vec2 us=g.yz+d.x*vec2(w*m.y+dw*m.x,w*m.z);dol=dolinki(d.x,w*m.x*ileWydm(vT.w).x);return vec2(us.x,us.y-us.x*vT.y)+d.yz*w*m.x;}
`;
export { GORY };
