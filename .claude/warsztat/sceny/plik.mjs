// Obraz z folderu skilla (webp, png) rozkodowany w przeglądarce, tak jak zrobi to gra. await piksele(lab, adres) → { px: RGBA bajtami, w, h }
import fs from 'node:fs';
const M = new Map(); export const piksele = (lab, adres) => { const k = String(adres); if (!M.has(k)) M.set(k, (async () => {
  const p = await lab.strona(64, 64), r = await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/webp;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let o = ''; for (let k = 0; k < d.length; k += 32768) o += String.fromCharCode.apply(null, d.subarray(k, k + 32768)); return { w: c.width, h: c.height, d: btoa(o) }; }, fs.readFileSync(new URL(adres)).toString('base64'));
  await p.context().close(); return { px: new Uint8Array(Buffer.from(r.d, 'base64')), w: r.w, h: r.h }; })()); return M.get(k); };
