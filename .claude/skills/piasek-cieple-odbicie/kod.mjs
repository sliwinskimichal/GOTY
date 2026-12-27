// Ciepłe światło odbite od nasłonecznionego piasku na spodzie obiektów. Pięć punktów na ziemi sprawdza, czy nie leżą w cieniu tego samego obiektu.
export const ODBICIE = `
// czy punkt g na ziemi jest w słońcu: cień kuli o środku C i promieniu r
float _odbS(vec3 g, vec3 C, float r, vec3 L, float od){ vec3 m=g-C; float b=dot(m,L), d=sqrt(max(dot(m,m)-b*b,0.))/r, k=min(.05+.46*od/r,.95); return mix(smoothstep(1.-k,1.+k,d),1.,smoothstep(-.2,.3,b/r)); } // im dalej do ziemi, tym szerszy wycinek zastępuje jeden punkt
// część światła ziemi docierająca do powierzchni, 0…1: P – punkt (y = metry nad piaskiem), N – normalna, C i r – środek i promień obiektu
float odbicie(vec3 P, vec3 N, vec3 C, float r, vec3 L){ float f=.5-.5*N.y; if(f<.02) return 0.; vec3 n=normalize(N+vec3(0,-.55-.5*N.y*step(0.,N.y),0)), t=normalize(vec3(-n.z,0.,n.x)+1e-4), q=cross(n,t); float s=0., w=0.; for(int i=0;i<5;i++){ vec3 d=n; if(i==1) d+=.95*t; if(i==2) d-=.95*t; if(i==3) d+=.95*q; if(i==4) d-=.95*q; d=normalize(d); if(d.y>-.04) continue; float k=(i==0?1.3:1.)*max(dot(d,N),.05)*smoothstep(-.04,-.25,d.y); float od=-P.y/d.y; s+=k*_odbS(P+d*od,C,r,L,od); w+=k; } return f*s/max(w,.01); }
// barwa: ile światła wraca od piasku; slonce – natężenie, alb – barwa piasku
vec3 odbicieBarwa(float f, vec3 slonce, vec3 alb, vec3 L){ return slonce*alb*max(L.y,0.)*f; }
`;
