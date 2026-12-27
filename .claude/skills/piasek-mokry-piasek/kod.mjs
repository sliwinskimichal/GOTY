// Mokry piasek: ciemniejszy, ale bardziej nasycony, gładszy, z ostrym połyskiem i postrzępioną linią zasięgu wody.
export const MOKRY = `
// m 0…1: 0 suchy, ok. 0,5 wilgotny i matowy, 1 z filmem wody; zmienia barwę, szorstkość i siłę zmarszczek
void mokry(float m, inout vec3 alb, inout float szor, inout float zm){ float k=smoothstep(0.,.5,m), f=smoothstep(.55,1.,m); alb=mix(alb,pow(alb,vec3(1.62,1.60,1.55))*vec3(.84,.80,.78),k); szor=mix(szor,.16,f*.92); szor=mix(szor,.62,k*(1.-f)*.6); zm*=1.-.45*k-.45*f; }
// wilgoć nad lustrem wody: z – metry nad wodą; woda wspina się w piasku na 15–30 cm i strzępi brzeg
float wilgoc(float z, vec2 p){ float g=.20+.07*szum(p*1.1)+.03*szum(p*4.7); return 1.-smoothstep(g*.25,g,z)*.5-smoothstep(g*.96,g*1.12,z)*.5; }
`;
