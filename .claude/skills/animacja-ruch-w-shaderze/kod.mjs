// Ruch setek drobiazgów liczy karta graficzna: kopia zna tylko swój numer i miejsce, a co klatkę idzie zegar oraz kilka zdarzeń. Te same wzory są w JS, gdy położenie jest potrzebne w kodzie (dźwięk, zderzenia).
const { sin, cos, sqrt, exp, acos, hypot, max, min, round, PI } = Math;
export const OBIEG = 64; // zegar zawija się co 64 s, a każda kopia robi w tym czasie całkowitą liczbę cykli, więc szwu nie ma i precyzja nie spada z czasem gry
export const zegar = (t) => ((t % OBIEG) + OBIEG) % OBIEG;
export const cykle = (f) => max(1, round(f * OBIEG)); // częstość [Hz] → liczba cykli na obieg, do zapisania przy kopii
export const GLSL = `
const float OBIEG_=64.;
// faza kopii z numeru: sąsiednie numery trafiają daleko od siebie (złoty podział), bez losowania z sin()
float faza(float nr){ return fract(nr*.61803399); }
float fala(float t,float cykle,float f){ return sin(6.2831853*fract(t*cykle/OBIEG_+f)); }
// sprężyna po szturchnięciu, szczyt równy 1; t – sekundy od uderzenia, w – szybkość [1/s], z – tłumienie 0,1…0,9
float sprezysko(float t,float w,float z){ if(t<=0.) return 0.; float q=sqrt(1.-z*z); return exp(-z*w*t)*sin(w*q*t)/(exp(-z/q*acos(z))*q); }
// uderzenie: e.xyz środek, e.w wiek w sekundach. Słabnie do zera na promieniu r i dociera później do dalszych (c m/s)
vec3 szturch(vec3 p,vec4 e,float r,float c,float w,float z){ vec3 d=p-e.xyz; float l=max(length(d),1e-3),k=max(0.,1.-l/r); return d/l*k*k*(3.-2.*k)*sprezysko(e.w-l/c,w,z); }
// zgięcie łodygi o wysokości h: a – kąt na szczycie w dwóch kierunkach (do 1,5 rad). Łuk koła, więc długość się nie zmienia.
// Szereg zamiast sin i cos: karta liczy je z błędem 0,0002, a dzielenie przez małe wygięcie robi z tego milimetry
vec3 zegnij(vec3 p,float h,vec2 a){ float m=length(a); if(m<1e-4) return p; vec2 u=a/m; float f=m/h*p.y,g=f*f,s=1.-g/6.*(1.-g/20.*(1.-g/42.)),c=.5*(1.-g/12.*(1.-g/30.*(1.-g/56.))),x=dot(p.xz,u); vec2 b=p.xz-u*x+u*(p.y*f*c+x*(1.-g*c)); return vec3(b.x,p.y*s-x*f*s,b.y); }
// kolejka części: część nr rusza po nr*odstep sekund i jedzie przez trwa sekund
float kolejka(float nr,float t,float odstep,float trwa){ float k=clamp((t-nr*odstep)/trwa,0.,1.); return k*k*(3.-2.*k); }
// znikanie bez przezroczystości: część maleje do swojej osi (o – punkt osi, n – jej kierunek)
vec3 zniknij(vec3 p,vec3 o,vec3 n,float k){ vec3 q=o+n*dot(p-o,n); return q+(p-q)*(1.-k); }`;
const fr = (x) => x - Math.floor(x);
export const faza = (nr) => fr(nr * .61803399), fala = (t, c, f) => sin(2 * PI * fr(t * c / OBIEG + f));
export const sprezysko = (t, w, z) => { if (t <= 0) return 0; const q = sqrt(1 - z * z); return exp(-z * w * t) * sin(w * q * t) / (exp(-z / q * acos(z)) * q); };
export const szturch = (p, e, r, c, w, z) => { const d = [p[0] - e[0], p[1] - e[1], p[2] - e[2]], l = max(hypot(...d), 1e-3), k = max(0, 1 - l / r), s = k * k * (3 - 2 * k) * sprezysko(e[3] - l / c, w, z) / l; return d.map((v) => v * s); };
export const zegnij = (p, h, a) => { const m = hypot(...a); if (m < 1e-4) return p; const u = [a[0] / m, a[1] / m], f = m / h * p[1], g = f * f, s = 1 - g / 6 * (1 - g / 20 * (1 - g / 42)), c = .5 * (1 - g / 12 * (1 - g / 30 * (1 - g / 56))), x = p[0] * u[0] + p[2] * u[1], w = p[1] * f * c - x * g * c; return [p[0] + u[0] * w, p[1] * s - x * f * s, p[2] + u[1] * w]; };
export const kolejka = (nr, t, odstep, trwa) => { const k = max(0, min(1, (t - nr * odstep) / trwa)); return k * k * (3 - 2 * k); };
