// Kurz po uderzeniu: fali nie widać, widać kurz, który ona podrywa. Rośnie więc promień miejsca, w którym rodzą się kłęby (jak t^0,4: najpierw gwałtownie, potem coraz wolniej), a same kłęby prawie stoją, leżą przy ziemi i zostają.
// b: {R (promień końcowy, m), T (s do końcowego promienia), ile, niesie: [x, z] m/s, wiatr: [x, z] m/s, kepy (ile jęzorów), krycie, skala (wielkość kłębów)}
export const DOMYSLNE = { R: 17, T: .8, ile: 42, niesie: [0, 0], wiatr: [1.2, 0], kepy: 5, krycie: .5, skala: 1.15 };
export const front = (t, b = DOMYSLNE) => b.R * Math.min(1, t / b.T) ** .4;
// → Float32Array po 12 liczb na kłąb: [x, y, z, start], [vx, vy, vz, życie], [promień na początku, na końcu, krycie, los]
export function kleby(los, b = DOMYSLNE) {
  const o = new Float32Array(b.ile * 12), fa = Array.from({ length: 3 }, () => los() * 6.2832), s = b.skala * (b.R / 17) ** .5;
  for (let i = 0; i < b.ile; i++) {
    // kierunek co złoty kąt, ściągnięty ku kępom: front ma jęzory, a nie równy brzeg
    let a = i * 2.39996 + los() * .5; a += .42 / b.kepy * Math.sin(b.kepy * a + fa[0]) * 1.6; const jezor = 1 + .17 * Math.sin(b.kepy * a + fa[0] + 1.57) + .08 * Math.sin(2 * b.kepy * a + 1.3 * a + fa[1]);
    const q = .12 + .88 * ((i + .5) / b.ile) ** .62, t0 = b.T * q ** 2.5, r = b.R * q * jezor, v = Math.min(5.5, .12 * .4 * b.R / b.T * q ** -1.5), w = los();
    o.set([Math.cos(a) * r + b.niesie[0] * t0 * .8, .3, Math.sin(a) * r + b.niesie[1] * t0 * .8, t0, Math.cos(a) * v + b.niesie[0] * .25, .8 + 1.4 * w * q, Math.sin(a) * v + b.niesie[1] * .25, 3.1 + 2.2 * los(), (1.1 + 1.1 * w) * s, (2.5 + 2.7 * w) * s, b.krycie * (.75 + .5 * los()), los()], i * 12);
  } return o;
}
// i0, i1, i2 jak wyżej; uWi: wiatr (x, z). Kłąb jest płaski (1,3 × 0,75), rośnie szybko i zwalnia, nie schodzi pod ziemię, a znika przez nadgryzanie (vD rośnie od 0 do 1), nie przez blednięcie
export const VS = `uniform vec2 uWi;out vec2 vU;out float vA,vZ,vS,vD;out vec3 vP;void main(){float u=T-i0.w,t=u/i1.w;vU=aP;vS=i2.w;vA=vZ=vD=0.;vP=vec3(0);if(u<0.||t>1.){gl_Position=vec4(2,2,2,1);return;}
 float e=(1.-exp(-2.2*u))/2.2,r=mix(i2.x,i2.y,1.-exp(-2.6*u))*(1.+.10*u);vec3 p=i0.xyz+i1.xyz*e;p.xz+=uWi*(u-e);p.y=max(p.y,r*.42);p+=uP*aP.x*r*1.3+uG*aP.y*r*.75;vP=p;gl_Position=ekran(p);vZ=gl_Position.w;vD=smoothstep(.22,1.,t);vA=i2.z*smoothstep(0.,.045,u);}`;
// kształt i światło z jednego wzoru, próg nadgryzania rośnie z wiekiem
export const FS = `in vec2 vU;in float vA,vZ,vS,vD;in vec3 vP;out vec4 o;float a1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float a2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a1(i),a1(i+vec2(1,0)),f.x),mix(a1(i+vec2(0,1)),a1(i+vec2(1,1)),f.x),f.y);}
float bl(vec2 u){return (1.-dot(u,u))*1.3-(1.-a2(u*2.4+vS*70.))*.9-(1.-a2(u*6.5+vS*30.))*.42+.24;}
void main(){float d=bl(vU),b=smoothstep(0.,1.,d-vD*1.05),a=b*vA*clamp((glebia()-vZ)/1.6,0.,1.);if(a<.003)discard;vec2 L=vec2(dot(uSun,uP),dot(uSun,uG)+.25);float l=clamp(.42+(d-bl(vU+L*.34))*.95+vU.y*.16,0.,1.);
 o=vec4(mgla(vec3(.8,.52,.27)*(uSunC*(.05+.95*l*l)+uAmb*(.34+.3*l)),vZ)*a,a);}`;
