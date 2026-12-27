// Strażnik do prób: skan Ateny przygotowany skillem „skan-do-gry” (5000 i 1600 trójkątów, jedna mapa). Wypala się raz, potem wraca z pamięci.
import { doGry } from '../../skills/obiekty-skan-do-gry/kod.mjs';
import { PLAT } from '../../skills/obiekty-mapa-cienia-i-normalnych/kod.mjs';
import { skan } from '../skany.mjs';
import { pamiec } from '../pamiec.mjs';
export const WYS = 10;
let g = null; export const straznik = () => (g ||= pamiec('obiekty-skan-do-gry', 'atena-10', () => { const { bliska, daleka, tek, kb } = doGry(skan('Athena', { H: WYS }), { wazne: (x, y) => (y < .8 ? .5 : y > 8 ? 1.4 : 1) }); return { bliska, daleka, tek, kb }; }));
// materiał: mapa płatów, a na świeżym przełomie (UV = −1) jaśniejszy, chropowaty kamień
export const KAMIEN_POSAGU = 'uniform sampler2D tM;' + PLAT + `
void przelomKamienia(vec3 p, vec3 pw, inout Mt m){ m.N=normalize(cross(dFdx(pw),dFdy(pw))); if(dot(m.N,uC-pw)<0.) m.N=-m.N; vec3 g=vec3(szum3(p*2.3),szum3(p*2.3+9.),szum3(p*2.3+17.))*.55+vec3(szum3(p*7.),szum3(p*7.+5.),szum3(p*7.+11.))*.28; m.N=normalize(m.N+OBR*(g-dot(g,m.N)*m.N)); m.alb=vec3(.62,.49,.36)*(1.+.35*fbm3(p*2.2,4)); m.ao=.85; }
`;
