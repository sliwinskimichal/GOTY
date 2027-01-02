// Przegląd efektu z paska klatek: siedem cech gotowego efektu zamienionych na liczby. Nie ocenia urody, tylko wytyka to, co da się zmierzyć, i mówi, co poprawić.
// przeglad({ klatka: async (T) => RGBA (Uint8, wiersze od góry, pola w i h), pusta: RGBA bez efektu, srodek: [x, y] miejsce zdarzenia w px, promien: promień zdarzenia w px, drugie: { klatka, pusta } to samo ze słońcem z innej strony })
//   → { wady: [{ klucz, cecha, co, rada }], liczby }
export const CHWILE = [0, 1, 2, 3, 4, 5, 6, 8, 10, 13, 17, 21, 22, 23, 24, 30, 37, 45, 52, 53, 54, 55, 64, 74, 86, 100, 120, 140, 160, 180].map((k) => k / 60);
export const WADY = {
  rozsypane: [1, 'nie ma jednego kształtu, są rozsypane kawałki', 'Dodaj warstwę, która łączy ziarna w jedną bryłę. Dopiero na niej kładź drobiazgi.'],
  blade: [1, 'ledwo odcina się od tła', 'Podłóż ciemniejszy albo gęstszy spód. Nie dodawaj światła.'],
  'za małe': [2, 'dużo mniejsze niż zdarzenie', 'Wielkość warstw policz z promienia tego, co uderza.'],
  'za wielkie': [2, 'dużo większe niż zdarzenie', 'Wielkość warstw policz z promienia tego, co uderza.'],
  'nic nie zostaje': [3, 'po trzech sekundach nie ma śladu', 'Dodaj warstwę, która żyje najdłużej: kurz przy ziemi albo ślad.'],
  'nie dotyka ziemi': [3, 'wisi nad ziemią', 'Sprawdź punkt startu i styk z gruntem.'],
  narasta: [4, 'pojawia się powoli, zamiast uderzyć', 'Pierwsze klatki mają być prawie pełne. Łagodne wejście usuń.'],
  'nie widzi słońca': [5, 'wygląda tak samo przy słońcu z drugiej strony', 'Kurz, piasek i odłamki ma oświetlać scena, a nie stała barwa.'],
  wypalone: [5, 'biała plama bez rysunku', 'Skróć jasną warstwę do kilku klatek i ogranicz jej barwę do tego, co świeci słońce.'],
  symetryczne: [6, 'lewa strona jest odbiciem prawej', 'Rozrzuć kierunki, długości i wielkości. Kierunek ruchu ma być widać.'],
  miga: [7, 'jasność skacze z klatki na klatkę', 'Szukaj kresek węższych niż piksel, losowania w każdej klatce i dwóch warstw na tej samej głębi.'],
  ucięte: [7, 'znika w jednej chwili', 'Rozrzuć czas życia i gaś przez ubywanie, a nie przez koniec czasu.'],
};
const jas = (k) => { const o = new Float32Array(k.length >> 2); for (let i = 0; i < o.length; i++) o[i] = (k[i * 4] * .2126 + k[i * 4 + 1] * .7152 + k[i * 4 + 2] * .0722) / 255; return o; };
const rozmyj = (d, w, h, r) => { let a = d; for (const [n, m, sx, sy] of [[w, h, 1, w], [h, w, w, 1]]) { const o = new Float32Array(a.length); for (let j = 0; j < m; j++) { let s = 0, c = 0; for (let i = 0; i < Math.min(r, n); i++) { s += a[j * sy + i * sx]; c++; } for (let i = 0; i < n; i++) { if (i + r < n) { s += a[j * sy + (i + r) * sx]; c++; } if (i - r - 1 >= 0) { s -= a[j * sy + (i - r - 1) * sx]; c--; } o[j * sy + i * sx] = s / c; } } a = o; } return a; };
const bok = (d, w, h, os) => { const n = os ? h : w, s = new Float64Array(n); let t = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.max(0, Math.abs(d[y * w + x]) - .03); s[os ? y : x] += v; t += v; } const q = (p) => { let c = 0; for (let i = 0; i < n; i++) { c += s[i]; if (c >= p * t) return i; } return n - 1; }; return t > 0 ? [q(.04), q(.5), q(.96)] : [0, 0, 0]; };
// udział największej zwartej plamy w całej zmianie obrazu
const glowny = (d, w, h, pr = .035) => { const b = rozmyj(d, w, h, Math.max(1, w / 130 | 0)), k = new Uint8Array(w * h), st = []; let naj = 0, suma = 0; for (let i = 0; i < k.length; i++) { const v = Math.abs(d[i]); if (v > pr * .85) suma += v; } for (let i = 0; i < k.length; i++) { if (k[i] || Math.abs(b[i]) < pr) continue; let s = 0; st.push(i); k[i] = 1; while (st.length) { const j = st.pop(), x = j % w, v = Math.abs(d[j]); if (v > pr * .85) s += v; for (const [c, q] of [[x > 0, j - 1], [x < w - 1, j + 1], [j >= w, j - w], [j < k.length - w, j + w]]) if (c && !k[q] && Math.abs(b[q]) >= pr) { k[q] = 1; st.push(q); } } naj = Math.max(naj, s); } return suma ? naj / suma : 0; };
// o ile różni się obrys lewej i prawej strony (0: lustrzane odbicie), licząc w częściach wysokości; obrys z obu słońc naraz, bo światło z boku samo robi asymetrię
const obrys = (ds, w, h, pr) => { const b = ds.map((d) => rozmyj(d, w, h, 1)), o = new Int32Array(w).fill(h); for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (b.some((d) => Math.abs(d[y * w + x]) > pr)) { o[x] = y; break; } return o; };
const lustro = (ds, w, h, [cx, cy], pr) => { const o = obrys(ds, w, h, pr), r = Math.min(cx, w - 1 - cx) | 0; let s = 0, n = 0, m = 1; for (let i = 1; i <= r; i++) { const a = Math.max(0, cy - o[cx - i]), b = Math.max(0, cy - o[cx + i]); if (!a && !b) continue; s += Math.abs(a - b); n++; m = Math.max(m, a, b); } return n > 6 ? s / n / m : 1; };
export async function przeglad({ klatka, pusta, srodek, promien, drugie = null, tylko = null }) {
  const w = pusta.w, h = pusta.h, j0 = jas(pusta), N = w * h, M = [], D = [], biel0 = (k, i) => k[i * 4] > 246 && k[i * 4 + 1] > 240 && k[i * 4 + 2] > 225;
  for (const T of tylko || CHWILE) { const k = await klatka(T), j = jas(k), d = new Float32Array(N), hi = new Uint32Array(256); let E = 0, P = 0, B = 0; for (let i = 0; i < N; i++) { const v = j[i] - j0[i], a = Math.abs(v); d[i] = v; E += a; if (a > .04) P++; hi[Math.min(255, a * 255 | 0)]++; if (biel0(k, i) && !biel0(pusta, i)) B++; } let c = 0, s = 0, q = 255; const ile = N * .004; while (q > 0 && c < ile) { s += hi[q] * q / 255; c += hi[q--]; } M.push({ T, E: E / N, P: P / N, B: B / N, K: s / Math.max(1, c) }); D.push(d); }
  const naj = (f) => M.reduce((a, c, i) => (f(c) > f(M[a]) ? i : a), 0), iE = naj((m) => (m.T <= 1 ? m.E : 0)), Em = M[iE].E, Km = Math.max(...M.map((m) => m.K)), x = bok(D[iE], w, h, 0), y = bok(D[iE], w, h, 1), L = {}, wady = new Set();
  const pr = Math.max(.012, Math.min(.035, .2 * Km)), gr = Math.min(1.9, .9 * w / (2 * promien)), c0 = srodek.map(Math.round); L.ksztalt = glowny(D[iE], w, h, pr); L.pole = M[iE].P; L.kontrast = Km; L.szerokosc = (x[2] - x[0]) / (2 * promien); L.dol = (srodek[1] - y[2]) / promien;
  if (L.ksztalt < .55) wady.add('rozsypane'); if (Km < .10 || L.pole < .0025) wady.add('blade'); if (L.szerokosc < .8) wady.add('za małe'); if (L.szerokosc > gr) wady.add('za wielkie'); if (L.dol > .25) wady.add('nie dotyka ziemi');
  // trzy chwile, także w świetle z drugiej strony
  const q0 = drugie && jas(drugie.pusta), ch = [...new Set([M.findIndex((m) => m.T >= .09), Math.min(iE, M.findIndex((q) => q.T >= .28)), iE].filter((i) => i >= 0))], D2 = new Map(); if (drugie) for (const i of ch) D2.set(i, jas(await drugie.klatka(M[i].T)).map((v, j) => v - q0[j]));
  L.lustro = ch.reduce((a, i) => a + lustro([D[i], ...(D2.has(i) ? [D2.get(i)] : [])], w, h, c0, pr), 0) / ch.length; if (L.lustro < .135) wady.add('symetryczne');
  L.biel = Math.max(...M.map((m) => m.B / Math.max(m.P, .002))); L.bielDlugo = M.filter((m) => m.B > .25 * m.P && m.P > .002).length; if (L.biel > .3 && (L.bielDlugo > 5 || tylko)) wady.add('wypalone');
  if (!tylko) {
    L.zostaje = M.at(-1).E / Em; if (L.zostaje < .05) wady.add('nic nie zostaje');
    L.wejscie = M.find((m) => m.K >= .8 * Math.max(...M.filter((q) => q.T <= 1).map((q) => q.K))).T; if (L.wejscie > .12) wady.add('narasta');
    let mi = 0, uc = 0; for (let i = 1; i < M.length - 1; i++) { const a = M[i - 1], b = M[i], c = M[i + 1]; if (b.T > .3 && Math.abs(c.T - b.T - 1 / 60) < .002 && Math.abs(b.T - a.T - 1 / 60) < .002 && b.E > .1 * Em) mi = Math.max(mi, Math.abs(a.E - 2 * b.E + c.E) / b.E); if (b.T >= .2) uc = Math.max(uc, (b.E - c.E) / Em / ((c.T - b.T) * 60)); } L.miganie = mi; L.ubytek = uc; if (mi > .12) wady.add('miga'); else if (uc > .045) wady.add('ucięte');
    if (drugie) { let s = 0, m = 0; for (const i of ch.slice(1)) { const a = rozmyj(D[i], w, h, 1), b = rozmyj(D2.get(i), w, h, 1); for (let j = 0; j < N; j++) if (Math.abs(a[j]) > .05 && Math.abs(j0[j] - q0[j]) < .03) { s += Math.abs(a[j] - b[j]); m += Math.abs(a[j]); } } L.slonce = m ? s / m : 0; if (L.slonce < .15) wady.add('nie widzi słońca'); }
  }
  return { wady: [...wady].map((k) => ({ klucz: k, cecha: WADY[k][0], co: WADY[k][1], rada: WADY[k][2] })), liczby: L, pasek: M };
}
