// Bryzg piasku jak w pomiarach kraterów: piasek z miejsca bliżej środka leci wcześniej i szybciej, z dalszego później i wolniej. Wszystkie ziarna razem tworzą cienką, ukośną ścianę, która rośnie, rwie się na palce i opada.
// q = odległość od środka / promień dziury (q0…1). Prędkość v1·q^−e, kąt ok. 50° → 42° → 58°, start po Tk·(q^2,5 − q0^2,5) s.
// b: {R (promień dziury, m), v1 (m/s na brzegu), vmax (m/s, wyznacza wysokość), e, g, k (opór 1/s), niesie: [x, z] m/s (ruch ciała, które uderzyło), kier: przewaga w stronę ruchu 0…1, gest}
export const DOMYSLNE = { R: 9, v1: 7.5, vmax: 24, e: 1.5, g: 9.8, k: .12, niesie: [0, 0], kier: .35, gest: 1 };
// wysokość wyrzutu w metrach → vmax
export const naWysokosc = (h, g = 9.8) => Math.sqrt(2 * g * h) / Math.sin(50 / 57.2958);
export const q0 = (b) => (b.v1 / b.vmax) ** (1 / b.e);
// wektory dla shadera: uB0 = [x, y, z, R], uB1 = [v1, e, g, k], uB2 = [niesie x, niesie z, kier, gest], uB3 = [q0, Tk, ziarno, 0]
export const wektory = (b, [x, y, z] = [0, 0, 0], ziarno = 0) => ({ uB0: [x, y, z, b.R], uB1: [b.v1, b.e, b.g, b.k], uB2: [...b.niesie, b.kier, b.gest], uB3: [q0(b), .8 * Math.sqrt(b.R / b.g), ziarno, 0] });
// nierówność korony: w jednych kierunkach piasek leci szybciej, w innych wolniej (±26%). Bez niej bryzg wygląda jak wiadro. Najwyżej 8 fal na obwód, bo siatka ma 48 kolumn
export const nierowno = (f, z) => 1 + .10 * Math.sin(3 * f + z * 1.7) + .09 * Math.sin(5 * f + z * 4.1) + .07 * Math.sin(8 * f + z * 2.3);
export const GLSL = `uniform vec4 uB0,uB1,uB2,uB3;
// miejsce (xyz) i wiek od oderwania (w, ujemny: jeszcze nie poleciało) ziarna z kierunku f (rad) i odległości q w chwili t
vec4 bryzg(float f,float q,float t){float q0=uB3.x,w=t-uB3.y*(pow(q,2.5)-pow(q0,2.5)),s=(q-q0)/(1.-q0),a=(50.-8.*sin(3.1416*s)+8.*s*s)/57.2958;vec2 d=vec2(cos(f),sin(f)),n=uB2.xy;float l=length(n),c=l>.01?dot(d,n)/l:0.;
 vec3 v=uB1.x*pow(q,-uB1.y)*(1.+uB2.z*c)*(1.+.10*sin(3.*f+uB3.z*1.7)+.09*sin(5.*f+uB3.z*4.1)+.07*sin(8.*f+uB3.z*2.3))*vec3(d.x*cos(a),sin(a),d.y*cos(a))+vec3(n.x,0.,n.y)*(1.-.6*s);float u=max(w,0.),k=uB1.w,e=(1.-exp(-k*u))/k;
 vec3 p=vec3(d.x*q*uB0.w,0.,d.y*q*uB0.w)+v*e;p.y-=uB1.z*(u-e)/k;return vec4(uB0.xyz+p,w);}
// ile piasku przypada na metr kwadratowy ściany w tym miejscu: tyle samo ziaren na coraz większej powierzchni
float gestosc(float f,float q,float t){float h=.012;vec3 a=bryzg(f,max(q-h,uB3.x),t).xyz,b=bryzg(f,min(q+h,1.),t).xyz,c=bryzg(f,q,t).xyz;float r=max(length(c.xz-uB0.xz-uB2.xy*max(t,0.)*.8),.3);return uB2.w*9.*q*q*uB0.w*uB0.w/(r*max(length(b-a)/(2.*h),.2))*1.5;}
`;
// Ściana: siatka 24×14, dwie sztuki. Pierwsza to zawsze połowa dalsza od kamery, druga bliższa, więc nic nie trzeba sortować. Instancja: vec4(połowa, 0, 0, 0)
export const INST = new Float32Array([0, 0, 0, 0, 1, 0, 0, 0]), SIATKA = [24, 14];
export const VS = GLSL + `out vec3 vP,vN;out vec4 vD;void main(){float f=atan(uB0.z-uOko.z,uB0.x-uOko.x)-1.5708+3.1416*(aP.x*.5+.5)+3.1416*i0.x,s=aP.y*.5+.5,q=mix(uB3.x,1.,s);vec4 p=bryzg(f,q,T);vP=p.xyz;vD=vec4(f,s,p.w,gestosc(f,q,T));vec3 a=bryzg(f+.06,q,T).xyz-bryzg(f-.06,q,T).xyz,b=bryzg(f,min(q+.02,1.),T).xyz-bryzg(f,max(q-.02,uB3.x),T).xyz;vN=cross(a,b);if(dot(vN.xz,vec2(cos(f),sin(f)))<0.)vN=-vN;gl_Position=ekran(vec3(p.x,max(p.y,uB0.y),p.z));}`;
export const FS = `in vec3 vP,vN;in vec4 vD;out vec4 o;uniform vec4 uB0,uB3;
float b1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float b2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(b1(i),b1(i+vec2(1,0)),f.x),mix(b1(i+vec2(0,1)),b1(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c=vec2(cos(vD.x),sin(vD.x));float w=vD.z,z=uB3.z*7.3,s=vD.y;if(w<0.||vP.y<uB0.y-.2)discard;
 // palce: wzór przypięty do kierunku, więc rozciąga się razem ze ścianą. Próg rośnie ku szczytowi i z czasem: ściana rwie się od góry, a nie blednie cała
 float n=b2(c*5.+z+s*1.2)*.42+b2(c*16.+z*2.+s*2.)*.34+b2(c*44.+z+s*4.)*.24,rwie=smoothstep(.1,1.5,w),pr=rwie*(.34+.14*(1.-s))+.42*smoothstep(.34,0.,s),m=vD.w*(.5+n)*smoothstep(pr-.11,pr+.15,n)*smoothstep(-.02,.10,1.-s);
 m*=.72+.56*b2(vec2(vD.x*70.,s*46.+z));float a=(1.-exp(-m))*smoothstep(-.2,.5,vP.y-uB0.y);if(a<.01)discard;vec3 N=normalize(vN),V=normalize(uOko-vP);if(dot(N,V)<0.)N=-N;
 float l=clamp(dot(N,uSun)*.75+.25,0.,1.),prz=exp(-m*.7)*pow(max(dot(-V,uSun),0.),2.)*.9;vec3 al=vec3(.72,.42,.18)*(.62+.6*n);
 o=vec4(mgla(al*(uSunC*(l*.9+prz)+uAmb*.62+uSunC*vec3(1.,.72,.45)*(.05+.10*s)),length(uOko-vP))*a,a);}`;
