// Fala po pancerzu: łuski unoszą się tam, gdzie właśnie doszła, i opadają wolniej, niż wstały. Jedna funkcja obsługuje wysiłek, cios i ryk, zmienia się tylko źródło.
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// q – sekundy, odkąd fala doszła do łuski. Wstaje w 90 ms, opada przez pół sekundy
export const impuls = (q, wstaje = .09, opada = .26) => (q <= 0 ? 0 : ss(0, wstaje, q) * Math.exp(-Math.max(0, q - wstaje) / opada));
export const ZRODLA = {
  wysilek: { v: 95, zasieg: 260, moc: .40 }, // ostroga: od głowy do ogona
  cios: { v: 26, zasieg: 3.2, moc: .62 },    // pierścień od miejsca uderzenia, wyraźny tylko po tej stronie ciała
  ryk: { v: 70, zasieg: 34, moc: .50 },      // kark i przód ciała
};
// zdarzenia: [{typ, t0 (s), d (m od głowy), a (rad), sila 0…1}], najwyżej cztery naraz. Zwraca uniesienie łuski w radianach
export function uniesienie(d, a, t, zdarzenia, R = 4.6) { let s = 0; for (const z of zdarzenia) { const q = ZRODLA[z.typ], da = Math.atan2(Math.sin(a - (z.a || 0)), Math.cos(a - (z.a || 0))), odl = z.typ === 'cios' ? Math.hypot(d - z.d, R * da) : Math.abs(d - (z.d || 0)); s += (z.sila ?? 1) * q.moc * impuls(t - z.t0 - odl / q.v) * Math.exp(-odl / q.zasieg) * (z.typ === 'cios' ? 1 : .35 + .65 * Math.max(0, Math.cos(a))); } return Math.min(.62, s); }
// To samo w programie wierzchołków. uF[i] = (początek, d, a, siła), uG[i] = (prędkość, zasięg, moc, 1 dla ciosu)
export const FALA_LUSEK = `
uniform vec4 uF[4]; uniform vec4 uG[4];
float impuls(float q){ return q<=0.?0.:smoothstep(0.,.09,q)*exp(-max(0.,q-.09)/.26); }
float uniesienie(float d, float a, float t, float R){ float s=0.; for(int i=0;i<4;i++){ if(uG[i].x<=0.) continue; float da=a-uF[i].z; da=atan(sin(da),cos(da)); float o=uG[i].w>.5?length(vec2(d-uF[i].y,R*da)):abs(d-uF[i].y); s+=uF[i].w*uG[i].z*impuls(t-uF[i].x-o/uG[i].x)*exp(-o/uG[i].y)*(uG[i].w>.5?1.:.35+.65*max(0.,cos(a))); } return min(.62,s); }
`;
export const doShadera = (zdarzenia) => { const F = new Float32Array(16), G = new Float32Array(16); zdarzenia.slice(0, 4).forEach((z, i) => { const q = ZRODLA[z.typ]; F.set([z.t0, z.d || 0, z.a || 0, z.sila ?? 1], i * 4); G.set([q.v, q.zasieg, q.moc, z.typ === 'cios' ? 1 : 0], i * 4); }); return { uF: F, uG: G }; };
