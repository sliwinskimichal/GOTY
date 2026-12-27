import { slyszalny } from './kod.mjs';
import { beben } from '../dzwiek-beben-blona/kod.mjs';
import { SR, TAU, nowy } from '../dzwiek-klocki/kod.mjs';
const serce = () => { const o = nowy(1.1); let p = 0; for (let i = 0; i < o.length; i++) { const t = i / SR; p += TAU * 52 * (1 + .5 * Math.exp(-t / .03)) / SR; o[i] = Math.sin(p) * Math.exp(-t / .22) * Math.min(1, i / 60) * .8; } return o; };
const mierz = async (lab, x) => { const a = await lab.ucho(lab.norm(serce())), b = await lab.ucho(x); return [b.spadek, b.tel - a.tel, Math.abs(b.lufs - a.lufs), Math.abs(lab.centy(lab.ton(lab.wytnij(x, .15, .5), 38, 75), 52))]; };
export default { pytanie: 'Czy uderzenie 52 Hz słychać na telefonie, a na słuchawkach zostaje takie samo?', miary: [{ n: 'strata na telefonie', j: 'dB', cel: '<', prog: 8 }, { n: 'głośność na telefonie względem wersji zwykłej', j: 'dB', cel: '>', prog: 10 }, { n: 'zmiana głośności na słuchawkach', j: 'dB', cel: '<', prog: 5 }, { n: 'zmiana wysokości', j: 'centy', cel: '<', prog: 60 }],
  warianty: { 'sam niski ton': async (lab) => mierz(lab, lab.norm(serce())), 'przepis': async (lab) => mierz(lab, lab.norm(slyszalny(serce(), 52))) } };
