// Dźwięk i obraz w tej samej chwili: zdarzenia, które widać z wyprzedzeniem (skok, uderzenie w kolumnę), planuje się wcześniej o opóźnienie głośnika.
// obraz – ile sekund mija od policzenia klatki do jej pokazania (zwykle dwie klatki)
export const opoznienie = (ctx) => Math.min(.3, Math.max(0, (ctx.outputLatency || ctx.baseLatency || .02)));
// za – za ile sekund gry nastąpi zdarzenie; zwraca czas do source.start(); wołać, gdy za spadnie poniżej wyprzedzenia
export const kiedy = (ctx, za, obraz = .033) => Math.max(ctx.currentTime, ctx.currentTime + za + obraz - opoznienie(ctx));
export const wyprzedzenie = (ctx, klatka = .0167, obraz = .033) => Math.max(0, opoznienie(ctx) - obraz) + klatka * 2;
