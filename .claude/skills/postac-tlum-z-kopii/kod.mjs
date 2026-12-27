// Tłum jednym rysowaniem: jedna lekka siatka, pozy zapisane w teksturze, a sąsiedzi dobrani tak, żeby nie byli do siebie podobni.
import { kosci, poczatki, obrot, doKarty } from '../postac-szkielet-kosci/kod.mjs';
const dl = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), kon = (o, L, v) => { const l = Math.hypot(...v); return o.map((a, i) => a + v[i] / l * L); };
// poza z kierunków: b – pochylenie i skręt bioder, t – tułowia, g – głowy [w przód, w bok]; r, n – kierunki [ramię, przedramię] i [udo, goleń] dla L (−x) i P. Stopy same stają na ziemi
export function poza(J, { b = [0, 0], t = [0, 0], g = [0, 0], r, n, klek = null }) { const S = J.S, bR = obrot(b[0], b[1], 0), tR = obrot(t[0], t[1], 0), gR = obrot(g[0], g[1], 0), licz = (o) => { const K0 = kosci(J, { biodra: { o, R: bR }, piers: { R: tR }, glowa: { R: gR } }), N = { biodra: { o, R: bR }, piers: { R: tR }, glowa: { R: gR }, reka: {}, noga: {}, stopa: {} }; for (const [k, i, h] of [['L', 3, 7], ['P', 5, 9]]) { const el = kon(K0[i].o, dl(S['bark' + k], S['lokiec' + k]), r[k][0]), kn = kon(K0[h].o, dl(S['biodro' + k], S['kolano' + k]), n[k][0]); N.reka[k] = [el, kon(el, dl(S['lokiec' + k], S['nadg' + k]), r[k][1])]; N.noga[k] = [kn, kon(kn, dl(S['kolano' + k], S['kostka' + k]), n[k][1])]; N.stopa[k] = klek === k ? obrot(1.35, 0, 0) : obrot(0, 0, 0); } return kosci(J, N); }; const K = licz([0, .96, 0]), y = Math.min(...[13, 14].map((i) => K[i].o[1] - S.kostkaL[1]), ...[8, 10].map((i) => K[i].o[1] - .07)); return licz([0, .96 - y, 0]); }
export const POZY = {
  stoi: { t: [.02, .12], g: [.05, .35], r: { L: [[-.20, -1, .02], [-.03, -1, .28]], P: [[.55, -.85, -.12], [-.8, -.2, .55]] }, n: { L: [[-.07, -1, .02], [0, -1, -.03]], P: [[.18, -1, .18], [.06, -1, -.10]] } },
  czeka: { t: [-.04, 0], g: [.10, -.2], r: { L: [[-.28, -.95, .30], [.95, .10, .45]], P: [[.28, -.95, .30], [-.95, .02, .55]] }, n: { L: [[-.14, -1, .04], [0, -1, -.05]], P: [[.14, -1, .04], [0, -1, -.05]] } },
  wskazuje: { t: [.05, -.25], g: [0, .15], r: { L: [[-.25, -1, -.10], [-.05, -1, .20]], P: [[.45, .22, 1], [.25, .22, 1]] }, n: { L: [[-.10, -1, .22], [0, -1, -.05]], P: [[.14, -1, -.15], [.04, -1, -.25]] } },
  wypatruje: { t: [-.10, .15], g: [-.15, .10], r: { L: [[-.45, -.9, -.15], [.55, -.45, .5]], P: [[.75, .10, .55], [-.75, .62, .10]] }, n: { L: [[-.12, -1, .05], [0, -1, -.05]], P: [[.20, -1, .10], [.05, -1, -.15]] } },
  niesie: { t: [.18, 0], g: [-.10, .10], r: { L: [[-.40, .55, .35], [.25, 1, -.10]], P: [[.40, .55, .35], [-.25, 1, -.10]] }, n: { L: [[-.05, -.95, .42], [0, -1, -.08]], P: [[.05, -.97, -.25], [0, -.85, -.55]] } },
  idzie: { b: [.03, .08], t: [.10, -.12], g: [.02, .05], r: { L: [[-.16, -.95, -.45], [-.02, -.95, .20]], P: [[.16, -.95, .42], [-.05, -.75, .75]] }, n: { L: [[-.05, -.88, .52], [0, -1, -.05]], P: [[.05, -.95, -.35], [0, -.78, -.70]] } },
  siedzi: { t: [.28, .10], g: [.15, -.1], r: { L: [[-.30, -.75, .65], [.35, -.35, 1]], P: [[.30, -.75, .65], [-.35, -.30, 1]] }, n: { L: [[-.42, .05, 1], [.25, -1, .25]], P: [[.42, .05, 1], [-.25, -1, .25]] } },
  kleczy: { t: [.35, 0], g: [.20, .25], klek: 'P', r: { L: [[-.25, -.65, .75], [.20, -.55, .9]], P: [[.30, -.95, .25], [-.10, -1, .45]] }, n: { L: [[-.18, -.08, 1], [0, -1, .05]], P: [[.10, -1, .12], [0, -.12, -1]] } },
};
// wszystkie pozy w jednej teksturze RGBA32F: 3 × (15 · ile poz) tekseli
export const doTekstury = (KK) => { const d = new Float32Array(KK.length * 180); KK.forEach((K, i) => d.set(doKarty(K), i * 180)); return { w: 3, h: KK.length * 15, dane: d, ostro: true }; };
// dla każdego miejsca bierze kandydata najmniej podobnego do sąsiadów. rozni(a, b) → 0…100, kandydat(i) → jedna propozycja, odl(i, j) – metry
export function obsada(ile, kandydat, rozni, odl, { prob = 70, zasieg = 6 } = {}) { const O = []; for (let i = 0; i < ile; i++) { let naj = null, m = -1; for (let q = 0; q < prob; q++) { const k = kandydat(i); let r = 1e9; for (let j = 0; j < i; j++) { const d = odl(i, j); if (d < zasieg) r = Math.min(r, rozni(k, O[j]) * (1 + d / zasieg)); } if (r > m) { m = r; naj = k; } } O.push(naj); } return O; }
export const TLUM = `
uniform highp sampler2D tKo; // pozy z doTekstury()
vec3 tlObr(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void tlKosc(int k, vec3 z, out vec4 q, out vec3 n, out vec3 s){ int a=int(z.x+.5)*15+k, b=int(z.y+.5)*15+k; vec4 qa=texelFetch(tKo,ivec2(0,a),0), qb=texelFetch(tKo,ivec2(0,b),0); if(dot(qa,qb)<0.) qb=-qb; q=normalize(mix(qa,qb,z.z)); n=mix(texelFetch(tKo,ivec2(1,a),0).xyz,texelFetch(tKo,ivec2(1,b),0).xyz,z.z); s=texelFetch(tKo,ivec2(2,a),0).xyz; }
// k = (rodzic, dziecko, udział), z = (poza A, poza B, ile B) – z danych jednej osoby; czas tylko przesuwa z.z
vec3 tlZegnij(vec3 p, vec3 k, vec3 z, inout vec3 N){ vec4 qa,qb; vec3 na,sa,nb,sb; tlKosc(int(k.x+.5),z,qa,na,sa); tlKosc(int(k.y+.5),z,qb,nb,sb); vec3 v=p-sb, q=mix(tlObr(qa,v),tlObr(qb,v),k.z); N=normalize(mix(tlObr(qa,N),tlObr(qb,N),k.z)); return nb+q*(length(v)/max(length(q),1e-4)); }
`;
