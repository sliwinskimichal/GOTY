// Piasek w dwóch odcieniach: bursztyn w słońcu, fiołkowy brąz w cieniu, złoto na granicy.
export const BARWA = `
// slo 0…1 = padanie × widoczność słońca; nie 0…1 = ile nieba widzi punkt; odb 0…1 = ciepłe odbicie od rozświetlonego piasku
vec3 barwaPiasku(float slo, float nie, float odb, float jasnosc){
  const vec3 ALB=vec3(.72,.45,.235), SLONCE=vec3(3.35,2.45,1.42), NIEBO=vec3(.35,.38,.58), ODBICIE=vec3(.62,.30,.12);
  vec3 c=ALB*jasnosc*(SLONCE*slo+NIEBO*nie+ODBICIE*odb);
  float gr=smoothstep(.02,.16,slo)*(1.-smoothstep(.16,.52,slo)); // pas na granicy światła i cienia
  c*=1.+gr*vec3(.16,.01,-.14);
  return mix(c,c*vec3(.96,.94,1.06),1.-smoothstep(0.,.12,slo)); }
`;
