// Kłąb pyłu ze światłem policzonym raz, przy starcie gry: dwie tekstury z czterema kłębami. W każdym pikselu leży, ile światła dochodzi z prawej, z lewej, z góry, z dołu, z przodu i z tyłu, oraz grubość pyłu i głębokość.
// Potem dowolne słońce to jedno mieszanie tych sześciu liczb: jasna strona, cień własny i prześwit pod słońce zgadzają się z prawdziwą bryłą.
// Bryła: gęstość 0…1 w punkcie p kuli o promieniu 1; z: numer kłębu
export const BRYLA = `float ba(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float bs(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(ba(i),ba(i+vec3(1,0,0)),f.x),mix(ba(i+vec3(0,1,0)),ba(i+vec3(1,1,0)),f.x),f.y),mix(mix(ba(i+vec3(0,0,1)),ba(i+vec3(1,0,1)),f.x),mix(ba(i+vec3(0,1,1)),ba(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sur(vec3 p,float z){vec3 q=p+z*vec3(7.3,3.1,5.7);float n=bs(q*2.3+9.)*.56+bs(q*5.1+3.)*.29+bs(q*11.+1.)*.15;return (1.-dot(p,p))*1.05-(1.-n)*1.05+.12;}float gest(vec3 p,float z){return dot(p,p)>1.?0.:smoothstep(0.,.42,sur(p,z));}`;
const TAU = 9; // ile razy gaśnie światło przez całą średnicę pełnej bryły (logarytm)
// Marsz przez bryłę: uv −1…1 w układzie karty, L: kierunek światła w układzie karty (x prawo, y góra, z do kamery). → (światło, krycie, głębokość środka)
export const MARSZ = BRYLA + `vec3 marsz(vec2 u,vec3 L,float z){float h2=1.-dot(u,u);if(h2<=0.)return vec3(0);float h=sqrt(h2),d=2.*h/28.,tr=1.,li=0.,gl=0.,k=${(TAU / 2).toFixed(2)};for(int i=0;i<28;i++){vec3 p=vec3(u,h-(float(i)+.5)*d);float g=gest(p,z);if(g<.004)continue;
 float s=0.;for(int j=0;j<7;j++)s+=gest(p+L*(float(j)+.5)*.16,z)*.16;float w=tr*(1.-exp(-g*d*k));li+=w*(.82*exp(-s*k)+.18*exp(-s*k*.22));gl+=w*p.z;tr*=exp(-g*d*k);}float a=1.-tr;return vec3(a>.001?li/a:0.,a,a>.001?gl/a:0.);}`;
// Wypiek: dwa przebiegi po 256×256 (cztery kłęby, każdy 128×128). uKt: 0 → (prawo, lewo, góra, dół), 1 → (przód, tył, grubość·1,4, głębokość·0,5+0,5). Grubość zamiast krycia: krycie w środku kłębu i tak wynosi 1 i nie mówi, co zniknie pierwsze
export const WYPIEK = MARSZ + `uniform float uKt;void main(){vec2 q=gl_FragCoord.xy/R*2.,c=min(floor(q),1.),u=((q-c)*2.-1.)*1.04;float z=c.x+2.*c.y;vec3 a=marsz(u,vec3(1,0,0),z);
 if(uKt<.5)o=vec4(a.x,marsz(u,vec3(-1,0,0),z).x,marsz(u,vec3(0,1,0),z).x,marsz(u,vec3(0,-1,0),z).x);else o=vec4(marsz(u,vec3(0,0,1),z).x,marsz(u,vec3(0,0,-1),z).x,-log(max(1.-a.y,1e-7))/9.*1.4,a.z*.5+.5);}`;
// W grze: u (−1…1) na karcie, z: numer kłębu 0…3, L: słońce w układzie karty (po obrocie karty o kąt a obrócić też L). nad: ile kłębu już się rozwiało, 0…1. Ubywa grubości, więc najpierw znikają cienkie brzegi, a środek trzyma się najdłużej, jak w prawdziwym pyle. → (światło, krycie, głębokość środka −1…1, średnie światło z boków)
export const GLSL = `uniform sampler2D tPr,tDr;vec4 klab(vec2 u,float z,vec3 L,float nad){vec2 c=vec2(mod(z,2.),floor(z*.5)),q=(c+(clamp(u/1.04,-1.,1.)*.492+.5))*.5;vec4 a=texture(tPr,q),b=texture(tDr,q);vec3 w=L*L;float l=(L.x>0.?a.x:a.y)*w.x+(L.y>0.?a.z:a.w)*w.y+(L.z>0.?b.x:b.y)*w.z;
 float g=max(0.,b.z/1.4*pow(.6,nad)-.6*nad);return vec4(l,1.-exp(-9.*(1.-.6*nad)*g),b.w*2.-1.,dot(a,vec4(.25)));}`;
// obrót karty o kąt a: u' = obrot(a)·u, to samo dla L.xy
export const OBROT = `mat2 obrot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}`;
