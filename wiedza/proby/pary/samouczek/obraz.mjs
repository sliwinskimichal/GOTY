// Prawdziwa gra z całym samouczkiem naraz: rogi z światłem na niebie, bruzdy i bursztyn w piasku, interfejs, pasek z lekcją i ratunek. Podmiany żyją tylko w pamięci przeglądarki.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { lab } from '../../../../.claude/warsztat/lab.mjs';
import { zywa } from '../../../../.claude/warsztat/sceny/zywa.mjs';
import { poziom } from '../../../../.claude/warsztat/poziom.mjs';
import { uklad, GLSL as ZYLA } from '../../../../.claude/skills/samouczek-uczenie-ukladem/kod.mjs';
import { GLSL as WROTA, wysokosc } from '../../../../.claude/skills/samouczek-cel-na-horyzoncie/kod.mjs';
import { lekcja } from '../../../../.claude/skills/samouczek-bez-slow/kod.mjs';
import { strona } from '../interfejs/proba.mjs';
import { miejscePaska } from './pasek.mjs';
import { gra } from '../../../../.claude/warsztat/sceny/uczen.mjs';
import { poczatek, MIEJSCA, OTWARTA } from './poczatek.mjs';
const f3 = (v) => v.toFixed(3), KONIEC = 14000, odcinki = (otw) => [...(otw ? [['otwarte', MIEJSCA[0] - otw.przed, otw.u]] : []), ['slab', MIEJSCA[0], 0], ['ridge', MIEJSCA[1], 0]];
// piasek dostaje bruzdy, niebo rogi ze światłem zamiast dzisiejszego masywu, a poziom układ z poczatek.mjs
export async function podmiany({ otwarta = OTWARTA } = {}) { const P = await poziom(), { makeLevel } = await gra(), L = poczatek(makeLevel(), { otwarta, puste: false }), dane = JSON.stringify({ solids: L.solids, amber: L.amber, prompts: L.prompts, strikes: L.strikes, flats: L.flats }); return [
  ['  return L;', `  Object.assign(L,${dane}); L.solids.forEach((e, i) => { e.id = i; });\n  return L;`],
  ['\nin vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;\nvoid main(){', '\nin vec3 vP;in vec2 vS;in vec4 vC;out vec4 o;uniform sampler2D tG,tAux,tSand,tTrail;\n' + ZYLA + '\nvoid main(){'],
  [' // Solnisko za Wrotami: płytka woda jak lustro', odcinki(otwarta).map(([k, s, u]) => { const [a, b] = uklad(k, s).zyla, [x0, x1, x2] = [a, (a + b) / 2, b].map((q) => P.trasa(q) + u), c = 2 * x1 - (x0 + x2) / 2, d = b - a; return `if(vS.y>${f3(a - 14)}&&vS.y<${f3(b + 14)}){float k=(vS.y-${f3(a)})/${f3(d)},ax=mix(mix(${f3(x0)},${f3(c)},k),mix(${f3(c)},${f3(x2)},k),k);c=zyla(c,vec2(vS.x-ax,vS.y-${f3(a)}),${f3(d)},uCam.w,1.);}`; }).join('\n') + '\n // Solnisko za Wrotami: płytka woda jak lustro'],
  ['float rng(float a,float k,float s){return texture(tNoise,vec2(a*k+s,s*.37)).r;}', WROTA + '\nfloat rng(float a,float k,float s){return texture(tNoise,vec2(a*k+s,s*.37)).r;}'],
  [' if(mk>0.){float rk=', ` {float pp=clamp(1.-uGate.z/${KONIEC}.,0.,1.);c=wrota(c,az,atan(d.y,length(d.xz)),${f3(wysokosc(0))}*pow(${f3(wysokosc(1) / wysokosc(0))},pp),pp,vec3(1.,.74,.42),smoothstep(.0007,.0016,uHaze.w));}\n if(false&&mk>0.){float rk=`],
]; }
const kam = (G) => { const c = G.S.cam; return { oko: c.eye, na: c.at, pole: c.fov * 180 / Math.PI }; };
export const KADRY = [{ s: 1012, podpis: 'pusty piasek: bruzda bez przeszkody' }, { s: 1262, co: 'nurkuj', faza: .52, podpis: 'płyta: pasek w tempie gry' }, { s: 1655, co: 'skocz', faza: .38, podpis: 'próg: przytrzymaj i puść' }, { s: 1748, slowa: 'Puść!', podpis: 'ratunek: słowa zamiast paska' }];
export async function kadry(lista = KADRY, dpr = 2) {
  await lab.strona(64, 64); const g = await zywa({ dpr, podmiany: await podmiany() }), w = [];
  for (const q of lista) { await g.jedz(q.s); const plik = path.join(lab.tmp, `sam-${q.s}.png`); await g.plik(plik); w.push({ ...q, plik, kam: await g.zrob(kam), stan: await g.zrob((G) => ({ x: G.m.x, s: G.m.s })) }); }
  await g.zamknij(); return w;
}
export async function obraz(plik = path.join(path.dirname(fileURLToPath(import.meta.url)), 'wynik.webp')) {
  const K = await kadry(), L = [];
  for (const q of K) { const p = await strona([412, 915], { dpr: 2 }); await p.evaluate((u) => { const i = document.getElementById('tlo'); i.src = u; return i.decode(); }, 'data:image/png;base64,' + readFileSync(q.plik).toString('base64'));
    await p.evaluate((a) => window.zatrzymaj(a), { bot: { lag: .3, pump: false }, s: q.s, teksty: [], uz: {}, kam: { oko: q.kam.oko, na: q.kam.na, pole: q.kam.pole } });
    const M = await p.evaluate(async () => { const { Hud } = await import('/wiedza/proby/pary/interfejs/hud.mjs'), k = document.createElement('div'); document.body.append(k); const h = new Hud(k, { uz: {}, teksty: [] }); h.ob.disconnect(); k.remove(); return { gora: h.M.gora, x0: h.M.x0, w: h.M.w, h: h.M.h }; }), g = miejscePaska(M);
    await p.evaluate(({ svg, slowa, g }) => { document.querySelectorAll('.uj-ko,.uj-ak').forEach((e) => (e.style.display = 'none')); const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${g.x}px;top:${g.y}px;width:${264 * g.k}px;line-height:0;text-align:center`; if (svg) d.innerHTML = svg; else if (slowa) { d.style.cssText += ';line-height:1;font-weight:700;font-size:44px;color:#f8ecd6;text-shadow:0 0 3px #1c0c03,0 2px 10px #1c0c03'; d.textContent = slowa; } document.body.append(d); }, { svg: q.co ? lekcja(q.co, { faza: q.faza, skala: g.k }) : null, slowa: q.slowa, g });
    await p.waitForTimeout(120); const f = path.join(lab.tmp, `sam-${q.s}-h.png`); await p.screenshot({ path: f }); await p.context().close(); L.push({ plik: f, podpis: q.podpis }); }
  return lab.arkusz(plik, L, { szer: 300, kol: 4, limit: 90000 });
}
