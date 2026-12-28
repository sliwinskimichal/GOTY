// Światło terenu liczone z nachyleń, a nie z normalnych ani z wysokości. Nachylenia kolejnych form się dodaje, maskę mnoży według wzoru na pochodną iloczynu, a normalną robi raz, na końcu.
export const GLSL = `
// Grzbiety z tabeli klasy Grzbiety: (h, dh/du, dh/ds). d0, d1: odległość od kolejnych grani, policzona w wierzchołkach i podana jako varying; dzięki temu światło zmienia stronę dokładnie na krawędzi siatki.
// m: ile mniejszych wydm wpuścić (m, dm/du, dm/ds); 0 na stoku stromszym niż 23° i na samej grani. Trzy rzędy tabeli naraz (krzywa B stopnia 2): przy dwóch światło skacze co rząd
vec3 grzbietyD(sampler2D tGrz,vec4 d0,vec4 d1,float s,float od,float krok,out vec3 m){ivec2 R=textureSize(tGrz,0);float f=clamp((s-od)/krok,1.,float(R.x)-2.);int i=int(f+.5);float q=f-float(i)+.5;vec3 B=vec3(.5*(1.-q)*(1.-q),.5+q-q*q,.5*q*q),dB=vec3(q-1.,1.-2.*q,q)/krok,w=vec3(0.);m=vec3(1.,0.,0.);
 for(int g=0;g<R.y;g++){float d=g<4?d0[g]:d1[g-4],l=abs(d),e=d<0.?-1.:1.;mat3x4 P=mat3x4(texelFetch(tGrz,ivec2(i-1,g),0),texelFetch(tGrz,ivec2(i,g),0),texelFetch(tGrz,ivec2(i+1,g),0));vec4 a=P*B,k=P*dB;float t=d<0.?a.z:a.w,tk=d<0.?k.z:k.w,p=l*t,v=1.-p/a.y;if(v<-.2)continue;
  float c=v>.2?v:(v+.2)*(v+.2)/.8,ck=v>.2?1.:(v+.2)/.4,h=a.y*c;if(h<=w.x)continue;w=vec3(h,-e*t*ck,k.y*(c+ck*p/a.y)-ck*(l*tk-e*k.x*t));
  float st=1.-smoothstep(.32,.44,t),x=clamp((l-4.)/26.,0.,1.),y=x*x*(3.-2.*x),z=clamp((.2-v)*2.5,0.,1.),n=z*z*(3.-2.*z),dm=st*6.*x*(1.-x)/26.*(1.-n)+(1.-st*y)*15.*z*(1.-z)*t/a.y;m=vec3(mix(st*y,1.,n),dm*e,-dm*e*k.x);}return w;}
// to samo, gdy znana jest tylko odległość u od środka trasy
vec3 grzbietyN(sampler2D tGrz,float u,float s,float od,float krok,out vec3 m){ivec2 R=textureSize(tGrz,0);float f=clamp((s-od)/krok,1.,float(R.x)-2.);int i=int(f+.5);float q=f-float(i)+.5;vec4 d0=vec4(1e6),d1=d0;for(int g=0;g<R.y;g++){float a=u-dot(vec3(.5*(1.-q)*(1.-q),.5+q-q*q,.5*q*q),vec3(texelFetch(tGrz,ivec2(i-1,g),0).x,texelFetch(tGrz,ivec2(i,g),0).x,texelFetch(tGrz,ivec2(i+1,g),0).x));if(g<4)d0[g]=a;else d1[g-4]=a;}return grzbietyD(tGrz,d0,d1,s,od,krok,m);}
// kafel: (dh/dx, dh/ds) mniejszych wydm z wydmyZFazy albo z tekstury nachyleń 16F z mipmapami, hK: ich wysokość, m: maska (m, dm/dx, dm/ds), wielkie: (dh/dx, dh/ds) wielkich form
vec3 normalnaTerenu(vec2 kafel,float hK,vec3 m,vec2 wielkie){vec2 g=wielkie+kafel*m.x+hK*m.yz;return normalize(vec3(-g.x,1.,-g.y));}
`;
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// to samo w JS (do prób, kolizji i ustawiania przedmiotów na stoku): [h, dh/du, dh/ds, m, dm/du, dm/ds]
export function grzbietyN(G, u, s) {
  const f = Math.max(1, Math.min(G.ile - 2, (s - G.od) / G.krok)), i = Math.round(f), q = f - i + .5, b0 = .5 * (1 - q) * (1 - q), b2 = .5 * q * q, b1 = 1 - b0 - b2, T = G.t, w = [0, 0, 0, 1, 0, 0];
  for (let g = 0; g < G.n; g++) { const o = (g * G.ile + i) * 4, K = (c) => ((q - 1) * T[o - 4 + c] + (1 - 2 * q) * T[o + c] + q * T[o + 4 + c]) / G.krok, A = (c) => T[o - 4 + c] * b0 + T[o + c] * b1 + T[o + 4 + c] * b2, d = u - A(0), l = Math.abs(d), e = d < 0 ? -1 : 1, t = A(d < 0 ? 2 : 3), H = A(1), p = l * t, v = 1 - p / H; if (v < -.2) continue;
    const c = v > .2 ? v : (v + .2) * (v + .2) / .8, ck = v > .2 ? 1 : (v + .2) / .4, h = H * c; if (h <= w[0]) continue; const tk = K(d < 0 ? 2 : 3), Hk = K(1), ak = K(0), st = 1 - sm(.32, .44, t), x = Math.max(0, Math.min(1, (l - 4) / 26)), y = x * x * (3 - 2 * x), z = Math.max(0, Math.min(1, (.2 - v) * 2.5)), n = z * z * (3 - 2 * z), dm = st * 6 * x * (1 - x) / 26 * (1 - n) + (1 - st * y) * 15 * z * (1 - z) * t / H;
    w[0] = h; w[1] = -e * t * ck; w[2] = Hk * (c + ck * p / H) - ck * (l * tk - e * ak * t); w[3] = st * y * (1 - n) + n; w[4] = dm * e; w[5] = -dm * e * ak; }
  return w;
}
// Wydmy z fazy. W teksturze leży tylko to, co gładkie: o ile grań jest przesunięta i jak wysoka jest wydma. Ostrą grań i zsyp liczy wzór w każdym pikselu, więc są ostre z każdej odległości, a tekstura jest mała.
export const FALE = [{ k: [-15, -8], H: [4, 13], wij: .22, z: 3 }, { k: [-95, -51], H: [.6, 1.9], wij: .24, z: 8 }]; // k: ile całych fal na bok kafla w x i w s (jeden wiatr dla obu)
export const KAFEL = 2048, ZSYP = .649;
// Od ilu do ilu metrów od oka znikają średnie i małe wydmy, tak samo w wysokości i w świetle. Dalej zsyp ma mniej niż 2–3 piksele i stok wygląda jak pokreślony ołówkiem
export const DOKAD = [[1200, 3000], [200, 500]];
export const ileWydm = (D) => DOKAD.map(([a, b]) => 1 - sm(a, b, D));
// szum(x, y): −1…1. Zwraca Q × Q × 4 liczb do RGBA16F z zawijaniem: (przesunięcie fazy średnich, małych, wysokość średnich, małych)
export function kafelFazy(szum, Q = 512, fale = FALE) {
  const T = KAFEL, B = T * .1, o = new Float32Array(Q * Q * 4), c = T / Q, okres = (f) => (x, s) => { const a = sm(T - B, T, x), b = sm(T - B, T, s); let r = f(x, s); if (a > 0) r += (f(x - T, s) - r) * a; if (b > 0) { let q = f(x, s - T); if (a > 0) q += (f(x - T, s - T) - q) * a; r += (q - r) * b; } return r; }; // na ostatniej dziesiątej części boku wchodzi szum z drugiego brzegu
  fale.forEach(({ k, H, wij, z }, g) => { const L = Math.hypot(...k) / T, wx = k[0] / T / L, ws = k[1] / T / L, q = (x, s) => (x * wx + s * ws) * L, t = (x, s) => (s * wx - x * ws) * L, w = okres((x, s) => wij * (szum(t(x, s) * .42 + z, q(x, s) * .2 + 3.7) + .25 * szum(t(x, s) * .8 - 4.4, q(x, s) * .3 + z * 1.3))), h = okres((x, s) => H[0] + (H[1] - H[0]) * Math.max(0, Math.min(1, .5 + .75 * szum(q(x, s) * .6 + z, t(x, s) * .33))));
    for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const x = (i + .5) * c, s = (j + .5) * c, a = (j * Q + i) * 4; o[a + g] = w(x, s); o[a + 2 + g] = h(x, s); } }); return o;
}
export const wydmyGLSL = (fale = FALE) => `
vec2 ileWydm(float D){return 1.-smoothstep(vec2(${DOKAD.map((d) => d[0].toFixed(1))}),vec2(${DOKAD.map((d) => d[1].toFixed(1))}),vec2(D));}
float profilF(float f,float H,float z){f=fract(f);float a=1.-z;if(f<a){float t=f/a;return H*(t*t*(3.-2.*t)+.1*t*(1.-t)*(1.-t)-.5*t*t*(1.-t));}float h=H-(f-a)*H/z,k=.08*H;return h<k?(h>-k?(h+k)*(h+k)/(4.*k):0.):h;}
// u: faza, g: jej gradient, H: wysokość, d: ile fazy mieści się w pikselu. Średnie nachylenie w pikselu to różnica wysokości profilu na jego końcach, więc daleka wydma sama się wygładza zamiast migotać. t: miejsce na stoku od wiatru 0…1, powyżej 1 zsyp
vec3 fala(float u,vec2 g,float H,float d,out float t,out float a){float n=max(length(g),1e-5),z;H=min(H,.26/n);z=min(.42,H*n/.649);a=1.-z;u=fract(u);t=u/a;d=max(d,.004);return vec3(profilF(u,H,z),(profilF(u+.5*d,H,z)-profilF(u-.5*d,H,z))/d*g);}
// tFaza: kafel RGBA16F. p: (x, s), px i ps: dFdx(p) i dFdy(p); w shaderze wierzchołków zera. ile: ileWydm(odległość od oka). Zwraca (h, dh/dx, dh/ds)
// fz: gdzie na średniej wydmie jesteśmy (faza 0…1, miejsce grani w fazie, wysokość grani, wysokość tutaj), gf: gradient fazy. Z tego zrobisz osypy, dymienie grani i ciemniejszą stopę zsypu
vec3 wydmyZFazy(sampler2D tFaza,vec2 p,vec2 px,vec2 ps,vec2 ile,out vec4 fz,out vec2 gf){int Q=textureSize(tFaza,0).x,m=Q-1;float c=float(Q)/${KAFEL}.,t,a,t2,a2;vec2 e=p*c-.5,i=floor(e),f=e-i;ivec2 j=ivec2(i);vec4 A=texelFetch(tFaza,j&m,0),B=texelFetch(tFaza,(j+ivec2(1,0))&m,0),C=texelFetch(tFaza,(j+ivec2(0,1))&m,0),D=texelFetch(tFaza,(j+1)&m,0);
 vec4 v=mix(mix(A,B,f.x),mix(C,D,f.x),f.y),dx=mix(B-A,D-C,f.y)*c,ds=mix(C-A,D-B,f.x)*c;const vec2 K1=vec2(${fale[0].k.map((v) => v.toFixed(1))})/${KAFEL}.,K2=vec2(${fale[1].k.map((v) => v.toFixed(1))})/${KAFEL}.;vec2 g1=K1+vec2(dx.x,ds.x),g2=K2+vec2(dx.y,ds.y);
 vec3 r=fala(dot(K1,p)+v.x,g1,v.z,abs(dot(g1,px))+abs(dot(g1,ps)),t,a);gf=g1;fz=vec4(fract(dot(K1,p)+v.x),a,min(v.z,.26/max(length(g1),1e-5)),r.x);r.yz+=r.x/v.z*vec2(dx.z,ds.z);r*=ile.x;fz.zw*=ile.x;float x=clamp(t*12.5,0.,1.),y=clamp((t-.84)*6.25,0.,1.),w=x*x*(3.-2.*x)-y*y*(3.-2.*y); // małe wydmy gasną przed granią średniej i zaczynają się za jej zsypem
 if(w*ile.y>0.){vec3 q=fala(dot(K2,p)+v.y,g2,v.w,abs(dot(g2,px))+abs(dot(g2,ps)),t2,a2);q.yz+=q.x/v.w*vec2(dx.w,ds.w);q*=ile.y;r+=w*q;r.yz+=q.x*(75.*x*(1.-x)-37.5*y*(1.-y))/a*g1;}return r;}
`;
const profilJS = (f, H, z) => { f -= Math.floor(f); const a = 1 - z; if (f < a) { const t = f / a; return H * (t * t * (3 - 2 * t) + .1 * t * (1 - t) * (1 - t) - .5 * t * t * (1 - t)); } const h = H - (f - a) * H / z, k = .08 * H; return h < k ? (h > -k ? (h + k) * (h + k) / (4 * k) : 0) : h; };
const falaJS = (u, gx, gs, H, d, o) => { const n = Math.max(1e-5, Math.hypot(gx, gs)); H = Math.min(H, .26 / n); const z = Math.min(.42, H * n / ZSYP); u -= Math.floor(u); d = Math.max(d, .004); const g = (profilJS(u + .5 * d, H, z) - profilJS(u - .5 * d, H, z)) / d; o[0] = profilJS(u, H, z); o[1] = g * gx; o[2] = g * gs; o[3] = u / (1 - z); o[4] = 1 - z; };
const M1 = [0, 0, 0, 0, 0], M2 = [0, 0, 0, 0, 0], q01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), ZERO = [0, 0];
// to samo w JS: [h, dh/dx, dh/ds]; w dłuższej tablicy dalej: faza, miejsce grani, wysokość grani, wysokość średniej wydmy, gradient fazy w x i w s
const JEDEN = [1, 1];
export function wydmyZFazy(T, x, s, px = ZERO, ps = ZERO, o = [0, 0, 0], fale = FALE, ile = JEDEN) {
  const Q = Math.round(Math.sqrt(T.length / 4)), m = Q - 1, c = Q / KAFEL, u = x * c - .5, v = s * c - .5, i = Math.floor(u), j = Math.floor(v), p = u - i, q = v - j, A = ((j & m) * Q + (i & m)) * 4, B = ((j & m) * Q + ((i + 1) & m)) * 4, C = (((j + 1) & m) * Q + (i & m)) * 4, D = (((j + 1) & m) * Q + ((i + 1) & m)) * 4;
  const w = (k) => (T[A + k] * (1 - p) + T[B + k] * p) * (1 - q) + (T[C + k] * (1 - p) + T[D + k] * p) * q, dx = (k) => ((T[B + k] - T[A + k]) * (1 - q) + (T[D + k] - T[C + k]) * q) * c, ds = (k) => ((T[C + k] - T[A + k]) * (1 - p) + (T[D + k] - T[B + k]) * p) * c, [ax, as] = fale[0].k, [bx, bs] = fale[1].k, K = KAFEL, gx = ax / K + dx(0), gs = as / K + ds(0), sl = (a, b) => Math.abs(a * px[0] + b * px[1]) + Math.abs(a * ps[0] + b * ps[1]);
  falaJS((ax * x + as * s) / K + w(0), gx, gs, w(2), sl(gx, gs), M1); const t = M1[3], X = q01(t * 12.5), Y = q01((t - .84) * 6.25), e = X * X * (3 - 2 * X) - Y * Y * (3 - 2 * Y), de = (75 * X * (1 - X) - 37.5 * Y * (1 - Y)) / M1[4]; o[0] = M1[0]; o[1] = M1[1] + M1[0] / w(2) * dx(2); o[2] = M1[2] + M1[0] / w(2) * ds(2); o[0] *= ile[0]; o[1] *= ile[0]; o[2] *= ile[0]; if (o.length > 3) { o[3] = M1[3] * M1[4]; o[4] = M1[4]; o[5] = Math.min(w(2), .26 / Math.max(1e-5, Math.hypot(gx, gs))) * ile[0]; o[6] = M1[0] * ile[0]; o[7] = gx; o[8] = gs; }
  if (e * ile[1] > 0) { const hx = bx / K + dx(1), hs = bs / K + ds(1); falaJS((bx * x + bs * s) / K + w(1), hx, hs, w(3), sl(hx, hs), M2); M2[0] *= ile[1]; M2[1] *= ile[1]; M2[2] *= ile[1]; o[0] += e * M2[0]; o[1] += e * (M2[1] + M2[0] / w(3) * dx(3)) + M2[0] * de * gx; o[2] += e * (M2[2] + M2[0] / w(3) * ds(3)) + M2[0] * de * gs; } return o;
}
// Średnie nachylenie każdego oczka z siatki wysokości N × N (zawijanej): Float32Array [dh/dx, dh/ds]. Wynik leży na ŚRODKU oczka, czyli tam, gdzie karta trzyma środek piksela tekstury: czytaj wprost pod uv = p / rozmiar kafla. Do RG16F albo RGBA16F, potem generateMipmap
export function nachylenia(h, N, krok) { const m = N - 1, g = new Float32Array(N * N * 2); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = h[j * N + i], b = h[j * N + ((i + 1) & m)], c = h[((j + 1) & m) * N + i], d = h[((j + 1) & m) * N + ((i + 1) & m)], o = (j * N + i) * 2; g[o] = (b - a + d - c) / (2 * krok); g[o + 1] = (c - a + d - b) / (2 * krok); } return g; }
