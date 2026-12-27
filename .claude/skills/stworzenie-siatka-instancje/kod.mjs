// Tysiąc łusek w kilku rysowaniach: łuski nie dostają macierzy co klatkę. Raz leżą w stałym buforze (miejsce na ciele i kształt), a shader sam ustawia je na krzywej ciała, którą procesor wysyła jako małą teksturę.
import { WYM } from '../stworzenie-luski-plytki/kod.mjs';
export const PROBEK = 256;
// Krzywa ciała: trzy wiersze po PROBEK pikseli RGBA32F. 0: oś xyz i zmiana promienia (m, oddech i skurcz); 1: góra xyz i dodatkowe uniesienie łusek (rad); 2: kierunek ku głowie xyz i wolne miejsce
export function krzywa(rama, { dl = 132, n = PROBEK, dr = () => 0, pod = () => 0, T = new Float32Array(n * 12) } = {}) { for (let i = 0; i < n; i++) { const d = i / (n - 1) * dl, q = rama(d); for (let k = 0; k < 3; k++) { T[i * 4 + k] = q.p[k]; T[(n + i) * 4 + k] = q.U[k]; T[(2 * n + i) * 4 + k] = q.T[k]; } T[i * 4 + 3] = dr(d); T[(n + i) * 4 + 3] = pod(d); } return T; }
// Stały bufor, 8 liczb na łuskę, ułożone od głowy do ogona. A = (d, a, szerokość, długość), B = (kąt pochylenia, promień skóry, grubość, odmiana + miejsce w segmencie po przecinku)
// Promień ma na fałdach skoki, których rzadkie próbki krzywej nie oddadzą, dlatego wszystko, co od niego zależy, liczy się tutaj raz
export function instancje(L, promien, wym = WYM) { const S = [...L].sort((p, q) => p.d - q.d), F = new Float32Array(S.length * 8); S.forEach((l, i) => { const r = promien(l.d); F.set([l.d, l.a, l.sz * r / wym.szer, l.dl / wym.dl, Math.atan(Math.max(.03, l.nad + promien(l.dn) - r) / l.krok) + l.pod, r, l.gr, l.w + Math.min(.999, l.los[3] ?? 0)], i * 8); }); F.lista = S; return F; }
// Co narysować: ciągłe zakresy bufora z poziomem szczegółu. kamD – metr ciała, nad którym jest kamera; za – o ile metrów za nią jeszcze widać; progi – odległość wzdłuż ciała, od której starcza tańsza siatka
export function zakresy(S, { kamD = 32, za = 2.5, progi = [15, 34], wstecz = false } = {}) { const O = [], p = (d) => (d > kamD + za && !wstecz ? -1 : Math.abs(d - kamD) < progi[0] ? 0 : Math.abs(d - kamD) < progi[1] ? 1 : 2); let a = 0; for (let i = 1; i <= S.length; i++) if (i === S.length || p(S[i].d) !== p(S[a].d)) { if (p(S[a].d) >= 0) O.push({ od: a, ile: i - a, poziom: p(S[a].d) }); a = i; } return O; }
// ustawienia siatki luska(w, …) na trzy poziomy: 110, 50 i 20 trójkątów
export const POZIOMY = [{}, { nu: 4, nv: 4 }, { nu: 4, nv: 3, spod: false }];
// Shader wierzchołków. DLC to długość ciała. Tekstur 32-bitowych nie każdy telefon umie filtrować, dlatego próbki łączy mix, a nie LINEAR
export const INSTANCJE = `
uniform highp sampler2D tKr;
vec4 krPr(float d, int w){ float n=float(${PROBEK - 1}), f=clamp(d/DLC,0.,1.)*n; int i=int(min(floor(f),n-1.)); return mix(texelFetch(tKr,ivec2(i,w),0),texelFetch(tKr,ivec2(i+1,w),0),f-float(i)); }
// osie łuski X, Y, Z i jej nasada; pod – uniesienie z fali w tej chwili (rad)
void luskaNaCiele(vec4 A, vec4 B, float pod, out vec3 X, out vec3 Y, out vec3 Z, out vec3 q){ vec4 p=krPr(A.x,0), g=krPr(A.x,1); vec3 T=normalize(krPr(A.x,2).xyz), U=normalize(g.xyz-T*dot(g.xyz,T)), S=cross(U,T); float c=cos(A.y), s=sin(A.y); vec3 n=U*c+S*s, t=S*c-U*s; float b=B.x+g.w+pod, cb=cos(b), sb=sin(b); X=t*(A.z*(1.+p.w/B.y)); Y=(n*cb+T*sb)*B.z; Z=(n*sb-T*cb)*A.w; q=p.xyz+n*(B.y+p.w-.03); }
`;
