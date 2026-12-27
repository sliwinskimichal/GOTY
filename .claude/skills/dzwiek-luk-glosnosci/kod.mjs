// Krzywa głośności całej gry: ile decybeli poniżej szczytu wolno grać w danym miejscu. Szczyt ma być jeden na akt.
// punkty: [położenie 0..1, dB względem szczytu]; między nimi gładkie przejście
export const LUK = [[0, -20], [.05, -20], [.09, -4], [.20, -9], [.30, -14], [.38, -3], [.46, -16], [.55, -8], [.66, -12], [.74, -2], [.80, -7], [.90, 0], [.925, -26], [.96, -18], [1, -10]];
export const poziom = (u, P = LUK) => { let i = 0; while (i < P.length - 2 && u >= P[i + 1][0]) i++; const [a, x] = P[i], [b, y] = P[i + 1]; let t = Math.min(1, Math.max(0, (u - a) / (b - a))); t = t * t * (3 - 2 * t); return x + (y - x) * t; };
// warstwy wchodzą po kolei: [od ilu dB poniżej szczytu słychać, pełna siła]
export const WARSTWY = { otoczenie: [-60, -30], dron: [-22, -14], perkusja: [-13, -6], melodia: [-10, -4], chor: [-5, -1] };
export const warstwa = (n, db) => { const [a, b] = WARSTWY[n]; const t = Math.min(1, Math.max(0, (db - a) / (b - a))); return t * t * (3 - 2 * t); };
