// Cała gra na tej samej głośności: pomiar, wzmocnienie, ogranicznik i jedna poprawka po ograniczniku.
import { lufs } from '../dzwiek-pomiar-telefonu/kod.mjs';
import { ogranicz } from '../dzwiek-limiter-z-wyprzedzeniem/kod.mjs';
export const CEL = { telefon: -17, telewizor: -24, szczyt: .84 }; // szczyt −1,5 dB: zostaje miejsce na kodowanie stratne
export function wyrownaj(L, R, cel = CEL.telefon, szczyt = CEL.szczyt) { let g = Math.pow(10, (cel - lufs(L, R)) / 20), A, B; for (let k = 0; k < 3; k++) { A = L.map((v) => v * g); B = R.map((v) => v * g); ogranicz(A, B, szczyt); const e = cel - lufs(A, B); if (Math.abs(e) < .15) break; g *= Math.pow(10, e / 20); } return { L: A, R: B, wzmocnienie: 20 * Math.log10(g) }; }
