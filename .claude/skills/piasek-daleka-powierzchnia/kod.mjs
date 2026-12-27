// Jasność zmarszczek, które są już mniejsze od piksela. Dwie ścianki fali (od wiatru i za wiatrem) i zasada: na metr gruntu pada zawsze tyle samo słońca.
export const DALEKO = `
// średnie padanie światła na niewidoczne już zmarszczki; w – kierunek wiatru, ile – jaka część fali zniknęła (0…1), H i dl w metrach
float nlDaleko(vec3 N, vec3 V, vec3 L, vec2 w, float H, float dl, float ile){ const float P1=.64, P2=.36; vec3 t=normalize(vec3(w.x,0,w.y)-N*dot(vec3(w.x,0,w.y),N)); float s=H/dl*ile, s1=s/P1, s2=-s/P2, ln=max(dot(L,N),0.), lt=dot(L,t), vn=max(dot(V,N),.03), vt=dot(V,t);
  float f1=P1*max(ln-s1*lt,0.), f2=P2*max(ln-s2*lt,0.), k=ln/max(f1+f2,1e-4); f1*=min(k,1.); f2*=min(k,1.); // słońce trafiające w każdą ściankę
  float w1=P1*max(vn-s1*vt,0.), w2=P2*max(vn-s2*vt,0.), W=max(w1+w2,1e-4); // ile każdej ścianki widzi kamera
  return (w1*f1/(P1*sqrt(1.+s1*s1))+w2*f2/(P2*sqrt(1.+s2*s2)))/W; }
`;
