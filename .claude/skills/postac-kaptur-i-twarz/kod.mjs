// Twarz, której nie ma: głowa owinięta ciemną tkaniną w otworze kaptura. Kierunek patrzenia niesie sam ciemny otwór w jasnym kapturze, a gogle zapalają się dopiero w zbliżeniu.
// Wołać po palecie. k – numer materiału (5 oprawa, 6 szkło), V – kierunek do oka, S – do słońca, blisko – z funkcji zblizenie(): 0 z daleka (szkła czarne, nie psują otworu), 1 w zbliżeniu (odblask nieba i słońca)
export const GOGLE = `
void gogle(int k, vec3 V, vec3 S, float blisko, inout Mt m){
  if(k==5){ m.alb=mix(vec3(.020,.017,.017),vec3(.10,.075,.055),blisko); m.szor=mix(.9,.40,blisko); m.metal=.6*blisko; m.ao*=mix(.4,1.,blisko); }
  if(k!=6) return; vec3 R=reflect(-V,m.N), H=normalize(V+S); m.alb=vec3(.016,.010,.008); m.szor=mix(.9,.14,blisko); m.ao=mix(.3,1.,blisko); m.metal=0.;
  float niebo_=smoothstep(-.25,.55,R.y), slon=pow(max(dot(R,S),0.),18.), punkt=pow(max(dot(m.N,normalize(H+V*.8)),0.),60.);
  m.swiec=blisko*(vec3(1.,.50,.16)*(.10+.42*niebo_)+vec3(1.,.80,.52)*(1.3*slon+1.1*punkt)); }
`;
// px – wysokość postaci na ekranie w px CSS: poniżej 300 gogle są częścią cienia, od 600 żyją
export const zblizenie = (px) => { const t = Math.max(0, Math.min(1, (px - 300) / 300)); return t * t * (3 - 2 * t); };
