// Cel widoczny od pierwszej sekundy: dwa rogi skalne i światło między nimi. Rośnie o podobny procent w każdym akcie, a nie według prawdziwej perspektywy, bo ta przez pierwszą połowę drogi prawie stoi w miejscu.
export const CEL = { od: .1, do: .78 };
// wysokość celu w radianach przy postępie p od 0 do 1
export const wysokosc = (p, o = CEL) => o.od * (o.do / o.od) ** Math.min(1, Math.max(0, p));
// vec3 wrota(vec3 c, float az, float el, float hh, float p, vec3 sw, float pyl): c barwa nieba (liniowo), az i el kąt od środka celu i od horyzontu w radianach, hh z wysokosc(), p postęp, sw barwa światła, pyl: 0 czyste powietrze, 1 burza piaskowa
export const GLSL = `
float wH(float x){return fract(sin(x*12.9898)*43758.5453);}float wN(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(wH(i),wH(i+1.),f);}
// schody skalne: pionowe ściany i krótkie stoki między nimi, każda ściana innej wysokości
float schod(float v,float z){float k=v*(8.+2.*wN(v*3.+z)),i=floor(k),f=k-i;return v*(i+smoothstep(.70,1.,f))/max(k,.001);}
vec3 wrota(vec3 c,float az,float el,float hh,float p,vec3 sw,float pyl){
 float x=abs(az)/hh,v=el/hh,z=az>0.?7.3:1.7,e=max(fwidth(az)/hh,.0015);
 // róg: szeroki u dołu, wygięty do środka
 float w=mix(v,schod(v,z),.8),os=.40-.20*v*v*v,pol=.17*pow(max(1.02-w,0.),.62)+.004,pr=((wN(w*9.+z)-.5)*.022+(wN(v*41.+z)-.5)*.007)*smoothstep(1.02,.72,v);
 float rog=smoothstep(e,-e,abs(x-os)-pol-pr)*step(v,1.02);
 // w burzy pył leży nisko: podstawy rogów w nim toną, szczyty wystają. Bez tego bliższa skała albo wydma, jaśniejsza od pyłu na niej, wycina w rogu jasne okno
 rog*=mix(1.,smoothstep(.10,.30,el),pyl);
 // światło w przesmyku: słup jaśniejszy od nieba, najmocniejszy przy ziemi, i szeroka poświata, która ciągnie wzrok
 float slup=exp(-x*x*22.)*smoothstep(1.35,.0,v),aur=exp(-(x*x+max(v,0.)*max(v,0.))*1.1);
 c+=sw*(slup*mix(.34,.75,p)+aur*.05);
 // powietrze: skała ciemniejsza od nieba, choćby prawdziwa mgła zjadła ją całą; u podstawy pył ją rozjaśnia, żeby ruiny przed nią nie zniknęły
 vec3 sk=mix(c*vec3(.30,.33,.42),vec3(.045,.03,.028)+sw*.05*exp(-max(x-os+pol,0.)*18.),.25+.6*p);
 return mix(c,sk,rog*mix(.62,.95,p)*mix(.35,1.,smoothstep(.0,.38,v)));
}`;
