// Próba. Część pierwsza: prawdziwy przejazd zatrzymany, zapisany, wczytany do świeżej gry i jechany dalej tym samym sterem. Część druga: prawdziwa karta przeglądarki zamknięta przez gracza i ubita bez ostrzeżenia.
import { readFileSync } from 'node:fs';
import { lab } from '../../warsztat/lab.mjs';
import { zapis, przywroc } from '../../warsztat/sceny/powtorka.mjs';
import { spakuj, rozpakuj } from './kod.mjs';
const JS = new URL('../../../sandworm/src/js/', import.meta.url), wez = (n) => import(new URL(n + '.js', JS).href), dt = 1 / 60;
const swiat = (() => { let P; return () => (P ||= Promise.all(['terrain', 'course', 'level', 'sim'].map(wez)).then(([{ buildTerrain, finish }, { Course }, { makeLevel }, { Sim, Bot }]) => { const T = finish(buildTerrain()); return () => { const L = makeLevel(), C = new Course(T.h, L.flats), m = new Sim(C, L); return { m, Bot }; }; })); })();
// w dwunastu miejscach trasy: zapis → tekst → świeża gra → 10 s tym samym sterem. Zwraca największą różnicę położenia, rozmiar i czas zapisu
async function przejazd() { const nowy = await swiat(), { m, Bot } = nowy(), b = new Bot(m, {}); m.v = 20; let naj = 0, kb = 0, ms = 0, n = 0; const ST = []; for (let t = 0; t < 215 && !m.done; t += dt) { const i = { ...b.run(dt) }; if (Math.abs((t % 17) - 12) < dt / 2) { const a = performance.now(), tx = spakuj(zapis(m), 'p1'); ms += performance.now() - a; kb = Math.max(kb, tx.length / 1024); n++; const s = rozpakuj(tx, 'p1'), { m: q } = nowy(); przywroc(q, s); ST.push({ q, k: 0 }); } m.step(dt, i); m.ev.length = 0; for (const s of ST) if (s.k++ < 600) { s.q.step(dt, i); s.q.ev.length = 0; naj = Math.max(naj, Math.hypot(s.q.x - m.x, s.q.y - m.y, s.q.s - m.s)); } } return { naj, kb, ms: ms / n, n }; }
const KOD = readFileSync(new URL('./kod.mjs', import.meta.url), 'utf8').replace(/export /g, '');
const GRA = `<body><script>${KOD}
let droga = 0; const wersja = 'p1', tryb = new URLSearchParams(location.search).get('t'); const K = tryb === 'nic' ? null : tryb === 'raz' ? { krok() {}, wczytaj: () => { const v = localStorage.akt; return v ? { droga: +v } : null; } } : new Kopia('jazda', wersja, () => ({ droga })); if (tryb === 'raz') setInterval(() => (localStorage.akt = Math.floor(droga / 2800) * 2800), 20); const s = K && K.wczytaj(); if (s) droga = s.droga; let p = performance.now(); setInterval(() => { const n = performance.now(), d = (n - p) / 1000; p = n; droga += 60 * 20 * d; if (K) K.krok(20 * d); }, 16);</script>`;
// czas w tej karcie płynie 20 razy szybciej: 5 s jazdy to ćwierć sekundy próby
async function karta(t, jak) { const p = await lab.strona(412, 700), c = p.context(); await c.route('**/*', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: GRA })); await p.goto('http://gra.test/?t=' + t); await p.waitForTimeout(1300); const przed = await p.evaluate(() => droga); if (jak === 'zamknięta') await p.close(); else await p.goto('chrome://crash').catch(() => {}); const q = await c.newPage(); await q.goto('http://gra.test/?t=' + t); const po = await q.evaluate(() => droga); await c.close(); return Math.max(0, przed - po); }
const mierz = async (t) => { const [a, b, r] = [await karta(t, 'zamknięta'), await karta(t, 'ubita'), t === 'przepis' ? await przejazd() : null]; return [Math.max(a, b), a, r ? r.naj * 100 : null, r ? r.kb : null, r ? r.ms : null]; };
export default {
  pytanie: 'Ile drogi traci gracz, gdy telefon wyrzuci kartę z pamięci, i czy gra po powrocie jest naprawdę tą samą grą?',
  miary: [{ n: 'stracona droga, gdy karta zostaje ubita bez ostrzeżenia', j: 'm', cel: '<', prog: 400 }, { n: 'stracona droga, gdy gracz zamknie kartę', j: 'm', cel: '<', prog: 100 }, { n: 'różnica położenia po 10 s jazdy z wczytanego stanu', j: 'cm', cel: '<', prog: 5 }, { n: 'rozmiar zapisu', j: 'KB' }, { n: 'czas zapisu', j: 'ms' }],
  warianty: { 'zwykła wersja': () => mierz('nic'), 'zapis na początku aktu': () => mierz('raz'), przepis: () => mierz('przepis') },
};
