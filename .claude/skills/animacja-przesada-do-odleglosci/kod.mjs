// Im mniejsza postać na ekranie, tym mocniej odchodzi od pozy spoczynkowej. Z bliska ruch jest prawdziwy, z daleka przerysowany, a gracz widzi to samo.
const { max, min } = Math;
// px – wysokość postaci w px CSS. Od `pelna` w górę mnożnik 1; niżej rośnie, najwyżej do `naj`
export const przesada = (px, { pelna = 107, naj = 1.9, moc = .62 } = {}) => min(naj, max(1, (pelna / max(px, 1)) ** moc));
// poza i spoczynek jako tablice liczb, zakres [[od, do], …] – granice ciała, za które nie wolno wyjść
export const wyostrz = (poza, spoczynek, k, zakres = null) => poza.map((v, i) => { const w = spoczynek[i] + (v - spoczynek[i]) * k; return zakres ? max(zakres[i][0], min(zakres[i][1], w)) : w; });
// ruch też: amplituda drgań i oddechu tak, by na ekranie miała co najmniej `widac` px; m – prawdziwa amplituda w metrach, naMetr – px na metr
export const widoczna = (m, naMetr, widac = 2, najwyzej = 4) => max(m, min(m * najwyzej, widac / naMetr));
