// Całe uderzenie czerwia w piasek na stole efektów: warstwy z gotowych przepisów ułożone według rozkładu faz. Wspólne dla prób faz, siedmiu cech i kolejności.
import * as B from '../../skills/efekty-bryzg-piasku/kod.mjs';
import * as K from '../../skills/efekty-pyl-uderzenia/kod.mjs';
import * as F from '../../skills/efekty-fazy-uderzenia/kod.mjs';
const poczatek = (l, od) => ({ ...l, od });
// f: fazy(sila, L); zmiany: { bez: ['styk'], przesun: { pyl: .2 }, … }. Zwraca funkcję T → warstwy z własnym czasem
export function uderzenie(los, sila, { L = 4.6, niesie = [0, 7], f = F.fazy(sila, L), w = F.wymiary(sila, L), p = [0, 0, 0] } = {}) {
  const b = { ...B.DOMYSLNE, R: w.R, vmax: Math.max(9, B.naWysokosc(w.wys)), v1: Math.max(4.5, 2.5 * Math.sqrt(w.R)), niesie, gest: .8 + .4 * sila }, u = B.wektory(b, p, 1), W = [];
  if (f.styk) W.push(poczatek({ rola: 'styk', vs: F.STYK_VS, fs: F.STYK_FS, na: 1, inst: F.kolce(los), u: { uSt: [...p, w.R * 1.15], uCz: [f.styk.do - f.styk.od, f.styk.sila] } }, f.styk.od));
  if (f.pyl) W.push(poczatek({ rola: 'pyl', vs: K.VS, fs: K.FS, inst: K.kleby(los, { ...K.DOMYSLNE, R: w.kurz, T: .8 * f.k, ile: w.ile, niesie }), u: { uWi: [1.2, 0] } }, f.pyl.od));
  if (f.bryzg) W.push(poczatek({ rola: 'sciana', vs: B.VS, fs: B.FS, na: 1, inst: B.INST, siatka: B.SIATKA, u }, f.bryzg.od), poczatek({ rola: 'ziarna', vs: B.ZIARNA_VS, fs: B.ZIARNA_FS, na: 1, inst: B.ziarna(w.ziaren, los, b), mieszaj: 'kryje', u: { ...u, uMig: 1 / 60 } }, f.bryzg.od));
  return W;
}
