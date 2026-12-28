// Koniec świata bez końca: na ostatniej piątej części zasięgu teren zapada się do poziomu gruntu i dopiero tam mgła domyka się do pełnej. Bliżej nic się nie zmienia.
const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// d: odległość od oka w metrach, zasieg: gdzie kończy się siatka. Mnożnik wysokości wielkich form: 1 bliżej niż 80% zasięgu, 0 na końcu
export const zapad = (d, zasieg) => sm(1, .8, d / zasieg);
// domknięcie mgły: f to zwykła mgła 0…1, wynik na końcu zasięgu wynosi równo 1
export const domknij = (f, d, zasieg) => 1 - (1 - f) * sm(1, .86, d / zasieg);
export const GLSL = `
float zapad(float d,float z){return smoothstep(1.,.8,d/z);} // w shaderze wierzchołków: h=grunt+zapad(d,uZasieg)*wielkie;
float domknij(float f,float d,float z){return 1.-(1.-f)*smoothstep(1.,.86,d/z);} // w shaderze pikseli, po zwykłej mgle
`;
