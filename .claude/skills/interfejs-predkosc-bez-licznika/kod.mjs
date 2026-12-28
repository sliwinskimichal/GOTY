// Prędkość widać w świecie, gdy pod nogami przesuwa się wzór NIEREGULARNY. Równe zmarszczki przy 60 m/s kłamią: przeskakują o metr na klatkę i oko łączy ze sobą sąsiednie.
// rozmiar wzoru w metrach = droga w 1/60 s. v – najczęstsza prędkość poziomu, STAŁA: rozmiar zmieniany w trakcie jazdy pływałby po ziemi
export const rozmiar = (v) => v / 60;
// GLSL: p – miejsce na ziemi w metrach, k – rozmiar. Zwraca mnożnik jasności .68…1: miękkie ciemniejsze łachy i rozrzucone kamyki. Wymaga szum() i fbm() z klocków wzorów
export const GLSL = 'float ruch(vec2 p, float k){ vec2 u = mat2(.8, -.6, .6, .8) * p / (k * 1.4) + .9 * vec2(szum(p / (k * 4.)), szum(p / (k * 4.) + 40.)); return (1. - .13 * smoothstep(-.05, .35, fbm(u, 4) + .25 * szum(p / (k * 9.)))) * (1. - .22 * smoothstep(.62, .7, szum(p / (k * .55) + 70.))); }';
// ile zostawić ze wzoru regularnego o okresie s metrów (zmarszczki, płyty, deski), gdy v rośnie: 1 – cały, 0 – nic
export const regularne = (v, s, kl = 60) => { const t = Math.max(0, Math.min(1, (v / kl / s - .25) / .25)); return 1 - t * t * (3 - 2 * t); };
