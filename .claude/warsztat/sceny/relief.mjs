// Scena próbna: powierzchnia z funkcji wysokości, słońce z cieniem, niebo i mgła. Element podmienia tylko wys() albo material().
import { WZORY } from '../../skills/piasek-klocki-wzorow/kod.mjs';
// ob – opcjonalne pole odległości obiektu: float ob(vec3 p); stoi na terenie, rzuca cień; w material() rozpoznaje je ob(p) < .01
export const relief = ({ wys, ob = '', mat = '', po = '', kroki = 110, cien = 52 }) => `
uniform vec3 uC, uD, uS; uniform float uF, uZas, uMg;
${WZORY}
struct Mat { vec3 alb; vec3 N; float szor; float iskry; vec3 dod; float cien; float nl; };
${wys}
${ob || 'float ob(vec3 p){ return 1e9; }'}
vec3 obN(vec3 p, float e){ vec2 k=vec2(1,-1); return normalize(k.xyy*ob(p+k.xyy*e)+k.yyx*ob(p+k.yyx*e)+k.yxy*ob(p+k.yxy*e)+k.xxx*ob(p+k.xxx*e)); }
vec3 norm(vec2 p, float e){ return normalize(vec3(wys(p-vec2(e,0))-wys(p+vec2(e,0)), 2.*e, wys(p-vec2(0,e))-wys(p+vec2(0,e)))); }
const vec3 SL=vec3(3.3,2.38,1.42), NB=vec3(.30,.40,.62);
vec3 niebo(vec3 d){ float h=max(d.y,0.); vec3 c=mix(vec3(.98,.76,.52),vec3(.33,.47,.68),pow(clamp(h*2.2,0.,1.),.55)); float s=max(dot(d,uS),0.); return c*.8+vec3(1.,.62,.3)*(pow(s,14.)*.35+pow(s,220.)*1.6); }
float slonce(vec3 p){ float r=1.,t=.02*length(p-uC)*.05+.01; float zas=uZas*.5; for(int i=0;i<${cien};i++){ vec3 q=p+uS*t; float d=min(q.y-wys(q.xz),ob(q)); r=min(r,.5+.5*d/(.012*t+.0015)); if(r<0.||t>zas) break; t+=max(t*.018,.004)+clamp(d*.75,0.,6.); } return smoothstep(0.,1.,r); }
${mat || 'void material(vec3 p, vec3 V, float t, float px, inout Mat m){}'}
vec3 swiatlo(vec3 p, vec3 V, float t){ float px=t*2.*tan(uF*.5)/R.y; Mat m; m.N=ob(p)<p.y-wys(p.xz)&&ob(p)<.02?obN(p,max(px*.5,.002)):norm(p.xz,max(px*.8,.0015)); m.alb=vec3(.62,.42,.25); m.szor=.9; m.iskry=0.; m.dod=vec3(0); m.cien=slonce(p+m.N*.002); m.nl=-1.; material(p,V,t,px,m); float nl=m.nl>=0.?m.nl:max(dot(m.N,uS),0.); vec3 H=normalize(uS+V); float a=m.szor*m.szor, nh=max(dot(m.N,H),0.), D=a*a/(3.1416*kw(nh*nh*(a*a-1.)+1.)), F=.04+.96*pow(1.-max(dot(H,V),0.),5.); vec3 c=m.alb*(SL*nl*m.cien+NB*(.5+.5*m.N.y)+vec3(.30,.17,.08)*(.5-.35*m.N.y)); c+=SL*m.cien*nl*min(D*F*.25/max(max(dot(m.N,V),0.)*.8+.2,.05),4.)+m.dod; return c; }
vec3 odcien(vec3 x){ x*=.62; x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return pow(clamp(x,0.,1.),vec3(1./2.2)); }
${po || 'vec3 po(vec3 c, vec3 d, float t){ return c; }'}
vec4 widok(vec2 fc){ vec2 q=(2.*fc-R)/R.y*tan(uF*.5); vec3 w=normalize(uD-uC), u=normalize(cross(w,vec3(0,1,0))), v=cross(u,w), d=normalize(w+u*q.x+v*q.y); float t=.05, pt=0.; bool tr=false; for(int i=0;i<${kroki};i++){ vec3 p=uC+d*t; float h=(p.y-wys(p.xz))*.55, b=ob(p)*.85; h=min(h,b); if(h<.0004*t){ tr=true; break; } pt=t; t+=max(h,.002*t); if(t>uZas) break; } vec3 c; if(tr){ float a=pt,b=t; for(int i=0;i<7;i++){ float m=.5*(a+b); vec3 p=uC+d*m; if(min(p.y-wys(p.xz),ob(p))<.0002*m) b=m; else a=m; } t=b; vec3 p=uC+d*t; c=swiatlo(p,-d,t); c=mix(niebo(normalize(vec3(d.x,.02,d.z))),c,exp(-t*uMg)); } else { c=niebo(d); t=-1.; } return vec4(po(c,d,t<0.?uZas:t),t); }
#ifndef LICZBY
void main(){ vec3 c=odcien(widok(gl_FragCoord.xy).rgb); c+=(los1(gl_FragCoord.xy)-.5)/255.; o=vec4(c,1); }
#endif
`;
// ustawienie kamery i słońca: az i el w stopniach
// ulubiony widok wydm: kręta grań, światło z lewej, cień po prawej
export const NA_WYDMY = { z: [120, 6, 40], na: [84, 1.4, 118], az: -75, el: 11, zasieg: 500, mgla: .0012, pole: 50 };
export const kadr = ({ z = [0, 2, 0], na = [0, 0, 6], pole = 46, az = 60, el = 12, zasieg = 60, mgla = .004 } = {}) => { const a = az * Math.PI / 180, e = el * Math.PI / 180; return { uC: z, uD: na, uF: pole * Math.PI / 180, uS: [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], uZas: zasieg, uMg: mgla }; };
