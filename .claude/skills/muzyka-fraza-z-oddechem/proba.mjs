import { melodia } from './kod.mjs';
import { SKALE } from '../muzyka-skala-i-nastroj/kod.mjs';
import { los } from '../dzwiek-klocki/kod.mjs';
const B = 60 / 104, R = los(12), N = SKALE.bayati.napiecie, mierz = (W) => { const K = W.at(-1).t + W.at(-1).d; let gra = 0, fr = 0, naj = 0, pocz = W[0].t, kon = [], u = 0; W.forEach((n, i) => { gra += n.d; const nast = W[i + 1]; if (!nast || nast.t - n.t - n.d > .7) { naj = Math.max(naj, (n.t + n.d - pocz) * B); fr++; kon.push(N[((n.stopien % 7) + 7) % 7]); if (nast) pocz = nast.t; } }); return [100 * (1 - gra / K), naj, 100 * kon.filter((v) => v <= .2).length / kon.length, fr]; };
export default { pytanie: 'Czy melodia oddycha i czy frazy kończą się spokojnie?', miary: [{ n: 'cisza w melodii', j: '%', cel: '>', prog: 22 }, { n: 'najdłuższa fraza', j: 's', cel: '<', prog: 4.6 }, { n: 'frazy zakończone na spokojnym stopniu', j: '%', cel: '>', prog: 90 }, { n: 'liczba fraz' }],
  warianty: { 'ciąg ósemek i ćwierćnut': async () => mierz(Array.from({ length: 128 }, (_, i) => ({ t: i * .75, d: .72, stopien: Math.floor(R() * 7) }))), 'przepis': async () => mierz(melodia(96, los(12))) } };
