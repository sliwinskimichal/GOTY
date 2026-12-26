# Kadry docelowe: najpierw obraz, potem silnik

**Pytanie:** co daje większy skok jakości, nowe efekty czy ułożenie kadru?
**Odpowiedź:** ułożenie kadru. Ten sam teren, ta sama trasa i ta sama kamera co w grze, a po podmianie bryłowatych wież na posągi i czerwia na łuskowanego obraz przestał wyglądać jak próba techniczna [Z].

`kadr.c` to mały renderer śledzący światło (teren z siatek wysokości, modele z trójkątów, chmury z wokseli, mgła). Kadr 206×458 powstaje w 2–4 s, 412×915 w 6–15 s, z burzą z wokseli 150 s.

| Plik | Co robi |
|---|---|
| `sceny.mjs` | składa scenę aktu na prawdziwym terenie i kamerze gry |
| `luski.mjs` | czerw z osobnych rogowych płytek, szal z symulacji tkaniny |
| `jezdziec.mjs`, `ksiezyc.mjs` | rzeźby z pola odległości |
| `modele.mjs`, `siatki.mjs` | zamiana modeli, liny, wstęgi |
| `kadr.c`, `wygladz.c`, `kolor.py` | obraz, odszumianie, barwa i cztery liczby jakości |
| `niebo.py` | panorama nieba (niedokończona, chmury giną w zapisie krycia) |

## Czego nauczyła ta próba [Z]

- **Każdy akt musi dać się streścić jednym zdaniem.** Aleja strażników z burzą za plecami. Łuk skalny, a w nim drugi łuk. Słońce między dwoma kolosami. Droga w świecącą paszczę martwego czerwia. Dłoń wystająca z wydm.
- Pod światło czytają się tylko sylwetki. Dłoń i czaszka działają od razu, a głowa bez oświetlonej twarzy wygląda jak skała.
- **Płytka zamiast wypukłości.** Łuski rysowane jako jedna falista powierzchnia miały schodki na krawędziach. Osobne płytki z grubością, kilem i własnym wychyleniem od razu wyglądają jak róg. W grze to egzemplarze jednej siatki, ok. 60 tys. trójkątów na całe ciało.
- Rząd grzebieni po obu stronach jeźdźca prowadzi wzrok wzdłuż ciała do celu.
- Szal z sinusów jest deską. Ten sam szal po trzech sekundach symulacji tkaniny ma naturalny łuk.
- Rzeźba wbita w piasek potrzebuje zaspy z ogonem po zawietrznej, inaczej wygląda jak postawiona na stole.
- Tam, gdzie obraz był pusty, brakowało nie efektu, tylko **rzeczy, o której jest ten obraz**.

Zamknięte. Kadry wracają jako wzór przy budowie poziomu.
