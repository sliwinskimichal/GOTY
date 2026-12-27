// Zmarszczki po wietrze: długi stok od wiatru, krótki stromy za nim, kręte grzbiety i rozwidlenia zamiast równych prążków.
export const ZMARSZCZKI = `
const float ZM_DL=.42, ZM_WYS=.030; // długość fali i wysokość w metrach
// profil jednej fali: (wysokość 0…1, pochodna po fazie)
vec2 zmFala(float f){ const float K=.60, TT=6.2831853; float g=f+K/TT*cos(TT*f), dg=1.-K*sin(TT*f); return vec2(.5-.5*cos(TT*g), .5*TT*sin(TT*g)*dg); }
// dwie rodziny fal o nieco innym kierunku i długości: fazy z gradientami i ich udział
void zmFazy(vec2 p, vec2 w, float dl, out vec3 a, out vec3 b, out vec2 m){ vec2 w2=vec2(w.x*.978-w.y*.208,w.x*.208+w.y*.978); float s=1./dl; vec3 n1=szumD(p*s*.083+11.), n2=szumD(p*s*.31+47.); vec2 wg=1.25*n1.yz*s*.083+.42*n2.yz*s*.31; float wd=1.25*n1.x+.42*n2.x; a=vec3(dot(p,w)*s+wd, w*s+wg); b=vec3(dot(p,w2)*s*.86+wd*.7+.37, w2*s*.86+wg*.7); float n=szumD(p*s*vec2(.13,.13)+83.).x; m=vec2(smoothstep(-.34,.06,n),smoothstep(.34,-.06,n)); }
// (wysokość w m, nachylenie dh/dx, dh/dz); sila 0…1. Tam, gdzie rodziny się spotykają, wygrywa wyższy grzbiet: stąd rozwidlenia.
vec3 zmarszczki(vec2 p, vec2 w, float sila){ vec3 a,b; vec2 m; zmFazy(p,w,ZM_DL,a,b,m); vec2 fa=zmFala(a.x)*m.x, fb=zmFala(b.x)*m.y; float k=smoothstep(-.18,.18,fa.x-fb.x), H=ZM_WYS*sila*(.8+.2*szumD(p/ZM_DL*.05+5.).x); return H*vec3(mix(fb.x,fa.x,k), mix(fb.y*b.yz,fa.y*a.yz,k)); }
`;
