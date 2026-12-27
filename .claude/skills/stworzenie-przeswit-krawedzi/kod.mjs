// Prześwit: cienki czubek i brzeg tarczy przepuszczają słońce i świecą bursztynowo, gdy patrzy się pod światło. Gruba nasada zostaje ciemna.
export const PRZESWIT_ROGU = `
// grubość w tym miejscu (0 – brzeg, 1 – pełna): uv.x w poprzek, uv.y do czubka; brzeg = 1 na bocznym pasku siatki
float rogGrubosc(vec2 uv){ float cz=smoothstep(1.0,.70,uv.y), bok=smoothstep(1.,.62,abs(uv.x)); return clamp(.04+.96*cz*(.45+.55*bok),0.,1.); }
// Ile słońca przechodzi: N – normalna w punkcie, V – do kamery, L – do słońca, sl – barwa słońca, cien – cień rzucany (0…1)
// Zieleń i błękit gasną szybciej niż czerwień, więc im grubiej, tym cieplej. ile ≤ 1 pilnuje, żeby nie wyszło więcej światła, niż wpadło.
vec3 rogPrzeswit(float gr, vec3 N, vec3 V, vec3 L, vec3 sl, float cien, float ile){ vec3 T=exp(-gr*vec3(4.6,7.6,13.)); float tyl=max(0.,dot(-V,L)), k=.06+.94*tyl*tyl*tyl, wn=clamp(.5+.5*abs(dot(N,L)),0.,1.); return sl*T*vec3(.86,.62,.36)*k*wn*cien*ile*.9; }
`;
