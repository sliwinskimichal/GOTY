// Zamienia modele na format kadr.c: node modele.mjs katalog_rzeźb katalog_skanów wyjście
import { model, skan } from './siatki.mjs';
const [, , rz, sk, out] = process.argv;
for (const [n, b] of [['straznik', 'kamien'], ['stary', 'kamien'], ['glowa', 'kamien'], ['dlon', 'kamien'], ['slimak', 'kamien'], ['swiatynia', 'kamien'], ['most', 'skala'], ['skala1', 'skala'], ['skala2', 'skala'], ['skala3', 'skala'], ['czaszka', 'kosc'], ['wrak', 'drewno']]) model(`${rz}/${n}.json`, n, `${out}/${n}.bin`, b);
model(`${rz}/skala2.json`, 'skala2', `${out}/bazalt2.bin`, 'bazalt'); model(`${rz}/skala1.json`, 'skala1', `${out}/bazalt1.bin`, 'bazalt');
for (const n of ['Athena', 'Penelope', 'Plato', 'DeChalon', 'Column03', 'EpicMetro']) skan(`${sk}/${n}.json`, `${out}/${n}.bin`, n === 'DeChalon' ? 'kosc' : 'jasny');
console.log('modele gotowe');
