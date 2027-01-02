// Prawdziwa gra z całym nowym terenem naraz. Podmiany żyją tylko w pamięci przeglądarki, plik gry się nie zmienia.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zywa, paczka } from '../../../../.claude/warsztat/sceny/zywa.mjs';
import { gra } from '../../../../.claude/warsztat/sceny/uczen.mjs';
import { GLSL as WROTA, wysokosc as cel } from '../../../../.claude/skills/samouczek-cel-na-horyzoncie/kod.mjs';
import { Teren, VS, FS, GORY } from './swiat.mjs';
const TU = path.dirname(fileURLToPath(import.meta.url)), HTML = fs.readFileSync(path.join(TU, '../../../../sandworm/dist/index.html'), 'utf8'), f3 = (v) => v.toFixed(3);
const wytnij = (od, kon) => { const a = HTML.indexOf(od), b = HTML.indexOf(kon, a); if (a < 0 || b < 0) throw new Error('nie ma w grze: ' + od.slice(0, 60)); return HTML.slice(a, b + kon.length); };
// dziewięć skał wybranych przepisem `teren-plaskowyz-i-ostance` dla tej trasy i tych wydm (wynik WYBOR z jego próby). Po zmianie trasy, wydm albo kamery policz je od nowa
export const MIEJSCA = [{ s: 8100, u: 331.5, H: 195, skala: 3, ob: 7.6 }, { s: 3200, u: -367.7, H: 195, skala: 3, ob: 7.6 }, { s: 5400, u: -363.5, H: 195, skala: 3, ob: 7.6 }, { s: 9500, u: 416.9, H: 195, skala: 0, ob: 1.9 }, { s: 4300, u: 423.5, H: 195, skala: 0, ob: 1.9 }, { s: 6600, u: -389.9, H: 195, skala: 0, ob: 1.9 }, { s: 2400, u: 492.9, H: 195, skala: 1, ob: 3.8 }, { s: 13200, u: -579.3, H: 195, skala: 0, ob: 1.9 }, { s: 8700, u: 471.9, H: 195, skala: 1, ob: 3.8 }];
// Bliskie ostańce aktu III zostają z dzisiejszego poziomu, w nowym kształcie: bez nich kadr traci wąwóz. Przy samej drodze skała z daleka zawsze wypada w świetle celu, więc reguła jest inna niż dla dalekich: wolno jej zasłonić najwyżej 45% jego wysokości (spełnia to wszystkie 29)
export const bliskie = (L) => L.mesas.filter((m) => m.s > 5560 && m.s < 8700 && Math.abs(m.u) < 215).map((m) => ({ s: +m.s.toFixed(1), u: +m.u.toFixed(1), H: Math.round(m.h * 1.25), skala: [0, 3, 2][m.v], ob: +m.a.toFixed(2) }));
let T0; export async function teren(o) { if (T0) return T0; const { T, Course, makeLevel } = await gra(), L = makeLevel(), C = new Course(T.h, L.flats || []); const t = new Teren(C, o); return T0 = { t, C, L }; }
// skaly: [{ s, u, H, skala, ob }] zamiast dzisiejszych ostańców (bez podania: MIEJSCA i bliskie); null zostawia dzisiejsze. rogi: cel z przepisu samouczka zamiast dzisiejszego masywu
export async function podmiany({ skaly, rogi = true, swiat = {} } = {}) {
  const { t, L: poziom } = await teren(swiat), P = await paczka(path.join(TU, 'swiat.mjs')), vs = wytnij('const TERRAIN_VS = FRAME + TERR + `', 'gl_Position=uVP*vec4(vP,1.);}`;'), rys = wytnij('const n = this.terrainNodes(); gl.bindBuffer(', 'gl.UNSIGNED_SHORT, 0, n);'), gh = wytnij('float groundH(vec2 p){', 'c.w;}');
  const L = [
    ["(() => { 'use strict'; const M = {};", `(() => { 'use strict'; const TEREN = ${P}; const M = {};`],
    ['C = this.C = new Course(T.h, L.flats);', `C = this.C = new Course(T.h, L.flats); { const a = performance.now(), Q = C.teren = new TEREN.Teren(C, ${JSON.stringify(swiat)}); C.height = (x, s) => Q.wysokosc(x, s); Q.m = Q.mapy(); Q.ms = performance.now() - a; }`],
    ['tB: 15, tBk: 15 }', 'tB: 15, tBk: 15, tFaza: 16, tHor: 17, tNieba: 18, tGrz: 19 }'],
    ['x.bind(UNIT.tCourse, x.tex(CN, 1, gl.RGBA32F, gl.RGBA, F, c, { nearest: true }));', `x.bind(UNIT.tCourse, x.tex(CN, 1, gl.RGBA32F, gl.RGBA, F, c, { nearest: true })); { const Q = course.teren, P = TEREN.POLE, N = TEREN.POLE_NIEBA, U = gl.UNSIGNED_BYTE; const q = Math.sqrt(Q.K.length / 4);
      x.bind(UNIT.tFaza, x.tex(q, q, gl.RGBA16F, gl.RGBA, F, Q.K, { nearest: true, repeat: true })); x.bind(UNIT.tHor, x.tex(P.nx, P.ns, gl.RG8, gl.RG, U, Q.m.cien)); x.bind(UNIT.tNieba, x.tex(N.nx, N.ns, gl.R8, gl.RED, U, Q.m.niebo)); x.bind(UNIT.tGrz, x.tex(Q.F.ile, Q.F.n, gl.RGBA32F, gl.RGBA, F, Q.F.t, { nearest: true }));
      this.wB = x.buf(Q.W.kloc, true); this.wV = x.vao([[x.buf(Q.W.wierzcholki), 0, 2], [this.wB, 1, 4, 16, 0, 1]], x.buf(Q.W.indeksy, false, gl.ELEMENT_ARRAY_BUFFER)); }`],
    [rys, `const Q = this.course.teren, W = Q.W, kier = Math.atan2(this.f[0], -this.f[2]), po = Math.asin(this.f[1]), fy = Math.atan(this.th), n = W.ustaw(this.e[0], this.org - this.e[2], kier, TEREN.wBok(Math.atan(this.th * this.asp), fy, -po), Q.na, TEREN.rzedy(innerHeight / 2 / this.th)); this.wn = n; this.terrainNodes(); gl.bindBuffer(gl.ARRAY_BUFFER, this.wB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, W.kloc, 0, n * 4); gl.disable(gl.CULL_FACE); x.use(P.terrain, { uOko: W.oko }); gl.bindVertexArray(this.wV); gl.drawElementsInstanced(gl.TRIANGLES, W.ile, gl.UNSIGNED_SHORT, 0, n);`],
    [gh, 'float groundH(vec2 p){return tileH(p)*course(p.y).y;}'],
    [vs, 'const TERRAIN_VS = FRAME + TERR + `\nlayout(location=0) in vec2 aP;layout(location=1) in vec4 iN;uniform sampler2D tTrail;out vec3 vP;out vec2 vS;out vec4 vC;\n' + VS(t) + '`;'],
    ['\nin vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;\nvoid main(){', '\nin vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;\n' + FS(t) + '\nvoid main(){'],
    ['vec2 uv=vS/2048.;', 'vec2 uv=(vS+1.)/2048.;'], // mapa nachyleń gry leży o metr obok terenu
    ['vec2 gr=vec2(g.x*vC.x+vC.y,g.y*vC.x);', 'float dol;vec2 gr=g.xy*vC.x+wielkie(dFdx(vS),dFdy(vS),dol);'],
    ['float hz=mix(g.z,g.w,uSunC.w)*vC.x,ds=smoothstep(-.035,.05,uSun.w-hz);', 'float hz=mix(g.z,g.w,uSunC.w)*vC.x,ds=smoothstep(-.035,.05,uSun.w-hz)*cienWydm(tHor,vS,PC,uSunC.w,uSun.w,.02);'],
    ['float ao=(.72+.42*cv)*(1.-sat(-trk*.35)*.5);', 'float ao=(.72+.42*cv)*(1.-sat(-trk*.35)*.5)*texture(tNieba,(vS-PN.xy)*PN.zw).r*dol;'],
    ['o=vec4(max(veil(fog(c,vP),vP),0.),1.);}', 'c=mix(fogCol(-V),fog(c,vP),1.-domknij(0.,vT.w,7168.));o=vec4(max(veil(c,vP),0.),1.);}'],
    ['x.use(P.sky, { uBk: bk });', 'x.use(P.sky, { uBk: bk, uSzczyty: TEREN.rzut(this.e[0], this.org - this.e[2]) });'],
    ['float rng(float a,float k,float s){return texture(tNoise,vec2(a*k+s,s*.37)).r;}', GORY + (rogi ? WROTA : '') + '\nfloat rng(float a,float k,float s){return texture(tNoise,vec2(a*k+s,s*.37)).r;}'],
    [' if(mk>0.){float rk=', ` {float A=atan(d.x,-d.z),E=atan(d.y,length(d.xz)),wi=smoothstep(.0016,.0007,uHaze.w);if(wi>0.)c=mix(c,gory(c,A,E,1.,vec3(.42,.44,.54),vec3(.90,.80,.70)),wi);\n${rogi ? ` float pp=clamp(1.-uGate.z/14000.,0.,1.);c=wrota(c,az,E,${f3(cel(0))}*pow(${f3(cel(1) / cel(0))},pp),pp,vec3(1.,.74,.42),1.-wi);` : ''}}\n if(${rogi ? 'false&&' : ''}mk>0.){float rk=`],
  ];
  // wieże i łuki poza trasą gra sadza na wysokości dwóch punktów, jakby grunt był płaski. Na stoku wydmy fundament musi sięgać najniższego miejsca pod obrysem
  L.push(['const tower = (w, h, m, big) => {', 'const nisko = (x, s, r) => { let m = g(x, s); for (let a = 0; a < 8; a++) m = Math.min(m, g(x + Math.cos(a * .785) * r, s + Math.sin(a * .785) * r)); return m; }; const tower = (w, h, m, big) => {'],
    ['y0 = Math.min(g(cx - w / 2, e.s), g(cx + w / 2, e.s)) - 2;', 'y0 = Math.min(g(cx - w / 2, e.s), g(cx + w / 2, e.s), nisko(cx, e.s, w * .6 + 1.8)) - 2;'], ['let y = g(cx + sd * rad, e.s) - 2;', 'let y = nisko(cx + sd * rad, e.s, tk * 2) - 2;']);
  if (skaly === undefined) skaly = [...MIEJSCA, ...bliskie(poziom)];
  if (skaly) { L.push(['this.mesa = [0, 1, 2].map((v) => [this.mesaGeo(v), this.mesaGeo(v, 26, 14)]);', 'this.mesa = TEREN.bryly().map((q) => { const g = { b: x.buf(q.v), i: x.buf(q.id, false, gl.ELEMENT_ARRAY_BUFFER), n: q.id.length }; return [g, g]; });'], ['const by = [[], [], []];', `const by = [[], [], [], []]; L.mesas = ${JSON.stringify(skaly.map((k) => ({ u: k.u, s: k.s, r: k.H, h: k.H, v: k.skala, a: k.ob || 0 })))};`], ['C.height(X, m.s) - 5', 'C.teren.grunt(X, m.s) - 4']); }
  return L;
}
// jeszcze: dodatkowe podmiany [[stary, nowy]] dla obu wersji, na przykład do pomiaru
export const otworz = async (o = {}) => zywa({ ...o, podmiany: [...(o.nowy === false ? [] : await podmiany(o)), ...(o.jeszcze || [])] });
// każdy piksel nieba poniżej horyzontu świeci na różowo: to dziura w terenie
export const DZIURY = [' if(uBk>.5){vec4 b=texture(tB,vU);c=c*(1.-b.a)+b.rgb;} // burza jako tło, dzięki temu krawędzie wygładza MSAA\n o=vec4(max(c,0.),1.);}', ' if(uBk>.5){vec4 b=texture(tB,vU);c=c*(1.-b.a)+b.rgb;}\n o=vec4(max(c,0.),1.);if(d.y<-.005)o=vec4(60.,0.,60.,1.);}'];
export const rozowe = (d) => { let n = 0; for (let i = 0; i < d.dane.length; i += 4) if (d.dane[i] > 170 && d.dane[i + 2] > 170 && d.dane[i + 1] < 130) n++; return n; };
