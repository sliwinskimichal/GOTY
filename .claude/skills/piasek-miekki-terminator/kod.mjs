// Miękka granica światła i cienia: światło zawija się za krawędź, czerwone najdalej. Suma energii bez zmian.
export const TERMINATOR = `
// nl = dot(N,L) bez obcinania; miekko 0…1 (0 = kamień, 1 = drobny suchy piasek pod światło)
vec3 zawin(float nl, float miekko){ vec3 w=vec3(.24,.18,.13)*miekko, x=max(nl+w,0.)/(1.+w); return x*x/(x+.12)*1.12/mix(1.,1.105,miekko); }
`;
