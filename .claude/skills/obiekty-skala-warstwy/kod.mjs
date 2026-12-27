// Skała osadowa: ławice o różnej grubości i twardości. Twarda stoi pionowo i wystaje, miękka cofa się i schodzi w dół skosem. Ten sam układ w całym świecie.
import { mix, sat, hash, noise, fbm, smax, komorki } from '../obiekty-pole-odleglosci/kod.mjs';
// układ warstw świata: kilka masywnych ławic, między nimi cienkie i miękkie; szukaj(y) zwraca numer ławicy na wysokości y
export function lawice(ziarno = 1, { od = -60, do: doY = 260, gr = 1 } = {}) {
  const L = []; let y = od, i = 0; while (y < doY) { const u = hash(ziarno * 7.13 + i * 1.7), v = hash(ziarno * 3.31 + i * 2.9, 1), w = hash(ziarno * 5.7 + i * 4.3, 2), tw = i % 2 === 0, g = gr * (tw ? .5 + 6.5 * u * u * u : .18 + .9 * u * u), t = tw ? .55 + .45 * sat(u * 1.6) : .05 + .3 * v; L.push({ y0: y, y1: y + g, g, tw: t, wys: mix(-.5, .5, t) * (.4 + .6 * w), nr: i, odc: w }); y += g; i++; }
  L.szukaj = (h) => { let a = 0, b = L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (L[m].y0 <= h) a = m; else b = m - 1; } return a; }; return L; }
// promień skały na wysokości y, liczony z twardości od wierzchołka w dół: twarde pionowo, miękkie skosem ok. 45°
export function profilSkaly(L, gora, r0, { skos = 1.1, pion = .03 } = {}) { const n = L.szukaj(gora), R = new Map(); let r = r0; for (let i = n; i >= 0; i--) { R.set(i, r); r += (Math.min(gora, L[i].y1) - L[i].y0) * mix(skos, pion, sat(L[i].tw * 1.7 - .25)); } return R; }
// skała: rzut z kilku płaskich ścian, pionowe filary wspólne dla wszystkich warstw, na nim ławice jako osobne płyty; zwraca pole odległości
export function skala({ L = lawice(1), H = 14, R = 6, ziarno = 1, wydl = 1.3, sciany = 6, upad = .03, dol = -2, filary = 1, blok = null } = {}) {
  const S = Array.from({ length: sciany }, (_, i) => { const a = (i + .8 * (hash(ziarno + i, 3) - .5)) / sciany * 6.2832; return [Math.cos(a), Math.sin(a), .74 + .42 * hash(ziarno + i, 4)]; }), pr = profilSkaly(L, H, R), pr1 = pr.get(L.szukaj(H)), F = 2.3 / R, zz = ziarno * 3.7;
  return (x, y, z) => { const yy = y + upad * x, n = L.szukaj(yy), px = x + .7 * noise(x * .35, y * .10, z * .35 + zz), pz = z + .7 * noise(x * .35 + 9, y * .10, z * .35 + zz); let b = -1e9; for (const s of S) b = smax(b, px / wydl * s[0] + pz * s[1] - R * s[2], .6);
    let g = 0, rys = 0; if (filary && b < R * 1.2 && b > -R * .8) { const [, kr, id] = komorki(px * F + zz, y * .018, pz * F, .8), q = kr / F; g = filary * R * .30 * (hash(id, 21) - .35); rys = filary * Math.max(0, .55 + .5 * hash(id, 22) - q) * .9; } // filary i głębokie żleby między nimi
    let d = 1e9; for (let i = Math.max(0, n - 1); i <= n + 1; i++) { const w = L[i]; if (!w || w.y0 > H) continue; const g1 = Math.min(H + g * .9, w.y1), h = g1 - w.y0; if (h <= .02) continue; const m = (w.y0 + g1) / 2, hh = h / 2, r = pr.get(i) ?? pr1, tw = sat(w.tw * 1.7 - .25), sk = mix(1, .02, tw) * h * sat((g1 - yy) / h);
      let q = b + g + rys - (r - R) - w.wys * .7 - sk + .30 * noise(px * .5 + i * 3.1, i * .7, pz * .5); if (blok) q = blok(q, x, yy, z, w); d = Math.min(d, smax(q, Math.abs(yy - m) - hh, Math.min(.35 * hh + .03, .30))); }
    const s = d * .7; if (Math.abs(s) > .6) return Math.max(s, dol - y); return Math.max(s + .10 * fbm(x * 1.1, y * 1.5, z * 1.1, 4) + .015 * noise(x * 7, y * 11, z * 7), dol - y); }; }
// odcień ławicy 0…1 dla wierzchołka na wysokości y; twarde są ciemniejsze (rdza), miękkie jasne
export const odcienLawicy = (L, upad = .03) => (x, y) => { const w = L[L.szukaj(y + upad * x)]; return sat(.18 + .55 * (1 - w.tw) + .5 * (w.odc - .5)); };
// barwa skały: e.x zagłębienia, e.y wypukłość, e.w odcień ławicy
export const BARWA_WARSTW = `
vec3 barwaWarstw(vec3 p, vec4 e, float ny){ vec3 a=mix(vec3(.40,.215,.125),vec3(.66,.47,.31),e.w); a*=1.+.10*szum3(vec3(p.x*.25,p.y*9.,p.z*.25)); // drobne pasy w obrębie ławicy
  float zac=smoothstep(.15,.75,szum3(vec3(p.x*1.3,p.y*.10,p.z*1.3))+.35*szum3(vec3(p.x*4.,p.y*.35,p.z*4.)))*smoothstep(.5,.15,abs(ny)); a=mix(a,a*vec3(.50,.44,.44),zac*.65); // ciemne zacieki na pionowych ścianach
  return mix(a,vec3(.70,.46,.26),smoothstep(.55,.9,ny)*.65)*mix(.82,1.16,e.y); }
`;
