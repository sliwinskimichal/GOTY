// Logika płynności bez grafiki: ogranicznik 120 Hz i dobór rozdzielczości. node test/tempo.mjs
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/js/main.js', import.meta.url), 'utf8'), pick = (n) => { const i = src.indexOf(`\n  ${n}(`) + 3; let d = 0, j = src.indexOf(') {', i) + 2; do { if (src[j] === '{') d++; if (src[j] === '}') d--; j++; } while (d); return src.slice(i, j); };
const mk = () => { const save = { q: 'auto' }; const G = eval(`({${pick('adapt')},${pick('pace')}})`); return Object.assign(G, { ad: { b: [], sum: 0, good: 0, wait: 6, up: false }, state: 'ride', R: { scaleK: .86, ti: 1 }, sizes: 0, size() { this.sizes++; }, tier(t) { this.R.ti = t; } }); };
let bad = 0; const T = (n, v, x) => { if (!v) bad++; console.log(v ? 'ok  ' : 'ŹLE ', n, x === undefined ? '' : x); };
const run = (G, sec, ms) => { let t = 0; while (t < sec) { const d = typeof ms === 'function' ? ms(G.R, t) : ms; G.adapt(d / 1000); t += d / 1000; } };
{ const G = mk(); let n = 0; for (let i = 0; i < 1200; i++) if (!G.pace(i * 8.333)) n++; T('120 Hz: rysuje co drugą klatkę', Math.abs(n - 610) < 15, n + '/1200'); }
{ const G = mk(); let n = 0; for (let i = 0; i < 600; i++) if (!G.pace(i * 16.667)) n++; T('60 Hz: rysuje każdą', n === 600); }
{ const G = mk(); let n = 0; for (let i = 0; i < 900; i++) if (!G.pace(i * 11.11)) n++; T('90 Hz: rysuje każdą', n === 900); }
{ const G = mk(); run(G, 60, 16.7); T('równe 60 kl./s: rozdzielczość rośnie do pełnej', G.R.scaleK === 1 && G.R.ti === 1, G.R.scaleK); }
{ const G = mk(); run(G, 25, (R) => 30 * R.scaleK * R.scaleK + 4); T('za wolny układ: schodzi, aż złapie 60', 30 * G.R.scaleK ** 2 + 4 < 18.8 && G.R.ti === 1, G.R.scaleK.toFixed(2)); const k = G.sizes; run(G, 30, (R) => 30 * R.scaleK * R.scaleK + 4); T('i nie przełącza w kółko', G.sizes - k <= 4, G.sizes - k); }
{ const G = mk(); run(G, 30, (R) => (R.ti ? 60 : 22) * (.5 + .5 * R.scaleK)); T('bardzo wolny: spada na niską jakość', G.R.ti === 0, 'poziom ' + G.R.ti + ', skala ' + G.R.scaleK.toFixed(2)); }
{ const G = mk(); run(G, 20, 33.3); T('limit 30 kl./s (oszczędzanie baterii): zostawia ostrość', G.R.scaleK >= .8 && G.R.ti === 1, G.R.scaleK.toFixed(2)); }
{ const G = mk(); let i = 0; run(G, 30, () => (i++ % 40 ? 16.7 : 60)); T('pojedyncze przycięcia nie psują jakości', G.R.scaleK >= .86, G.R.scaleK.toFixed(2)); }
console.log(bad ? 'SĄ BŁĘDY' : 'WSZYSTKO DOBRZE'); process.exit(bad ? 1 : 0);
