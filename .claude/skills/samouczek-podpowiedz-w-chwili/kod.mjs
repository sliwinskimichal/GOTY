// Podpowiedź w ostatniej chwili, w której jeszcze pomoże, i tylko dla kogoś, kto sam nie zaczął. Czas gry prawie staje na tyle, żeby zdążyć przeczytać i zareagować.
import { czytanie, ODRUCH } from '../interfejs-teksty-krotkie/kod.mjs';
export const TEMPO = .06, ZAPAS = .03, HAMUJE = 16;
// Ile sekund gry przed przeszkodą pokazać krok { slowa, ostatnia }. ostatnia – najpóźniejsza udana chwila z prawdziwej fizyki. Zwolnienie wchodzi płynnie (HAMUJE na sekundę), więc też zjada trochę drogi
export const chwila = (k, tempo = TEMPO) => k.ostatnia + (czytanie(k.slowa) + ODRUCH) * tempo + (1 - tempo) / HAMUJE + ZAPAS;
export class Podpowiedz {
  // kroki: [{ slowa, ostatnia, zrobione: (stan) => bool }] po kolei; naj – najwięcej sekund zwolnienia na całą lekcję, potem gra puszcza dalej
  constructor(kroki, { tempo = TEMPO, naj = 7 } = {}) { this.k = kroki; this.i = 0; this.tempo = tempo; this.naj = naj; this.zwolnione = 0; this.pokazane = 0; this.byl = -1; }
  // co klatkę: t – sekundy gry do przeszkody, dt – prawdziwe sekundy. → { tekst: string | null, tempo }
  krok(t, stan, dt) {
    while (this.i < this.k.length && this.k[this.i].zrobione(stan)) this.i++;
    const k = this.k[this.i]; if (!k || t < 0 || t > chwila(k, this.tempo) || this.zwolnione > this.naj) return { tekst: null, tempo: 1 };
    this.zwolnione += dt; if (this.byl !== this.i) { this.byl = this.i; this.pokazane++; } return { tekst: k.slowa, tempo: this.tempo };
  }
}
