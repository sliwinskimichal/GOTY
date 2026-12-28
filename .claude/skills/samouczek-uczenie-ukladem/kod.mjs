// Trasa sama pokazuje ruch: bursztyn zjeżdża z powietrza pod piasek tam, gdzie trzeba nacisnąć „Nurkuj”, nad nim świeci szczelina, a na końcu wychodzi tam, gdzie trzeba puścić. Zapłata tylko dla tych, którzy zrobią ruch.
export const GLEBOKO = -5.6; // m względem piasku: z powierzchni nie do zebrania, przy nurkowaniu tak
// metry od przeszkody: żyła od–do i łuk w powietrzu [pół długości, szczyt, spadek ku brzegom]
export const UKLAD = {
  otwarte: { zyla: [-45, 45], co: 13, wyjscie: 1 }, // pierwsza żyła: pusta przestrzeń, nic nie grozi
  slab: { zyla: [-80, 30], co: 14, wyjscie: 1 },
  ridge: { zyla: [-140, -62], co: 13, luk: [48, 15.5, 9], ile: 7 },
};
export const ZJAZD = { ile: 4, co: 9, y: 9.5 }; // przed żyłą: cztery kamienie schodzące z 9,5 m do piasku
// k: 'otwarte' | 'slab' | 'ridge', S: metr trasy, u: odchylenie od środka → { bursztyn: [{ s, u, y }], zyla: [s0, s1] }
export function uklad(k, S, u = 0) {
  const { zyla: [a, b], co, luk, ile, wyjscie } = UKLAD[k], n = Math.round((b - a - 12) / co), w = [], Z = ZJAZD;
  for (let i = 0; i < Z.ile; i++) w.push({ s: S + a - (Z.ile - i - .5) * Z.co, u, y: Z.y * (1 - i / (Z.ile - 1)) + .6 });
  for (let i = 0; i <= n; i++) w.push({ s: S + a + 12 + (b - a - 12) * i / n, u, y: GLEBOKO });
  if (wyjscie) for (let i = 0; i < 3; i++) w.push({ s: S + b + 12 + i * Z.co, u, y: 1.5 + i * 3.4 });
  if (luk) for (let i = 0; i < ile; i++) { const t = i / (ile - 1) * 2 - 1; w.push({ s: S + t * luk[0], u, y: luk[1] - luk[2] * t * t }); }
  return { bursztyn: w, zyla: [S + a, S + b] };
}
// Odcinki, na których bursztyn leży bliżej czerwia zanurzonego niż płynącego po wierzchu: [[s0, s1]]. Tym sprawdza się każdy ręcznie ułożony odcinek
export function podPiaskiem(bursztyn, prog = -1.75) { const w = []; let o = null; for (const q of [...bursztyn].sort((a, b) => a.s - b.s)) if (q.y < prog) { if (o && q.s - o[1] < 30) o[1] = q.s; else w.push((o = [q.s, q.s])); } else o = null; return w; }
// Bruzda ze światłem na dnie. Ciemny pas widać na jasnym piasku z daleka, żar mówi, że bursztyn jest pod spodem.
// c: barwa piasku (liniowo), q: (metry w bok od osi, metry od początku), dl: długość, t: sekundy, sw: jasność światła (1 w dzień)
export const GLSL = `
float zH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float zN(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(zH(i),zH(i+vec2(1,0)),f.x),mix(zH(i+vec2(0,1)),zH(i+1.),f.x),f.y);}
vec3 zyla(vec3 c,vec2 q,float dl,float t,float sw){
 float x=abs(q.x+(zN(vec2(q.y*.03,3.))-.5)*1.2),w=max(fwidth(q.x),.04),kon=sqrt(smoothstep(-1.,9.,q.y)*smoothstep(-1.,9.,dl-q.y));
 float sz=(2.9+.5*(zN(vec2(q.x*.2,q.y*.05))-.5))*kon,rdz=(1.1+.4*(zN(vec2(q.y*.06,5.))-.5))*kon; // brzeg faluje powoli: drobne zęby z kamery nad piaskiem robią z bruzdy korę
 float dno=smoothstep(w,-w,x-sz)*step(.01,kon),zar=smoothstep(w,-w,x-rdz)*step(.01,kon),fala=.72+.28*sin((q.y-t*30.)*.15);
 float obrzut=smoothstep(sz+2.4,sz,x)*(1.-dno)*kon;
 c*=1.+.22*obrzut*zN(q*1.4);                                              // wyrzucony piasek na brzegach
 vec3 d=c*vec3(.30,.24,.20)+vec3(1.,.36,.05)*sw*.34*fala*exp(-max(x-rdz,0.)*.75);   // cień w bruździe i odblask żaru
 return mix(mix(c,d,dno),mix(vec3(1.25,.40,.04),vec3(2.1,1.15,.34),smoothstep(rdz,0.,x))*fala*sw,zar);
}`;
