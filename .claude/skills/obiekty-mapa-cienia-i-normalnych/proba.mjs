import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { rozloz, wypal, zeSkanu, PLAT } from './kod.mjs';
import { uprosc, normalne, sklej } from '../obiekty-uproszczenie-siatki/kod.mjs';
import { pakuj } from '../obiekty-pakowanie-siatek/kod.mjs';
import { webp } from '../obiekty-skan-do-gry/kod.mjs';
import { skan, Z_MAPY } from '../../warsztat/skany.mjs';
import { bryly, grunt, kopia } from '../../warsztat/sceny/bryly.mjs';
const S = skan('Penelope', { H: 9 }), CEL = 5000, mem = {}, raz = (k, f) => (mem[k] ||= f());
const lekka = () => raz('l', () => normalne(uprosc(sklej(S.M), CEL))), stara = () => raz('s', () => normalne(uprosc(S.M, CEL))), nowa = () => raz('n', () => { const M = rozloz(lekka()); return { M, tek: wypal(M, zeSkanu(S)) }; });
const KOL = 'm.alb=vec3(.50,.36,.24);', FN = { map: 'uniform sampler2D tM;' + Z_MAPY + `void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ vec4 k=zMapy(tM,uv,m.N,pw,1.); m.N=k.xyz; m.ao=k.w; ${KOL} }`, nic: `void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ ${KOL} }`, plat: 'uniform sampler2D tM;' + PLAT + `void kamien(vec3 p, vec3 pw, vec4 e, vec4 los, vec2 uv, inout Mt m){ vec4 k=zPlata(tM,uv,e,OBR); m.N=k.xyz; m.ao=k.w; ${KOL} }` };
const YAW = .6, miej = [kopia(0, 0, 0, { ob: YAW })], kam = { z: [4, 3.6, 17], na: [0, 4.7, 0], pole: 38, mgla: .001 }, SL = [[64, 28], [-50, 18], [150, 40]];
const zdj = async (lab, M, mat, tek, w = 320, ss = 1) => { const o = []; for (const [az, el] of SL) o.push((await bryly(lab, { ...kam, az, el, czesci: [{ M, miejsca: miej }], mat, tek, licz: true, w, h: w * 1.25, ss })).d); return o; };
const roz = (A, B) => { let s = 0, n = 0; A.forEach((a, k) => { const b = B[k]; for (let i = 0; i < a.length; i += 4) { const d = Math.abs((a[i] - b[i]) * .3 + (a[i + 1] - b[i + 1]) * .59 + (a[i + 2] - b[i + 2]) * .11); if (d > .004 || a[i] !== b[i]) { s += d; n++; } } }); return 100 * s / Math.max(1, n); };
let wz = null; const wzor = (lab) => (wz ||= zdj(lab, S.M, FN.map, { tM: S.tek }));
export default { pytanie: 'Czy pięć tysięcy trójkątów z własną mapą wygląda jak dwadzieścia jeden tysięcy ze skanu?', miary: [{ n: 'różnica obrazu od skanu w trzech światłach', j: '%', cel: '<', prog: 4 }, { n: 'wierzchołków w pamięci karty', cel: '<', prog: 4000 }, { n: 'płatów na mapie', cel: '<', prog: 200 }, { n: 'siatka i mapa po spakowaniu', j: 'KB' }], warianty: {
  'sama lekka siatka': async (lab) => { const M = lekka(); return [roz(await wzor(lab), await zdj(lab, M, FN.nic, {})), M.P.length / 3, 0, pakuj(M).length / 1024]; },
  'lekka ze starą mapą': async (lab) => { const M = stara(), w = webp(lab, S.tek); return [roz(await wzor(lab), await zdj(lab, M, FN.map, { tM: w.tek })), M.P.length / 3, 1554, pakuj(M).length / 1024 + w.kb]; },
  'przepis': async (lab) => { const { M, tek } = nowa(), w = webp(lab, tek); return [roz(await wzor(lab), await zdj(lab, M, FN.plat, { tM: w.tek })), M.P.length / 3, M.platow, pakuj({ ...M, bajty: [] }).length / 1024 + w.kb]; } },
  async obraz(lab) { const o = [], { M, tek } = nowa(), k = { ...kam, az: 64, el: 28, ziemia: grunt(() => 0, { r: 90 }), w: 250, h: 330 }; for (const [n, q, m, t] of [['skan (21 000)', S.M, FN.map, { tM: S.tek }], ['sama lekka (5000)', lekka(), FN.nic, {}], ['przepis (5000)', M, FN.plat, { tM: tek }]]) o.push({ plik: (await bryly(lab, { ...k, czesci: [{ M: q, miejsca: miej }], mat: m, tek: t })).plik, podpis: n }); const f = path.join(lab.tmp, 'a.raw'), g = path.join(lab.tmp, 'a.png'); fs.writeFileSync(f, tek.dane); execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\na=Image.frombytes("RGBA",(1024,1024),open(sys.argv[1],"rb").read()).convert("RGB").resize((250,250),Image.LANCZOS)\nb=Image.new("RGB",(250,330),(20,20,22));b.paste(a,(0,40));b.save(sys.argv[2])', f, g]); o.push({ plik: g, podpis: `mapa (${M.platow} płatów)` }); lab.arkusz(lab.dir + '/wynik.webp', o, { szer: 250, kol: 4, limit: 80000 }); } };
