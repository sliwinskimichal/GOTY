// Zmarszczki słabną dokładnie o tyle, o ile uśredniłby je piksel. Bez progu odległości i bez mrowienia.
export const ZANIK = `
// J – ile metrów gruntu przypada na piksel w poziomie i w pionie ekranu; gf – gradient fazy fali (cykle na metr)
float zanikFali(mat2 J, vec2 gf){ vec2 w=abs(vec2(dot(gf,J[0]),dot(gf,J[1]))); vec2 s=mix(sin(3.14159*w)/max(3.14159*w,1e-4),vec2(1),step(w,vec2(1e-3))); return max(s.x,0.)*max(s.y,0.)*step(max(w.x,w.y),1.); }
// ślad piksela liczony z promienia i normalnej, stabilny także na krawędziach (dFdx tam kłamie)
mat2 sladPiksela(vec3 rd, vec3 N, float t, float kat){ vec3 u=normalize(cross(rd,vec3(0,1,0))), v=cross(u,rd); float c=1./min(dot(rd,N),-.03); vec3 a=u-rd*dot(u,N)*c, b=v-rd*dot(v,N)*c; return mat2(a.xz*t*kat,b.xz*t*kat); }
`;
