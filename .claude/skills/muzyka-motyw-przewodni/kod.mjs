// Motyw: pięć nut. Krótko w dół, wielki skok w górę, westchnienie. Kończy się pytaniem (kwinta); odpowiedź kończy się na tonice. [stopień skali, długość w ćwierćnutach]
export const MOTYW = [[0, .5], [-1, 1.5], [4, 1], [5, 1], [4, 2]];
const dl = (M) => M.reduce((a, [, d]) => a + d, 0);
export const PRZEKSZTALCENIA = {
  pelny: (M) => M, wolny: (M) => M.map(([s, d]) => [s, d * 2]), szybki: (M) => M.map(([s, d]) => [s, d / 2]), poczatek: (M) => M.slice(0, 3), odpowiedz: (M) => [...M.slice(0, -1), [0, M.at(-1)[1]]], wyzej: (M, o = 2) => M.map(([s, d]) => [s + o, d]), odwrocony: (M) => M.map(([s, d]) => [M[0][0] * 2 - s, d]),
  ozdobiony: (M) => M.flatMap(([s, d], i) => i && d >= 1 ? [[s + 1, .25], [s, d - .25]] : [[s, d]]) };
// podobieństwo dwóch melodii niezależne od wysokości i tempa: porównuje kształt w 32 punktach
export function podobienstwo(A, B) { const p = (M) => { const L = dl(M), o = []; let k = 0, t = M[0][1]; for (let i = 0; i < 32; i++) { while (k < M.length - 1 && i / 32 * L >= t) t += M[++k][1]; o.push(M[k][0]); } const m = o.reduce((a, v) => a + v, 0) / 32; return o.map((v) => v - m); }, a = p(A), b = p(B); let r = 0; for (let i = 0; i < 32; i++) r += (a[i] - b[i]) ** 2; return Math.sqrt(r / 32); }
