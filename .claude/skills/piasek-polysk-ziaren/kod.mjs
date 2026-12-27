// Iskry na piasku: pojedyncze ziarna-lusterka. Siatka komórek rośnie razem ze śladem piksela, a każde ziarno gaśnie we własnym momencie, więc na ekranie zawsze jest ich podobnie dużo.
export const ISKRY = `
// jedno ziarno w komórce c; lusterka mają szeroki rozrzut (ogon jak w GGX), świeci to, które trafia słońcem w oko; f – udział tego poziomu siatki
float _iskWar(vec2 p, mat2 iJ, float c, vec3 N, vec3 H, float f){ vec2 i=floor(p/c); vec3 r=los3(i+c*917.); vec2 e=iJ*(p-(i+.2+.6*r.xy)*c); float d=dot(e,e); if(d>2.2) return 0.; vec2 k=los2(i*1.31+77.), z=los2(i*1.7+311.); float zyje=smoothstep(z.x-.06,z.x+.06,f*1.12-.06); float a=6.2832*k.x, q=.42*sqrt(k.y/(1.02-k.y)); vec3 m=normalize(N+vec3(cos(a)*q,0.,sin(a)*q)); return zyje*smoothstep(.972,.999,dot(m,H))*exp(-d*1.1)*(.45+.8*r.z*r.z); }
// J – metry gruntu na piksel (kolumny: w poziomie i w pionie ekranu); cien 0…1; zwraca jasność 0…1,2
float iskry(vec2 p, mat2 J, vec3 N, vec3 V, vec3 L, float cien){ if(cien<.05) return 0.; float px=sqrt(max(abs(determinant(J)),1e-10)); float l=log2(max(px*6.,.006)), f=fract(l), c=exp2(floor(l)); mat2 iJ=inverse(J); vec3 H=normalize(L+V); float s=_iskWar(p,iJ,c,N,H,1.-f)+_iskWar(p+3.7,iJ,c*2.,N,H,f); return s*cien*smoothstep(0.,.08,dot(N,L)); }
`;
