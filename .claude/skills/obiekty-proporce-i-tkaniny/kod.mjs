// Proporce i tkaniny w shaderze wierzchołków: nić ma stałą długość, więc materiał się wygina, a nie rozciąga jak guma.
import { los } from '../obiekty-gruz-rozsypany/kod.mjs';
// GLSL. u = (s, c) w metrach: s wzdłuż materiału od mocowania, c wzdłuż mocowania. a – kierunek, w którym układa się materiał, b – kierunek łopotania, q – kierunek mocowania (wektory jednostkowe)
// dl – długość materiału, W – siła wiatru 0…1, V – prędkość wiatru m/s, z – liczba kopii 0…1, sc – ściana za plecami (1 = nie przechodź na stronę −b)
export const TKANINA = `
float tkFala(float s, float c, float dl, float t, float W, float V, float z){ float k=6.2832/(dl*1.15+.3), w=k*V*.5, A=1.-exp(-s*3.6/dl), f=k*s-w*t+z*19.+c*k*.12; return W*A*(1.12*sin(f)+.46*sin(1.83*f+z*7.+.4*sin(t*.7+z*31.))+.14*sin(4.1*f-c*k*.4)); }
vec3 tkanina(vec2 u, float dl, vec3 a, vec3 b, vec3 q, float t, float W, float V, float z, float sc, out vec3 N){ const int K=24; float h=dl/float(K), g=.72+.28*sin(t*.53+z*11.)*sin(t*.31+z*5.), F=0.; vec3 p=q*u.y, d=a;
 for(int i=0;i<K;i++){ float l=clamp(u.x-float(i)*h,0.,h); if(l<=0.) break; F=tkFala((float(i)+.5)*h,u.y,dl,t,W*g,V,z); if(sc>.5) F=F*.42+.17*W; d=a*cos(F)+b*sin(F); p+=d*l; } if(sc>.5){ float o=dot(p,b); p+=b*(max(o,.03)-o); } N=cross(q,d)+q*(.30*sin(u.y*8.+F*2.5+u.x*1.3+z*9.)+.14*sin(u.y*19.-u.x*2.1+z*23.))*smoothstep(0.,.12*dl,u.x+.04*dl); N=normalize(N); return p; }
`;
// kierunek ułożenia flagi na maszcie: słaby wiatr opuszcza materiał, mocny go prostuje. w – jednostkowy kierunek wiatru w poziomie
export const opad = (w, W, ciezar = .35) => { const o = Math.atan2(ciezar, W * W * 2.2 + .02), c = Math.cos(o); return [w[0] * c, -Math.sin(o), w[2] * c]; };
// GLSL barwnik i płótno: splot, wyblakłe grzbiety, kurz od dołu, pas i gwiazda. st = (s/dl, c/sz) 0…1
export const PLOTNO = `
float tkGwiazda(vec2 p){ p=abs(p); float a=max(p.x,p.y), b=(p.x+p.y)*.7071; return min(a,b); }
vec3 plotno(vec2 st, vec2 wym, vec3 baza, vec3 znak, float z){ vec2 m=st*wym; float br=min(m.y,wym.y-m.y), pas=step(br,wym.y*.10)*step(wym.y*.045,br); vec2 q=vec2(m.x-wym.x*.34,m.y-wym.y*.5)/(wym.y*.30); float g=tkGwiazda(q), gw=step(g,.62)*step(.40,g)+step(length(q),.16); float w=max(pas,min(gw,1.)); float nit=.9+.1*sin(m.x*420.)*sin(m.y*420.); vec3 c=mix(baza,znak,w); float bl=smoothstep(.2,.9,fbm(m*1.3+z*17.,4)*.5+.5); c=mix(c,c*1.35+vec3(.05,.04,.03),bl*.35); c=mix(c,vec3(.52,.37,.22),smoothstep(.62,1.05,st.x+.14*fbm(m*vec2(1.,3.)+z*5.,3))*.55); return c*nit; }
`;
// Siatka materiału: U = (s, c) w metrach. ogon – o ile (ułamek długości) wycięty jest środek końca, strzepy – postrzępienie końca. Brzeg jest w siatce, więc nie trzeba odrzucać pikseli
export function plat({ dl = 3, sz = 1.2, n = 24, m = 10, ogon = 0, strzepy = .06, ziarno = 1 } = {}) { const R = los(ziarno), U = [], T = [], kon = Array.from({ length: m + 1 }, (_, j) => { const c = j / m * 2 - 1; return 1 - ogon * (1 - Math.abs(c)) - strzepy * R() * (R() < .35 ? 2.4 : 1); }); for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) U.push(dl * Math.min(i / n, kon[j]), (j / m - .5) * sz); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; const s = (v) => U[v * 2]; if (s(a + 1) - s(a) > 1e-6 || s(b + 1) - s(b) > 1e-6) { if (s(a + 1) - s(a) > 1e-6) T.push(a, a + 1, b + 1); if (s(b + 1) - s(b) > 1e-6) T.push(a, b + 1, b); } } return { U: Float32Array.from(U), T: Uint32Array.from(T), n, m, dl, sz }; }
