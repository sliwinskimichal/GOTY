// Kamień bez rozwijania siatki: tekstura rzutowana z boków. Dwa odczyty zamiast trzech, warstwy zawsze poziomo, wypukłości we właściwą stronę.
// Płytka RGBA: r,g – nachylenie w u i v (0,5 = płasko), b – wysokość, a – odcień.
const okr = (n, z) => { const T = new Float32Array(65536); let s = z * 7919 + 17; for (let i = 0; i < 65536; i++) T[i] = (s = (s * 16807) % 2147483647) / 2147483647; const f = (t) => t * t * t * (t * (t * 6 - 15) + 10); return (x, y, px, py, k) => { const X = Math.floor(x), Y = Math.floor(y), u = f(x - X), v = f(y - Y), h = (a, b) => T[((((a % px) + px) % px) * 131 + (((b % py) + py) % py) * 7 + k * 5501) & 65535]; return (h(X, Y) * (1 - u) + h(X + 1, Y) * u) * (1 - v) + (h(X, Y + 1) * (1 - u) + h(X + 1, Y + 1) * u) * v; }; };
// płytka piaskowca: poziome warstewki, wżery i rysy; powtarza się bez szwu
export function plytka(n = 256, ziarno = 1) { const S = okr(n, ziarno), H = new Float32Array(n * n), A = new Float32Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = i / n, y = j / n, fa = .05 * (S(x * 3, y * 3, 3, 3, 1) - .5); let w = 0, a = .5; for (let o = 0; o < 4; o++) { const p = 2 << o, q = 9 << o; w += a * S(x * p, (y + fa) * q, p, q, 2 + o); a *= .5; } let d = 0; a = .5; for (let o = 0; o < 4; o++) { const p = 6 << o; d += a * S(x * p, y * p, p, p, 7 + o); a *= .55; } const wz = Math.max(0, S(x * 11, y * 13, 11, 13, 12) - .74) * 3; H[j * n + i] = .84 * w + .27 * d - .55 * wz; A[j * n + i] = .55 * S((x) * 2, (y + fa) * 14, 2, 14, 13) + .45 * d; }
  const R = new Uint8Array(n * n * 4), b = (v) => Math.max(0, Math.min(255, Math.round(v * 255))), at = (i, j) => H[((j + n) % n) * n + (i + n) % n]; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; R[k * 4] = b(.5 + (at(i + 1, j) - at(i - 1, j)) * n / 48); R[k * 4 + 1] = b(.5 + (at(i, j + 1) - at(i, j - 1)) * n / 48); R[k * 4 + 2] = b(H[k] + .1); R[k * 4 + 3] = b(A[k]); } return { w: n, h: n, dane: R }; }
// G – nachylenie powierzchni w świecie (po podzieleniu przez rozmiar płytki), x – wysokość, y – odcień
export const DWIE = `
struct Kam { vec3 G; float h, t; };
vec2 rzutK(vec3 p, int os){ return os==0?p.zy:os==1?p.xz:p.xy; } // v to zawsze wysokość na ścianach, więc warstwy leżą poziomo
vec3 osU(int os){ return os==0?vec3(0,0,1):vec3(1,0,0); } vec3 osV(int os){ return os==1?vec3(0,0,1):vec3(0,1,0); }
Kam dwie(sampler2D t, vec3 p, vec3 n){ vec3 a=abs(n), dx=dFdx(p), dy=dFdy(p); int ma=a.x>a.y&&a.x>a.z?0:a.y>a.z?1:2, mi=a.x<=a.y&&a.x<=a.z?0:a.y<=a.z?1:2, me=3-ma-mi; if(ma==mi){ me=(ma+1)%3; }
  vec4 A=textureGrad(t,rzutK(p,ma),rzutK(dx,ma),rzutK(dy,ma)), B=textureGrad(t,rzutK(p,me)+.37,rzutK(dx,me),rzutK(dy,me));
  vec2 w=clamp((vec2(a[ma],a[me])-.5773)/.4227,0.,1.); w=w*w; w/=w.x+w.y+1e-5; vec2 q=w+vec2(A.b,B.b)*.55*step(.001,w); float g=max(q.x,q.y)-.16; q=max(q-g,0.)*step(.001,w); w=q/(q.x+q.y+1e-5); // wygrywa to, co wystaje: brak rozmycia na styku
  Kam k; k.G=w.x*((A.r-.5)*osU(ma)+(A.g-.5)*osV(ma))+w.y*((B.r-.5)*osU(me)+(B.g-.5)*osV(me)); k.h=dot(w,vec2(A.b,B.b)); k.t=dot(w,vec2(A.a,B.a)); return k; }
vec3 pochyl(vec3 N, vec3 G, float sila){ G*=sila; return normalize(N-(G-N*dot(G,N))); } // nachylenie rzutowane na powierzchnię: znaki zgadzają się same
`;
