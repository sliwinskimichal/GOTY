// Znak namalowany w świecie: na samej rzeczy, o której mówi, a na piasku tylko tam, gdzie nie ma czego pomalować. Kształty te same co na przyciskach.
export const KSZTALT = { // wielokąty w kwadracie 24 × 24, środek w zerze, y w dół
  nurkuj: [[[-9.5, -9], [0, -1.5], [9.5, -9], [9.5, -3.8], [0, 3.7], [-9.5, -3.8]], [[-9.5, -.5], [0, 7], [9.5, -.5], [9.5, 4.7], [0, 12.2], [-9.5, 4.7]]],
};
const odbij = (k, x, y) => k.map((w) => w.map(([a, b]) => [a * x, b * y])), obroc = (k) => k.map((w) => w.map(([a, b]) => [b, a]));
KSZTALT.skocz = odbij(KSZTALT.nurkuj, 1, -1); KSZTALT.prawo = obroc(KSZTALT.nurkuj); KSZTALT.lewo = odbij(KSZTALT.prawo, -1, 1);
export const OGNISKOWA = 630, CZAS = { odruch: .55, zapas: .15, czytanie: .35 }; // px CSS na radian w pionowym kadrze gry; s
// z ilu metrów (od oka) znak musi być czytelny: manewr – s, które zajmuje sam ruch, v – m/s, kamera – ile metrów za głową stoi oko
export const zasieg = (manewr, v = 60, kamera = 32) => (manewr + CZAS.odruch + CZAS.zapas + CZAS.czytanie) * v + kamera;
// jak wysoki (m) musi być znak na pionowej ścianie, żeby z odległości d zajął px pikseli
export const wielkosc = (d, px = 12) => px * d / OGNISKOWA;
// ile razy dłuższy niż szerszy musi być znak leżący na piasku, żeby nie wyglądał jak kreska; wys – oko nad piaskiem
export const wydluzenie = (d, wys = 15) => Math.max(1, Math.min(5, .5 * Math.hypot(d, wys) / wys));
// gdzie postawić znak: przod – wysokość ściany zwróconej do gracza w metrach, skala – czy obok jest skała
export const gdzie = ({ co, przod = 0, skala = false }) => (przod >= 4 ? 'na samej rzeczy' : skala ? 'na skale obok' : co === 'prawo' || co === 'lewo' ? 'na piasku' : 'na tablicy z kamienia');
// Jasny znak w ciemnej płycie bazaltu wpuszczonej w kamień: do funkcji kamien() z warsztatu albo do shadera ruin; wymaga fbm3. p – miejsce w kwadracie 24 × 24 (y w dół), k: 0 nurkuj, 1 skocz, 2 prawo, 3 lewo, bok – kierunek „w prawo” wzdłuż ściany
export const GLSL = `
float znakD(vec2 p, float k){ if(k>2.5) p=vec2(p.y,-p.x); else if(k>1.5) p=p.yx; else if(k>.5) p.y=-p.y; float v=p.y+abs(p.x)*.7895, a=abs(p.x)-9.5; return min(max(max(-1.5-v,v-3.7)*.785,a),max(max(7.-v,v-12.2)*.785,a)); }
float plytaD(vec2 p){ vec2 q=abs(p)-12.; return length(max(q,0.))+min(max(q.x,q.y),0.)-2.; }
// zmienia barwę, normalną i cień kamienia; zuz: 0 nowy znak, 1 stary
void znakM(vec2 p, float k, float zuz, vec3 pw, vec3 bok, inout vec3 alb, inout vec3 N, inout float ao){ float D=plytaD(p); if(D>1.5) return; float s=fbm3(pw*.55,3), s2=fbm3(pw*3.1,3), d=znakD(p,k)+zuz*(.55*s2+.35*s), w=.35; D+=zuz*(.5*s2+.4*s); vec2 g=vec2(znakD(p+vec2(w,0),k)-znakD(p-vec2(w,0),k),znakD(p+vec2(0,w),k)-znakD(p-vec2(0,w),k))/(2.*w); float br=smoothstep(1.1,0.,abs(d)), pl=smoothstep(.2,-.2,D);
 alb=mix(alb,vec3(.052,.038,.034)*(1.+.5*s2),pl*mix(1.,smoothstep(-.75,-.45,s+s2*.4),zuz)); ao*=1.-.35*zuz*smoothstep(1.4,0.,abs(D)); N=normalize(N+zuz*br*.5*(bok*g.x-vec3(0,1,0)*g.y)); float f=smoothstep(.2,-.2,d)*mix(1.,smoothstep(-.42,-.12,.34+s*.9+s2*.35),zuz); alb=mix(alb,vec3(.86,.77,.62)*mix(1.,.9+.3*s2,zuz),f); }
`;
