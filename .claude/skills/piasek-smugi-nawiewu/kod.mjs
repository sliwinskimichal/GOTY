// Smugi świeżo nawianego piasku: wydłużone z wiatrem, z ostrzejszym czołem. Zmieniają siłę zmarszczek i gładkość, a barwę ledwie o włos.
export const SMUGI = `
// 0 = stary, pomarszczony piasek; 1 = świeża gładka smuga. w – kierunek wiatru, wkl – wklęsłość terenu (dodatnia w zagłębieniach)
float smugi(vec2 p, vec2 w, float wkl){ vec2 q=vec2(dot(p,w),dot(p,vec2(-w.y,w.x))); q.y+=1.4*szum(q*vec2(.040,.085)+31.); float n=fbm(q*vec2(.052,.26),3)+.20*szum(vec2(q.x*.21,q.y*.80)+7.); return smoothstep(.10,.34,n+wkl*.45); }
// przyciemnienie, siła zmarszczek i gładkość wynikające ze smugi
vec3 smugaNa(float s){ return vec3(1.+.045*s, 1.-.62*s, .25+.75*s); }
`;
