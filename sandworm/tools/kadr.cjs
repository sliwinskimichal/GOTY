// Czy jeździec i czoło czerwia są w kadrze przez cały przejazd: node tools/kadr.cjs szer wys
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [, , w, h] = process.argv, b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: +w, height: +h } })).newPage(); p.on('pageerror', (e) => console.log('BŁĄD', String(e).slice(0, 500)));
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html') + '#dev'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
  console.log(await p.evaluate(() => {
    const G = pb, asp = G.w / G.h; G.save.learned = true; G.begin(); G.bot = new G.Bot(G.m, {}); G.noDraw = true; const N = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const ndc = (q) => { const c = G.S.cam, e = [c.eye[0], c.eye[1], -c.eye[2]], t = [c.at[0], c.at[1], -c.at[2]], f = N([t[0] - e[0], t[1] - e[1], t[2] - e[2]]), r = N(X(f, [0, 1, 0])), u = X(r, f), d = [q[0] - e[0], q[1] - e[1], -q[2] - e[2]], z = D(d, f), k = Math.tan(c.fov / 2); return z < .5 ? [9, 9] : [D(d, r) / (z * k * asp), D(d, u) / (z * k)]; };
    let n = 0, out = 0, edge = 0, hid = 0; const runs = []; let cur = null; const hx = new Array(12).fill(0); let hs = [0, 0], he = [0, 0]; let i = 0;
    while (G.state === 'ride' && i++ < 20000) { G.frame(1 / 60); const rp = G.rp(), a = ndc([rp[0], rp[1] + 1.1, rp[2]]), hd = ndc([G.m.x, G.m.y + 1, G.m.s]); n++; const bad = Math.abs(a[0]) > .97 || Math.abs(a[1]) > .97, ed = Math.abs(a[0]) > .8 || a[1] < -.9; out += bad; edge += ed; hid += Math.abs(hd[0]) > 1 || Math.abs(hd[1]) > 1; hx[Math.min(11, Math.max(0, Math.floor((a[0] + 1.2) / .2)))]++; if (bad) { if (!cur) runs.push(cur = { s: G.m.s | 0, n: 0, w: 0, air: 0, L: 0 }); cur.n++; cur.air += G.m.air; cur.L = Math.max(cur.L, G.S.leapCam); if (Math.abs(a[0]) > Math.abs(cur.w)) cur.w = a[0]; cur.y = Math.min(cur.y || 0, a[1]); } else cur = null; }
    runs.sort((a, b) => b.n - a.n); return `${G.w}x${G.h} klatek ${n}: jeździec poza kadrem ${(out / n * 100).toFixed(1)}%, przy krawędzi ${(edge / n * 100).toFixed(1)}%, czoło poza kadrem ${(hid / n * 100).toFixed(1)}%\nrozkład x od -1,2 co 0,2: ${hx.map((v) => (v / n * 100).toFixed(0)).join(' ')}\n` + runs.slice(0, 10).map((r) => `s=${r.s} ${(r.n / 60).toFixed(2)} s, x=${r.w.toFixed(2)} y=${(r.y || 0).toFixed(2)} w powietrzu ${(r.air / r.n * 100) | 0}% L=${r.L.toFixed(2)}`).join('\n');
  }));
  await b.close();
})();
