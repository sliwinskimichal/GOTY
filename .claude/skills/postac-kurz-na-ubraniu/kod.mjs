// Kurz na ubraniu: gdzie osiada, liczy się raz przy budowaniu gry i zapisuje w jednym bajcie wierzchołka. W grze rośnie tylko jego ilość.
import { kierunki, mapa } from '../../warsztat/zaslanianie.mjs';
const { max, min, exp, hypot } = Math, dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// opad w punktach P o normalnych N siatki M (y od ziemi, metry). wiatr – skąd leci piasek. Trzy źródła: pas ziaren przy ziemi pod wiatr, drobny pył z góry w osłonie, sypanie spod nóg
export function opad(M, P, N, { wiatr = [0, 0, 1], n = 16, pas = .35 } = {}) { const c = P.length / 3, l = hypot(...wiatr), W = wiatr.map((v) => v / l), zb = (os, kat) => { const o = new Float32Array(c); for (const d of kierunki(n, { os, kat })) { const f = mapa(M, d, 256); for (let i = 0; i < c; i++) { const q = dt([N[i * 3], N[i * 3 + 1], N[i * 3 + 2]], d); if (q > 0) o[i] += q * f([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], .014) / n; } } return o; };
  const a = zb([W[0], -.05, W[2]], .42), g = zb([0, 1, 0], .6), s = zb([0, -1, 0], 1.05); return a.map((v, i) => { const h = exp(-max(0, P[i * 3 + 1]) / pas); return v * (.15 + h) + .45 * g[i] * (1 - .6 * min(1, v * 1.4)) + .5 * s[i] * h; }); }
// bajt na wierzchołek: średni opad z kilku póz tej samej siatki, 255 = najbardziej zakurzone miejsce
export function wypiek(pozy, o = {}) { const s = new Float32Array(pozy[0].P.length / 3); for (const M of pozy) opad(M, M.P, M.N, o).forEach((v, i) => { s[i] += v / pozy.length; }); return Uint8Array.from(s, (v) => min(255, Math.round(v / .9 * 255))); }
// ile kurzu po przejechaniu m metrów: szybko na początku, potem coraz wolniej
export const zDrogi = (m, dlugosc = 14000) => (1 - exp(-3 * m / dlugosc)) / (1 - exp(-3));
export const PYL = [.50, .37, .23], KRYCIE = { len: .40, szata: .22, skora: .90, metal: .60 }, MOC = 2; // ciemna szata bierze najmniej: przy 0,34 różnica jasności góry i dołu spadała z 0,42 do 0,26
export const kryje = (k, ile) => 1 - exp(-MOC * k * ile);
export const KURZ = `
// k – wypalony opad 0…1, ile – 0 na starcie, 1 na końcu trasy, u – metry na materiale, kryc – największe krycie materiału
void zakurz(float k, float ile, vec2 u, float kryc, inout vec3 alb, inout float szor, inout float metal){ float z=.65+.7*fbm(u*42.,3), a=kryc*clamp((1.-exp(-${MOC.toFixed(1)}*k*ile))*z,0.,1.); alb=mix(alb,vec3(${PYL}),a); szor=mix(szor,1.,a); metal*=1.-a; }
`;
