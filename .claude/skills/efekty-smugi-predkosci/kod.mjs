// Smugi pędu: drobiny pyłu zawieszone w świecie, obok których przelatuje kamera. Każda to kreska od miejsca, w którym była na ekranie chwilę temu, do miejsca, w którym jest teraz, więc kierunek zgadza się także w zakręcie.
// Zero pracy na procesorze: położenia liczy shader, pudło z drobinami zawija się wokół kamery.
export const PUDLO = [44, 24, 64]; // m: szerokość, wysokość, głębia
export const drobiny = (los, n = 600) => Float32Array.from({ length: n * 4 }, () => los());
// ile smug przy tej prędkości (0…1): nic przy zwykłej jeździe, pełnia przy zrywie. zryw: 0…1
export const ile = (v, zryw = 0, [od, pelnia] = [52, 84]) => { const t = Math.min(1, Math.max(0, (v - od) / (pelnia - od))); return Math.min(1, t * t * (3 - 2 * t) * .7 + .55 * zryw); };
// uVP0: macierz kamery sprzed czasu otwarcia (1/45 s). uGdzie: [x, y, z] kamery w świecie minus wiatr·czas. uIle: wynik ile(). uMin: najmniejsza pół grubość kreski w px (.75). uWolne: pole bez smug [środek x, y, pół szerokości, pół wysokości], ekran to −1…1
export const VS = `uniform mat4 uVP0;uniform vec3 uGdzie;uniform float uIle,uMin;uniform vec4 uWolne;out vec2 vU;out float vA,vB;
void main(){vU=aP;vA=0.;vB=step(.5,fract(i0.w*213.));gl_Position=vec4(2,2,2,1);if(i0.w>uIle)return;const vec3 B=vec3(${PUDLO.join('.,')}.);vec3 c=uF*B.z*.42,g=uGdzie+c,q=(fract(i0.xyz-g/B)-.5)*B,p=uOko+c+q;
 vec4 a=ekran(p),b=uVP0*vec4(p,1.);if(a.w<2.||b.w<2.)return;vec2 A=a.xy/a.w,C=b.xy/b.w,d=(A-C)*R*.5;float l=length(d);vec2 t=l>1e-3?d/l:vec2(0,1),m=mix(A,C,.5);
 // wolny środek: elipsa z drogą i jeźdźcem; poza nią smugi narastają ku brzegom
 float w=length((m-uWolne.xy)/uWolne.zw),z=1.-max(max(abs(q.x)/B.x,abs(q.y)/B.y),abs(q.z)/B.z)*2.;
 float s=(.020+.030*fract(i0.w*57.))*uF0/a.w,g2=max(s,uMin),x=aP.x*.5+.5;vA=smoothstep(1.,1.3,w)*smoothstep(0.,.18,z)*smoothstep(2.,7.,a.w)*min(1.,s/g2)*smoothstep(uMin*3.,uMin*9.,l)*(.55+.45*fract(i0.w*91.));
 vec2 o=mix(C,A,x)+((t*(aP.x)+vec2(-t.y,t.x)*aP.y)*g2)/(R*.5);gl_Position=vec4(o*a.w,a.zw);}`;
// połowa drobin ciemna, połowa jasna: jasne giną na piasku, ciemne na murze i w burzy
export const FS = `in vec2 vU;in float vA,vB;out vec4 o;void main(){float e=(1.-vU.y*vU.y)*smoothstep(1.,.55,abs(vU.x)),a=e*vA*.8;if(a<.004)discard;vec3 c=mix(vec3(.20,.11,.055)*(uSunC*.30+uAmb*.8),vec3(.95,.72,.46)*(uSunC*.62+uAmb*.8),vB);o=vec4(c*a,a);}`;
