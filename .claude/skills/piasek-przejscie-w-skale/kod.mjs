// Piasek zasypuje skałę od zagłębień: najpierw szczeliny, na końcu wystające grzbiety. Zamiast półprzezroczystej mgiełki jest poziom piasku.
export const PRZEJSCIE = `
// s 0…1 – ile piasku ma być w tym miejscu, hs 0…1 – wysokość skały (0 szczelina, 1 grzbiet), my – pionowa składowa normalnej skały, wys – wysokość rzeźby w m
// zwraca (udział piasku 0…1, wysokość powierzchni w m)
vec2 zasypana(float s, float hs, float my, float wys){ const float K=.09; float poz=mix(-K,1.+K,s)+.05*(1.-smoothstep(.0,.12,s)); float w=smoothstep(-K,K,poz-hs); float pyl=smoothstep(.72,.95,my)*smoothstep(.0,.35,s)*.45; // cienka warstwa pyłu na poziomych półkach
  float d=poz-hs, h=hs+max(d,0.)+K*.5*exp(-abs(d)/K*1.6); return vec2(max(w,pyl*(1.-w)),h*wys); }
`;
