// Miękki styk kłębu z ziemią i ścianą. Karta jest płaska, ale kłąb ma grubość: w pikselu oddalonym od środka o r ma ją 2·R·√(1−r²). Scena odcina z tej grubości część, a krycie gaśnie tak, jak gaśnie światło w dymie: 1 − (1−a)^część.
// Dwa szczegóły, bez których widać szew: kartę rysować przysuniętą do kamery o promień (samo z, bez x i y), bo inaczej znika też przednia połowa kłębu, i nie dodawać stałego „1 metra” zanikania, bo małe kłęby całe zbledną.
// VS: q = ekran(p) karty, r: promień w metrach, Z: (daleki plan − bliski) jak w macierzy gry
export const VS_Z = `vec4 przysun(vec4 q,float r){float w=max(q.w-r,.3);q.z=(w/9000.*2.-1.)*q.w;return q;}`; // dla głębi liniowej stołu prób; przy zwykłej macierzy: q.z policzyć dla odległości w, potem pomnożyć przez q.w/w
// FS: a krycie całego kłębu w tym pikselu, u −1…1 na karcie, zK odległość środka kłębu wzdłuż osi kamery, zS odległość sceny, r promień
export const GLSL = `float styk(float a,vec2 u,float zK,float zS,float r){float h=r*sqrt(max(1.-dot(u,u),.0004)),f=clamp((zS-zK+h)/(2.*h),0.,1.);f=f*f*(3.-2.*f);return 1.-pow(1.-min(a,.995),f);}
// bez tekstury głębi (słabe telefony): scena to płaska ziemia o wysokości yZ pod kłębem. v: punkt na karcie, o: oko, f: przód kamery
float ziemia(vec3 v,vec3 o,vec3 f,float yZ){vec3 d=v-o;float k=(yZ-o.y)/min(d.y,-1e-4);return d.y<-1e-4?dot(d,f)*k:1e5;}`;
