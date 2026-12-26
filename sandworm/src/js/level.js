// Pełny poziom: 14 km w pięciu aktach. Współrzędne (u, s): u = odchylenie od osi trasy.
import { rng } from './math.js';
export const KIND = { tower: 0, column: 1, arch: 2, wall: 3, ridge: 4, slab: 5, fang: 6, rib: 7, decor: 8 };

export function makeLevel() {
  const L = { solids: [], amber: [], prompts: [], strikes: [], bells: [], mesas: [], events: [], flats: [] };
  const R = rng(20261);
  const add = (k, u, s, o) => { const e = Object.assign({ k, u, s, r: 5, h: 30, hit: false }, o); L.solids.push(e); return e; };
  const T = (u, s, h = 58, w = 10) => add('tower', u, s, { r: w * 0.5 + 1.2, h, w });
  const K = (u, s, h = 20) => add('column', u, s, { r: 2.6, h });
  const wall = (u, s, len = 40, h = 7) => add('wall', u, s, { len, h, r: 3 });
  const fang = (u, s, r = 7, h = 26) => add('fang', u, s, { r, h });
  const ridge = (s, h = 5.5, u = 0, len = 270) => { L.flats.push([s, 150, 0.38]); return add('ridge', u, s, { len, h, r: 4 }); };
  const slab = (s, clear = 4.8, u = 0, len = 270, d = 12) => { L.flats.push([s, 130, 0.3]); for (const q of [-102, -34, 34, 102]) add('fang', u + q, s, { r: 4, h: clear + 7, pillar: true }); return add('slab', u, s, { len, clear, h: clear + 6, r: d / 2 }); };
  const arch = (u, s, span = 32, h = 34, bell = false) => {
    const e = add('arch', u, s, { span, h, r: 3.4, bell: -1 });
    if (bell) { e.bell = L.bells.length; L.bells.push({ u, s, y: h - 17.5, rung: false, i: e.bell }); }
    return e;
  };
  const A = (u, s, y = 4.2) => L.amber.push({ u, s, y, got: false });
  const line = (u0, s0, u1, s1, n, y = 4.2) => { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0; A(u0 + (u1 - u0) * t, s0 + (s1 - s0) * t, y); } };
  const sine = (s0, s1, n, amp, per, ph = 0, u = 0, y = 4.2) => { for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * i / (n - 1); A(u + amp * Math.sin((s - s0) / per + ph), s, y); } };
  const jump = (u, s, n = 7) => { for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1; A(u, s + t * 48, 15.5 - 9 * t * t); } };
  const dive = (u, s0, s1, n) => line(u, s0, u, s1, n, 1.0);
  const say = (s, id) => L.prompts.push({ s, id, done: false });

  // I. Zew: nauka przez granie.
  say(70, 'steer'); sine(190, 480, 13, 27, 62);
  say(500, 'ram'); line(0, 530, 0, 640, 5); T(0, 690, 56); K(-38, 660); K(36, 668, 15); K(48, 700, 22);
  sine(770, 960, 8, -30, 122); wall(-34, 1010, 46, 7); T(28, 1060, 48);
  say(1190, 'dive'); dive(0, 1330, 1470, 7); slab(1400, 4.8);
  say(1600, 'leap'); dive(0, 1665, 1748, 5); jump(0, 1805); ridge(1805, 5);
  say(1960, 'spur'); line(0, 1960, 0, 2130, 9); T(-24, 2170, 52); T(24, 2215, 62); wall(0, 2262, 36, 6);
  jump(30, 2352, 5); arch(30, 2352, 34, 36, true);

  // II. Miasto bez imion: gęste ruiny, prędkość za chwyt.
  for (let i = 0; i < 11; i++) { K(-17, 2620 + i * 27, 16 + R() * 10); K(17, 2620 + i * 27, 16 + R() * 10); }
  sine(2610, 2890, 11, 0, 50); wall(0, 2950, 60, 8);
  [[-42, 3040, 60], [28, 3085, 66], [-8, 3160, 52], [58, 3205, 74], [-66, 3222, 70], [10, 3290, 58]].forEach((a) => T(a[0], a[1], a[2]));
  line(-42, 2990, -8, 3140, 6); line(-8, 3185, 10, 3270, 4);
  say(3330, 'fang'); fang(0, 3440, 8, 30); fang(-52, 3490, 7, 24); fang(48, 3500, 7, 27); line(20, 3390, 24, 3480, 5);
  arch(-18, 3590, 34, 34); arch(14, 3700, 34, 34); arch(-10, 3815, 34, 38, true);
  line(-18, 3560, -18, 3600, 3); line(-2, 3640, 14, 3710, 4); jump(-10, 3815, 5);
  dive(0, 3925, 4040, 6); slab(3985);
  for (let i = 0; i < 7; i++) { T(-34 - (i % 2) * 8, 4120 + i * 58, 50 + R() * 26); T(34 + ((i + 1) % 2) * 8, 4146 + i * 58, 50 + R() * 26); }
  wall(0, 4180, 34, 7); wall(0, 4300, 34, 8); wall(0, 4420, 34, 9); sine(4110, 4500, 14, 12, 42);
  dive(0, 4560, 4632, 4); jump(0, 4690); ridge(4690, 5.5);
  [[-24, 4810], [24, 4868], [-20, 4926], [26, 4986], [-26, 5046]].forEach((a, i) => fang(a[0], a[1], 7, 22 + i * 2)); sine(4790, 5070, 12, 24, 57);
  say(5075, 'colossus'); line(0, 5100, 0, 5190, 5); add('tower', 0, 5250, { r: 10.5, h: 104, w: 19, big: true });
  T(-52, 5340, 60); T(52, 5352, 66); arch(0, 5430, 40, 38); sine(5310, 5560, 9, 16, 60);

  // III. Bazaltowe kły: wąski kanion, rytm skok, nurkowanie, skok.
  for (let i = 0; i < 9; i++) fang((i % 2 ? 1 : -1) * (19 + (i % 3) * 4), 5740 + i * 50, 6.5, 22 + (i * 7) % 12);
  sine(5715, 6165, 18, 21, 50 / Math.PI, 0);
  dive(0, 6165, 6232, 4); jump(0, 6290); ridge(6290, 5.5); dive(0, 6385, 6470, 5); slab(6435); jump(0, 6522); ridge(6522, 6);
  [[-45, 6705], [8, 6728], [48, 6764], [-40, 6808], [32, 6842], [-58, 6860], [0, 6905]].forEach((a) => fang(a[0], a[1], 7, 24 + R() * 12));
  T(-18, 6750, 54); T(56, 6815, 60); T(-32, 6890, 50); line(-20, 6690, -18, 6740, 3); line(4, 6800, 2, 6860, 3);
  dive(18, 6950, 7015, 4); jump(18, 7075); ridge(7075, 5.5); arch(18, 7079, 34, 37, true);
  dive(0, 7180, 7350, 9); slab(7215); slab(7265); slab(7315);
  jump(0, 7403); ridge(7403, 6);
  L.events.push({ s: 7780, k: 'wild', dir: 1 }); sine(7560, 7980, 14, 30, 70); say(7560, 'wild');
  [[-30, 8060], [22, 8094], [-8, 8142], [44, 8170], [-46, 8186], [12, 8232], [-24, 8276], [36, 8300]].forEach((a) => fang(a[0], a[1], 6.5, 24 + R() * 10));
  wall(-16, 8350, 30, 7); wall(24, 8400, 30, 8); T(0, 8372, 48); line(8, 8050, 6, 8190, 5); line(-16, 8310, -16, 8360, 3);
  dive(0, 8465, 8535, 4); slab(8500); jump(0, 8588); ridge(8588, 6.5);

  // IV. Oko burzy: widać tylko bursztyn i błyskawice.
  say(8840, 'storm'); sine(8900, 9480, 22, 34, 84); // bezpieczna linia prowadzi między piorunami
  for (let i = 0; i < 11; i++) { const s = 8960 + i * 50, c = 34 * Math.sin((s - 8900) / 84); L.strikes.push({ s, u: c + (i % 2 ? 34 : -34), done: 0 }); }
  dive(0, 9555, 9630, 5); slab(9595); jump(0, 9682); ridge(9682, 5.5);
  for (let i = 0; i < 8; i++) { const u = 24 * Math.sin(i * 0.9); K(u + 15, 9860 + i * 34, 18); K(u - 15, 9860 + i * 34, 18); A(u, 9860 + i * 34); }
  T(0, 10140, 58);
  for (let i = 0; i < 20; i++) { const s = 10250 + i * 24, w = 25 - i * 0.35; add('rib', -w, s, { r: 2.4, h: 26, side: -1, w, i }); add('rib', w, s, { r: 2.4, h: 26, side: 1, w, i }); }
  sine(10240, 10730, 20, 9, 52); L.flats.push([10490, 420, 0.5]);
  jump(0, 10805, 5); arch(0, 10805, 36, 37, true);
  sine(10900, 11330, 17, -36, 72); for (let i = 0; i < 9; i++) { const s = 10950 + i * 46, c = -36 * Math.sin((s - 10900) / 72); L.strikes.push({ s, u: c + (i % 2 ? -32 : 32), done: 0 }); }
  fang(0, 11010, 6.5, 26); fang(6, 11235, 6.5, 26);
  L.events.push({ s: 11130, k: 'wild', dir: -1 });
  dive(0, 11395, 11440, 3); jump(0, 11500); ridge(11500, 5.5); dive(0, 11590, 11690, 5); slab(11640);

  // V. Wrota: sprint o zachodzie słońca.
  say(11830, 'gate'); line(0, 11850, 0, 12010, 8);
  for (let i = 0; i < 8; i++) { const s = 12060 + i * 96, u = 30 * Math.sin(i * 1.15); if (i % 3 === 1) wall(u, s, 44, 7 + i * 0.4); else T(u, s, 52 + i * 5); K(u - 26, s + 22, 20); K(u + 26, s + 28, 22); A(u, s - 46); A(u, s - 30); A(u, s - 14); }
  dive(-14, 12905, 12985, 4); jump(-14, 13045); ridge(13045, 6); arch(-14, 13049, 34, 38, true);
  [[-22, 13170], [22, 13226], [-20, 13282], [22, 13338], [-20, 13394]].forEach((a, i) => fang(a[0], a[1], 6.5, 24 + i * 3)); sine(13148, 13420, 11, 22, 56 / Math.PI * 1.02);
  dive(0, 13500, 13600, 5); slab(13552); wall(0, 13690, 70, 9); T(-22, 13740, 60); T(22, 13740, 60);
  dive(0, 13800, 13870, 4); jump(0, 13990, 9); L.flats.push([14000, 260, 0.3]);

  // Tło poza trasą: ruiny, których nie da się dotknąć, i skalne ostańce.
  const deco = (n, a, b, f) => { for (let i = 0; i < n; i++) { const s = a + (b - a) * (i + R()) / n, sd = R() < 0.5 ? -1 : 1; f(sd, s); } };
  deco(26, 2350, 5600, (d, s) => add('decor', d * (175 + R() * 260), s, { what: R() < 0.7 ? 'tower' : 'arch', h: 44 + R() * 50, w: 9 + R() * 5, span: 30 + R() * 16 }));
  deco(7, 300, 2300, (d, s) => add('decor', d * (190 + R() * 300), s, { what: R() < 0.6 ? 'tower' : 'arch', h: 40 + R() * 46, w: 9 + R() * 4, span: 34 + R() * 20 }));
  deco(10, 11900, 13500, (d, s) => add('decor', d * (170 + R() * 260), s, { what: R() < 0.7 ? 'tower' : 'arch', h: 50 + R() * 50, w: 10 + R() * 4, span: 34 + R() * 20 }));
  deco(20, -500, 5500, (d, s) => L.mesas.push({ u: d * (430 + R() * 1000), s, r: 60 + R() * 120, h: 40 + R() * 90, v: Math.floor(R() * 3), a: R() * 6.28 }));
  deco(46, 5560, 8860, (d, s) => { const near = R() < 0.62; L.mesas.push({ u: d * (near ? 150 + R() * 60 : 300 + R() * 700), s, r: near ? 34 + R() * 26 : 70 + R() * 110, h: near ? 42 + R() * 56 : 70 + R() * 110, v: Math.floor(R() * 3), a: R() * 6.28 }); });
  deco(14, 8900, 11700, (d, s) => L.mesas.push({ u: d * (210 + R() * 300), s, r: 40 + R() * 70, h: 30 + R() * 80, v: Math.floor(R() * 3), a: R() * 6.28 }));
  deco(20, 11900, 13800, (d, s) => L.mesas.push({ u: d * (300 + R() * 800), s, r: 60 + R() * 120, h: 50 + R() * 110, v: Math.floor(R() * 3), a: R() * 6.28 }));
  L.solids.sort((a, b) => a.s - b.s); L.solids.forEach((e, i) => { e.id = i; });
  L.amber.sort((a, b) => a.s - b.s); L.mesas.sort((a, b) => a.s - b.s);
  return L;
}
