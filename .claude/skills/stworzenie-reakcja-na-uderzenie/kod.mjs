// Cios idzie przez ciało: łuski stają dęba pierścieniem od miejsca trafienia, a oś ciała odskakuje w przeciwną stronę i wraca jak tłumiona sprężyna.
import { uniesienie } from '../stworzenie-falowanie-lusek/kod.mjs';
export const cios = (t0, d, a, sila = 1) => ({ typ: 'cios', t0, d, a, sila });
// a – kąt trafienia: 0 to grzbiet, rośnie ku lewemu bokowi (patrząc ku głowie). Przesunięcie osi ciała [ku lewej, w górę] w metrach, zawsze od miejsca trafienia. d – metry od głowy. Pod jeźdźcem (15 m) zostaje jedna trzecia, żeby go nie zrzuciło z kadru
export function odskok(d, t, z, { jezdziec = 15 } = {}) { const q = t - z.t0 - Math.abs(d - z.d) / 120; if (q <= 0) return [0, 0]; const g = Math.exp(-(((d - z.d) / 10) ** 2)) * (1 - .67 * Math.exp(-(((d - jezdziec) / 5) ** 2))), s = -.85 * (z.sila ?? 1) * g * Math.sin(6.2832 * 1.8 * q) * Math.exp(-q / .26); return [s * Math.sin(z.a), s * Math.max(-.4, Math.cos(z.a)) * .6]; }
export { uniesienie };
