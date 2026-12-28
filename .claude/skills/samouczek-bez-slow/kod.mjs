// Lekcja bez słów, zapisana jak nuta: u góry świat, pod nim palec. Pasek pod torem zaczyna się tam, gdzie trzeba nacisnąć, i kończy tam, gdzie trzeba puścić. Głowa czerwia i palec biegną w prawdziwym tempie gry, więc gracz przejmuje rytm, zamiast czytać.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
import { ikona } from '../interfejs-ikony-z-sylwetki/kod.mjs';
export const W = 264, H = 92, SEK = 62, OD = -2.7, KROK = .1; // px, px na sekundę, pierwsza chwila toru względem przeszkody i odstęp próbek w sekundach
const N = 43, X0 = 168, ZIEMIA = 40, M = 2.4, x = (t) => X0 + t * SEK, PIASEK = '#c98f4a', SKALA = '#a57e5c', gladko = (v) => v * v * (3 - 2 * v);
// wysokość głowy w decymetrach nad jej zwykłym położeniem, zapisana z fizyki gry przy 60 m/s
const TOR = { plyta: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -4, -15, -29, -39, -46, -50, -52, -53, -53, -53, -53, -53, -53, -53, -53, -53, -53, -53, -28, -5, 16, 35, 51, 66, 80, 94, 110, 125, 139], prog: [0, 0, 0, 0, 0, -7, -20, -33, -42, -48, -51, -52, -53, -53, -53, -53, -53, -49, -24, -1, 20, 39, 55, 70, 82, 93, 102, 108, 113, 115, 114, 112, 106, 99, 90, 78, 65, 50, 35, 23, 11, 0, 0] };
const bok = Array.from({ length: N }, (_, i) => Math.sin(Math.PI * i / (N - 1)) ** 2), fala = Array.from({ length: N }, (_, i) => Math.sin(2 * Math.PI * i / (N - 1)) * gladko(Math.min(1, 4 * Math.min(i, N - 1 - i) / (N - 1))));
// od, do: kiedy trzymać przycisk, w sekundach względem przeszkody (minus = przed nią). skret: odchylenie w bok −1…1 dla lekcji, w których pracuje sam palec
export const LEKCJE = {
  ster: { skret: fala, rzecz: 'bursztyn' }, taranuj: { skret: bok.map(() => 0), rzecz: 'wieza' }, omin: { skret: bok, rzecz: 'bazalt' }, krag: { skret: bok.map((v) => -v), rzecz: 'krag' },
  nurkuj: { przycisk: 'nurkuj', od: -1.35, do: .4, rzecz: 'plyta' }, skocz: { przycisk: 'nurkuj', od: -2.2, do: -1.0, rzecz: 'prog' }, ostroga: { przycisk: 'ostroga', od: -1.7, do: 1.1, rzecz: 'ped' },
};
const RZECZ = {
  // z boku, w tej samej skali co głowa czerwia: widać, że nad piaskiem się nie zmieści
  plyta: `<path d="M${X0 - 36} ${ZIEMIA - 26}h72v14h-72zM${X0 - 32} ${ZIEMIA - 12}h9v12h-9zM${X0 + 23} ${ZIEMIA - 12}h9v12h-9z" fill="${SKALA}"/>`,
  prog: `<path d="M${X0 - 24} ${ZIEMIA}v-9l6-3 6 3 7-5 7 4 8-5 6 5 8-2v12z" fill="${SKALA}"/>`,
  ped: [0, 1, 2].map((i) => `<path d="M${96 + i * 44} 17l11 9-11 9" fill="none" stroke="${BARWY.wez}" stroke-width="5"/>`).join(''),
  // z góry, przód jest u góry, tak jak na ekranie gry
  bursztyn: [[132 + 38, 42], [132, 29], [132 - 38, 17]].map(([a, b]) => `<path d="M${a} ${b - 9}l5 9-5 9-5-9z" fill="${BARWY.wez}"/>`).join(''),
  wieza: `<path d="M121 27V4l6-3 5 3 6-3 5 4v22zM150 6l7 2-3 6zM155 19l8 1-5 6zM112 12l-8 1 5 6z" fill="${SKALA}"/>`,
  bazalt: `<path d="M112 42V20l6-3 6 3V9l8-3 8 3v9l6-2 6 3v23z" fill="#0d0908" stroke="${SKALA}" stroke-width="2.5"/>`,
  krag: `<ellipse cx="132" cy="33" rx="25" ry="10" fill="none" stroke="${BARWY.uciekaj}" stroke-width="4.5"/><path d="M137 1l-12 18h8l-5 16 16-21h-8l6-13z" fill="${BARWY.uciekaj}"/>`,
};
// punkty toru: [x głowy, y głowy, x palca, czy palec naciska]
export function punkty(nazwa) {
  const L = LEKCJE[nazwa]; if (L.przycisk) return Array.from({ length: N }, (_, i) => { const t = OD + i * KROK; return [x(t), ZIEMIA - 2.2 - (TOR[L.rzecz]?.[i] || 0) / 10 * M, x(t), t >= L.od - 1e-6 && t <= L.do + 1e-6]; });
  const s = L.skret, d = s.map((_, i) => s[Math.min(N - 1, i + 1)] - s[Math.max(0, i - 1)]), m = Math.max(1e-6, ...d.map(Math.abs)); return s.map((v, i) => [132 + v * 44, 56 - i / (N - 1) * 52, 132 + d[i] / m * 36, true]);
}
let nr = 0; const f1 = (v) => +v.toFixed(1);
// nazwa z LEKCJE; faza: 0…1 nieruchoma klatka (przy „mniej ruchu” podaj .6), null = ruch w pętli w prawdziwym tempie; podpis: słowo dla czytników ekranu
export function lekcja(nazwa, { faza = null, podpis = '', skala = 1, pusta = false } = {}) {
  const L = LEKCJE[nazwa], id = 'lek' + nr++, P = punkty(nazwa), T = f1((N - 1) * KROK), j = Math.round((faza ?? 0) * (N - 1)), kr = (k) => `M${P.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L')}`;
  const ruch = (f) => (faza === null ? `<animateTransform attributeName="transform" type="translate" dur="${T}s" repeatCount="indefinite" values="${P.map(f).join(';')}"/>` : ''), gdzie = (f) => ` transform="translate(${f(P[j])})"`, glowa = (p) => `${f1(p[0])},${f1(p[1])}`, palec = (p) => `${f1(p[2])},78`;
  const swiat = L.przycisk ? `<path d="M0 ${ZIEMIA}H${W}V60H0z" fill="${PIASEK}" fill-opacity=".34"/><path d="M0 ${ZIEMIA}H${W}" stroke="${PIASEK}" stroke-width="2"/>${L.przycisk === 'nurkuj' ? `<path d="M${f1(x(L.od) + 8)} 54H${f1(x(L.do) - 4)}" stroke="${BARWY.wez}" stroke-width="4" stroke-linecap="round"/>` : ''}` : `<rect width="${W}" height="60" fill="${PIASEK}" fill-opacity=".34"/>`;
  const dol = L.przycisk ? `<path d="M${f1(x(L.od))} 58V72M${f1(x(L.do))} 58V72" stroke="${BARWY.wiedz}" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 3"/><rect x="${f1(x(L.od))}" y="70" width="${f1((L.do - L.od) * SEK)}" height="16" rx="8" fill="${BARWY.wiedz}"/><svg x="${f1(x(L.od) - 29)}" y="64" width="28" height="28">${ikona(L.przycisk, 28, { plytka: 1 })}</svg>` : `<rect x="84" y="73" width="96" height="10" rx="5" fill="${BARWY.wiedz}" fill-opacity=".28"/>${nazwa === 'taranuj' ? '' : `<path d="M73 70l-8 8 8 8M191 70l8 8-8 8" fill="none" stroke="${BARWY.wiedz}" stroke-width="4"/>`}`;
  // palec: pełny, gdy naciska, pusty krążek, gdy wisi nad ekranem
  const naj = faza === null ? `<animate attributeName="r" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="${P.map((p) => (p[3] ? 6.5 : 4)).join(';')}"/>` : '', wyp = L.przycisk ? BARWY.ty : BARWY.wiedz;
  return `<svg width="${W * skala}" height="${H * skala}" viewBox="0 0 ${W} ${H}" ${podpis ? `role="img" aria-label="${podpis}"` : 'aria-hidden="true"'}><defs><clipPath id="${id}"><rect width="${W}" height="${H}" rx="12"/></clipPath></defs><g clip-path="url(#${id})"><rect width="${W}" height="${H}" fill="${BARWY.tlo}" fill-opacity=".86"/>${swiat}${pusta ? '' : RZECZ[L.rzecz]}<path d="${kr()}" fill="none" stroke="${BARWY.wiedz}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="7 6"/><g${gdzie(glowa)}>${ruch(glowa)}<circle r="${L.przycisk ? 11 : 9}" fill="#3a241b" stroke="${BARWY.wiedz}" stroke-width="3"/><circle cy="${L.przycisk ? -11 : 0}" r="4" fill="${BARWY.ty}"/></g>${dol}<g${gdzie(palec)}>${ruch(palec)}<circle r="${P[j][3] ? (L.przycisk ? 6.5 : 9) : 4}" fill="${wyp}">${L.przycisk ? naj : ''}</circle></g></g></svg>`;
}
// ile metrów przed przeszkodą pokazać lekcję, żeby zdążyć obejrzeć jeden przebieg i wykonać ruch; v w m/s, odruch w sekundach
export const kiedyPokazac = (nazwa, v = 60, odruch = .55) => (Math.max(-OD, (N - 1) * KROK - 1.5) + odruch + Math.max(0, -(LEKCJE[nazwa].od || 0))) * v;
