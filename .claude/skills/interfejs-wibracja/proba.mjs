// Wszystkie zdarzenia z dwóch prawdziwych przejazdów i silniczek, który potrzebuje chwili na rozkręcenie. Liczymy, które ważne drgania dotarły do dłoni w całości i ile telefon w ogóle drga.
import { dziennik } from '../../warsztat/dziennik.mjs';
import { Wibracja } from './kod.mjs';
const TAU = .022; // rozkręcanie i hamowanie silniczka w telefonie, s [S]: 20–30 ms
export const WAR = {
  'zwykła wersja': () => { const V = { amber: 15, score: 20, smash: 40, crash: 100, land: 40, clean: 40, leap: 20, dive: 20, spur: 20, bell: 40, strike: 40 }; return (e, t, nav) => V[e.t] && nav.vibrate(V[e.t]); },
  'dziś w grze': () => (e, t, nav) => { const p = Math.max(.12, Math.min(1.25, ((e.close || 0) - 6) / 26)); if (e.t === 'smash') nav.vibrate(e.e?.big ? 90 : e.key === 'column' ? 18 : 38); else if (e.t === 'crash') nav.vibrate([60, 40, 80]); else if (e.t === 'spur') nav.vibrate(20); else if (e.t === 'bell') nav.vibrate(30); else if ((e.t === 'land' || e.t === 'clean') && p > .4) nav.vibrate(e.t === 'clean' ? 22 : 45); },
  przepis: () => { let w = null; return (e, t, nav) => { w ||= new Wibracja({ nav }); const twarde = e.t === 'land' && e.close > 20; const s = e.t === 'crash' ? 'cios' : e.t === 'bell' || (e.t === 'smash' && e.e?.big) ? 'sukces' : e.t === 'smash' ? 'trafienie' : twarde ? 'cios' : null; if (s) w.daj(s, t); }; },
};
async function zmierz(f) { let wazne = 0, cale = 0, drga = 0, min = 0; const roz = []; for (const bot of [{}, { lag: .3, pump: false }]) { const D = await dziennik({ bot, wznow: true }), W = [], nav = { vibrate: (p) => { W.push({ t: teraz, p: [].concat(p), e: biez }); return true; } }; let teraz = 0, biez = null; const g = f(); for (const e of D.ev) { teraz = e.k * D.dt; biez = e; g(e, teraz, nav); } min += D.n * D.dt / 60;
    // przebieg silniczka co 1 ms: nowe wywołanie ucina poprzednie
    for (let i = 0; i < W.length; i++) { const kon = W[i + 1] ? W[i + 1].t : 1e9; let a = 0, t = W[i].t, szczyt = 0, suma = 0, plan = 0; W[i].p.forEach((ms, j) => { for (let q = 0; q < ms; q++, t += .001) { const jest = j % 2 === 0; if (jest) plan++; const na = jest && t < kon; a += ((na ? 1 : 0) - a) * (1 - Math.exp(-.001 / TAU)); if (na) { suma++; szczyt = Math.max(szczyt, a); } } }); W[i].szczyt = szczyt; W[i].cz = plan ? suma / plan : 0; drga += suma / 1000; }
    for (const e of D.ev) { if (!(e.t === 'crash' || e.t === 'bell' || (e.t === 'smash' && e.e?.big) || (e.t === 'land' && e.close > 20))) continue; wazne++; const w = W.find((w) => w.e === e); if (w && w.cz > .95 && w.szczyt > .55) cale++; } }
  return [100 - cale / wazne * 100, drga / min, wazne]; }
export default {
  pytanie: 'Czy ważne drgnięcia docierają do dłoni w całości, a telefon nie brzęczy bez przerwy?',
  miary: [{ n: 'ważne zdarzenia bez wyczuwalnego albo z uciętym drgnięciem', j: '%', cel: '<', prog: 5 }, { n: 'drganie telefonu na minutę jazdy', j: 's', cel: '<', prog: 1.2 }, { n: 'ważne zdarzenia w dwóch przejazdach' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, () => zmierz(f)])),
};
