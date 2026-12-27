// Słońce przechodzi przez cienki materiał: peleryna i szal pod światło świecą własnym, nasyconym kolorem, a podwójne warstwy i szwy zostają ciemne.
export const PRZESWIT = `
// Światło przepuszczone i oddawane między fałdami; dodaje się do odbitego. alb – kolor materiału, slo i nie – słońce i niebo, cienZa – mapa cieni w punkcie odsuniętym o 3–5 cm w stronę słońca,
// T – przepuszczalność (.22 cienki len, .10 grube płótno, 0 skóra), ile – liczba warstw (1 zwykle, 2 szew, rąbek, zakładka), ao – zagłębienie (1 otwarte, 0 dno fałdy)
vec3 przeswit(vec3 alb, vec3 N, vec3 S, vec3 slo, vec3 nie, float cienZa, float T, float ile, float ao){
  vec3 k=alb/max(max(alb.r,alb.g),max(alb.b,1e-3)), tk=pow(T*pow(k,vec3(1.43)),vec3(ile)); float ns=dot(N,S), od=smoothstep(.55,.79,ns);
  return tk*(slo*(max(-ns,0.)*cienZa+(.043+.275*(1.-ao))*(1.-od))+nie*.76)+alb*alb*slo*.265*(1.-ao)*od; }
`;
