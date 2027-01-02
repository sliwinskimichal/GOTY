// Fala uderzeniowa w pustyni. Samo załamanie obrazu niczego tu nie pokaże, bo piasek i niebo są gładkie. Widać ją po trzech rzeczach: jasno-ciemnej kresce biegnącej po ziemi, drgnięciu konturów murów i horyzontu oraz po kurzu (osobno: efekty-pyl-uderzenia).
// t: sekundy od uderzenia, R: dokąd dochodzi (m), T: w jakim czasie (s)
export const DOMYSLNE = { R: 42, T: .42, szer: 2.6, sila: 1, jasnosc: .46 };
export const promien = (t, b = DOMYSLNE) => (t <= 0 ? 0 : b.R * Math.min(1, t / b.T) ** .4);
// uFa = [x, y, z, promień], uFb = [szerokość, siła załamania w px, jasność kreski, 1: działa]
export const wektory = (t, [x, y, z], b = DOMYSLNE) => { const q = Math.min(1, t / b.T), g = t <= 0 || t >= b.T ? 0 : (1 - q) ** .7 * Math.min(1, t * 60), r = promien(t, b); return { uFa: [x, y, z, r], uFb: [b.szer * (.45 + .55 * q), 14 * b.sila * g, b.jasnosc * g, g > 0 ? 1 : 0] }; };
// Przebieg na gotowym obrazie. scena(p) → barwa i odległość w pikselu, promien(p) → kierunek patrzenia
export const GLSL = `uniform vec4 uFa,uFb;
vec3 po(vec2 p){vec4 c=scena(p);if(uFb.w<.5)return c.rgb;vec3 d=promien(p),n=normalize(d),m=uFa.xyz-uOko;float l=length(d),z=c.a*l,s=dot(m,n),b=length(m-n*s),r=uFa.w,w=uFb.x;
 // powietrze: promień mija środek kuli w odległości b; odchylenie tylko przy brzegu kuli i tylko, gdy to, co widać, jest za jej przednią ścianą
 float q=(b-r)/w,a=uFb.y*q*exp(-q*q)*1.6;float przod=s-sqrt(max(r*r-b*b,0.));
 if(abs(a)>.2&&z>przod){vec2 sr=(vec2(dot(m,uP),dot(m,uG))/max(dot(m,uF),.5))*uF0+R*.5,k=normalize(p-sr+1e-3);vec4 e=scena(p+k*a*R.x/412.);if(e.a*l>przod)c.rgb=e.rgb;}
 // ziemia i mury: cienka jasna kreska, a tuż za nią ciemna, w miejscu, gdzie kula przecina powierzchnię
 if(z<2000.){float f=(distance(uOko+n*z,uFa.xyz)-r)/w;c.rgb*=1.+uFb.z*(exp(-f*f*2.5)-.95*exp(-(f+1.15)*(f+1.15)*1.6));}
 return c.rgb;}`;
