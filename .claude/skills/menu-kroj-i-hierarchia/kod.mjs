// Trzy wielkości pisma na wszystkich ekranach: wielkie do jednej rzeczy na ekranie, zwykłe do tego, co gracz ma zrobić, drobne do reszty. Dwa kroje i dwie grubości.
export const PISMO = { wielkie: 72, zwykle: 20, drobne: 16 };
export const css = `:root{--wielkie:min(72px,18vw,20vh);--zwykle:20px;--drobne:16px;--ozdobny:'Arsenal SC',Georgia,serif;--tekst:'National Park',system-ui,sans-serif}`;
// zmienna dla dowolnej wielkości z projektu: najbliższa z trzech, licząc w proporcjach
export const najblizsza = (px) => Object.entries(PISMO).reduce((a, [k, v]) => (Math.abs(Math.log(px / v)) < Math.abs(Math.log(px / PISMO[a])) ? k : a), 'drobne');
// przepisuje gotowy styl na trzy wielkości (font-size i skrót font). Krój ozdobny zostaje tylko przy wielkich
export const ujednolic = (style) => style.replace(/font-size:\s*([\d.]+)px/g, (_, p) => `font-size:var(--${najblizsza(+p)})`).replace(/font:([^;}]*?)([\d.]+)px/g, (_, a, p) => `font:${a}var(--${najblizsza(+p)})`);
// kontrola w przeglądarce: jakie wielkości, grubości i kroje naprawdę są na ekranie. Uruchom w stronie i przerwij składanie gry, gdy wielkości jest więcej niż trzy
export function spis(korzen = document.body) { const W = {}, G = new Set(), K = new Set(); let naj = 99; for (const x of korzen.querySelectorAll('*')) { if (![...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || !x.getClientRects().length) continue; const s = getComputedStyle(x), p = Math.round(parseFloat(s.fontSize) * 10) / 10; if (s.visibility === 'hidden' || !p) continue; W[p] = (W[p] ?? 0) + 1; G.add(s.fontWeight); K.add(s.fontFamily.split(',')[0].replace(/["']/g, '')); naj = Math.min(naj, p); } return { wielkosci: W, grubosci: [...G], kroje: [...K], naj }; }
