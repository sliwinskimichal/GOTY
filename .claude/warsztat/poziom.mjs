// Prawdziwy układ poziomu gry, tylko do odczytu: co stoi przy trasie, gdzie i jak wielkie. Próby zachowań, kamery i kompozycji biorą stąd obiekty zamiast wymyślonych.
const JS = new URL('../../sandworm/src/js/', import.meta.url), wez = (n) => import(new URL(n + '.js', JS).href);
let P = null;
// → {trasa(s) → x środka doliny, rzeczy: [{s, u, x, r, h, k, hit}] rosnąco wzdłuż trasy, bursztyn: [{s, u, x}]}. x – metry w poprzek świata, s – wzdłuż
export async function poziom() { if (P) return P; const [{ buildTerrain, finish }, { Course }, { makeLevel }] = await Promise.all(['terrain', 'course', 'level'].map(wez)), T = finish(buildTerrain()), L = makeLevel(), C = new Course(T.h, L.flats), z = (e) => ({ s: e.s, u: e.u, x: C.center(e.s) + e.u, r: e.r || 0, h: e.h || 0, k: e.k, hit: !!e.hit }); P = { trasa: (s) => C.center(s), wysokosc: (x, s) => C.height(x, s), rzeczy: L.solids.map(z), bursztyn: L.amber.map(z) }; return P; }
