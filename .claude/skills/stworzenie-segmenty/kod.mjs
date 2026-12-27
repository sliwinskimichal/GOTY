// Segmenty: ta sama ciasna szachownica płytek, ale co kilka metrów ciało się zwęża, a ostatni rząd (kołnierz) jest dłuższy, grubszy i nachodzi na zwężenie.
// Zgięcie zbiera się w fałdach między segmentami, więc widać je jako otwarte i zamknięte szpary, a nie jako równomierne rozciągnięcie.
const mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, je = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, kr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const SEGM = { dl: 7.4, rz: 6, wokol: 28, zw: .088, stozek: .136, sztyw: .85 };
export const krokSegmentu = (s = SEGM) => s.dl / s.rz;
// rząd k → [długość w krokach, grubość ×, dodatkowe uniesienie]; ostatni w segmencie to kołnierz
const RZEDY = [[2.2, .70, 0], [2.3, .75, 0], [2.35, .85, 0], [2.4, .95, 0], [2.5, 1.2, .01], [3.1, 1.9, .05]];
export const rzadSegmentu = (s = SEGM) => (k) => { const q = (k % s.rz) / (s.rz - 1) * 5, i = Math.min(4, Math.floor(q)), f = q - i; return s.zw ? [0, 1, 2].map((v) => mix(RZEDY[i][v], RZEDY[i + 1][v], f)) : [2.35, 1, 0]; };
// promień: tuż za kołnierzem najwęższy, potem narasta aż do następnego kołnierza
export const promienSegmentu = (pr, s = SEGM) => (d) => { const f = (((d % s.dl) + s.dl) % s.dl) / s.dl; return pr(d) * (1 - s.zw + s.stozek * f); };
// Rama ciała złożonego ze sztywnych segmentów. o(d) – punkt osi, ra(d) – zwykła rama krzywej. sztyw: 0 – ciało gnie się wszędzie, 1 – tylko w fałdach
export function ramaSegmentu(o, ra, s = SEGM) { const pam = new Map(); return (d) => { if (pam.has(d)) return pam.get(d); const n = Math.floor(d / s.dl), f = d / s.dl - n, a = o(n * s.dl), b = o((n + 1) * s.dl), q = ra(d), m = ra((n + .5) * s.dl), w = s.sztyw * ss(0, .14, f) * (1 - ss(.86, 1, f)), T0 = je([a[0] - b[0], a[1] - b[1], a[2] - b[2]]), T = je([0, 1, 2].map((k) => mix(q.T[k], T0[k], w))), R0 = [0, 1, 2].map((k) => mix(q.R[k], m.R[k], w)), il = R0[0] * T[0] + R0[1] * T[1] + R0[2] * T[2], R = je(R0.map((v, k) => v - T[k] * il)), r = { p: [0, 1, 2].map((k) => mix(q.p[k], mix(a[k], b[k], f), s.sztyw)), T, R, U: kr(T, R) }; pam.set(d, r); return r; }; }
// Skóra pod pancerzem: w fałdzie trzy zmarszczki dookoła ciała (m)
export const zmarszczki = (d, s = SEGM) => { const f = (((d % s.dl) + s.dl) % s.dl) / s.dl, w = 1 - ss(.10, .30, f) + ss(.94, 1, f); return .055 * w * Math.sin(f * s.dl * 7.5); };
// Miejsce rzędu w segmencie (0 – tuż za fałdem, 1 – kołnierz) jedzie w czwartym losie płytki, od .1 do 1; zero zostaje dla skóry
export const wSegmencie = (l, s = SEGM) => { l.los[3] = .1 + .9 * (l.k % s.rz) / (s.rz - 1); return l; };
// Fałd leży w cieniu kołnierza, a kołnierz wystaje: trze o piasek i bieleje. Bez tego rytm ginie, gdy słońce zajdzie za chmurę.
export const SEGMENT = `
void segment(float w, float v, inout vec3 alb, inout float ao){ float f=clamp((w-.1)/.9,0.,1.); ao*=mix(.12,1.,smoothstep(.0,.7,f+.25*(v-.5))); alb*=mix(.40,1.,smoothstep(.0,.7,f)); float k=smoothstep(.50,1.,f)*smoothstep(.45,1.,v); alb=mix(alb,vec3(.34,.25,.165),k*.45); }
vec3 skoraFaldu(float d, float dl, float szumek){ float f=fract(d/dl), z=.5+.5*sin(f*dl*7.5); return mix(vec3(.030,.021,.019),mix(vec3(.075,.050,.040),vec3(.30,.20,.115),smoothstep(.45,.8,szumek)*.5),z); }
`;
