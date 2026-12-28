// Pierwsza płyta i pierwszy próg na prawdziwej fizyce gry. Trzy osoby: jedna nic nie wie i robi dokładnie to, co zdąży przeczytać, druga sama naciska, ale nie wie, że trzeba puścić, trzecia zna cały ruch.
import { podejscie, los, normalny } from '../../warsztat/sceny/uczen.mjs';
import { czytanie } from '../interfejs-teksty-krotkie/kod.mjs';
import { Podpowiedz } from './kod.mjs';
const T = { trzymaj: 'Przytrzymaj „Nurkuj”', dalej: 'Trzymaj', pusc: 'Puść!', slab: 'Przytrzymaj „Nurkuj”, żeby przejść pod płytą', ridge: 'Zanurkuj przed progiem i puść. Czerw wyskoczy.' }, N = 120;
const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
// polityki: stan { t, dive, v, dt } → { tekst, tempo }. Zwolnienie wchodzi i schodzi płynnie jak w grze (16 i 9 na sekundę)
export const LEKCJE = {
  'zwykła wersja (tekst w stałym miejscu)': (k) => { let z = 0; return ({ m, dt }) => { if (1400 - m.s < 210 && z < 4.2) { z += dt; return { tekst: T[k], tempo: 1 }; } return { tekst: null, tempo: 1 }; }; },
  'dziś w grze': (k) => { let z = 0, les = 0; return ({ m, t, dive, dt }) => {
    let tekst = null, tempo = 1; if (1400 - m.s < 210 && z < 4.2) { z += dt; tekst = T[k]; } if (les > 7) return { tekst, tempo };
    if (k === 'slab') { if (t > -.45 && t < 1.25) { if (!dive && t > .1) { tempo = .16; les += dt; tekst = T.trzymaj; } else if (dive) tekst = T.dalej; } } else if (t > .15 && t < 2.1) { if (!dive && t > .75) { tempo = .16; les += dt; tekst = T.trzymaj; } else if (dive && t > 1.02) tekst = T.dalej; else if (dive) { tempo = .13; les += dt; tekst = T.pusc; } }
    return { tekst, tempo }; }; },
  'zwolnienie od razu, 3 s przed': (k) => { let l = 0; return ({ t, dive, dt }) => { if (l > 7 || t > 3 || t < 0) return { tekst: null, tempo: 1 }; if (!dive && t > (k === 'slab' ? .1 : .75)) { l += dt; return { tekst: T.trzymaj, tempo: .16 }; } if (k === 'ridge' && dive && t < 1.02) { l += dt; return { tekst: T.pusc, tempo: .13 }; } return { tekst: null, tempo: 1 }; }; },
  przepis: (k) => { const p = new Podpowiedz(k === 'slab' ? [{ slowa: T.trzymaj, ostatnia: .35, zrobione: (s) => s.dive || s.byl }] : [{ slowa: T.trzymaj, ostatnia: 1.65, zrobione: (s) => s.dive || s.byl }, { slowa: T.pusc, ostatnia: .72, zrobione: (s) => s.byl && !s.dive }]); return (s) => p.krok(s.t, s, s.dt); },
};
// człowiek: czyta własnym tempem, reaguje po chwili; gdy tekst się zmieni, czyta od nowa
async function osoba(f, k, wie, r) {
  const v = 50 + 25 * r(), tempoCz = Math.exp(normalny(r) * .22), odr = Math.max(.3, .55 + .12 * normalny(r)), dt = 1 / 60, L = f(k), wlasny = k === 'slab' ? [.95 + .22 * normalny(r), 9] : [2.35 + .25 * normalny(r), 1 + .14 * normalny(r)], zgad = .8 + .4 * normalny(r), sam = 2.2 + .4 * normalny(r);
  let dive = false, byl = false, tekst = null, od = 0, plan = null, slow = 1, widzial = 0, zrobil = '';
  const w = await podejscie(k, ({ t, m, czas }) => {
    const q = L({ t, m, dive, byl, dt }); if (q.tekst) widzial += dt; if (q.tekst !== tekst) { tekst = q.tekst; od = czas; }
    if (wie === 1) { if (k === 'slab') { if (t < wlasny[0]) dive = true; } else dive = t < wlasny[0] && t > wlasny[1]; } else {
      if (wie === 2 && !byl && t < sam) dive = true;
      if (tekst && czas - od > czytanie(tekst) * tempoCz + odr && zrobil !== tekst) { zrobil = tekst; if (tekst === T.pusc) dive = false; else if (tekst !== T.dalej) { dive = true; if (tekst === T.ridge) plan = zgad; } }
      if (plan !== null && t < plan) { dive = false; plan = null; }
    }
    byl ||= dive; slow = damp(slow, q.tempo, q.tempo < slow ? 16 : 9, dt); return { dive, tempo: slow };
  }, { v, od: 5, dt }); return { ...w, widzial };
}
export async function zmierz(f) {
  const r = los(11), W = []; for (const [k, wie] of [['slab', 0], ['ridge', 0], ['ridge', 2], ['slab', 1], ['ridge', 1]]) for (let i = 0; i < N; i++) W.push({ k, wie, ...(await osoba(f, k, wie, r)) });
  const N0 = W.filter((q) => q.wie !== 1), N1 = W.filter((q) => q.wie === 1), sr = (a, g) => a.reduce((s, q) => s + g(q), 0) / a.length, osobno = (k, w) => sr(W.filter((q) => q.k === k && q.wie === w), (q) => q.ok) * 100;
  return { m: [sr(N0, (q) => q.ok) * 100, sr(N1, (q) => q.zwolnione), sr(N1, (q) => q.widzial > .1) * 100, sr(N0, (q) => q.zwolnione)], opis: { plyta: osobno('slab', 0), prog: osobno('ridge', 0), samNacisnal: osobno('ridge', 2), plytaWie: osobno('slab', 1), progWie: osobno('ridge', 1) } };
}
export default {
  pytanie: 'Czy podpowiedź ratuje tego, kto nie zna ruchu, i nie przeszkadza temu, kto go zna?',
  miary: [{ n: 'osoby bez wiedzy, które przeszły pierwszą płytę i pierwszy próg', j: '%', cel: '>', prog: 97 }, { n: 'zwolniony czas u kogoś, kto zna ruch', j: 's', cel: '<', prog: .2 }, { n: 'osoby znające ruch, którym pokazano tekst', j: '%', cel: '<', prog: 15 }, { n: 'zwolniony czas u kogoś bez wiedzy', j: 's' }],
  warianty: Object.fromEntries(Object.entries(LEKCJE).map(([n, f]) => [n, async () => (await zmierz(f)).m])),
};
