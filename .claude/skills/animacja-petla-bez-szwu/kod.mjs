// Pętla, w której nie da się znaleźć początku. Ruch policzony z wzoru budujemy od razu okresowy, a nagranie zszywamy zapasem klatek spoza pętli.
const { floor, sin, cos, PI, max, abs, sqrt } = Math;
const h = (n, z) => { let t = Math.imul((n + 1) ^ Math.imul(z + 11, 0x9E3779B1), 0x85EBCA6B); t ^= t >>> 13; t = Math.imul(t, 0xC2B2AE35); t ^= t >>> 16; return (t >>> 0) / 2147483648 - 1; };
// szum okresowy: kratka losowych nachyleń zawinięta co `komorek`; x – pozycja w pętli 0…1. Zwraca −1…1, po całym obrocie dokładnie to samo razem z prędkością i przyspieszeniem
export function szum(x, komorek = 6, ziarno = 1) { x = (x - floor(x)) * komorek; const i = floor(x), f = x - i, u = f * f * f * (f * (f * 6 - 15) + 10), a = h(i % komorek, ziarno) * f, b = h((i + 1) % komorek, ziarno) * (f - 1); return 2.2 * (a + (b - a) * u); }
export const GLSL = `
float hP(int n,int z){ uint t=uint((n+1)^((z+11)*int(0x9E3779B1u)))*0x85EBCA6Bu; t^=t>>13; t*=0xC2B2AE35u; t^=t>>16; return float(t)/2147483648.-1.; }
float szumPetla(float x,int kom,int z){ x=fract(x)*float(kom); int i=int(floor(x)); float f=x-float(i),u=f*f*f*(f*(f*6.-15.)+10.),a=hP(i%kom,z)*f,b=hP((i+1)%kom,z)*(f-1.); return 2.2*mix(a,b,u); }
`;
// nagranie: dane = kolejne klatki po `na` liczb, razem co najmniej n + zapas klatek. Pętla ma n klatek, a ostatnie `zapas` przechodzi w klatki sprzed początku
export function zszyj(dane, na, n, zapas) { const o = new Float32Array(n * na); for (let i = 0; i < n; i++) { const k = i < n - zapas ? 0 : (i - (n - zapas) + 1) / (zapas + 1), w = k * k * k * (k * (k * 6 - 15) + 10); for (let c = 0; c < na; c++) o[i * na + c] = dane[(i + zapas) * na + c] * (1 - w) + (i >= n - zapas ? dane[(i + zapas - n) * na + c] : 0) * w; } return o; }
// ile zwykłych klatek „kosztuje” szew: skok wartości, prędkości i przyspieszenia na końcu pętli wobec typowej klatki w środku (1 = nie do odróżnienia)
export function szew(d, na) { const n = d.length / na, P = (i, c) => d[((i % n + n) % n) * na + c], R = [0, 1, 2].map((r) => (i) => { let s = 0; for (let c = 0; c < na; c++) { const v = r === 0 ? P(i + 1, c) - P(i, c) : r === 1 ? P(i + 1, c) - 2 * P(i, c) + P(i - 1, c) : P(i + 2, c) - 3 * P(i + 1, c) + 3 * P(i, c) - P(i - 1, c); s += v * v; } return sqrt(s); }); return R.map((f) => { const w = []; for (let i = 3; i < n - 4; i++) w.push(f(i)); w.sort((a, b) => a - b); return max(f(n - 1), f(n - 2), f(0)) / (w[floor(w.length * .9)] || 1e-9); }); }
// po ilu sekundach zestaw pętli o całkowitych długościach gra znowu to samo
export const wspolny = (L) => { const nwd = (a, b) => (b ? nwd(b, a % b) : a); return L.reduce((a, b) => a * b / nwd(a, b)); };
