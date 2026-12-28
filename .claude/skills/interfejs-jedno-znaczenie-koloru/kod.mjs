// Słownik barw gry: jedna barwa, jedna odpowiedź na pytanie „co mam zrobić?”. Reszta interfejsu bierze barwy tylko stąd.
import { roznica, TYPY } from '../interfejs-odroznianie-barw/kod.mjs';
export const BARWY = { wiedz: '#f8ecd6', wez: '#ffc02e', uwazaj: '#ff3d14', uciekaj: '#2f7dff', ty: '#c41f1c', tlo: '#1c0c03' };
export const ZNACZENIA = { wiedz: 'zwykła informacja, polecenia, wciśnięty przycisk', wez: 'sięgnij po to: bursztyn, nagroda, główny przycisk', uwazaj: 'zaraz stracisz: mało chwytu, blisko burza, ostrzeżenie', uciekaj: 'nie wchodź tu: krąg pioruna', ty: 'postać gracza; w interfejsie nieużywana' };
// zmienne dla całej strony; styl elementu używa wyłącznie var(--wez) itd.
export const css = `:root{${Object.entries(BARWY).map(([k, v]) => `--${k}:${v}`).join(';')}}`;
// uzycia: [{ co, znaczenie, barwa }] zebrane z gotowej gry. Zwraca kłótnie: ta sama barwa dla dwóch znaczeń albo dwie różne barwy dla jednego
export function klotnie(uzycia, { blisko = .13, daleko = .17, typy = ['zwykle'] } = {}) { const K = []; for (let i = 0; i < uzycia.length; i++) for (let j = i + 1; j < uzycia.length; j++) { const a = uzycia[i], b = uzycia[j], r = roznica(a.barwa, b.barwa, typy); if (a.znaczenie !== b.znaczenie && r.d < blisko) K.push({ jaka: 'jedna barwa, dwa znaczenia', a: a.co, b: b.co, d: r.d }); if (a.znaczenie === b.znaczenie && r.d > daleko) K.push({ jaka: 'jedno znaczenie, dwie barwy', a: a.co, b: b.co, d: r.d }); } return K; }
export { TYPY };
