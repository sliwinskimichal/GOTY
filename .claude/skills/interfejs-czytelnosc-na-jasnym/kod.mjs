// Napis bez ramki, czytelny na jasnym piasku, na niebie i w burzy: ciemny obrys POD literą i krótka poświata tej samej barwy.
export const TUSZ = '28,12,3';
// obrys musi wystawać poza literę o ponad 2 px, bo cieńszego oko nie liczy jako tła. Połowa grubości chowa się pod literą: 16 px → 4,6 px, 46 px → 5,1 px, 72 px → 5,5 px
export const obrys = (px) => Math.round((4.35 + px * .016) * 10) / 10;
export const napis = (px, { barwa = '#f8ecd6', tusz = TUSZ, moc = .8 } = {}) => `font-size:${px}px;color:${barwa};paint-order:stroke fill;-webkit-text-stroke:${obrys(px)}px rgba(${tusz},${.72 * moc});text-shadow:0 0 5px rgba(${tusz},${.5 * moc})`;
// przeglądarka bez paint-order rysuje obrys NA literze: wtedy osiem cieni zamiast obrysu
export const zapas = (px, tusz = TUSZ) => { const r = obrys(px) / 2; return 'text-shadow:' + Array.from({ length: 8 }, (_, i) => `${(Math.cos(i * .785) * r).toFixed(1)}px ${(Math.sin(i * .785) * r).toFixed(1)}px 1px rgba(${tusz},.8)`).join(','); };
