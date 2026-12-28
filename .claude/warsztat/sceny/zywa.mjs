// Prawdziwa gra w laboratorium: gotowy plik HTML z podmianą kawałków shadera albo poziomu wyłącznie w pamięci przeglądarki. Do prób „jak to wyjdzie w grze” bez zmiany kodu gry.
// const g = await zywa({ podmiany: [['stary tekst', 'nowy tekst']] }); await g.jedz(1200); await g.zrob((G, a) => { … }, arg); const d = await g.kadr([x, y, w, h]);
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lab } from '../lab.mjs';
const GRA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../..', 'sandworm', 'dist', 'index.html');
const LOS = () => { let z = 7; Math.random = () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// podmiany: każdy stary tekst musi wystąpić dokładnie raz. poziom: jakość 0 niska, 1 średnia, 2 wysoka
export async function zywa({ podmiany = [], w = 412, h = 915, dpr = 1, poziom = 1 } = {}) {
  let html = fs.readFileSync(GRA, 'utf8'); for (const [a, b] of podmiany) { const n = html.split(a).length - 1; if (n !== 1) throw new Error(`w grze jest ${n} razy: ${a.slice(0, 80)}`); html = html.replace(a, () => b); }
  const p = await lab.strona(w, h, { dpr, tel: true }); await p.addInitScript(LOS); await p.route('**/*', (r) => (r.request().url().endsWith('/gra.html') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort()));
  await p.goto('http://gra.test/gra.html#dev'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 }).catch((e) => { throw new Error('gra nie wstała: ' + (p.bledy.filter((b) => !/ERR_FAILED/.test(b))[0] || e).slice(0, 900)); });
  await p.evaluate((q) => { const R = pb.R; R.scaleK = 1; R.setTier(q); R.W = 0; pb.size(); document.getElementById('g').style.setProperty('--x', '0'); pb.klatka = pb.frame.bind(pb); pb.frame = () => {}; }, poziom);
  const g = {
    p, w, h,
    // przejazd bota bez rysowania aż do metra s
    jedz: (s, bot = {}) => p.evaluate(([s, o]) => { const G = pb, f = G.klatka; G.frame = f; G.save.learned = true; if (G.state === 'title') { G.begin(); G.bot = new G.Bot(G.m, o); } G.noDraw = true; let n = 0; while (G.m.s < s && n++ < 30000) f(1 / 60); G.noDraw = false; G.frame = () => {}; return Math.round(G.m.s); }, [s, bot]),
    // dowolna funkcja (G, arg) w stronie, na przykład zmiana bursztynu w G.m.L.amber
    zrob: (f, a) => p.evaluate(`((G,a)=>(${f})(G,a))(pb,${JSON.stringify(a ?? null)})`),
    // rysuje bieżącą chwilę (bez ruchu) i zwraca piksele RGBA 0…255 wycinka w px CSS, wiersze od góry; ile: klatek na ustalenie poświaty i ekspozycji
    async kadr([x, y, kw, kh] = [0, 0, w, h], ile = 2) { const s = await p.evaluate(([x, y, kw, kh, ile]) => { const G = pb, f = G.klatka; G.R.first = true; for (let i = 0; i < ile; i++) f(1e-5); const a = G.R.gl.canvas, c = document.createElement('canvas'); c.width = kw; c.height = kh; const q = c.getContext('2d'), k = a.width / G.w; q.imageSmoothingQuality = 'high'; q.drawImage(a, x * k, y * k, kw * k, kh * k, 0, 0, kw, kh); const d = q.getImageData(0, 0, kw, kh).data; let t = ''; for (let i = 0; i < d.length; i += 32768) t += String.fromCharCode.apply(null, d.subarray(i, i + 32768)); return btoa(t); }, [x, y, kw, kh, ile]); return { dane: new Uint8Array(Buffer.from(s, 'base64')), w: kw, h: kh }; },
    // to samo do pliku PNG w pełnej ostrości
    async plik(sciezka, ile = 2) { const s = await p.evaluate((ile) => { const G = pb, f = G.klatka; G.R.first = true; for (let i = 0; i < ile; i++) f(1e-5); return G.R.gl.canvas.toDataURL('image/png').slice(22); }, ile); fs.writeFileSync(sciezka, Buffer.from(s, 'base64')); return sciezka; },
    zamknij: () => p.context().close(),
  };
  return g;
}
// piksele z kadr() → tablica 0…1 dla modelu oka (warstwy z oko.mjs)
export const naUlamki = (d) => { const o = Float32Array.from(d.dane, (v) => v / 255); o.w = d.w; o.h = d.h; return o; };
// Moduł ES razem ze wszystkim, co importuje, jako jedno wyrażenie JS. Do wstrzyknięcia przepisów w grę: const Z = ${await paczka('/…/swiat.mjs')};
export async function paczka(plik) {
  const byly = new Map(), o = [], dodaj = async (f) => { if (byly.has(f)) return byly.get(f); const id = 'm' + byly.size; byly.set(f, id); let c = fs.readFileSync(f, 'utf8'); const W = /^import\s+(?:\*\s+as\s+(\w+)|(\{[^}]*\}))\s+from\s+'(\.[^']+)';/gm, N = {};
    for (const m of c.matchAll(W)) N[m[3]] = await dodaj(path.resolve(path.dirname(f), m[3])); const ex = Object.keys(await import(f));
    c = c.replace(W, (_, g, n, z) => (g ? `const ${g} = Z.${N[z]};` : `const ${n.replace(/(\w+)\s+as\s+(\w+)/g, '$1: $2')} = Z.${N[z]};`)).replace(/^export\s+(?=const|let|function|class|async)/gm, '').replace(/^export\s*\{[\w\s,$]*\};?\s*$/gm, ''); if (/^(import|export)\s/m.test(c)) throw new Error('nie umiem spakować: ' + f); o.push(`Z.${id} = (() => {\n${c}\nreturn { ${ex.join(', ')} };\n})();`); return id; };
  const id = await dodaj(path.resolve(plik)); return `(() => { const Z = {};\n${o.join('\n')}\nreturn Z.${id}; })()`.replace(/<\/script/g, '<\\/script');
}
