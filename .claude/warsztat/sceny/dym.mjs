// dym.webp z przepisu efekty-dym-z-tekstury-ruchu, rozpakowany w przeglądarce tak jak w grze. await zPliku(lab) → { tek, u, n } gotowe dla DYM VS/FS
import fs from 'node:fs';
import * as K from '../../skills/efekty-dym-z-tekstury-ruchu/kod.mjs';
let M = null; export const zPliku = (lab) => (M ||= (async () => {
  const p = await lab.strona(64, 64), r = await p.evaluate(async (s) => { const i = new Image(); i.src = 'data:image/webp;base64,' + s; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let o = ''; for (let k = 0; k < d.length; k += 32768) o += String.fromCharCode.apply(null, d.subarray(k, k + 32768)); return { w: c.width, d: btoa(o) }; }, fs.readFileSync(new URL('../../skills/efekty-dym-z-tekstury-ruchu/dym.webp', import.meta.url)).toString('base64'));
  await p.context().close(); const w = K.rozpakuj(new Uint8Array(Buffer.from(r.d, 'base64')), r.w); return { ...K.tekstury(w), n: w.n }; })());
