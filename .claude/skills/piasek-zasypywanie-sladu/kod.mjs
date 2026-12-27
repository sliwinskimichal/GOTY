// Ślad znika od strony wiatru i w takim samym tempie na każdym telefonie. Mapa śladu ma format zmiennoprzecinkowy, a krok jest stały.
export const ZASYP = `
// nowa wysokość śladu w tekselu; h – mapa (R = metry względem terenu), w – kierunek wiatru, px – metry na teksel, dt = KROK, T – sekundy
float zasyp(sampler2D h, ivec2 i, vec2 w, float px, float dt, float T){ ivec2 m=textureSize(h,0)-1; float c=texelFetch(h,i,0).r, l=texelFetch(h,clamp(i-ivec2(1,0),ivec2(0),m),0).r, r=texelFetch(h,clamp(i+ivec2(1,0),ivec2(0),m),0).r, d=texelFetch(h,clamp(i-ivec2(0,1),ivec2(0),m),0).r, u=texelFetch(h,clamp(i+ivec2(0,1),ivec2(0),m),0).r; vec2 g=vec2(r-l,u-d)/(2.*px); float gw=dot(g,w), st=max(max(abs(r-c),abs(c-l)),max(abs(u-c),abs(c-d)))/px; // zawietrzna ściana rowu łapie piasek, nawietrzna ściana wału go traci
  float k=c<0.?1.+2.6*clamp(-gw*2.2,-.25,1.):1.+1.2*clamp(gw*2.5,-.3,1.); float osuw=.02+.16*smoothstep(.55,.72,st); return c-c*k*dt/T+osuw*(l+r+u+d-4.*c)*min(dt/.1,1.); }
`;
export const KROK = .1;
// ile stałych kroków należy się w tej klatce; reszta czasu przechodzi na następną
export const Kroki = (krok = KROK) => { let r = 0; return (dt) => { r = Math.min(r + dt, krok * 4); const n = Math.floor(r / krok + 1e-6); r -= n * krok; return n; }; };
