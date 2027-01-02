// Pamięć podręczna wyników, które liczą się długo (wypalanie map). Klucz zawiera skrót kodu skilla, więc po zmianie przepisu stary wynik nie wróci.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import v8 from 'node:v8';
import crypto from 'node:crypto';
import { skrot } from './wspolne.mjs';
export function pamiec(skill, klucz, f) { const k = crypto.createHash('sha1').update(skrot(skill) + JSON.stringify(klucz)).digest('hex').slice(0, 16), d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, k + '.bin'); if (fs.existsSync(p)) return v8.deserialize(fs.readFileSync(p)); const w = f(); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, v8.serialize(w)); fs.renameSync(p + process.pid, p); return w; }
// to samo dla długich wypieków, które zależą tylko od wskazanych plików: zmiana shadera w tym samym skillu nie każe wypalać od nowa
export function pamiecPlikow(pliki, klucz, f) { const h = crypto.createHash('sha1'); for (const p of pliki) h.update(fs.readFileSync(p)); const d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, 'w' + h.update(JSON.stringify(klucz)).digest('hex').slice(0, 16) + '.bin'); if (fs.existsSync(p)) return v8.deserialize(fs.readFileSync(p)); const w = f(); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, v8.serialize(w)); fs.renameSync(p + process.pid, p); return w; }
// jak wyżej, ale wynik liczy się w przeglądarce (funkcja zwraca obietnicę)
export async function pamiecPlikowA(pliki, klucz, f) { const h = crypto.createHash('sha1'); for (const p of pliki) h.update(fs.readFileSync(p)); const d = path.join(os.tmpdir(), 'goty-pamiec'), p = path.join(d, 'a' + h.update(JSON.stringify(klucz)).digest('hex').slice(0, 16) + '.bin'); if (fs.existsSync(p)) return v8.deserialize(fs.readFileSync(p)); const w = await f(); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(p + process.pid, v8.serialize(w)); fs.renameSync(p + process.pid, p); return w; }
