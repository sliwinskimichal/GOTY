// Starte złoto: płatki trzymają się na płaszczyznach i w zagłębieniach, z grzbietów i z wysokości dłoni znikły. Pod złotem czerwona glinka, pod nią kamień.
export const ZLOTO = `
// ile złota zostało 0…1: wyp – wypukłość (0,5 = płasko), ao – zagłębienie, y – wysokość nad ziemią w metrach, ile – jak dobrze przetrwało
float zostalo(vec3 p, float wyp, float ao, float y, vec3 N, float ile){ float k=max(0.,wyp-.58)*2.4, lata=fbm3(p*.55+3.,2)*1.0+fbm3(p*1.7,3)*.55, platki=fbm3(p*8.,2)*.30, dlon=smoothstep(2.9,1.0,y); return smoothstep(-.035,.035,ile-.5-k*1.25+(1.-ao)*.45+lata+platki*(.35+k)-dlon*.95-max(0.,N.y-.4)*.35); }
// miesza w materiał. Złoto jest metalem: kolor to kolor odbicia, a w pustyni pół świata, które się w nim odbija, to rozgrzany piasek
void zloto(vec3 p, vec3 V, float z, float ao, inout vec3 alb, inout float metal, inout float szor, inout vec3 N, inout vec3 swiec){ vec3 gl=vec3(.30,.075,.035); alb=mix(alb,mix(alb*.8,gl,.85),smoothstep(.02,.35,z)); float s=.5+.5*fbm3(p*2.1+5.,3); vec3 a=mix(vec3(1.,.70,.28),vec3(.95,.60,.23),s); float g=smoothstep(.45,.85,z); alb=mix(alb,a,g); metal=g; szor=mix(szor,mix(.22,.44,s),g);
 vec3 n=vec3(szum3(p*3.),szum3(p*3.+7.),szum3(p*3.+19.))*.07+vec3(szum3(p*11.),szum3(p*11.+7.),szum3(p*11.+19.))*.05; N=normalize(N+g*n); vec3 r=reflect(-V,N); float dol=smoothstep(.22,-.35,r.y); swiec+=g*a*ao*(dol*vec3(1.55,.98,.50)*.62+vec3(1.,.62,.30)*.09); }
`;
