// Pasek czarnych sylwetek obok siebie jako obraz PGM: najszybszy sposób, żeby naprawdę zobaczyć ruch klatka po klatce. maski – wyniki `plama` z plamy.mjs, wszystkie tej samej wielkości
import fs from 'node:fs';
import { plama } from './plamy.mjs';
import { kapsuly } from '../../skills/postac-szata-warstwy/kod.mjs';
export function pasek(plik, maski, { tlo = 236, postac = 22 } = {}) { const { w, h } = maski[0], n = maski.length, b = Buffer.alloc(w * n * h, tlo); maski.forEach((m, j) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) b[y * w * n + j * w + x] = tlo + (postac - tlo) * Math.min(1, m.m[y * w + x]); }); fs.writeFileSync(plik, Buffer.concat([Buffer.from(`P5\n${w * n} ${h}\n255\n`), b])); return plik; }
// kamera gry za jeźdźcem; px – wysokość postaci na obrazie
export const zaJezdzcem = (px = 160, w = 150, h = 210) => ({ z: [0, .92 + 8.1, -14.2], na: [0, .92, 0], w, h, pole: 2 * Math.atan(h / px * 1.8 / 2 / Math.hypot(8.1, 14.2)) * 180 / Math.PI });
export const sylwetki = (J, KK, kam = zaJezdzcem()) => KK.map((K) => plama(kapsuly(J, K), kam));
