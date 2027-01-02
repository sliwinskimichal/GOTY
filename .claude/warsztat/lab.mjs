// Laboratorium: wspólne narzędzia prób. Każda próba dostaje obiekt `lab`.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { WARSZTAT } from './wspolne.mjs';
import { M } from './miary.mjs';
import { GL } from './glsl.mjs';
import { O } from './obrazy.mjs';

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lab-')); let ucho = null, kolejka = [], przegladarka = null, startuje = null, nr = 0;

// Uszy: nagranie → głośność, strata na głośniku telefonu, zakres, pasma
function uszy() { if (ucho) return ucho; ucho = spawn('python3', ['-I', path.join(WARSZTAT, 'pomiar.py'), '--serwer'], { stdio: ['pipe', 'pipe', 'inherit'] }); let b = ''; ucho.stdout.on('data', (d) => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i); b = b.slice(i + 1); kolejka.shift()(JSON.parse(l)); } }); return ucho; }

// Szybkie widmo (moduły) z oknem Hanna; długość przycinana do potęgi dwójki
export function widmo(x, od = 0, n = 0) {
  n = n || 1 << Math.floor(Math.log2(x.length - od)); const re = new Float64Array(n), im = new Float64Array(n); for (let i = 0; i < n; i++) re[i] = (x[od + i] || 0) * (.5 - .5 * Math.cos(2 * Math.PI * i / n));
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; } }
  for (let l = 2; l <= n; l <<= 1) { const a = -2 * Math.PI / l, h = l >> 1; for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < n; i += l) { const j = i + h, tr = re[j] * c - im[j] * s, ti = re[j] * s + im[j] * c; re[j] = re[i] - tr; im[j] = im[i] - ti; re[i] += tr; im[i] += ti; } } }
  const o = new Float64Array(n >> 1); for (let i = 0; i < o.length; i++) o[i] = Math.hypot(re[i], im[i]); return o;
}
export const lab = {
  tmp: TMP, widmo, ...M(widmo), o: O,
  // wyrównanie szczytu, żeby porównywać brzmienie, a nie głośność
  norm(x, s = .7) { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); const o = new Float32Array(x.length); for (let i = 0; i < x.length; i++) o[i] = x[i] / (m || 1) * s; return o; },
  async wav(L, R = L, nazwa = 'n' + nr++) { const { wav } = await import('../skills/dzwiek-klocki/kod.mjs'); const p = path.join(TMP, nazwa + '.wav'); fs.writeFileSync(p, wav(L, R)); return p; },
  async ucho(L, R = L, nazwa) { const p = await this.wav(L, R, nazwa); return new Promise((ok) => { kolejka.push(ok); uszy().stdin.write(p + '\n'); }); },
  // Przeglądarka: jedna na całe uruchomienie
  async strona(w = 412, h = 915, o = {}) { if (!przegladarka) { const { chromium } = createRequire('/')('playwright'); startuje ||= chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=document-user-activation-required'] }); przegladarka = await startuje; } const c = await przegladarka.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: o.dpr || 1, isMobile: !!o.tel, hasTouch: !!o.tel, reducedMotion: o.spokoj ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.bledy = []; p.on('pageerror', (e) => p.bledy.push(String(e))); p.on('console', (m) => m.type() === 'error' && p.bledy.push(m.text())); return p; },
  // Arkusz porównawczy A | B zapisany jako lekki webp
  arkusz(plik, obrazy, o = {}) { const j = JSON.stringify({ plik, obrazy, szer: o.szer || 420, kol: o.kol || obrazy.length, limit: o.limit || 78000 }); const r = spawnSync('python3', ['-I', path.join(WARSZTAT, 'arkusz.py')], { input: j, encoding: 'utf8' }); if (r.status) throw new Error(r.stderr); return r.stdout.trim(); },
  async koniec() { if (ucho) ucho.stdin.end(); if (przegladarka) await przegladarka.close(); fs.rmSync(TMP, { recursive: true, force: true }); },
};
// losowość z ziarnem: ten sam wynik przy każdym uruchomieniu
lab.los = (z = 1) => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
Object.assign(lab, GL(lab));
