// Odcisk stopy w suchym piasku: pięta, śródstopie i łuk, wał z wypchniętego piasku, głębiej tam, gdzie stopa naciska.
export const STOPA = `
float _elip(vec2 p, vec2 r){ float k=length(p/r); return (k-1.)*min(r.x,r.y)*mix(1.,k,.0); }
float _sm(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
// q – metry względem środka stopy (y do przodu), bok = −1 lewa, 1 prawa, g – głębokość; zwraca wysokość
float stopa(vec2 q, float bok, float g){ q.x*=bok; float pi=_elip(q-vec2(.004,-.094),vec2(.037,.046)), sr=_elip(q-vec2(-.004,.062),vec2(.050,.072)), lu=_elip(q-vec2(.017,-.015),vec2(.026,.075)); float d=_sm(_sm(pi,sr,.03),lu,.035); float nac=.72+.28*max(exp(-dot(q-vec2(.004,-.10),q-vec2(.004,-.10))*700.),exp(-dot(q-vec2(-.012,.075),q-vec2(-.012,.075))*500.)); float dol=smoothstep(.016,-.034,d)*nac, wal=exp(-kw((d-.030)/.017))*(.62+.38*clamp(-q.y*9.,-1.,1.)); return g*(-dol+.44*wal); }
// ścieżka kroków: q.y wzdłuż drogi, krok 0,74 m, stopy na przemian, palce lekko na zewnątrz
float kroki(vec2 q, float g){ const float KR=.74; float h=0.; for(int j=0;j<2;j++){ float n=floor(q.y/KR)+float(j)-.0, b=mod(n,2.)<.5?-1.:1.; vec2 r=los2(vec2(n,3.)); vec2 c=vec2(b*(.085+.02*(r.x-.5)),n*KR+.05*(r.y-.5)); float a=b*.11; vec2 u=q-c; u=vec2(u.x*cos(a)-u.y*sin(a),u.x*sin(a)+u.y*cos(a)); h+=stopa(u,b,g); } return h; }
`;
