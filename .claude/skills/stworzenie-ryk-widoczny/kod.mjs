// Ryk widoczny zza głowy: najpierw wdech, potem uderzenie, które rusza łuskami na karku, powietrzem i piaskiem. Kamera drży na końcu i najsłabiej.
const og = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { const t = og((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const RYK = { wdech: .36, trwa: 1.5 }; // sekundy. Dźwięk zaczyna się w chwili `wdech`, liczonej od decyzji
// t – sekundy od decyzji. Zwraca, co w tej chwili robi każda warstwa
export function ryk(t, sila = 1) {
  const u = t - RYK.wdech, k = u < 0 ? 0 : (1 + .10 * Math.exp(-u / .12) * Math.sin(u * 22)) * ss(0, .085, u) * (1 - ss(RYK.trwa - .35, RYK.trwa, u)), w = ss(0, RYK.wdech * .85, t) * (1 - ss(RYK.wdech, RYK.wdech + .11, t));
  return { paszcza: og(k * sila, 0, 1.08), wdech: w, // głowa: metry [do góry, do przodu] na czubku; na wdechu cofa się i opada, w ryku rzuca się naprzód
    glowa: [-.75 * w + 1.0 * k * sila, -.95 * w + .55 * k * sila], luski: { typ: 'ryk', t0: RYK.wdech, d: 0, sila }, docisk: -.09 * w, powietrze: Math.max(-1, u), dzwiek: u >= 0 }; }
// oś ciała przy rykowym ruchu głowy: szyja gnie się na 17 m, ale jeździec (15 m) prawie stoi
export const szyja = (d, g) => { const q = Math.max(0, 1 - d / 17) ** 2; return [g[0] * q, g[1] * q]; };
// Powietrze: trzy fronty jeden po drugim załamują obraz. q – piksele od paszczy na ekranie, t – sekundy od początku dźwięku, m – pikseli na metr w odległości paszczy. Wynik dodaj do miejsca, z którego czytasz obraz.
// Piasek: pierścień niskiego pyłu biegnący po ziemi. r – metry od punktu pod głową, h – metry nad piaskiem
export const RYK_GLSL = `
vec2 rykPowietrze(vec2 q, float t, float m, float sila){ vec2 s=vec2(0.); float r=length(q)/m; for(int i=0;i<3;i++){ float u=t-float(i)*.10; if(u<=0.) continue; float x=(r-(4.+66.*u))/(1.1+9.*u); s+=q/max(1.,length(q))*x*exp(-x*x)*exp(-u/.30)*(1.-.22*float(i)); } return s*m*.95*sila; }
float rykBlask(vec2 q, float t, float m){ float r=length(q)/m, s=0.; for(int i=0;i<3;i++){ float u=t-float(i)*.10; if(u<=0.) continue; float x=(r-(4.+66.*u))/(1.1+9.*u); s+=exp(-x*x*3.)*exp(-u/.22); } return s; }
float rykPiasek(float r, float h, float t, float n){ if(t<=0.) return 0.; float R=5.+46.*pow(t,.82), w=2.4+10.*t, x=(r-R)/w, g=1.5+5.*t; x=x>0.?x*2.6:x*.7; return exp(-x*x)*exp(-h/g)*exp(-t/.95)*smoothstep(.25,.75,n+.35*exp(-h/g)); }
`;
