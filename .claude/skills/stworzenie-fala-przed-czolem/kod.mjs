// Fala przed czołem: ciało pchające piasek toczy przed sobą stromy wał, a po bokach głowy odchodzą dwa ramiona, które kładą się w wały bruzdy. Wał płynie z głową, a nie stoi w piasku.
export const FALA = `
// p – (w bok, do przodu) od czubka głowy w metrach, v – prędkość (m/s), c – wysokość osi nad piaskiem, R – promień. Zwraca wysokość piasku ponad spokojny poziom
float faSila(float v, float c, float R){ float zan=smoothstep(R*1.05,R*.35,c)*smoothstep(-R*2.4,-R*.9,c); return zan*smoothstep(6.,44.,v); }
float falaCzola(vec2 p, float v, float c, float R){ float s=faSila(v,c,R); if(s<=0.) return 0.; float A=.62*R*s, x=abs(p.x)/R, z=p.y/R;
 // czoło: z przodu stok 32°, za grzbietem łagodnie opada pod głowę
 float gr=.92-.34*x*x, u=(z-gr); float przod=u>0.?max(0.,1.-u*R*.62/A):exp(-u*u/.55); float czolo=A*przod*smoothstep(1.75,.35,x);
 // ramiona: odchodzą na boki i do tyłu, szersze i niższe z odległością
 float y=max(0.,-z+.35), xr=1.10+.30*sqrt(y*2.2), sz=.56+.10*y, ha=.86*A*exp(-y/7.5)*smoothstep(1.35,-.15,z); float q=(x-xr)/sz; float ram=ha*(q>0.?exp(-q*q*1.05):exp(-q*q*1.5)), m=.30*A; return .5*(czolo+ram+sqrt((czolo-ram)*(czolo-ram)+m*m)-m)+.30*min(czolo,ram); }
// grzebień, z którego sypie się piasek i pył: 1 na krawędzi wału
float faGrzebien(vec2 p, float v, float c, float R){ float s=faSila(v,c,R), x=abs(p.x)/R, z=p.y/R; float a=exp(-abs(z-.92+.34*x*x)*5.)*smoothstep(1.5,.6,x); float y=max(0.,-z+.35), b=exp(-abs(x-1.02-.30*sqrt(y*2.2))*5.)*exp(-y/5.)*smoothstep(1.,.1,z); return s*max(a,b); }
`;
