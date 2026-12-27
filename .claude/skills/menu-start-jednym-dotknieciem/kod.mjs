// Start jednym dotknięciem: cały ekran tytułowy jest przyciskiem, ale dotknięcie blisko małego przycisku należy do niego, a dotknięcie przed końcem ładowania nie przepada.
// Zaczyna się przy PUSZCZENIU palca: dopiero wtedy przeglądarka telefonu pozwala włączyć dźwięk i pełny ekran.
export class Start {
  // ekran – element tytułu; male – małe przyciski (Ustawienia, Sterowanie); rusz(gotowe) – zaczyna grę; gest() – włącz dźwięk, wołane w tym samym zdarzeniu
  constructor(ekran, { male = [], rusz, gest = () => {}, odpowiedz = () => {}, zapas = 14, ruch = 28 }) { Object.assign(this, { ekran, male, rusz, gest, odpowiedz, zapas, ruch, gotowe: false, chce: false, ruszylo: false, p: null, X: new AbortController() }); const s = { signal: this.X.signal };
    ekran.addEventListener('pointerdown', (e) => { if (!e.isPrimary || (e.pointerType === 'mouse' && e.button)) return; const m = this.blisko(e.clientX, e.clientY); this.p = { id: e.pointerId, x: e.clientX, y: e.clientY, m }; if (!m) this.odpowiedz(true); }, s);
    const puszcza = (e) => { const p = this.p; if (!p || p.id !== e.pointerId) return; this.p = null; this.odpowiedz(false); if (e.type === 'pointercancel' || Math.hypot(e.clientX - p.x, e.clientY - p.y) > this.ruch) return; if (p.m) { if (!p.m.contains(e.target)) p.m.click(); return; } this.zacznij(); };
    ekran.addEventListener('pointerup', puszcza, s); ekran.addEventListener('pointercancel', puszcza, s); addEventListener('keydown', (e) => { if (e.repeat || !['Enter', 'Space'].includes(e.code) || (document.activeElement && document.activeElement !== document.body)) return; e.preventDefault(); this.zacznij(); }, s); }
  // mały przycisk, który leży najbliżej, jeśli palec trafił w niego albo nie dalej niż zapas px od niego
  blisko(x, y) { let naj = null, d = this.zapas; for (const b of this.male) { const r = b.getBoundingClientRect(), q = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (r.width && q <= d) { d = q; naj = b; } } return naj; }
  zacznij() { if (this.ruszylo) return; this.gest(); this.chce = true; if (this.gotowe) { this.ruszylo = true; this.X.abort(); this.rusz(); } }
  // wołaj, gdy gra jest gotowa. Jeśli ktoś dotknął wcześniej, rusza od razu
  gotowa() { this.gotowe = true; if (this.chce) this.zacznij(); }
}
