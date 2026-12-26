// Zrzuty z wersji roboczej: node tools/dev.cjs wejście.js plik.png szer wys '[{...},{...}]'
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const { bundle } = await import(path.join(__dirname, '../build.mjs')); const [, , entry, out, w, h, js] = process.argv; const L = JSON.parse(js);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on('console', (m) => console.log('[' + m.type() + ']', m.text().slice(0, 1500))); p.on('pageerror', (e) => console.log('BŁĄD', String(e.stack || e).slice(0, 1800)));
  await p.setContent('<body style="background:#000"></body>'); await p.addScriptTag({ content: bundle(entry) });
  for (let i = 0; i < L.length; i++) { const t = Date.now(); const r = await p.evaluate((o) => window.shot(o), L[i]); await p.screenshot({ path: out.replace('.png', `_${i}.png`), timeout: 90000 }); console.log(i, 'gl', JSON.stringify(r), Date.now() - t, 'ms'); }
  await b.close();
})().catch((e) => { console.log('PADŁO', String(e).slice(0, 1500)); process.exit(1); });
