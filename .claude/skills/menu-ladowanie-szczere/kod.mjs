// Pasek ładowania, który nie kłamie: długości kroków pamięta z ostatniego wczytania na tym urządzeniu, a rusza się także wtedy, gdy kod stoi zablokowany.
// Animację transform prowadzi osobny wątek przeglądarki, więc pasek płynie nawet podczas kompilacji shaderów, kiedy żaden kod na stronie nie może go przesunąć.
const { min, max } = Math;
export const PELZA = .08, ZAPAS = .7; // ostatnie 8% kroku pasek przechodzi w dodatkowe 70% czasu: przy opóźnieniu zwalnia, zamiast stanąć
export class Pasek {
  // element – wypełnienie paska (transform-origin: left); kroki – { nazwa: ms na typowym telefonie }; pamiec – localStorage albo null
  constructor(element, kroki, { pamiec = null, klucz = 'czas-ladowania', teraz = () => performance.now() } = {}) { let z = null; try { z = JSON.parse(pamiec?.getItem(klucz) || 'null'); } catch { /* brak pamięci to nie błąd */ } const n = Object.keys(kroki); this.znane = !!z && n.every((k) => z[k] > 0); Object.assign(this, { e: element, n, plan: n.map((k) => (this.znane ? z[k] : kroki[k])), czasy: {}, i: -1, t0: teraz(), teraz, pamiec, klucz, od: 0, cel: 0, start: 0, trwa: 1 }); }
  // gdzie pasek jest w tej chwili; liczone z czasu, bez pytania przeglądarki o układ
  stan(t = this.teraz()) { const u = (t - this.start) / this.trwa, w = this.cel - this.od; return this.i < 0 ? 0 : this.od + w * (u < 1 ? (1 - PELZA) * u : 1 - PELZA + PELZA * min(1, (u - 1) / ZAPAS)); }
  // wołaj tuż PRZED pracą kroku. Skala urządzenia wynika z kroków już zrobionych
  krok(nazwa) { const t = this.teraz(), od = this.stan(t), i = this.n.indexOf(nazwa); if (this.i >= 0) this.czasy[this.n[this.i]] = t - this.start; const za = t - this.t0, plan = this.plan.slice(0, i).reduce((a, b) => a + b, 0), r = plan ? min(4, max(.25, za / plan)) : 1, m = this.znane ? 1 + (r - 1) * .5 : r, reszta = this.plan.slice(i).reduce((a, b) => a + b, 0) * m, trwa = this.plan[i] * m; Object.assign(this, { i, od, start: t, trwa, cel: max(od, min(.995, (za + trwa) / (za + reszta))) }); this.rysuj(); }
  rysuj() { const { od, cel, trwa } = this, s = (v) => ({ transform: `scaleX(${v.toFixed(4)})` }); this.a?.cancel(); this.a = this.e.animate([{ ...s(od), offset: 0 }, { ...s(od + (cel - od) * (1 - PELZA)), offset: 1 / (1 + ZAPAS) }, { ...s(cel), offset: 1 }], { duration: trwa * (1 + ZAPAS), fill: 'forwards' }); }
  // gra gotowa: domknij pasek i zapamiętaj czasy na następny raz
  koniec() { const t = this.teraz(), od = this.stan(t); this.czasy[this.n[this.i]] = t - this.start; this.a?.cancel(); this.a = this.e.animate([{ transform: `scaleX(${od})` }, { transform: 'scaleX(1)' }], { duration: 140, easing: 'ease-out', fill: 'forwards' }); try { this.pamiec?.setItem(this.klucz, JSON.stringify(Object.fromEntries(Object.entries(this.czasy).map(([k, v]) => [k, Math.round(v)])))); } catch { /* prywatne okno */ } return this.a.finished; }
}
// Po każdym krok() oddaj przeglądarce dwie klatki, żeby animacja zdążyła ruszyć, zanim kod się zablokuje
export const oddech = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
