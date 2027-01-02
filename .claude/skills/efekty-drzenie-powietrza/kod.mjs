// Gorące powietrze nad pustynią w ostatnim przebiegu obrazu. Drży to, co daleko i nisko, a przeszkoda przed graczem stoi. Pod horyzontem miraż: kałuże odbitego nieba.
// Rozkład drgań jest z fizyki: niepokój powietrza maleje z wysokością jak h^(−4/3) i sumuje się po drodze promienia, a część bliższa oku waży więcej. Siła jest z przesady, bo prawdziwe drżenie z 14 metrów nad ziemią ledwo widać gołym okiem.
// uGor: [siła w radianach, największy kąt mirażu pod horyzontem w radianach, siła mirażu 0…1, wiatr wzdłuż x]. uCz: sekundy. scenaL(p): barwa sceny z filtrem liniowym i najbliższa odległość (bez filtra krawędzie dostają zęby)
export const DOMYSLNE = [.00042, .017, .9, .5];
export const GLSL = `uniform vec4 uGor;uniform float uCz;float gh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float gs(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
// y: wysokość oka, ky: nachylenie promienia, d: droga w metrach → ile razy mocniej drży niż 1 m drogi metr nad ziemią
float zar(float y,float ky,float d){float w=0.;for(int i=0;i<4;i++){float s=(float(i)+.5)*.25,h=max(y+ky*d*s,.6);w+=pow(h,-1.333)*pow(1.-s,1.667);}return sqrt(w*d*.25);}
vec3 po(vec2 p){vec4 s=scena(p);vec3 k=promien(p);float l=length(k),d=min(s.w,5000.)*l,ky=k.y/l;if(d<60.||ky>.12)return s.rgb;float w=zar(uOko.y,ky,d)*uGor.x*uF0;
 // plamy drgań: niskie i szerokie, płyną w górę i z wiatrem; dwa tempa, żeby obraz nie pulsował cały naraz
 vec2 q=p/uF0*vec2(60.,140.)-vec2(uCz*uGor.w*4.,0.);float n=gs(q+vec2(0.,-uCz*3.))+.35*gs(q*1.9+vec2(7.,-uCz*6.))-.675,m=gs(q*vec2(.9,1.)+vec2(31.,-uCz*2.6))+.35*gs(q*2.1+vec2(3.,-uCz*5.))-.675;vec2 u=vec2(m,n*.55)*w*2.4;
 vec4 a=scenaL(p+u);if(a.w<s.w*.72){a=s;u=vec2(0);}vec3 c=a.rgb; // próbka z czegoś bliższego należałaby do przedmiotu, który stoi przed gorącym powietrzem
 // miraż: promień, który prawie muska ziemię, zawija w górę i niesie niebo (i to, co stoi na horyzoncie, do góry nogami)
 float g=-ky/uGor.y;if(g>0.&&g<1.&&s.w>300.){float ka=gs(vec2(p.x/uF0*26.+uCz*.05,g*2.2+3.))*.65+gs(vec2(p.x/uF0*80.-uCz*.3,g*6.-uCz*.5))*.35,mi=smoothstep(.34,.60,ka+.24-.5*g)*smoothstep(1.,.6,g)*uGor.z;vec4 b=scenaL(vec2(p.x+u.x*1.5,p.y+2.*-ky*uF0+1.5+abs(u.y)));if(b.w>s.w*.72)c=mix(c,b.rgb*.97,mi);}return c;}`;
export const u = (t, o = DOMYSLNE) => ({ uGor: o, uCz: t });
