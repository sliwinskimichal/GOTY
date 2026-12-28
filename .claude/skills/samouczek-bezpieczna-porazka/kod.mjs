// Pierwsze błędy są częścią lekcji: nic nie kosztują, gra mówi dwoma słowami, co zmienić, a ta sama przeszkoda wynurza się z piasku jeszcze raz, zanim zdąży się zapomnieć, co poszło źle. Kto umie, nigdy tego nie zobaczy.
export const CO = 10, NARAZ = 2, RAZEM = 6, DARMO = 2;
export const RADA = { wcisnij: 'Naciśnij wcześniej', trzymaj: 'Trzymaj dłużej', pusc: 'Puść wcześniej' };
// Co zmienić, gdy ktoś nacisnął nacisk sekund przed przeszkodą i trzymał przez trzymanie sekund (nacisk null – w ogóle nie nacisnął). Granice zmierzone na fizyce gry, te same od 30 do 75 m/s
export function rada(ruch, nacisk, trzymanie) {
  if (nacisk === null || nacisk < (ruch === 'nurkuj' ? .35 : 1.6)) return 'wcisnij'; const p = nacisk - trzymanie; // p – ile sekund przed przeszkodą puścił
  if (ruch === 'nurkuj') return p > 0 ? 'trzymaj' : null; return trzymanie < .8 || p > 1.6 ? 'trzymaj' : p < .6 ? 'pusc' : null;
}
export class Lekcja {
  // stan z zapisu gry albo pusty: { ruch: { umie: ile razy wyszło bez pomocy, powt: ile powtórek już było, rzad: ile z rzędu } }
  constructor(stan = {}) { this.k = stan; }
  // po każdej próbie. pomoc – gra zwolniła i podpowiadała. → { darmo: nie zabieraj chwytu ani prędkości, powtorz: za ile sekund postawić to samo albo null }
  po(ruch, udane, pomoc = false) {
    const q = this.k[ruch] ||= { umie: 0, powt: 0, rzad: 0 }; if (udane) { if (!pomoc) q.umie++; q.rzad = 0; return { darmo: false, powtorz: null }; }
    const darmo = q.umie < DARMO; if (q.umie || q.rzad >= NARAZ || q.powt >= RAZEM) { q.rzad = 0; return { darmo, powtorz: null }; } q.rzad++; q.powt++; return { darmo, powtorz: CO };
  }
}
