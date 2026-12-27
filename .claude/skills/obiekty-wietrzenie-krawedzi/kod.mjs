// Zużycie krawędzi: odpryski w samej bryle i jaśniejsze, starte miejsca w materiale. Tylko na wypukłych krawędziach i tylko na ich części.
import { hash, komorki, noise, sat } from '../obiekty-pole-odleglosci/kod.mjs';
// ostra – pole bryły z ostrą krawędzią, obla – ta sama bryła z zaokrągleniem r; gdzie komórka ma pecha, krawędź przejmuje wersja obła. Ściany zostają nietknięte.
export const odpryski = (ostra, obla, x, y, z, { r = .2, dl = .7, ile = .5, ziarno = 1 } = {}) => {
  if (ostra < -r || obla > r * 4) return ostra; const [, g, id] = komorki(x / dl + ziarno * 3.3, y / dl, z / dl, 1), h = hash(id, 31), m = h < ile ? .30 + .70 * h / ile : sat(.12 - g) * .8; // głębokość odprysku 0…1
  return Math.max(ostra, obla - .73 * r * (1 - m) - .30 * r * Math.abs(noise(x * 5, y * 5, z * 5)) * m); };
// GLSL: wyp – wypukłość wierzchołka (0,5 = płasko), ny – normalna w górę. Wymaga szum3 i fbm3.
export const STARCIE = `
float starcie(vec3 p, float wyp, float ny, float sila){ float k=(wyp-.5)*2.; if(k<.02) return 0.; float s=fbm3(p*vec3(1.1,1.5,1.1),2)*.95+.35*szum3(p*7.), wys=.10*ny; // wystawione na wiatr i piasek: góra bardziej
  return smoothstep(.0,.16,k*1.05*sila+s*1.05+wys-.46); }
float brud(vec3 p, float ao, float wyp){ float s=.5+.5*fbm3(p*2.3+9.,3); return smoothstep(.10,.62,(1.-ao)*1.25+(.5-wyp)*1.1+s*.28-.16); }
float kurz(vec3 N, float ao, vec3 p){ return smoothstep(.50,.92,N.y+.22*fbm3(p*1.7+3.,2))*mix(.55,1.,ao); }
// świeży kamień na krawędzi jest jaśniejszy i mniej nasycony, zagłębienie ciemniejsze i cieplejsze, piasek leży na górze
vec3 zuzyty(vec3 a, vec3 p, vec3 N, vec4 e, float sila){ float g=dot(a,vec3(.3,.59,.11)); a=mix(a,mix(a,vec3(g),.35)*1.55+.03,starcie(p,e.y,N.y,sila)*.8); a*=mix(vec3(1),vec3(.50,.42,.36),brud(p,e.x,e.y)); return mix(a,vec3(.70,.46,.25),kurz(N,e.x,p)*.6); }
`;
