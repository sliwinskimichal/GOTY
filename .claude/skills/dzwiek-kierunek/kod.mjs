// Strona dźwięku bez zawrotów głowy: najwyżej połowa szerokości, a za plecami i poza kadrem ciszej i ciemniej.
// Bez opóźniania dalszego ucha: na jednym głośniku telefonu obie kopie się znoszą.
import { filtruj } from '../dzwiek-klocki/kod.mjs';
// kat w stopniach: 0 na wprost, 90 z prawej, 180 z tyłu; w WebAudio: StereoPannerNode, filtr i GainNode
export const parametry = (kat, szer = .5) => { const a = kat * Math.PI / 180, tyl = (1 - Math.cos(a)) / 2; return { panorama: Math.sin(a) * szer, jasnosc: 16000 * Math.pow(.16, tyl), glos: Math.pow(10, -2.4 * tyl / 20) }; };
export function ustaw(x, kat, szer) { const p = parametry(kat, szer), y = p.jasnosc < 15000 ? filtruj(x, 'lp', p.jasnosc, .6) : x, t = (p.panorama + 1) * Math.PI / 4; return [y.map((v) => v * Math.cos(t) * p.glos), y.map((v) => v * Math.sin(t) * p.glos)]; }
