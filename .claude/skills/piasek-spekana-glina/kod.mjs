// Spękane dno: płyty na zniekształconej siatce, druga, drobniejsza generacja pęknięć tylko w części płyt, szersze węzły i podwinięte brzegi.
export const GLINA = `
// odległość do krawędzi komórki, odległość do drugiej najbliższej krawędzi, numer komórki
vec4 _gl(vec2 p){ vec2 g=floor(p),f=p-g,mg,mr; float md=8.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 b=vec2(i,j), r=b+.12+.76*los2(g+b)-f; float d=dot(r,r); if(d<md){ md=d; mr=r; mg=b; } } float a=8.,c=8.; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ vec2 b=mg+vec2(i,j), r=b+.12+.76*los2(g+b)-f; if(dot(mr-r,mr-r)>1e-4){ float d=dot(.5*(mr+r),normalize(r-mr)); if(d<a){ c=a; a=d; } else c=min(c,d); } } return vec4(a,c,g+mg); }
// p – metry; zwraca (wysokość w m, pęknięcie 0…1, odcień płyty −1…1)
vec3 glina(vec2 p){ const float C1=.95, C2=.27; p+=.05*vec2(szum(p*2.3),szum(p*2.3+40.)); vec4 a=_gl(p/C1); vec2 r=los2(a.zw+7.); float s1=(.010+.016*r.x+.010*szum(p*3.1))*(1.+1.3*exp(-kw(a.y*C1/.075))), d1=a.x*C1; float p1=1.-smoothstep(s1*.6,s1,d1);
  float dr=0., p2=0., d2=1.; if(r.y>.42){ vec4 b=_gl(p/C2+a.zw*13.7); d2=b.x*C2; float s2=(.0035+.0045*los1(b.zw+a.zw*3.))*smoothstep(.0,.05,d1)*(1.+.9*exp(-kw(b.y*C2/.02))); p2=1.-smoothstep(s2*.5,s2,d2); } 
  float wyw=.013*exp(-d1/.045)+.0035*exp(-d2/.02)*step(.42,r.y); return vec3(wyw+.006*r.x-.055*p1-.018*p2+.0025*szum(p*9.),max(p1,p2*.8),2.*r.x-1.); }
`;
