// Wynurzenie: piasek wie wcześniej niż oko. Najpierw drżą i gasną zmarszczki, potem rośnie kopuła i pęka wzdłuż grzbietu, dopiero przez szczelinę wychodzi pancerz, a piasek zjeżdża w wały po bokach.
// Miejsce na piasek nie bierze się znikąd: kopuła i wały mają razem stałe pole przekroju, jedną trzecią przekroju ciała.
export const WYNURZENIE = `
const float WY_PI=3.14159265;
// x – metry w bok od osi ciała, c – wysokość osi ciała nad spokojnym piaskiem (ujemna, gdy zakopane), R – promień. Zwraca wysokość piasku nad spokojnym poziomem
float wyPole(float c, float R){ float H=max(0.,-c-R), e=(c+R)/R; return .32*WY_PI*R*R*smoothstep(1.7*R,0.,H)*(1.-.45*smoothstep(.9,1.7,e)); }
float wyKopula(float c, float R){ float e=(c+R)/R; return 1.-smoothstep(.12,.78,e); }
float wynurzenie(float x, float c, float R){ float A=wyPole(c,R), k=wyKopula(c,R), H=max(0.,-c-R), w=R*1.5+.62*H+.6, u=min(1.,abs(x)/w), e=clamp((c+R)/R,0.,1.); float hk=k*A/(1.0667*w), sg=R*.74, xb=R*(.62+.42*e), hw=(1.-k)*A/(2.*sg*1.7725); float q=(abs(x)-xb)/sg; return hk*(1.-u*u)*(1.-u*u)+hw*exp(-q*q); }
// pęknięcia skorupy na kopule, 0…1 w szczelinie. p = (w bok, wzdłuż). Najdłuższe biegną wzdłuż grzbietu, bo tam skorupa jest najmocniej rozciągnięta
float wyPekniecia(vec2 p, float c, float R){ float e=(c+R)/R, sila=smoothstep(-.62,-.05,e)*(1.-smoothstep(.75,1.15,e)); if(sila<=0.) return 0.; vec2 q=vec2(p.x+.55*szum(p*vec2(.35,.23)),p.y); float g=smoothstep(R*1.35,R*.2,abs(p.x)); float a=abs(szum(vec2(q.x*.50,q.y*.10)+3.7)), b=abs(szum(q*vec2(.30,.42)+11.3)); float s=max(smoothstep(.15,.02,a),.8*smoothstep(.10,.01,b)); return s*sila*g; }
// gdzie piasek już się ruszył: zmarszczki wiatrowe gasną, zanim cokolwiek się podniesie
float wyRuszony(float x, float c, float R){ float H=max(0.,-c-R); return smoothstep(2.3*R,1.1*R,H)*smoothstep(R*2.6,R*1.2,abs(x)); }
`;
// Ta sama wysokość w JS: do ustawienia jeźdźca, kamery i cząsteczek
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function wynurzenie(x, c, R = 4.6) { const H = Math.max(0, -c - R), e0 = (c + R) / R, A = .32 * Math.PI * R * R * (1 - ss(0, 1.7 * R, H)) * (1 - .45 * ss(.9, 1.7, e0)), k = 1 - ss(.12, .78, e0), w = R * 1.5 + .62 * H + .6, u = Math.min(1, Math.abs(x) / w), e = Math.max(0, Math.min(1, e0)), sg = R * .74, q = (Math.abs(x) - R * (.62 + .42 * e)) / sg; return k * A / (1.0667 * w) * (1 - u * u) ** 2 + (1 - k) * A / (2 * sg * 1.7725) * Math.exp(-q * q); }
// drżenie ziaren przed wyjściem: amplituda w metrach, zanika, gdy pancerz jest już na wierzchu
export const drzenie = (c, R = 4.6) => .035 * ss(-2.4 * R, -1.5 * R, c) * (1 - ss(-.3 * R, .2 * R, c));
