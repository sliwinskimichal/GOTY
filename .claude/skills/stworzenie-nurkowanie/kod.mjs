// Nurkowanie: gdy ogon znika, w ziemi zostaje dziura wielkości ciała i piasek musi do niej spłynąć. Ściany osuwają się od razu, dno podnosi się i zostaje płytki, szeroki lej.
export const NURKOWANIE = `
const float NU_PI=3.14159265;
// x – metry w bok od osi, t – sekundy od chwili, gdy ciało zaczęło się tu zwężać w ogon (ujemne: jest jeszcze pełne), R – promień ciała, c – wysokość osi ciała, gdy tu było
float nuPole(float t, float R, float c){ float a=clamp((R-c)/(1.6*R),0.,1.), H=max(0.,-c-R); return .62*NU_PI*R*R*a*a*(3.-2.*a)*smoothstep(1.9*R,0.,H)*mix(1.,.26,1.-exp(-max(t,0.)/.95)); }
float nuStok(float t){ return mix(1.75,.56,1.-exp(-max(t,0.)/.30)); }
float nurkowanie(float x, float t, float R, float c){ float A=nuPole(t,R,c); if(A<.05||t<0.) return 0.; float s=nuStok(t)*min(1.,A/9.+.25), b=sqrt(A/s), a=abs(x); float w=b-a, m=.16*b+.35; float d=s*.5*(w+sqrt(w*w+m*m)); d=min(d,s*b*.86); float wal=.11*A/b*exp(-kw((a-b*1.22)/(b*.34))); return wal-d*smoothstep(b*2.2,b*1.05,a); }
// osypujące się ściany: jak bardzo piasek w tym miejscu właśnie płynie (0…1). Do pyłu, dźwięku i smug
float nuPlynie(float x, float t, float R, float c){ if(t<0.) return 0.; float b=sqrt(nuPole(t,R,c)/nuStok(t)); return exp(-t/.75)*smoothstep(b*1.35,b*.9,abs(x)); }
// kołnierz przy ciele, które właśnie wchodzi: piasek wypchnięty wokół otworu
float nuKolnierz(float x, float R, float c){ float a=clamp(1.-abs(c)/R,0.,1.), xb=sqrt(max(.01,R*R-min(c*c,R*R*.98))); float q=(abs(x)-xb-.28*R)/(.55*R); return .36*R*a*exp(-q*q); }
// całość: przed zwężeniem kołnierz, potem lej
float nurkuje(float x, float t, float R, float c){ float k=smoothstep(-.05,.30,t); return mix(nuKolnierz(x,R,c),nurkowanie(x,max(t,.001),R,c),k); }
`;
