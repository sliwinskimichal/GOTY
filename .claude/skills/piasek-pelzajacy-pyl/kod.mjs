// Węże pyłu pełznące tuż nad piaskiem: długie, wąskie, porywami, dokładnie z prędkością wiatru, w trzech warstwach nad ziemią.
export const PYL = `
// p – metry, w – kierunek wiatru, t – sekundy, v – m/s; gęstość 0…1
float pyl(vec2 p, vec2 w, float t, float v){ vec2 q=vec2(dot(p,w)-v*t,dot(p,vec2(-w.y,w.x))); q.y+=1.1*szum(vec2(q.x*.045,q.y*.06))+.25*szum(vec2(q.x*.16,q.y*.25)+5.); float a=fbm(vec2(q.x*.085,q.y*.95),3), b=szum(vec2(q.x*.21+9.,q.y*2.6+a)); float po=smoothstep(-.22,.38,szum(vec2(q.x*.022,q.y*.045)+17.)); return po*smoothstep(.03,.46,a+.28*b); }
// trzy cienkie warstwy 6, 18 i 36 cm nad ziemią; V – do kamery. Przesunięcie warstw daje wrażenie grubości.
float pylWarstwy(vec2 p, vec3 V, vec2 w, float t, float v){ vec2 k=V.xz/max(V.y,.12); return 1.-(1.-.62*pyl(p+k*.06,w,t,v*.8))*(1.-.42*pyl(p+k*.18+7.,w,t,v))*(1.-.25*pyl(p+k*.36+19.,w,t,v*1.12)); }
`;
