// Rozkład uderzenia w czasie. Każda warstwa ma własny początek i koniec; czas rośnie jak wielkość do potęgi 0,25, a nie tak samo dla kamyka i kolosa.
// L: promień tego, co uderza (m), sila 0…1. Wszystko w sekundach od styku. Ujemne: przed stykiem
export const tempo = (L) => Math.max(.7, (L / 2) ** .25);
export function fazy(sila, L = 4.6) {
  const k = tempo(L), s = Math.max(.05, Math.min(1, sila)), kl = 1 / 60;
  return {
    k, zapowiedz: { od: -.28 * k, do: 0 },                          // kadr ma być czysty: wygasić drobne efekty wokół miejsca
    styk: { od: 0, do: (3 + 3 * s) * kl * k, sila: .8 + .2 * s }, // ostry zryw: 3–6 klatek. Słaby cios ma być mniejszy, ale tak samo wyraźny
    bryzg: { od: kl, sila: s }, odlamki: { od: 0 }, slad: { od: 0, do: 3 * kl },
    pyl: { od: 2 * kl, sila: s }, // kurz idzie chwilę za stykiem, żeby go nie zasłonić
    drugi: s > .7 ? { od: .13 * k, sila: s * .45 } : null, // drugi, słabszy akcent tylko przy największych
    wstrzas: { od: 0, szczyt: kl, gasnie: (.16 + .30 * s) * k, sila: .25 + .55 * s * s }, zostaje: (2.2 + 2.6 * s) * k,
  };
}
// wielkości warstw z siły: promień dziury, wysokość ściany i zasięg kurzu, tak żeby każdy krok siły było widać
export const wymiary = (sila, L = 4.6) => { const s = Math.max(.05, Math.min(1, sila)), q = .32 + .68 * s ** .8; return { R: 1.95 * L * q, wys: 3.9 * L * s ** .9 + .6, kurz: 3.7 * L * q, ile: Math.round(16 + 26 * s), ziaren: Math.round(140 + 380 * s) }; };
// Styk: 26 cienkich strug piasku od miejsca uderzenia, od razu prawie pełnej długości, zwężonych na obu końcach. Kilka długich, dużo krótkich. Instancja: [kąt, długość 0…1, szerokość 0…1, los]
// kier, rozciag: kierunek ruchu w radianach i o ile dłuższe są strugi z przodu (0…1)
export const kolce = (los, { n = 26, kier = Math.PI / 2, rozciag = .35 } = {}) => { const o = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const a = (i + los() * 1.6) / n * 6.2832; o.set([a, (.22 + .78 * los() ** 2.2) * (1 + rozciag * Math.cos(a - kier)), .35 + .65 * los(), los()], i * 4); } return o; };
// uSt: [x, y, z, promień], uCz: [koniec, siła]
export const STYK_VS = `uniform vec4 uSt;uniform vec2 uCz;out vec2 vU;out float vT,vS;void main(){float t=clamp(T/uCz.x,0.,1.);vU=aP;vT=t;vS=i0.w;if(T<0.||T>=uCz.x){gl_Position=vec4(2,2,2,1);return;}
 float l=uSt.w*1.35*i0.y*(.62+.38*(1.-pow(1.-t,2.5))),e=.10+.95*i0.w*i0.w;vec3 d=normalize(vec3(cos(i0.x)*cos(e),sin(e),sin(i0.x)*cos(e))),h=vec3(d.x,0.,d.z)*uSt.w,a=uSt.xyz+h*(.10+.22*t),b=a+d*l;vec4 A=ekran(a),B=ekran(b);vec2 q=(B.xy/B.w-A.xy/A.w)*R;float m=length(q);q=m>1e-3?q/m:vec2(0,1);
 float y=aP.y*.5+.5,w=uSt.w*.075*i0.z*uF0/mix(A.w,B.w,y)*(1.-.4*t);vec4 c=mix(A,B,y);c.xy+=vec2(-q.y,q.x)*aP.x*w/(R*.5)*c.w;gl_Position=c;}`;
export const STYK_FS = `uniform vec2 uCz;in vec2 vU;in float vT,vS;out vec4 o;void main(){float y=vU.y*.5+.5,w=pow(y+.02,.45)*pow(1.-y,.9)*1.75,b=1.-abs(vU.x)/max(w,1e-3);if(b<=0.)discard;float a=smoothstep(0.,.45,b)*smoothstep(1.02,.45,y+vT*.35)*uCz.y*(1.-vT*vT*vT);vec3 c=mix(vec3(.72,.44,.20),vec3(.95,.72,.44),b*b*(1.-y))*(uSunC*.85+uAmb*.8);o=vec4(c*a,a);}`;
