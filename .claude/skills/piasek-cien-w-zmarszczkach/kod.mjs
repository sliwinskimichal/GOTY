// Cień w bruzdach zmarszczek przy niskim słońcu. Położenie najbliższego grzbietu wynika z fazy fali, więc wystarczy 6 tanich próbek bez szumu.
import { ZMARSZCZKI } from '../piasek-zmarszczki-wiatrowe/kod.mjs';
export const CIEN_ZMARSZCZEK = `
float _czR(vec3 a, float m, vec2 k, float h, float tg){ const float GR=.583; float q=dot(a.yz,k), f=q>0.?fract(GR-a.x):-fract(a.x-GR), d=f/(abs(q)<.05?.05*sign(q+1e-6):q), z=-1.; for(int i=0;i<3;i++){ float s=d*(.72+.15*float(i)); z=max(z,zmFala(a.x+q*s).x*m-h-s*tg); } return z; }
// 1 = słońce, 0 = cień; L – kierunek do słońca, sila jak w zmarszczkach
float cienZmarszczek(vec2 p, vec2 w, vec3 L, float sila){ vec3 a,b; vec2 m; zmFazy(p,w,ZM_DL,a,b,m); float H=ZM_WYS*sila*(.8+.2*szumD(p/ZM_DL*.05+5.).x); if(H<.001) return 1.; vec2 k=normalize(L.xz+1e-5); float tg=L.y/max(length(L.xz),1e-3)/H, h=max(zmFala(a.x).x*m.x,zmFala(b.x).x*m.y); return 1.-smoothstep(-.035,.055,max(_czR(a,m.x,k,h,tg),_czR(b,m.y,k,h,tg))); }
`;
export { ZMARSZCZKI };
