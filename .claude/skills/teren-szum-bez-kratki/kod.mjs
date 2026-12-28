// Szum bez kratki: szum simpleksowy z 24 kierunkami i mieszaniem na liczbach całkowitych. Ten sam wzór w JS i w GLSL, więc fizyka i obraz widzą tę samą wysokość.
const F = .3660254037844386, K = .21132486540518713, G = new Float64Array(48); for (let i = 0; i < 24; i++) { G[i * 2] = Math.cos((i + .5) * Math.PI / 12); G[i * 2 + 1] = Math.sin((i + .5) * Math.PI / 12); }
const kier = (i, j) => { let n = Math.imul(i, 0x27d4eb2f) ^ Math.imul(j, 0x165667b1); n = Math.imul(n ^ (n >>> 15), 0x85ebca6b); n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35); return (((n ^ (n >>> 16)) >>> 0) % 24) * 2; };
// wartość −1…1; jedna „fala” ma około 1,7 jednostki długości
export function szum(x, y) {
  const s = (x + y) * F, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * K, a = x - i + t, b = y - j + t, p = a > b ? 1 : 0, q = 1 - p; let r = 0, w = .5 - a * a - b * b, g;
  if (w > 0) { g = kier(i, j); w *= w; r += w * w * (G[g] * a + G[g + 1] * b); }
  const c = a - p + K, d = b - q + K; w = .5 - c * c - d * d; if (w > 0) { g = kier(i + p, j + q); w *= w; r += w * w * (G[g] * c + G[g + 1] * d); }
  const e = a - 1 + 2 * K, f = b - 1 + 2 * K; w = .5 - e * e - f * f; if (w > 0) { g = kier(i + 1, j + 1); w *= w; r += w * w * (G[g] * e + G[g + 1] * f); }
  return r * 99.2;
}
// wartość i dokładne nachylenie [n, dn/dx, dn/dy], bez różnic skończonych
export function szumD(x, y, o = [0, 0, 0]) {
  const s = (x + y) * F, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * K, a = x - i + t, b = y - j + t, p = a > b ? 1 : 0; o[0] = o[1] = o[2] = 0;
  const rog = (u, v, gi, gj) => { const w = .5 - u * u - v * v; if (w <= 0) return; const g = kier(gi, gj), l = G[g] * u + G[g + 1] * v, w2 = w * w, m = -8 * w2 * w * l; o[0] += w2 * w2 * l; o[1] += w2 * w2 * G[g] + m * u; o[2] += w2 * w2 * G[g + 1] + m * v; };
  rog(a, b, i, j); rog(a - p + K, b - 1 + p + K, i + p, j + 1 - p); rog(a - 1 + 2 * K, b - 1 + 2 * K, i + 1, j + 1); o[0] *= 99.2; o[1] *= 99.2; o[2] *= 99.2; return o;
}
// suma oktaw: każda następna obrócona o 36,87° (3-4-5) i gęstsza 2,03 raza, więc osie kratek nigdy się nie nakładają
export function oktawy(x, y, n = 4, ubytek = .5) { let s = 0, m = 0, a = 1; for (let i = 0; i < n; i++) { s += a * szum(x + i * 17.3, y - i * 9.1); m += a; a *= ubytek; const u = (x * .8 - y * .6) * 2.03; y = (x * .6 + y * .8) * 2.03; x = u; } return s / m; }
export const GLSL = `
const vec2 KIER[24]=vec2[24](${Array.from({ length: 24 }, (_, i) => `vec2(${G[i * 2].toFixed(8)},${G[i * 2 + 1].toFixed(8)})`).join(',')});
uint mix2(ivec2 p){uint n=(uint(p.x)*0x27d4eb2fu)^(uint(p.y)*0x165667b1u);n=(n^(n>>15))*0x85ebca6bu;n=(n^(n>>13))*0xc2b2ae35u;return(n^(n>>16))%24u;}
vec3 rog(vec2 d,ivec2 c){float w=.5-dot(d,d);if(w<=0.)return vec3(0.);vec2 g=KIER[mix2(c)];float l=dot(g,d),w2=w*w;return vec3(w2*w2*l,w2*w2*g-8.*w2*w*l*d);}
// (wartość, dn/dx, dn/dy)
vec3 szumB(vec2 p){float s=(p.x+p.y)*.36602540378;ivec2 i=ivec2(floor(p+s));vec2 a=p-vec2(i)+float(i.x+i.y)*.21132486541;ivec2 o=a.x>a.y?ivec2(1,0):ivec2(0,1);
 return 99.2*(rog(a,i)+rog(a-vec2(o)+.21132486541,i+o)+rog(a-.57735026919,i+1));}
float oktawyB(vec2 p,int n){float s=0.,m=0.,a=1.;for(int i=0;i<n;i++){s+=a*szumB(p+float(i)*vec2(17.3,-9.1)).x;m+=a;a*=.5;p=vec2(p.x*.8-p.y*.6,p.x*.6+p.y*.8)*2.03;}return s/m;}
`;
