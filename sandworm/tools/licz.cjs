// Ile wierzchołków i wywołań rysowania ma klatka: node tools/licz.cjs poziom '[s,...]'
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [, , tier, at] = process.argv, b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 200, height: 400 } })).newPage(); p.on('pageerror', (e) => console.log('BŁĄD', String(e).slice(0, 500)));
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html') + '#dev'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
  for (const s of JSON.parse(at)) console.log(await p.evaluate(({ s, tier }) => { const G = pb, R = G.R, x = R.x, gl = R.gl; if (R.ti !== tier) R.setTier(tier); R.scaleK = .5; R.W = 0; G.size(); G.noDraw = true; G.save.learned = true; if (G.state === 'title') G.begin(); G.bot = G.bot || new G.Bot(G.m, {}); let i = 0; while (G.m.s < s && i++ < 20000) G.frame(1 / 60); G.noDraw = false; G.frame(1 / 60);
    const A = {}; let cur = '?', calls = 0; const U = x.use; x.use = function (q, k) { cur = q.name; return U.call(this, q, k); }; const keep = {}; for (const [f, n] of [['drawArrays', (a) => a[2]], ['drawElements', (a) => a[1]], ['drawArraysInstanced', (a) => a[2] * a[3]], ['drawElementsInstanced', (a) => a[1] * a[4]]]) { keep[f] = gl[f]; gl[f] = function (...a) { calls++; A[cur] = (A[cur] || 0) + n(a); return keep[f].apply(gl, a); }; } G.frame(1 / 60); for (const f in keep) delete gl[f]; x.use = U; const tot = Object.values(A).reduce((a, c) => a + c, 0);
    return `s=${G.m.s | 0} poziom ${tier}: ${(tot / 1000).toFixed(0)} tys. wierzchołków, ${calls} wywołań: ` + Object.entries(A).sort((a, c) => c[1] - a[1]).slice(0, 12).map(([k, v]) => `${k} ${(v / 1000).toFixed(0)}`).join(', '); }, { s, tier: +tier }));
  await b.close();
})();
