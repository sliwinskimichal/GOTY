// Próba: 160 pauz w środku prawdziwego przejazdu. Po zamknięciu menu palec wraca na ster po 0,7–1,3 s (założenie). Gdy gra rusza sama, bez pamięci wciśnięć, mija jeszcze 0,25 s, zanim gracz wciśnie to, co trzymał.
import { pauza } from '../../warsztat/sceny/pauza.mjs';
import { Powrot, Bramka } from './kod.mjs';
const wraca = (i) => .7 + .6 * ((i * .618034) % 1);
export const WAR = { 'zwykła wersja': (i) => ({ tempo: () => 1, cisza: wraca(i) }), 'odliczanie 3, 2, 1': () => ({ tempo: (t) => (t < 3 ? 0 : 1), cisza: .25 }), 'odliczanie, które przyjmuje trzymane przyciski': () => ({ tempo: (t) => (t < 3 ? 0 : 1), cisza: 0 }), 'od razu, ale gra trzyma ster za gracza': (i) => ({ tempo: () => 1, cisza: wraca(i), wejscie: zPamieci() }), przepis: (i) => { const p = new Powrot(), w = wraca(i); let t = 0, k = 0; return { tempo: (r) => { while (t < r - 1e-9) { k = p.krok(1 / 60, t >= w).tempo; t += 1 / 60; } return k; }, cisza: .25, wejscie: zPamieci() }; } };
const zPamieci = () => { const b = new Bramka(); let o = null, r0 = 0; return (inp, r) => { if (!o) { o = b; b.pauza({ ster: inp.steer, przyciski: [inp.dive && 'nurkuj', inp.spur && 'ostroga'].filter(Boolean) }); b.zamknij({ ster: 0, przyciski: [] }); } const w = b.przepusc(r - r0, { ster: 0, przyciski: [] }, false); r0 = r; return { steer: w.ster, dive: w.przyciski.includes('nurkuj'), spur: w.przyciski.includes('ostroga') }; }; };
// czy wciśnięcie zrobione w menu działa po powrocie: przycisk „Jedź dalej” to zarazem spacja, czyli nurkowanie
const przeciek = (bramka) => { if (!bramka) return 1; const b = new Bramka(); b.zamknij({ ster: 0, przyciski: ['nurkuj'] }); return b.przepusc(.016, { ster: 0, przyciski: ['nurkuj'] }, true).przyciski.length; };
export default {
  pytanie: 'Jak wznowić grę, żeby pauza nie kończyła się zderzeniem, ale też nie kazała czekać?',
  miary: [{ n: 'uderzenia w 4 s po pauzie ponad to, co i tak by się zdarzyło', j: 'pkt proc.', cel: '<', prog: 4 }, { n: 'od zamknięcia menu do pełnego tempa', j: 's', cel: '<', prog: 2 }, { n: 'wciśnięcia z menu, które przechodzą do gry' }, { n: 'to samo u początkującego gracza (opóźnienie 0,22 s)', j: 'pkt proc.' }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, f]) => [k, async () => { const a = await pauza(f), b = await pauza(f, { bot: { lag: .22, pump: false } }); return [a.uderzenia - a.bez, a.czekanie, przeciek(k === 'przepis'), b.uderzenia - b.bez]; }])),
};
