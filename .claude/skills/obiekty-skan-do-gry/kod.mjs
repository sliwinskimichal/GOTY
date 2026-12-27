// Od skanu do gry jednym wywołaniem: sklejenie, odchudzenie, własna mapa, wersja daleka na tej samej mapie i pakowanie.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { uprosc, normalne, sklej } from '../obiekty-uproszczenie-siatki/kod.mjs';
import { rozloz, wypal, zeSkanu } from '../obiekty-mapa-cienia-i-normalnych/kod.mjs';
import { pakuj } from '../obiekty-pakowanie-siatek/kod.mjs';
// WebP w obie strony: waga i to, co naprawdę zobaczy przeglądarka (kanał a zostaje surowy: to maska robocza)
export const webp = (lab, t, q = 82) => { const d = fs.mkdtempSync(path.join(lab ? lab.tmp : os.tmpdir(), 'webp-')), a = path.join(d, 'we.raw'), b = path.join(d, 'wy.raw'), o = path.join(d, 'm.webp'); fs.writeFileSync(a, t.dane); execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nw,h=int(sys.argv[4]),int(sys.argv[5])\na=Image.frombytes("RGBA",(w,h),open(sys.argv[1],"rb").read()).split()\nImage.merge("RGB",a[:3]).save(sys.argv[2],quality=int(sys.argv[6]),method=4,use_sharp_yuv=True)\nr=Image.open(sys.argv[2]).convert("RGB").split()\nopen(sys.argv[3],"wb").write(Image.merge("RGBA",(r[0],r[1],r[2],a[3])).tobytes())', a, o, b, String(t.w), String(t.h), String(q)]); return { kb: fs.statSync(o).size / 1024, plik: o, tek: { ...t, dane: new Uint8Array(fs.readFileSync(b)) } }; };
// kwaternion płata jako cztery bajty: stały w całym płacie, więc po deflate prawie nic nie waży
const spak = (M) => pakuj({ P: M.P, T: M.T, U: M.U, N: null, bajty: [0, 1, 2, 3].map((k) => Float32Array.from({ length: M.P.length / 3 }, (_, i) => M.E[i * 4 + k] * .5 + .5)) });
// wazne(x,y,z): > 1 tam, gdzie patrzy gracz (twarz, dłonie), < 1 tam, gdzie nikt nie zajrzy (cokół od spodu)
export function doGry(S, { bliska = 5000, daleka = 1600, R = 1024, wazne = null, lab = null, jakosc = 82 } = {}) { const t0 = performance.now(), M = normalne(uprosc(sklej(S.M), bliska, { waga: wazne ? (x, y, z) => Math.max(.3, wazne(x, y, z)) : null })), t1 = performance.now(), b = rozloz(M, { R, waga: wazne }), t2 = performance.now(), tek = wypal(b, zeSkanu(S), { R }), t3 = performance.now(), L = uprosc({ P: b.P, T: b.T, U: b.U }, daleka), d = { ...normalne(L), E: Float32Array.from(L.zrodlo.flatMap((v) => [0, 1, 2, 3].map((k) => b.E[v * 4 + k]))) }, w = webp(lab, tek, jakosc);
  return { bliska: b, daleka: d, tek: w.tek, czysta: tek, webp: w.plik, kb: { bliska: spak(b).length / 1024, daleka: spak(d).length / 1024, mapa: w.kb }, ms: { odchudzenie: t1 - t0, plan: t2 - t1, wypalanie: t3 - t2, reszta: performance.now() - t3 } }; }
