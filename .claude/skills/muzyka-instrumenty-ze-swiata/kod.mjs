// Orkiestra z rzeczy, które widać w grze. Każda rola ma źródło w świecie, własny przedział wysokości i własną barwę.
import { struna } from '../dzwiek-struna-lina/kod.mjs';
import { kamien } from '../dzwiek-kamienny-flet/kod.mjs';
import { beben } from '../dzwiek-beben-blona/kod.mjs';
import { slyszalny } from '../dzwiek-bas-na-telefonie/kod.mjs';
import { klekot } from '../dzwiek-klekot-plytek/kod.mjs';
import { dzwon } from '../dzwiek-dzwon-niestrojny/kod.mjs';
export const ORKIESTRA = {
  serce: { skad: 'serce czerwia', hz: [40, 70], graj: (f) => slyszalny(beben(f, .9, { wyb: .42, sz: .5, sk: 700, op: .3, poz: .2 }), f, .6) },
  beben: { skad: 'skóra na siodle', hz: [100, 160], graj: (f) => beben(f, .5, { wyb: .2, sz: 1.1, sk: 2100, op: .1, poz: .5 }) },
  lina: { skad: 'liny, których trzyma się jeździec', hz: [220, 440], graj: (f) => struna(f, .9, { slizg: .02 }) },
  kamien: { skad: 'dziurawe skały na wietrze', hz: [440, 900], graj: (f) => kamien(f, .9) },
  luski: { skad: 'łuski czerwia', hz: [2500, 7000], graj: () => klekot(.4, () => 45, 7, 1.6) },
  dzwon: { skad: 'dzwony przy Wrotach', hz: [580, 1180], graj: (f) => dzwon(f, 1.4) } };
export const rola = (nazwa, f) => { const [a, b] = ORKIESTRA[nazwa].hz; while (f < a) f *= 2; while (f > b && f / 2 >= a * .97) f /= 2; return f; };
