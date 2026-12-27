// Pamięć podręczna wyników, które liczą się długo (wypalanie map). Klucz zawiera skrót kodu skilla, więc po zmianie przepisu stary wynik nie wróci.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import v8 from 'node:v8';
import crypto from 'node:crypto';
import { skrot } from './wspolne.mjs';
export function pamiec(skill, klucz, f) { const k = crypto.createHash('sha1').update(skrot(skill) + JSON.stringify(klucz)).digest('hex').slice(0, 16), d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, k + '.bin'); if (fs.existsSync(p)) return v8.deserialize(fs.readFileSync(p)); const w = f(); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, v8.serialize(w)); fs.renameSync(p + process.pid, p); return w; }
