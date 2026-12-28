// Kadry dzisiejszej gry bez napisów, jako tła do prób menu i interfejsu. Gra jest tylko czytana.
// node .claude/warsztat/sceny/ekrany.cjs <katalog na png> [tytul|poziom|rozmiary|szeroki|bujanie|jazda|jazdap|trasa|trasap|tlok|upadek|final]…
// Oprócz obrazu zapisuje prostokąt jeźdźca (px CSS), żeby próby wiedziały, czego nie wolno zasłonić.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), GRA = path.resolve(__dirname, '../../../sandworm/dist/index.html');
(async () => {
  const [, , kat, ...co] = process.argv, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const gra = async (w, h, dpr) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: true, isMobile: true })).newPage(); p.on('pageerror', (e) => console.log('BŁĄD', String(e).slice(0, 300)));
    await p.goto('file://' + GRA + '#dev'); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
    await p.evaluate(() => { for (const i of ['load', 'title', 'hud', 'tc', 'card', 'say', 'vig', 'blk', 'dead', 'end', 'pause']) document.getElementById(i).style.setProperty('visibility', 'hidden', 'important'); const R = pb.R; R.scaleK = 1; R.setTier(1); R.W = 0; pb.size(); document.getElementById('g').style.setProperty('--x', '0'); });
    // prostokąt jeźdźca na ekranie: rzut ośmiu rogów pudła 1,1 × 2,9 × 1,1 m (postać rysowana w skali 1,55)
    p.jezdziec = () => p.evaluate(() => { const G = pb, c = G.S.cam, N = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], D = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], e = [c.eye[0], c.eye[1], -c.eye[2]], t = [c.at[0], c.at[1], -c.at[2]], f = N([t[0] - e[0], t[1] - e[1], t[2] - e[2]]), r = N(X(f, [0, 1, 0])), u = X(r, f), k = Math.tan(c.fov / 2), a = G.w / G.h, q = G.rp(); let x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9; for (let i = 0; i < 8; i++) { const d = [q[0] + (i & 1 ? .55 : -.55) - e[0], q[1] + (i & 2 ? 2.9 : 0) - e[1], -(q[2] + (i & 4 ? .55 : -.55)) - e[2]], z = D(d, f), x = (D(d, r) / (z * k * a) * .5 + .5) * G.w, y = (.5 - D(d, u) / (z * k) * .5) * G.h; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, y0, x1, y1].map((v) => Math.round(v)); });
    p.zrzut = async (n) => { await p.evaluate(() => pb.R.gl.finish()); await p.waitForTimeout(60); await p.screenshot({ path: path.join(kat, n + '.png'), timeout: 90000 }); const j = await p.jezdziec(), g = await p.evaluate(() => { const G = pb, c = G.S.cam, m = G.m; return { kamera: { oko: [...c.eye], na: [...c.at], pole: c.fov * 57.29578 }, s: Math.round(m.s), v: +m.v.toFixed(1), burza: Math.round(m.gap), chwyt: Math.round(m.grip) }; }); fs.writeFileSync(path.join(kat, n + '.json'), JSON.stringify({ w, h, jezdziec: j, ...g })); console.log(n, w, h, JSON.stringify(j), JSON.stringify(g)); };
    p.klatki = (n) => p.evaluate((n) => { for (let i = 0; i < n; i++) { pb.noDraw = i < n - 2; pb.frame(1 / 60); } }, n);
    p.jedz = (s) => p.evaluate((s) => { const G = pb; G.save.learned = true; if (G.state === 'title') { G.begin(); G.bot = new G.Bot(G.m, {}); } G.noDraw = true; let i = 0; while (G.m.s < s && i++ < 30000) G.frame(1 / 60); G.noDraw = false; G.R.first = true; G.frame(1e-5); G.frame(1e-5); return [Math.round(G.m.s), G.state]; }, s);
    return p;
  };
  const R = {
    async tytul() { const p = await gra(412, 915, 2); await p.klatki(90); await p.zrzut('tytul'); },
    async poziom() { const p = await gra(915, 412, 2); await p.klatki(90); await p.zrzut('tytul-poziom'); },
    // ten sam tytuł na innych telefonach i na tablecie: tylko prostokąt postaci i mały obraz do porównań
    async rozmiary() { for (const [w, h] of [[360, 640], [390, 844], [430, 932], [820, 1180]]) { const p = await gra(w, h, 1); await p.klatki(90); await p.zrzut(`tytul-${w}x${h}`); await p.context().close(); } },
    // obraz do pierwszej klatki: kamera telefonu, ale pole widzenia o 12% większe i kadr szerszy, żeby pasował na każdy pionowy ekran
    async szeroki() { const p = await gra(820, 1180, 1); await p.evaluate(() => { const f = pb.front.bind(pb); pb.front = (a) => { const c = f(a, 1); c.fov = 2 * Math.atan(Math.tan(c.fov / 2) * 1.12); return c; }; }); await p.klatki(90); await p.zrzut('tytul-szeroki'); },
    // kamera tytułu kołysze się o ±0,10 rad w 48 s: osiem kadrów z pełnego okresu
    async bujanie() { const p = await gra(412, 915, 1); await p.klatki(60); for (let i = 0; i < 8; i++) { await p.klatki(362); await p.zrzut('bujanie-' + i); } },
    async jazda() { const p = await gra(412, 915, 2); await p.jedz(1500); await p.zrzut('jazda'); await p.jedz(6200); await p.zrzut('jazda-ciemna'); },
    async jazdap() { const p = await gra(915, 412, 2); await p.jedz(1500); await p.zrzut('jazda-poziom'); },
    // dziesięć miejsc z całej trasy: tła do prób interfejsu w czasie jazdy
    async trasa() { const p = await gra(412, 915, 1); let i = 0; for (const s of [400, 1500, 2700, 3600, 4700, 5600, 6600, 8100, 10000, 12400]) { await p.jedz(s); await p.zrzut('trasa-' + i++); } },
    async trasap() { const p = await gra(915, 412, 1); let i = 0; for (const s of [2700, 6600, 10000]) { await p.jedz(s); await p.zrzut('trasa-poziom-' + i++); } },
    // chwile, w których na ekranie jest najwięcej naraz (policzone z przejazdu bota): próg, wąwóz, dzwon z boku, płyta
    async tlok() { for (const [w, h, S, n] of [[412, 915, [1685, 4505, 6945, 7300], 'tlok-'], [915, 412, [1685, 7300], 'tlok-poziom-']]) { const p = await gra(w, h, 1); let i = 0; for (const s of S) { await p.jedz(s); await p.zrzut(n + i++); } await p.context().close(); } },
    async upadek() { const p = await gra(412, 915, 2); await p.jedz(2400); await p.evaluate(() => { const G = pb; G.bot = { run: () => ({ steer: .9, dive: false, spur: true }) }; let i = 0; G.noDraw = true; while (G.state === 'ride' && i++ < 9000) G.frame(1 / 60); while (G.state === 'dying' && G.T < 1.3) G.frame(1 / 60); G.noDraw = false; G.R.first = true; G.frame(1e-5); G.frame(1e-5); }); await p.zrzut('upadek'); },
    async final() { const p = await gra(412, 915, 2); await p.jedz(13995); await p.evaluate(() => { const G = pb; let i = 0; G.noDraw = true; while (!G.shown && i++ < 3000) G.frame(1 / 60); G.noDraw = false; G.R.first = true; G.frame(1e-5); G.frame(1e-5); }); await p.zrzut('final'); },
  };
  for (const c of co.length ? co : Object.keys(R)) await R[c](); await b.close();
})().catch((e) => { console.log('PADŁO', String(e.stack || e).slice(0, 900)); process.exit(1); });
