// Prawdziwe kadry gry z nieba oddzielonym od reszty: tło bez masywu na horyzoncie i miękka maska nieba. Pozwala podmieniać cel, chmury albo burzę za plecami gotowej sceny. Gra jest tylko czytana, zmiana shadera żyje w pamięci przeglądarki.
// node .claude/warsztat/sceny/niebo.cjs <katalog na png> → niebo-, czarne- i dzis-0…11.png, potem: python3 .claude/warsztat/sceny/niebo.py <katalog>
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), GRA = path.join(__dirname, '../../..', 'sandworm', 'dist', 'index.html');
const MIEJSCA = [120, 1000, 2400, 3600, 4700, 5600, 7000, 8300, 8900, 10300, 11900, 13300];
const PODMIANY = { niebo: [['float mk=smoothstep(.0012,-.0012,el-hh)*', 'float mk=0.*']], czarne: [['o=vec4(max(c,0.),1.);', 'o=vec4(0.,0.,0.,1.);']], dzis: [] };
(async () => {
  const [, , kat, tylko] = process.argv, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), html = fs.readFileSync(GRA, 'utf8');
  const jedna = async (co) => {
    let h = html; for (const [a, c] of PODMIANY[co]) { if (h.split(a).length !== 2) throw new Error('nie ma w grze: ' + a); h = h.replace(a, () => c); }
    const p = await (await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', (e) => console.log('BŁĄD', String(e).slice(0, 300)));
    await p.addInitScript(() => { let z = 7; Math.random = () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
    await p.route('**/*', (r) => (r.request().url().endsWith('/gra.html') ? r.fulfill({ contentType: 'text/html', body: h }) : r.abort())); await p.goto('http://gra.test/gra.html#dev'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
    await p.evaluate(() => { const R = pb.R; R.scaleK = 1; R.setTier(1); R.W = 0; pb.size(); document.getElementById('g').style.setProperty('--x', '0'); pb.klatka = pb.frame.bind(pb); });
    for (const [i, s] of MIEJSCA.entries()) {
      const w = await p.evaluate(([s]) => { const G = pb, f = G.klatka; G.frame = f; G.save.learned = true; if (G.state === 'title') { G.begin(); G.bot = new G.Bot(G.m, {}); } G.noDraw = true; let n = 0; while (G.m.s < s && n++ < 30000) f(1 / 60); G.noDraw = false; G.R.first = true; f(1e-5); f(1e-5); const c = G.S.cam, u = G.R.gl.canvas.toDataURL('image/png'); G.frame = () => {}; return { u, o: { s: Math.round(G.m.s), x: +G.m.x.toFixed(1), kamera: { oko: [...c.eye], na: [...c.at], pole: c.fov * 57.29578 }, wrota: [G.m.C.center(14000), 14000] } }; }, [s]);
      fs.writeFileSync(path.join(kat, `${co}-${i}.png`), Buffer.from(w.u.split(',')[1], 'base64')); fs.writeFileSync(path.join(kat, `${co}-${i}.json`), JSON.stringify(w.o)); console.log(co, i, w.o.s);
    }
  };
  await Promise.all((tylko ? [tylko] : ['niebo', 'czarne', 'dzis']).map(jedna)); await b.close();
})().catch((e) => { console.log('PADŁO', String(e.stack || e).slice(0, 900)); process.exit(1); });
