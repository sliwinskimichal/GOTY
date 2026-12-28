// Łączenie gęstej siatki z rzadszą bez dziur i bez przeskoków: co drugi wierzchołek gęstej zsuwa się na sąsiada, zanim zacznie się rzadsza.
// q: numer wierzchołka w kawałku (kolumna, wiersz; parzyste zostają), k: 0 pełna gęstość, 1 dokładnie siatka dwa razy rzadsza
export const GLSL = `
vec2 zsun(vec2 q,float k){return q-fract(q*.5)*2.*k;}
float przejscie(float d,float od,float koniec){return clamp((d-od)/(koniec-od),0.,1.);} // d: odległość od KAMERY, nigdy od brzegu kawałka; koniec: najbliższe miejsce, w którym może się zacząć rzadsza siatka, minus jedno oczko
`;
export const zsun = (q, k) => q - (((q % 2) + 2) % 2) * k;
export const przejscie = (d, od, koniec) => Math.max(0, Math.min(1, (d - od) / (koniec - od)));
// Kwadraty dzielone według odległości: kawałek o boku a jest używany do odległości RG·a. Sąsiad dwa razy większy nie może zacząć przejścia, dopóki dotyka mniejszego, więc przejście wolno zacząć najwcześniej przy tej części zasięgu
export const najwczesniej = (RG) => Math.min(.95, (RG + 2 * Math.SQRT2) / (2 * RG));
// Fartuch dla kawałków, których wierzchołków nie da się przesuwać (gotowy model, cudzy teren): zakładka w dół na brzegu. n × m wierzchołków w kawałku, zwraca kolejne numery wierzchołków na obwodzie; każdy powtórz niżej i połącz paskiem
export function obwod(n, m) { const o = []; for (let k = 0; k < n; k++) o.push(k); for (let j = 1; j < m; j++) o.push(j * n + n - 1); for (let k = n - 2; k >= 0; k--) o.push((m - 1) * n + k); for (let j = m - 2; j >= 0; j--) o.push(j * n); return o; }