// Ziarna tej samej ściany. Instancja: vec4(kierunek, q, rozrzut, wielkość w m)
export const ziarna = (n, los, b = DOMYSLNE) => { const o = new Float32Array(n * 4), a = q0(b); for (let i = 0; i < n; i++) o.set([los() * 6.2832, a + (1 - a) * los() ** .8, los(), .035 + .22 * los() ** 7], i * 4); return o; };
export const ZIARNA_VS = GLSL + `uniform float uMig;out vec2 vU;out float vL,vS;void main(){float q=i0.y,d=(i0.z-.5);vec4 p=bryzg(i0.x+d*.05,q,T),p0=bryzg(i0.x+d*.05,q,T-uMig);vec3 r=vec3(cos(i0.x*7.),sin(i0.x*5.),cos(i0.z*40.))*.35*max(p.w,0.)*(.4+i0.z);p.xyz+=r;p0.xyz+=r;vU=aP;vL=0.;vS=i0.z;
 if(p.w<0.||p.y<uB0.y-.05){gl_Position=vec4(2,2,2,1);return;}vec4 a=ekran(p.xyz),b=ekran(p0.xyz);vec2 A=a.xy/a.w*R*.5,B=b.xy/b.w*R*.5,D=A-B;float l=length(D);D=l>1e-3?D/l:vec2(0,1);float s=max(i0.w*uF0/a.w,.75);vL=l/(2.*s);vec2 c=aP.x>0.?A:B;c+=(D*aP.x+vec2(-D.y,D.x)*aP.y)*s;gl_Position=vec4(c/(R*.5)*a.w,a.zw);}`;
export const ZIARNA_FS = `in vec2 vU;in float vL,vS;out vec4 o;void main(){vec2 e=vec2(max(abs(vU.x)*(vL+1.)-vL,0.),vU.y);if(dot(e,e)>1.)discard;o=vec4(mix(vec3(.30,.15,.06),vec3(.72,.43,.19),vS)*(uSunC*(.35+.45*max(uSun.y,0.))+uAmb*.8),1.);}`;
// ta sama droga w JS: do dźwięku, śladów i prób
export function miejsce(f, q, t, b = DOMYSLNE, ziarno = 0) { const a0 = q0(b), Tk = .8 * Math.sqrt(b.R / b.g), w = t - Tk * (q ** 2.5 - a0 ** 2.5), s = (q - a0) / (1 - a0), a = (50 - 8 * Math.sin(Math.PI * s) + 8 * s * s) / 57.2958, d = [Math.cos(f), Math.sin(f)], n = b.niesie, l = Math.hypot(...n), c = l > .01 ? (d[0] * n[0] + d[1] * n[1]) / l : 0, v = b.v1 * q ** -b.e * (1 + b.kier * c) * nierowno(f, ziarno), V = [v * d[0] * Math.cos(a) + n[0] * (1 - .6 * s), v * Math.sin(a), v * d[1] * Math.cos(a) + n[1] * (1 - .6 * s)], u = Math.max(w, 0), e = (1 - Math.exp(-b.k * u)) / b.k;
  return { p: [d[0] * q * b.R + V[0] * e, V[1] * e - b.g * (u - e) / b.k, d[1] * q * b.R + V[2] * e], v: [V[0] * Math.exp(-b.k * u), V[1] * Math.exp(-b.k * u) - b.g * e, V[2] * Math.exp(-b.k * u)], wiek: w }; }
