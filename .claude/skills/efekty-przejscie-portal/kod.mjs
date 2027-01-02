// Przejście w inną przestrzeń bez cięcia: próg to płaszczyzna w świecie, a za nią leży ta sama geometria w innym powietrzu. Grubość nowej mgły liczy się od progu, więc w chwili przekroczenia nic nie skacze.
// Jeden przebieg na gotowym obrazie (barwa i głębia), bez drugiego rysowania sceny.
// uPo: [x, y, z środka progu przy ziemi, pół szerokości], uPn: [kierunek jazdy przez próg, wysokość], uPs: [siła 0…1, szerokość obwódki m, załamanie przy brzegu 0…1, czas]
export const GLSL = (inny) => `uniform vec4 uPo,uPn,uPs;${inny}
// odległość od brzegu otworu (ujemna w środku): brama z półokrągłym szczytem
float otwor(vec2 q){return length(vec2(q.x,max(0.,q.y-(uPn.w-uPo.w))))-uPo.w;}
vec3 po(vec2 p){vec3 d=promien(p),n=uPn.xyz,bok=normalize(vec3(n.z,0.,-n.x));float dn=dot(d,n),pr=dot(uPo.xyz-uOko,n);vec4 a=scena(p);if(dn<=.001)return a.rgb;
 if(pr<=0.)return mix(a.rgb,inny(a.rgb,a.w,d),uPs.x); // kamera jest już za progiem
 float s=pr/dn;if(s>=a.w)return a.rgb;vec3 h=uOko+d*s-uPo.xyz;vec2 q=vec2(dot(h,bok),h.y);float e=otwor(q),mi=s/uF0*1.5,w=1.-smoothstep(-mi,mi,e),l=uPs.y;
 if(w<=0.&&e>l*3.)return a.rgb;
 // światło zagina się przy brzegu: obraz ze środka jest tam ściągnięty do krawędzi
 float z=exp(-e*e/(l*l*4.))*uPs.z;vec2 k=normalize(q+1e-4)*z*l*uF0/s;vec4 b=scenaL(p-vec2(dot(bok,uP)*k.x,k.y)*1.5);if(b.w<s)b=a;
 vec3 c=mix(a.rgb,inny(b.rgb,max(0.,b.w-s),d),w*uPs.x);
 float f=.75+.25*sin(atan(q.y,q.x)*5.+uPs.w*1.7)*sin(atan(q.y,q.x)*3.-uPs.w*1.1),ob=exp(-e*e/(l*l*(e<0.?1.2:.10)))*f;return c+blaskProgu()*ob*uPs.x*smoothstep(0.,1.,pr/(l*6.));}`;
// świat za progiem: barwa przechodzi w nowe światło, a mgła rośnie od progu. swiatlo: mnożnik barw sceny, mgla: barwa dali, gest: 1/m, niebo: barwa góry
export const inny = ({ swiatlo = [.34, .52, .95], mgla = [.30, .55, 1.05], niebo = [.05, .12, .42], gest = 1 / 260, blask = [1.6, 2.6, 4.2] } = {}) => { const v = (a) => `vec3(${a.map((x) => x.toFixed(4)).join(',')})`; return `vec3 blaskProgu(){return ${v(blask)};}vec3 inny(vec3 c,float od,vec3 d){vec3 k=normalize(d),n=mix(${v(mgla)},${v(niebo)},smoothstep(-.02,.42,k.y));if(od>8000.)return n;float j=dot(c,vec3(.3,.55,.15));return mix(mix(c,vec3(j),.45)*${v(swiatlo)},${v(mgla)},1.-exp(-od*${gest.toFixed(6)}));}`; };
export const u = ({ gdzie = [0, 0, 0], szer = 6, kier = [0, 0, 1], wys = 14, sila = 1, obwodka = .5, zagiecie = 1 }, t = 0) => ({ uPo: [...gdzie, szer], uPn: [...kier, wys], uPs: [sila, obwodka, zagiecie, t] });
