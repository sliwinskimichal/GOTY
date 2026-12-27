// Rytmy bębna obręczowego: „dum” ze środka, „tek” z obręczy, „ka” – ciche uderzenia między nimi. Siatka szesnastek, 0–15 w takcie 4/4.
export const RYTMY = {
  ajub: { dum: [0, 6, 8, 14], tek: [4, 12], ka: [3, 7, 11, 15], opis: 'trans, jazda; dwa razy w takcie' },
  maksum: { dum: [0, 8], tek: [2, 6, 12], ka: [3, 5, 10, 14, 15], opis: 'droga, zwykła rozmowa' },
  saidi: { dum: [0, 6, 8], tek: [2, 12], ka: [4, 5, 10, 14], opis: 'siła, podniesienie głowy' },
  serce: { dum: [0, 3], tek: [], ka: [], opis: 'przed wynurzeniem' } };
const S = { dum: [1, .92], tek: [.72, .62], ka: [.2, .14] };
// zwraca uderzenia {t (w szesnastkach), co, sila, poz}; co czwarty takt drobna przemiana, co ósmy przejście
export function rytm(nazwa, takty, los) { const R = RYTMY[nazwa], W = []; for (let k = 0; k < takty; k++) { const zm = k % 4 === 3, wyp = k % 8 === 7; for (const co of ['dum', 'tek', 'ka']) for (const [i, q] of R[co].entries()) { if (wyp && q >= 12) continue; if (co === 'ka' && los() < .12) continue; const s = S[co][i % 2] * (q === 0 ? 1.08 : 1) * (.93 + .14 * los()); W.push({ t: k * 16 + q, co, sila: s, poz: co === 'dum' ? .22 : .86 }); } if (zm && !wyp) W.push({ t: k * 16 + 13, co: 'tek', sila: .42, poz: .86 }); if (wyp) for (let q = 12; q < 16; q++) W.push({ t: k * 16 + q, co: q % 2 ? 'ka' : 'tek', sila: .3 + .16 * (q - 12), poz: .8 - .12 * (q - 12) }); } return W.sort((a, b) => a.t - b.t); }
