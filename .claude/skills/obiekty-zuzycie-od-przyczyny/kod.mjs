// Zużycie, które ma powód: wiatr ściera jedną stronę, woda i kurz spływają spod gzymsów, piasek podcina dół, ręce polerują to, co w zasięgu.
export const PRZYCZYNY = `
struct Slady{ float wiatr; float zaciek; float piasek; float dlonie; };
// w – kierunek, w który wieje wiatr (xz); nad – ile metrów wyżej jest najbliższy okap (99, gdy nie ma); y – wysokość nad ziemią
Slady slady(vec3 p, vec3 N, float ao, float wyp, vec2 w, float nad, float y){ Slady s; float n=fbm3(p*vec3(.9,.5,.9),3), k=max(0.,(wyp-.5)*2.), naw=max(0.,-dot(normalize(N.xz+1e-5),w))*sqrt(max(0.,1.-N.y*N.y));
 s.wiatr=smoothstep(.18,.75,naw*(.55+.8*k)+n*.55*naw); vec3 a=abs(N); float bok=a.x>a.z?p.z:p.x, kol=szum3(vec3(bok*2.3,3.,a.x>a.z?1.:9.))*.6+szum3(vec3(bok*6.1,7.,2.))*.4, dl=1.2+2.6*l3(vec3(floor(bok*1.7),4.,1.)).x; s.zaciek=nad>50.?0.:smoothstep(-.05,.40,kol+.22)*exp(-nad/dl)*smoothstep(.75,.25,a.y)*(1.-.7*naw);
 s.piasek=smoothstep(1.7,.0,y+n*1.1)*(.35+.65*naw); s.dlonie=smoothstep(.7,1.0,y)*smoothstep(1.75,1.35,y)*smoothstep(-.1,.5,n+.25)*smoothstep(.55,.9,ao); return s; }
// kolor i gładkość z tych śladów. Bez nich zostaje ciemna patyna pustynna, a wiatr zdziera ją do jasnego kamienia
vec3 zuzycie(vec3 a, Slady s, vec3 p, vec3 N, float ao, inout float szor){ float g=dot(a,vec3(.3,.59,.11)); vec3 pat=a*vec3(.47,.40,.38); vec3 c=mix(pat,mix(a,vec3(g),.12)*1.38+.03,s.wiatr); c=mix(c,c*vec3(.30,.26,.26),s.zaciek*.95); c=mix(c,vec3(.60,.42,.26),s.piasek*.55); c=mix(c,c*vec3(1.10,.94,.78),s.dlonie*.5); szor=mix(szor,.45,s.dlonie*.7); c=mix(c,vec3(.68,.47,.28),smoothstep(.6,.95,N.y)*.5*ao); return c; }
`;
// dla każdego wierzchołka: ile metrów nad nim wystaje najbliższy okap (z listy brył zestawu klocków); wynik do kanału G
export function okapy(M, { zas = 6, krok = .25, odst = .06 } = {}) { const n = M.P.length / 3, o = new Float32Array(n).fill(99), B = M.B || []; for (let i = 0; i < n; i++) { const x = M.P[i * 3] + M.N[i * 3] * odst, z = M.P[i * 3 + 2] + M.N[i * 3 + 2] * odst, y0 = M.P[i * 3 + 1]; if (Math.abs(M.N[i * 3 + 1]) > .8) continue; const K = B.filter((b) => Math.hypot(b.c[0] - x, b.c[2] - z) < b.r && b.c[1] + b.r > y0 && b.c[1] - b.r < y0 + zas); for (let t = krok; t <= zas; t += krok) { if (K.some((b) => b.S.every(([m, d]) => m[0] * x + m[1] * (y0 + t) + m[2] * z < d - .002))) { o[i] = t; break; } } } return o; }
