// Jedna sprężyna na prawie każdy żywy ruch: kamerę, przechył, pasek na ekranie, głowę patrzącą w bok. Liczona wprost ze wzoru, więc na telefonie 60 Hz, 120 Hz i przy przycięciu rusza się tak samo.
// Dwie liczby dla człowieka: czas (po ilu sekundach widać 90% drogi) i odbicie (o ile przestrzeli, 0…0,5). Zależność w·czas od tłumienia policzona raz i trzymana w pamięci
const pam = new Map(), { exp, sqrt, cos, sin, log, PI } = Math;
const odp = (z, u) => (z >= .9999 ? 1 - (1 + u) * exp(-u) : 1 - exp(-z * u) * (cos(sqrt(1 - z * z) * u) + z / sqrt(1 - z * z) * sin(sqrt(1 - z * z) * u)));
export function nastaw(czas, odbicie = 0) { const k = czas + '|' + odbicie; let n = pam.get(k); if (n) return n; const l = odbicie > 0 ? log(odbicie) : 0, z = odbicie > 0 ? -l / sqrt(PI * PI + l * l) : 1; let a = 0, b = 4; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (odp(z, m) < .9) a = m; else b = m; } n = { w: b / czas, z }; pam.set(k, n); return n; }
// s = {x, v}. Cel stoi albo skacze: krok(s, cel, n, dt). Cel jedzie (głowa czerwia, kamera): krok(s, cel, n, dt, {jedzie:true}); wtedy liczy się też droga celu w trakcie klatki.
// nadaza 0…1: ile prędkości celu sprężyna zna z góry. 0 – zostaje z tyłu o stały odstęp, 1 – dogania bez opóźnienia
export function krok(s, cel, n, dt, { jedzie = false, nadaza = 0 } = {}) { if (dt <= 0) return s.x; const { w, z } = n, c0 = jedzie && s.c !== undefined ? s.c : cel, u = (cel - c0) / dt, e = -2 * z * (1 - nadaza) * u / w, d = s.x - c0 - e, q = s.v - u, g = exp(-z * w * dt); let D, Q;
  if (z >= .9999) { const j = q + w * d; D = (d + j * dt) * g; Q = (q - j * w * dt) * g; } else { const r = w * sqrt(1 - z * z), C = cos(r * dt), S = sin(r * dt); D = g * (d * C + (q + z * w * d) / r * S); Q = g * (q * C - (w * w * d + z * w * q) / r * S); }
  s.x = cel + e + D; s.v = u + Q; s.c = cel; return s.x; }
// to samo dla wektora i dla kąta (najkrótszą drogą)
export const krokW = (s, cel, n, dt, o) => cel.map((c, i) => krok(s[i] || (s[i] = { x: c, v: 0 }), c, n, dt, o));
const zawin = (a) => a - 2 * PI * Math.round(a / (2 * PI));
export function krokKata(s, cel, n, dt, o) { const c = s.x + zawin(cel - s.x), b = s.c === undefined ? c : c + zawin(s.c - c); s.c = b; return krok(s, c, n, dt, o); }
// najprostszy dociąg bez rozpędu, gdy start bez łagodnego początku nie przeszkadza; polowa – po ilu sekundach zostaje połowa odstępu
export function dociag(s, cel, polowa, dt) { const k = .6931 / polowa, u = s.c === undefined || dt <= 0 ? 0 : (cel - s.c) / dt, c0 = s.c === undefined ? cel : s.c, e = -u / k; s.x = cel + e + (s.x - c0 - e) * exp(-k * dt); s.c = cel; return s.x; }
