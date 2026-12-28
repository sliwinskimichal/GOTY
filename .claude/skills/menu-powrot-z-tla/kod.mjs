// Gra wraca dokładnie tam, gdzie była: po przełączeniu aplikacji, po wyrzuceniu karty z pamięci telefonu i po utracie karty graficznej. Stan leży w pamięci przeglądarki jako krótki tekst.
const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, z64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
// Liczby idą bez zaokrągleń, długie tablice jako Float32. wersja zmienia się przy każdej zmianie zasad albo poziomu: stary zapis jest wtedy odrzucany, a nie naprawiany
export const spakuj = (stan, wersja, teraz = Date.now()) => JSON.stringify({ w: wersja, t: teraz, s: stan }, (k, v) => (ArrayBuffer.isView(v) ? { f32: b64(new Uint8Array(new Float32Array(v).buffer)), t: v.constructor.name } : v));
export function rozpakuj(tekst, wersja, { teraz = Date.now(), wazny = 7 * 864e5 } = {}) { try { const o = JSON.parse(tekst, (k, v) => (v && v.f32 !== undefined ? new ({ Float64Array, Float32Array })[v.t](new Float32Array(z64(v.f32).buffer)) : v)); return o && o.w === wersja && teraz - o.t < wazny && o.t <= teraz + 6e4 ? o.s : null; } catch { return null; } }
// zapis() → stan albo null, gdy nie ma czego zapisać (tytuł, finał, chwila upadku). Zapis przy ukryciu karty i co kilka sekund jazdy, bo wyrzucenie karty nie wysyła żadnego zdarzenia
export class Kopia {
  constructor(klucz, wersja, zapis, { okno = window, co = 5 } = {}) { Object.assign(this, { klucz, wersja, zapis, o: okno, co, t: 0 }); const f = () => this.teraz(); okno.document.addEventListener('visibilitychange', () => okno.document.hidden && f()); okno.addEventListener('pagehide', f); okno.document.addEventListener('freeze', f); }
  krok(dt) { this.t += dt; if (this.t >= this.co) this.teraz(); }
  teraz() { this.t = 0; const s = this.zapis(); if (!s) return false; try { this.o.localStorage.setItem(this.klucz, spakuj(s, this.wersja)); return true; } catch { return false; } }
  wczytaj() { try { return rozpakuj(this.o.localStorage.getItem(this.klucz), this.wersja); } catch { return null; } }
  skasuj() { try { this.o.localStorage.removeItem(this.klucz); } catch {} }
}
