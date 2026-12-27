// Piecze nagrania do skilla: node upiecz.mjs <folder z programem zawal> [nazwa …]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { wejscie, zapisz } from '../kod.mjs'; import { kawalki, SKALA } from '../proba.mjs';
// bok: 0 = taran w środek podstawy (rozsypuje się), 6 = w bok (przechyla się i kładzie jak ścięte drzewo)
const PRZEPISY = { obalenie: { taran: { bok: 6 }, prog: [8, .25, .9], czas: 5.6 }, rozsypanie: { taran: { bok: 0 }, prog: [10, .3, .5], czas: 5.6 } };
const TU = path.dirname(fileURLToPath(import.meta.url)), [dir, ...co] = process.argv.slice(2), { K, C } = kawalki(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'piec-'));
for (const n of co.length ? co : Object.keys(PRZEPISY)) { const p = PRZEPISY[n]; fs.writeFileSync(tmp + '/we.txt', wejscie(K, C, { s: SKALA, taran: p.taran, czas: p.czas })); const t = performance.now(); execFileSync(path.join(dir, 'zawal'), [tmp + '/we.txt', tmp + '/wy.bin', ...p.prog.map(String)], { stdio: 'inherit' }); const b = fs.readFileSync(tmp + '/wy.bin'), F = new Float32Array(b.buffer, b.byteOffset, b.length / 4), z = zlib.deflateRawSync(zapisz(F, K.length), { level: 9 }); fs.writeFileSync(path.join(TU, '..', n + '.bin'), z); if (process.env.PELNE) fs.copyFileSync(tmp + '/wy.bin', path.join(process.env.PELNE, n + '.f32')); console.log(n, (z.length / 1024).toFixed(1), 'KB,', ((performance.now() - t) / 1000).toFixed(2), 's'); }
fs.rmSync(tmp, { recursive: true });
