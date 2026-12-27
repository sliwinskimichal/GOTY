// Odległość: ciszej, ciemniej, później i z większym udziałem pogłosu.
// jasnosc = częstotliwość, przy której suche powietrze zabiera 3 dB (pochłanianie rośnie prawie z kwadratem częstotliwości)
import { SR, filtruj } from '../dzwiek-klocki/kod.mjs';
export const parametry = (m, blisko = 12) => ({ glos: 1 / (1 + Math.max(0, m - blisko) / (blisko * 4)), jasnosc: Math.min(18000, 1000 * Math.pow(545 / Math.max(1, m), .526)), opoznienie: m / 343, poglos: 1 - 1 / (1 + m / 140) });
// wersja do liczenia nagrania; w WebAudio te same liczby idą do GainNode, BiquadFilter i DelayNode
export function oddal(x, m) { const p = parametry(m), d = Math.round(p.opoznienie * SR), y = filtruj(filtruj(x, 'lp', p.jasnosc, .7), 'lp', p.jasnosc * 1.3, .6), o = new Float32Array(x.length + d); for (let i = 0; i < x.length; i++) o[i + d] = y[i] * p.glos; return o; }
