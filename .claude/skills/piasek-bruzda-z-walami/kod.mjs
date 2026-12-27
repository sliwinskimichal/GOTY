// Rów po czymś ciężkim: wypchnięty piasek leży w wałach po bokach, a ściany nie są bardziej strome, niż piasek pozwala.
export const BRUZDA = `
// d – odległość od osi (m), r – połowa szerokości rowu, g – głębokość; zwraca (wysokość, nachylenie po d). Wały mają 70% objętości rowu, reszta to ubity piasek.
vec2 bruzda(float d, float r, float g){ const float PI=3.14159265; g=min(g,.38*r); float a=abs(d)/r, s=sign(d), hb=.443*g; if(a<.92){ float x=a/1.0; return vec2(-g*.5*(1.+cos(PI*x)), s*g*.5*PI/r*sin(PI*x)); } vec2 o=vec2(0); if(a<1.) o=vec2(-g*.5*(1.+cos(PI*a)), s*g*.5*PI/r*sin(PI*a)); if(a<1.32){ float x=(a-.92)/.40; o+=hb*vec2(.5-.5*cos(PI*x), s*.5*PI/(.40*r)*sin(PI*x)); } else if(a<2.5){ float x=(a-1.32)/1.18; o+=hb*vec2(.5+.5*cos(PI*x), -s*.5*PI/(1.18*r)*sin(PI*x)); } return o; }
// grudki na wałach: mnożnik wysokości wału wzdłuż śladu, średnio 1
float grudki(float s, float d, float r){ return 1.+.30*szum(vec2(s/r*2.1,d/r*2.7))+.15*szum(vec2(s/r*5.3,d/r*6.1)+7.); }
`;
