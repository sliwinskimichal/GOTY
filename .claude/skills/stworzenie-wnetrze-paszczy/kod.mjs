// Wnętrze paszczy: mokre mięso, które ciemnieje w głąb, i jedno światło: żar w głębi gardła. Zęby głębszych pierścieni stają się przed nim ciemnymi sylwetkami, i to one pokazują głębię.
// gl – głębokość: 0 przy czubku szczęki, .35 przy zawiasie, 1 na dnie gardła. Światło gaśnie w głąb wykładniczo, czerwień najwolniej.
export const gaszenie = (gl) => [2.6, 5.6, 5.2].map((k) => Math.exp(-k * gl));
export const WNETRZE = `
vec3 miesoGasnie(float gl){ return exp(-vec3(2.6,5.6,5.2)*gl); }
// fałdy i żyłki: x – nachylenie w poprzek, y – wzdłuż, z – jasność żyłki
vec3 miesoRzezba(vec3 p){ float a=fbm3(p*1.15,3), b=fbm3(p*vec3(2.6,2.6,1.1)+3.7,3), c=abs(fbm3(p*1.9+11.,3)); return vec3(a*.8+b*.5,b*.8-a*.3,smoothstep(.10,.0,c)); }
vec3 miesoBarwa(float gl, vec3 rz){ vec3 c=mix(vec3(.105,.036,.035),vec3(.072,.012,.014),smoothstep(.05,.6,gl))*(.85+.6*rz.x); return mix(c,vec3(.060,.010,.022),rz.z*.45); }
// żar: pas światła w 2/3 gardła, przygaszony żyłkami; sila 0,3 w spokoju, 1 przy szale
vec3 zarGardla(float t, vec3 rz, float sila){ float d=(t-.82)/.30; return vec3(1.,.17,.035)*exp(-d*d)*(.55+.55*rz.x)*(1.-.6*rz.z)*sila; }
// ząb w gardle: poz – 0 przy wejściu, 1 na dnie. Przód zęba widzi tylko dzień z otworu, tył oświetla żar
vec3 zabGardla(float poz, vec3 N, float sila){ return vec3(1.,.17,.035)*max(0.,-N.z*.8+.12)*smoothstep(.2,.7,poz)*sila*.8; }
// ile otworu paszczy widać w odbiciu z punktu p (układ głowy, w głąb to −z); R0 – promień wejścia
float oknoPaszczy(vec3 p, vec3 r, float R0){ if(r.z<.03) return 0.; vec2 h=p.xy+r.xy*max(0.,-p.z)/r.z; return smoothstep(1.05,.70,length(h)/R0)*smoothstep(.03,.25,r.z); }
// mokra warstewka: odbicie otworu (jasny kształt na fałdach), najsilniejsze pod ostrym kątem
vec3 miesoMokre(vec3 p, vec3 N, vec3 V, float R0, vec3 otwor){ float f=.075+.925*pow(1.-max(dot(N,V),0.),4.); return otwor*oknoPaszczy(p,reflect(-V,N),R0)*min(f,.5); }
// to samo na otwartych szczękach: zamiast otworu odbija się jasny pas nad horyzontem, więc na fałdach powstają wąskie smugi, a nie jednolita powłoka
vec3 szczekaMokra(vec3 N, vec3 V, vec3 horyzont, vec3 gora, vec3 dol){ vec3 r=reflect(-V,N); float f=.07+.93*pow(1.-max(dot(N,V),0.),4.), h=(r.y-.05)/.11; return (horyzont*exp(-h*h)+mix(dol,gora,smoothstep(-.1,.2,r.y))*.22)*min(f,.45); }
`;
