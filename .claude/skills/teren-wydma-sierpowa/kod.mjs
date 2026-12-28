// Barchan, czyli wydma w kształcie półksiężyca: część wspólna dwóch brył. Spłaszczona kopuła daje stok od wiatru, a odwrócony stożek wycina z tyłu wklęsły zsyp 33° i zostawia dwa rogi z wiatrem.
export const ZSYP = .649;
// X: metry z wiatrem od środka grani, Y: w poprzek, H: wysokość grani
export function barchan(X, Y, H) {
  const x = X / H, y = Math.abs(Y) / H; if (x < -6.3 || x > 7.3 || y > 5.9) return 0;
  const a = (x - .5) / 6.8, b = y / 5.9, r = a * a + b * b; if (r >= 1) return 0;
  const q = 1 - r, kopula = q * Math.sqrt(q) * (1 + .5 * r), // u podstawy przechodzi gładko w piasek
     stozek = ZSYP * (Math.hypot(x - 4.35, y * .97) - 2.8); // odległość od brzegu wklęsłej niszy razy kąt zsypu
  if (stozek >= kopula) return H * kopula; const k = .06, m = stozek > k ? stozek : stozek > -k ? (stozek + k) * (stozek + k) / (4 * k) : 0; return H * Math.min(kopula, m);
}
const mix = (n) => { n = Math.imul(n ^ (n >>> 15), 0x85ebca6b); n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
// stado barchanów: kratka co oczko metrów, w każdym polu najwyżej jeden. Wiatr jest jeden dla całego stada, wielkości od H[0] do H[1], małych jest więcej
export function stado(x, s, { wiatr = [0, 1], oczko = 230, H = [5, 15], gesto = .62, ziarno = 1 } = {}) {
  const u = x * wiatr[0] + s * wiatr[1], v = -x * wiatr[1] + s * wiatr[0], i0 = Math.floor(u / oczko), j0 = Math.floor(v / oczko); let h = 0;
  for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const z = Math.imul(i, 0x27d4eb2f) ^ Math.imul(j, 0x165667b1) ^ Math.imul(ziarno, 0x9e3779b1); if (mix(z) > gesto) continue; const w = mix(z + 1), g = H[0] + (H[1] - H[0]) * w * w, k = barchan(u - (i + .25 + .5 * mix(z + 2)) * oczko, v - (j + .25 + .5 * mix(z + 3)) * oczko, g); if (k > h) h = k; } return h;
}
export const GLSL = `
float barchan(vec2 p,float H){p/=H;p.y=abs(p.y);vec2 q=vec2((p.x-.5)/6.8,p.y/5.9);float r=dot(q,q);if(r>=1.)return 0.;float a=(1.-r)*sqrt(1.-r)*(1.+.5*r),b=.649*(length(vec2(p.x-4.35,p.y*.97))-2.8);if(b>=a)return H*a;return H*min(a,b>.06?b:b>-.06?(b+.06)*(b+.06)/.24:0.);}
`;
