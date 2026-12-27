# Plan nauki

Jednostką pracy jest jeden mały element gry, a nie rozdział notatek. Lista wszystkich elementów leży w `.claude/warsztat/katalog.md`. Liczby poniżej są liczone z plików przez `node .claude/warsztat/skille.mjs mapa`, więc nie da się ich podkolorować.

## Droga elementu

1. **Wiedza.** Rozdział w tym folderze, z liczbą i źródłem.
2. **Próba solo.** Zamknięte środowisko, w którym jest tylko ten element. Wersja zwykła kontra wersja z przepisem, pomiar i obejrzenie wyniku.
3. **Skill.** `.claude/skills/<dziedzina>-<nazwa>/`: przepis, sprawdzony kod, próba do powtórzenia, warunki odbioru, granice. Powstaje tylko wtedy, gdy przepis wygrał próbę.
4. **Próba w parze.** Element dołożony do tych, które już działają. Wychodzi wtedy to, czego solo nie widać: walka o uwagę, kolor i czas klatki.

Element, którego przepis przegrał z wersją zwykłą, też jest zamknięty: dostaje w katalogu wpis `odrzucone: powód`.

Nauka kończy się na wyraźne słowa osoby prowadzącej projekt. Do tego czasu kod gry jest zamknięty, a pilnuje tego hook. Plan całej gry powstaje na samym końcu.

## Stan

<!-- auto: początek -->
**Umiane 48, odrzucone po próbie 0, zostało 546 z 594.** Nauka: otwarta, kod gry zamknięty.

### Następny etap: Piasek

- [ ] **barwa-dwutonowa**: słońce i cień piasku to dwa różne odcienie, a nie jeden przyciemniony
- [ ] **miekki-terminator**: rozproszenie, przez które wydma nie wygląda jak plastik
- [ ] **zmarszczki-wiatrowe**: niesymetryczne zmarszczki ułożone w poprzek wiatru
- [ ] **cien-w-zmarszczkach**: zagłębienia ciemnieją nisko pod słońcem
- [ ] **zanikanie-zmarszczek**: brak mrowienia w oddali
- [ ] **daleka-powierzchnia**: utracone nierówności zamieniają się w szorstkość
- [ ] **polysk-ziaren**: pojedyncze ziarna błyskają pod słońce i nie migoczą
- [ ] **polysk-pod-slonce**: jasna tafla na grzbiecie przy niskim słońcu
- [ ] **smugi-nawiewu**: plamy świeżego piasku łamią jednolitą powierzchnię
- [ ] **ostra-gran**: krawędź wydmy ostra po jednej stronie, miękka po drugiej
- [ ] **osypywanie**: języki piasku zsuwające się po stoku
- [ ] **bruzda-z-walami**: ślad ciężkiego ciała z obwałowaniem

Do przeczytania: gdcvault.com/play/1017742 (streszczenia); 80.lv recreating-island-from-cast-away; 80.lv designing-a-stylized-desert-environment; github directed-games/directed-desert, dgreenheck/tidewater


### Kolejka

Piasek (23, 2 etapy) → Obiekty, skały, architektura (38, 4 etapy) → Postać: jeździec (25, 3 etapy) → Stworzenie: czerw (26, 3 etapy) → Animacja (20, 2 etapy) → Menu i ekrany (20, 2 etapy) → Interfejs w czasie gry (25, 3 etapy) → Pierwsze minuty (10, 1 etap) → Teren i wydmy (16, 2 etapy) → Efekty (30, 3 etapy) → Światło i cień (25, 3 etapy) → Obraz końcowy (20, 2 etapy) → Niebo (18, 2 etapy) → Burza (14, 2 etapy) → Kompozycja kadru (15, 2 etapy) → Kamera (20, 2 etapy) → Sterowanie (14, 2 etapy) → Czucie (10, 1 etap) → Fizyka i zniszczenia (18, 2 etapy) → Przeciwnicy i reżyser (14, 2 etapy) → Poziom i tempo (24, 2 etapy) → Zasady, trudność, motywacja (20, 2 etapy) → Fabuła i świat (14, 2 etapy) → Sceny filmowe i zwiastun (14, 2 etapy) → Wydajność (22, 2 etapy) → Testy i jakość (12, 1 etap) → Produkcja: od pomysłu do wydania (25, 3 etapy) → Praca z agentem (14, 2 etapy)

### Stan dziedzin

| Dziedzina | Elementów | Umiane | Odrzucone | W próbie | Do nauki | W parze | Rozdziały |
|---|--:|--:|--:|--:|--:|--:|---|
| Dźwięk | 34 | 34 | 0 | 0 | 0 | 0 | 13 |
| Muzyka | 14 | 14 | 0 | 0 | 0 | 0 | 13 |
| Piasek | 23 | 0 | 0 | 0 | 23 | 0 | 04 |
| Obiekty, skały, architektura | 38 | 0 | 0 | 0 | 38 | 0 | 05, 04 |
| Postać: jeździec | 25 | 0 | 0 | 0 | 25 | 0 | 08 |
| Stworzenie: czerw | 26 | 0 | 0 | 0 | 26 | 0 | 08 |
| Animacja | 20 | 0 | 0 | 0 | 20 | 0 | 08 |
| Menu i ekrany | 20 | 0 | 0 | 0 | 20 | 0 | 14 |
| Interfejs w czasie gry | 25 | 0 | 0 | 0 | 25 | 0 | 14 |
| Pierwsze minuty | 10 | 0 | 0 | 0 | 10 | 0 | 09, 14 |
| Teren i wydmy | 16 | 0 | 0 | 0 | 16 | 0 | 04 |
| Efekty | 30 | 0 | 0 | 0 | 30 | 0 | 06 |
| Światło i cień | 25 | 0 | 0 | 0 | 25 | 0 | 02 |
| Obraz końcowy | 20 | 0 | 0 | 0 | 20 | 0 | 02, 12 |
| Niebo | 18 | 0 | 0 | 0 | 18 | 0 | 03 |
| Burza | 14 | 0 | 0 | 0 | 14 | 0 | 03 |
| Kompozycja kadru | 15 | 0 | 0 | 0 | 15 | 0 | 07 |
| Kamera | 20 | 0 | 0 | 0 | 20 | 0 | 10 |
| Sterowanie | 14 | 0 | 0 | 0 | 14 | 0 | 10, 14 |
| Czucie | 10 | 0 | 0 | 0 | 10 | 0 | 10 |
| Fizyka i zniszczenia | 18 | 0 | 0 | 0 | 18 | 0 | 17 |
| Przeciwnicy i reżyser | 14 | 0 | 0 | 0 | 14 | 0 | 17 |
| Poziom i tempo | 24 | 0 | 0 | 0 | 24 | 0 | 09 |
| Zasady, trudność, motywacja | 20 | 0 | 0 | 0 | 20 | 0 | 18 |
| Fabuła i świat | 14 | 0 | 0 | 0 | 14 | 0 | 19 |
| Sceny filmowe i zwiastun | 14 | 0 | 0 | 0 | 14 | 0 | 20 |
| Wydajność | 22 | 0 | 0 | 0 | 22 | 0 | 11 |
| Testy i jakość | 12 | 0 | 0 | 0 | 12 | 0 | 01, 21 |
| Produkcja: od pomysłu do wydania | 25 | 0 | 0 | 0 | 25 | 0 | 21 |
| Praca z agentem | 14 | 0 | 0 | 0 | 14 | 0 | 01 |
<!-- auto: koniec -->
