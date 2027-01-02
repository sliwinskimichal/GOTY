// Iskry i okruchy: małe rzeczy hamuje opór rosnący z kwadratem prędkości. Lecą bardzo szybko, po chwili zwalniają i opadają, nie stają w powietrzu i nie wylatują z kadru.
// Miejsce w chwili t bez symulacji: rozpęd wzdłuż kierunku startu i osobno spadanie, oba z oporem kwadratowym (1/m). c: 0,8–2 uderzenie, 0,1–0,4 wybuch, 0,3–0,6 szlifowanie
export const droga = (v, c, t) => Math.log(1 + c * v * t) / c;
export const spadek = (g, c, t) => { const k = Math.sqrt(g * c) * t; return k > 20 ? (k - Math.LN2) / c : Math.log(Math.cosh(k)) / c; };
export function miejsce(p0, v0, c, t, g = 9.8) { const v = Math.hypot(...v0) || 1, d = droga(v, c, t); return [p0[0] + v0[0] / v * d, p0[1] + v0[1] / v * d - spadek(g, c, t), p0[2] + v0[2] / v * d]; }
// Ziarna: [x, y, z, start], [vx, vy, vz, c], [szerokość m, życie s, los, 0]. Prędkości rozrzucone trzykrotnie, bo przy równych iskry układają się w kwiat z równych płatków
export function iskry(los, { ile = 40, p = [0, 1, 0], os = [0, 1, 0], stozek = .7, v = [6, 20], c = 1.1, szer = .03, zyje = [.25, .9] } = {}) {
  const o = new Float32Array(ile * 12), a = Math.abs(os[1]) < .9 ? [0, 1, 0] : [1, 0, 0], X = (m, n) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]], N = (m) => { const l = Math.hypot(...m); return m.map((k) => k / l); }, b = N(X(a, os)), d = X(os, b);
  for (let i = 0; i < ile; i++) { const f = los() * 6.2832, q = stozek * Math.sqrt(los()), w = v[0] + (v[1] - v[0]) * los() ** 1.7, k = os.map((m, j) => m * Math.cos(q) + (b[j] * Math.cos(f) + d[j] * Math.sin(f)) * Math.sin(q)); o.set([...p, los() * .03, k[0] * w, k[1] * w, k[2] * w, c * (.75 + .5 * los()), szer * (.6 + .8 * los()), zyje[0] + (zyje[1] - zyje[0]) * los(), los(), 0], i * 12); } return o;
}
// Kreska od miejsca sprzed uMig sekund do obecnego: bez przerw między klatkami. Nigdy węższa niż 1,5 px CSS, a gdy jest sztucznie pogrubiona, świeci odpowiednio słabiej, więc nie miga i nie jest za jasna
export const VS = `uniform float uMig,uMin;out vec2 vU;out float vL,vJ,vT;vec3 isk(vec3 p,vec3 v,float c,float t){float l=max(length(v),.01),k=sqrt(9.8*c)*t;return p+v/l*log(1.+c*l*t)/c-vec3(0.,k>20.?(k-.6931)/c:log(cosh(k))/c,0.);}
void main(){float u=T-i0.w;vU=aP;vL=vJ=0.;vT=u/i2.y;if(u<0.||vT>1.){gl_Position=vec4(2,2,2,1);return;}vec3 P=isk(i0.xyz,i1.xyz,i1.w,u),Q=isk(i0.xyz,i1.xyz,i1.w,max(0.,u-uMig));vec4 a=ekran(P),b=ekran(Q);vec2 A=a.xy/a.w*R*.5,B=b.xy/b.w*R*.5,D=A-B;float l=length(D);D=l>1e-3?D/l:vec2(0,1);
 float w=i2.x*(1.-.6*vT)*.5*uF0/a.w,s=max(w,uMin*.5);vJ=min(1.,w/s);vL=l/(2.*s);vec2 m=aP.x>0.?A:B;m+=(D*aP.x+vec2(-D.y,D.x)*aP.y)*s;gl_Position=vec4(m/(R*.5)*a.w,a.zw);}`;
// stygnie: biały, żółty, pomarańczowy, ciemnoczerwony. Dla okruchów kamienia i bursztynu użyć zwykłego światła sceny zamiast żaru
export const FS = `uniform float uMoc;in vec2 vU;in float vL,vJ,vT;out vec4 o;void main(){vec2 e=vec2(max(abs(vU.x)*(vL+1.)-vL,0.),vU.y);float a=1.-dot(e,e);if(a<=0.)discard;a=min(1.,a*2.)*vJ;vec3 c=mix(mix(vec3(1.,.93,.72),vec3(1.,.55,.14),smoothstep(0.,.45,vT)),vec3(.75,.12,.02),smoothstep(.4,1.,vT));o=vec4(c*uMoc*(1.-vT*vT)*a,0.);}`;
