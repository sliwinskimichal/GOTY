// Lśniąca tafla na piasku pod słońce: widać ją tylko pod płaskim kątem i tylko patrząc w stronę słońca.
export const TAFLA = `
// zwraca dodatkowe światło; V – do kamery, L – do słońca, cien 0…1, gladko 0…1 (świeżo nawiane 1, zorane 0,2)
vec3 tafla(vec3 N, vec3 V, vec3 L, float cien, float gladko){ float nv=max(dot(N,V),0.), nl=max(dot(N,L),0.), pl=pow(1.-nv,5.); vec3 H=normalize(L+V); float nh=max(dot(N,H),0.); float k=max(dot(normalize(-V.xz+1e-5),normalize(L.xz+1e-5)),0.); float s=mix(5.,11.,gladko); float b=pow(nh,s)*(s+8.)*.0105*pl*k; return vec3(3.35,2.35,1.25)*b*cien*smoothstep(0.,.10,nl)*mix(.35,1.,gladko); }
`;
