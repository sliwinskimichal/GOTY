// Turkusowa glazura: kafle w gwiazdy i krzyże. Każdy kafel ma własny ton i leży odrobinę inaczej, więc słońce zapala je po kolei. Ubytki chodzą stadami.
export const GLAZURA = `
struct Kafel{ float gw; float fuga; vec3 los; float brak; vec2 f; };
// u – metry na powierzchni, bok – odstęp gwiazd, ubytki 0…1 (jaka część odpadła)
Kafel kafel(vec2 u, float bok, float ubytki){ Kafel k; vec2 q=u/bok, g=floor(q), f=(q-g-.5)*2.; float a=.655, d=min(max(abs(f.x),abs(f.y)),(abs(f.x)+abs(f.y))*.7071)-a; k.gw=step(d,0.); vec2 id=g; if(d>0.) id=g+sign(f)*.5; // krzyż należy do rogu
 float w=fwidth(q.x)+fwidth(q.y); k.fuga=(1.-smoothstep(.020,.020+w*1.2+.008,abs(d)))*clamp(.16/max(w,1e-4),0.,1.); k.los=l3(vec3(id*2.,3.+k.gw)); float pl=szum3(vec3(id*bok*.42,5.))*.6+szum3(vec3(id*bok*1.3,8.))*.3+(k.los.z-.5)*.35; k.brak=step(1.-ubytki*1.25,pl+.5); k.f=f; return k; }
// zwraca kolor; N – pochylana na każdym kaflu, szor – gładka glazura, matowa zaprawa. T, B – kierunki u i v na powierzchni
vec3 glazura(vec2 u, float bok, float ubytki, vec3 T, vec3 B, vec3 p, float ao, inout vec3 N, inout float szor){ Kafel k=kafel(u,bok,ubytki); float dal=clamp(fwidth(u.x)/bok*2.2+fwidth(u.y)/bok*2.2,0.,1.); vec3 g=mix(vec3(.003,.180,.235),vec3(.010,.315,.320),k.gw); g*=mix(.64,1.40,k.los.x); g=mix(g,g*vec3(.75,1.10,.86)+vec3(.02,.02,.0),k.los.y*.45); g=mix(g,vec3(.017,.205,.215),dal);
 float br=.5+.5*fbm3(p*1.6,3); g=mix(g,vec3(.30,.22,.145),smoothstep(.62,.95,br)*.25+smoothstep(.6,.95,N.y)*.30); vec3 zap=mix(vec3(.40,.275,.18),vec3(.54,.39,.265),br); vec3 c=mix(g,vec3(.085,.10,.095),k.fuga*.85);
 vec3 n=N+(T*(k.los.x-.5)+B*(k.los.y-.5))*.12*(1.-dal); N=normalize(mix(n,N,k.brak)); szor=mix(.16+.10*k.los.z+.18*smoothstep(.5,.9,br),.92,max(k.brak,k.fuga)); szor=mix(szor,max(szor,.34),dal); return mix(c,zap*mix(1.,.72,k.fuga),k.brak); }
`;
