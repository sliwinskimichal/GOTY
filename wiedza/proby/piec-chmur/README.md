# Piec na chmury i ściany pyłu

**Pytanie:** czy telefon może pokazać chmurę z prawdziwym, wielokrotnie rozproszonym światłem?
**Odpowiedź:** tak, jeśli światło policzy się raz, poza grą. Cała ściana burzy (dwa kierunki słońca, światło nieba, krycie, odległość, dwa pioruny) mieści się w jednym szarym obrazie WebP o wadze **112 KB** [Z].

| Krok | Plik | Czas na 4 rdzeniach |
|---|---|---|
| kształt i światło | `piec.c` | kształt 30–80 s, światło 2048×800 przy 32 próbkach 165 s, trzy pioruny 9 s |
| odszumianie | `odszum.c` | 2–3 s |
| pakowanie do atlasu | `pakuj.py` | 5 s |
| strona próbna WebGL2 | `strona.html` + `zloz.py` | rozpakowanie obrazu 36–57 ms |

Przepis na ścianę: `kind=-2 sig=.2 ramp=11 vox=4 H=1600 D=1280 seed=5 kl=330 top=1080 lean=.18 amp=.60 garb=420`. Zmienna `SIATKA=plik` zapamiętuje kształt dla kolejnych kierunków słońca.
Chmura kłębiasta: `kind=2 W=2400 H=1560 D=1600 vox=8 sig=.11 ramp=14 ar=.9999 ag=.9999 ab=.9998 g=.82`, 3 s na sztukę.

## Czego nauczyła ta próba [Z]

- **Gładka duża kula wygląda jak mała kulka.** Skala bierze się z najmniejszego szczegółu. Pomógł „kalafior” liczony na powierzchni, pięć warstw półkul.
- Szczegół wszędzie jednakowy to szum. Potrzebne są 2–4 wielkie bryły z głębokim cieniem i spokojne miejsca obok bogatych.
- Światło z boku pod 8–14° daje formę. Światło od przodu daje płaską plamę.
- Piorun w chmurze liczony ścieżkami daje białe kropki. Przy setkach odbić światło zachowuje się jak ciepło: równanie dyfuzji daje czysty blask w kilka sekund.
- Z bliska (poniżej 900 m) obraz robi się miękki i potrzebuje drugiej, drobnej warstwy.

Zamknięte. Dalsze dopieszczanie dopiero przy budowie gry.
