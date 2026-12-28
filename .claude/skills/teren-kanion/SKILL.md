---
name: teren-kanion
description: Wąwóz w płaskowyżu, który ściska kadr, daje poczuć prędkość i otwiera się za zakrętem, a nigdy nie wchodzi na pas jazdy. Sięgnij, gdy cała trasa jest tak samo szeroka, gdy 60 m/s wygląda jak spacer albo gdy strome zbocze na siatce terenu przypomina skałę przykrytą prześcieradłem.
disable-model-invocation: true
metadata:
  dziedzina: teren
  pokoje: uklad, tresc
  sprawdzony: 2026-12-28
---

# Kanion

## Problem

Na otwartej pustyni nad horyzontem prawie nic się nie rusza, więc prędkości nie widać. Ściany z szumu to poprawiają, ale wchodzą na drogę, u nas o 32 m, a zwykła siatka terenu gubi na nich żleby i półki.

## Przepis

1. Zacznij od drogi. Jej łuk musi odejść od prostej o co najmniej 1,3 odległości ściany od osi. Inaczej wyjście widać już od wejścia i nie ma czego odsłonić.
2. Opisz skałę jedną liczbą: jak głęboko w niej leży punkt. Stopa ściany stoi 6 m za pasem jazdy, a wszystko inne wcina się w głąb, więc droga nigdy się nie zwęża.
3. Zamień głębokość na wysokość: 13 m osypiska, potem twarde ławy prawie pionowo, a miękkie skosem. Ściana wysoka na 150 m cofa się razem o 58 m.
4. Żleby tnij tam, gdzie szum przechodzi przez zero: średnio co 33 m na 11 m w głąb i co 13 m na 5 m.
5. Ostrogi ustaw na przemian, raz z lewej, raz z prawej, co 180 m.
6. Wysoką ścianę (150 m) daj po zewnętrznej stronie łuku, naprzeciw słońca. Od strony słońca zostaw niską (70 m), żeby światło sięgało prawie do stopy tej wysokiej.
7. Niech ściana rośnie przez cały wąwóz i będzie najwyższa tuż przed wyjściem.
8. Rysuj ją jako osobną wstęgę: kolumny tam, gdzie ściana się załamuje, rzędy na granicach ław. Zwykły teren dostaje grunt i płaskowyż dopiero za krawędzią (`podklad`).

## Kod

const k = new Kanion(pas, { od, do: kon, H: [70, 150] });               // pas(s): połowa szerokości drogi; H: prawa i lewa
const l = luk(srodek, od + k.lej, kon, pas(kon) + k.luz);               // poniżej 1,3 droga jest za prosta
const { P, T } = k.wstega();                                            // u, wysokość nad gruntem, s; dodaj oś drogi i grunt
const teren = (u, s) => grunt(u, s) + k.podklad(u, s);                  // dla zwykłej siatki; do map cienia i nieba: k.wysokosc(u, s)

## Próba

Czy kanion ściska obraz, przyspiesza jazdę i na końcu nagle otwiera widok?

| Miara | zwykła wersja | pionowe ściany w stałej odległości | ściany z szumu | przepis na prostej drodze | przepis | Warunek |
|---|--:|--:|--:|--:|--:|---|
| widoczny ruch nad horyzontem, zmiana jasności w 0,1 s | 0,41 | 0,49 | 4,5 | 1,2 | 7,2 | > 3 |
| ile obrazu nad horyzontem zajmują bliskie ściany (%) | 20,6 | 80,1 | 63,5 | 19 | 55 | > 45 |
| ile obrazu odsłania się w 1,5 s (%) | 10,2 | 37,4 | 33,3 | 7 | 32,1 | > 25 |
| drogę widać naprzód co najmniej (s) | 5,3 | 5,3 | 5,3 | 5,3 | 5,3 | > 2 |
| najmniejszy zapas między ścianą a pasem jazdy (m) | null | 6,1 | −32 | 7,7 | 7,7 | > 0 |
| ściana na ekranie obok swojego wzoru (px) | null | 0,38 | 1,7 | 0,81 | 0,81 | < 1,5 |
| trójkąty ścian | 0 | 0 | 0 | 9946 | 9946 | < 14 000 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba teren-kanion`. Cztery miejsca przejazdu, słońce 15° z prawej. Zwykła wersja: łagodne wydmy z lewej, reszta to puste niebo. Ściany z szumu: iglice i duże gładkie, ciemne plamy. Przepis: jasna ściana z poziomymi półkami i pionowymi żlebami, coraz wyższa. Na czwartym kadrze ściana znika i zostaje otwarta pustynia.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Proste pionowe ściany: zabierają najwięcej nieba (80%), ale są gładkie, więc ruchu prawie nie widać (0,49 wobec 0,41 na pustyni). Ten sam kanion na prostej drodze: ściana stoi poza kadrem pionowego telefonu i nic się nie odsłania. Droga przesunięta w bok w kształcie litery S: daje tylko połowę potrzebnego łuku. Łuk skręcający od słońca: widok zamyka ściana w cieniu i ruchu jest trzy razy mniej.

## Odbiór

- [ ] W najciaśniejszym miejscu bliskie ściany zajmują około połowy obrazu nad horyzontem.
- [ ] Z wejścia nie widać wyjścia, a za łukiem widok otwiera się w około półtorej sekundy.
- [ ] Żadna skała nie wystaje na pas jazdy.
- [ ] Na ścianie widać półki i żleby, a między nią i piaskiem nie ma szczeliny.
- [ ] Drogę widać co najmniej 2 s naprzód w każdym miejscu wąwozu.

## Granice

Dzisiejsza trasa nie ma takiego łuku. W wąskim miejscu na 10,2–10,7 km odchyla się od prostej o 2 m, a najmocniej o 62 m na 1100 m, tam gdzie pas jest dwa razy szerszy. Kanion wymaga więc zmiany drogi, czyli osobnej decyzji i nowych przejazdów botów. W pionowym telefonie ściana znika z kadru około 185 m przed swoim końcem. Odsłonięcie w ułamku sekundy wymagałoby mostu skalnego nad drogą albo zasłony z pyłu, co wynika z rachunku, a nie z próby. Przewieszek ani jaskiń nie ma. Z bliska potrzebny jest jeszcze materiał skały.

## Źródło

[Z] (zwykła → pionowe ściany → szum → przepis na prostej drodze → przepis) widoczny ruch nad horyzontem, czyli zmiana jasności w 0,1 s, 0,41 → 0,49 → 4,5 → 1,2 → 7,2; bliskie przeszkody w obrazie nad horyzontem 21 → 80 → 64 → 19 → 55%; odsłonięcie w 1,5 s 10 → 37 → 33 → 7 → 32%; zapas do pasa jazdy 6 → −32 → 8 → 8 m; siatka obok wzoru 0,4 → 1,7 → 0,8 px; 9946 trójkątów w 24 ms, 0,1% pikseli skały bez trójkąta. [K] wąwóz jako jedna funkcja wysokości, żleby wcinane tylko w ścianę, te same ławy dla kształtu i koloru, ściana na rzadkiej siatce jak przykryta tkaniną: alaric-visi/wayfarer-canyon-run, MIT. [K] najpierw przejezdność, potem ściany: sigman78/canyonworks, bez licencji, więc tylko obserwacja.
