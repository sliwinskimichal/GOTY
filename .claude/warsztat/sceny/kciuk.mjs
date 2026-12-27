// Zasięg kciuka: ile mm od nasady kciuka do najbliższego wygodnego punktu przycisku (24 px od jego brzegu). Pionowo telefon trzyma jedna ręka, liczy się gorsza. Poziomo trzymają obie, liczy się bliższa.
// Nasada: przy bocznej krawędzi, 7% wysokości od dołu. Hoober 2013: połowa ludzi trzyma telefon jedną ręką i bez wysiłku sięga mniej więcej jednej trzeciej ekranu.
import { MM } from './ekran.mjs';
export const kciuk = (r, w, h) => { const z = (v, a, b) => (a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v))), d = (bx) => { const by = h * .93, x = z(bx, r.x + 24, r.x + r.w - 24), y = z(by, r.y + 24, r.y + r.h - 24); return Math.hypot(bx - x, by - y) * MM; }, p = d(w * 1.02), l = d(-w * .02); return w > h ? Math.min(p, l) : Math.max(p, l); };
