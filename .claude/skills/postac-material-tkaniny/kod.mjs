// Len i wełna: światło przechodzi przez warstwę odstających włókien, więc krawędź jaśnieje tylko tam, gdzie dochodzi słońce, a granica cienia jest miękka. Do zbliżeń splot nitek z grubszymi przędzami.
export const TKANINA = `
// slo, nie – słońce i niebo na płaszczyznę, cien 0…1 z mapy cieni, puch – gęstość włókien: .10 len, .30 wełna. Wynik to gotowe światło, bez połysku
vec3 tkaninaS(vec3 alb, vec3 N, vec3 V, vec3 S, vec3 slo, vec3 nie, float cien, float puch){
  float ns=dot(N,S), nv=max(dot(N,V),0.), t=1.-exp(-puch/max(nv,.095)), c=-dot(V,S), hg=.199/pow(max(1.2025-.9*c,.02),1.5);
  float f=.871*(.075+.7*hg)*smoothstep(-.269,.446,ns)*1.376; vec3 w=min(alb*1.35,vec3(.9));
  return alb*(slo*max(ns,0.)*exp(-puch/max(ns,.12))*cien+nie*.9)*(1.-t)+w*t*(slo*f*mix(cien,1.,.25)+nie*.643); }
// wysokość splotu (0…1) w miejscu u [m]; nit – odstęp nitek (.0006 m to len)
float splot(vec2 u, float nit){ vec2 q=u/nit; q+=vec2(.45*szum(vec2(floor(q.x)*3.1,q.y*.05)),.45*szum(vec2(floor(q.y)*3.1+40.,q.x*.05))); vec2 i=floor(q), f=fract(q)-.5;
  float a=.72+.40*szum(vec2(i.x*2.7+3.,q.y*.030))+.55*smoothstep(.35,.8,szum(vec2(i.x*1.9+70.,q.y*.010))), b=.80+.45*szum(vec2(i.y*2.7+90.,q.x*.030))+.60*smoothstep(.30,.8,szum(vec2(i.y*1.9+20.,q.x*.010))), z=mod(i.x+i.y,2.)*2.-1.;
  float w=sqrt(max(0.,1.-kw(f.x/(.56*a))))*a+.24*z*cos(3.1416*f.y), k=sqrt(max(0.,1.-kw(f.y/(.56*b))))*b*1.08-.24*z*cos(3.1416*f.x); return clamp(max(w,k)*.52,0.,1.2); }
// nachylenie splotu do pochylenia normalnej; px – metry na piksel. Znika, zanim nitka zrobi się mniejsza od piksela, więc nie migocze
vec3 splotG(vec2 u, float nit, float px){ float g=1.-smoothstep(.25,.75,px/nit); if(g<=0.) return vec3(0.,0.,.5); float e=max(nit*.18,px*.5), h=splot(u,nit); return vec3((splot(u+vec2(e,0),nit)-h)/e*nit*g,(splot(u+vec2(0,e),nit)-h)/e*nit*g,mix(.5,h,g)); }
`;
