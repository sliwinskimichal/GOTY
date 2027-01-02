// Ile sekund efekt ma, zanim wyjdzie z kadru, i jak rozdzielić ten czas między warstwy.
// Kamera jazdy w pionowym telefonie: za = metry za postacią, nad = metry nad nią, pochyl = kąt osi (rad, w dół ujemny), pol = połowa pola widzenia w pionie (rad), bok = szerokość / wysokość kadru, v = prędkość m/s
export const KAMERA = { za: 32, nad: 9.5, pochyl: -.147, pol: .632, bok: .45, v: 60 };
// okno({ p, w, opor, R }): przez ile sekund od narodzin drobina o promieniu R jest w kadrze. p = miejsce względem postaci w chwili narodzin [w bok, w górę, w przód], w = prędkość w świecie (m/s), opor = jak szybko ją traci (1/s)
export function okno({ p = [0, 0, 0], w = [0, 0, 0], opor = 1.5, R = 0 } = {}, K = KAMERA) {
  const TY = Math.tan(K.pol), TX = TY * K.bok, c = Math.cos(K.pochyl), s = Math.sin(K.pochyl), D = 1 / 60;
  for (let t = 0; t < 4; t += D) { const e = opor ? (1 - Math.exp(-opor * t)) / opor : t, x = p[0] + w[0] * e, y = p[1] + w[1] * e - K.nad, z = p[2] + w[2] * e + K.za - K.v * t, g = z * c + y * s, h = y * c - z * s; if (g < .5 || Math.abs(x) - R > g * TX || Math.abs(h) - R > g * TY) return t; } return 4; }
export const NAJKROTSZY = .15; // drobiny widocznej krócej nie warto rodzić
// część okna dla każdej roli i to, jak cząstka znika. Nic ważnego nie może zaczynać się po połowie okna
export const ROLE = {
  blysk: { s: [.033, .05] }, // stały czas: dwie, trzy klatki
  ksztalt: { okna: [.5, .75] }, // ściana piasku, język ognia: to on opowiada uderzenie
  iskry: { okna: [.3, .8] },
  ziarna: { okna: [.6, 1] }, // wcześniej kończy je ziemia
  pyl: { okna: [.6, 1] },
  odlamki: { okna: [1, 1] }, // nie znikają w kadrze, kasuje je wyjście z kadru
};
export const zycie = (rola, T, los) => { const r = ROLE[rola]; if (r.s) return r.s[0] + (r.s[1] - r.s[0]) * los; return T < NAJKROTSZY ? 0 : T * (r.okna[0] + (r.okna[1] - r.okna[0]) * los); };
const s = (a, b, v) => { const q = Math.min(1, Math.max(0, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
// krycie w czasie życia x = 0…1: pełne po 8 %, u każdej cząstki inny początek spadku, więc chmura nie gaśnie naraz
export const krycie = (x, los = .5) => s(0, .08, x) * (1 - s(.08 + .35 * los, 1, x));
// kłąb blisko kamery rozstępuje się, zamiast zasłonić cały kadr: z = odległość od kamery, r = jego promień
export const blisko = (z, r) => s(r * 1.1, r * 3.2, z);
// pas kadru, w którym gracz szuka następnej przeszkody (x, y od −1 do 1, y w górę): pył traci tu część krycia
export const PAS = { srodek: [0, .2], promien: [.75, .28], ile: .75 };
export const pas = (x, y, P = PAS) => 1 - P.ile * (1 - s(.45, 1.3, Math.hypot((x - P.srodek[0]) / P.promien[0], (y - P.srodek[1]) / P.promien[1])));
export const GLSL = `float krycieZycia(float x,float l){return smoothstep(0.,.08,x)*(1.-smoothstep(.08+.35*l,1.,x));}float przedKamera(float z,float r){return smoothstep(r*1.1,r*3.2,z);}float pasDrogi(vec2 e){return 1.-${PAS.ile.toFixed(2)}*(1.-smoothstep(.45,1.3,length((e-vec2(${PAS.srodek.map((v) => v.toFixed(2)).join(',')}))/vec2(${PAS.promien.map((v) => v.toFixed(2)).join(',')}))));}`;
