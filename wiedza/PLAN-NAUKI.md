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
**Umiane 98, odrzucone po próbie 0, zostało 497 z 595.** Nauka: otwarta, kod gry zamknięty.

### Następny etap: Obiekty, skały, architektura

- [ ] **skan-do-gry**: z darmowego skanu do lekkiej siatki
- [ ] **uproszczenie-siatki**: mniej trójkątów przy tej samej sylwetce
- [ ] **mapa-cienia-i-normalnych**: szczegół ze skanu wypalony do tekstury
- [ ] **pakowanie-siatek**: modele w jednym pliku HTML
- [ ] **poziomy-szczegolu**: wymiana modelu bez przeskoku
- [ ] **powielanie-bez-kopii**: to samo użyte sto razy i nikt nie widzi
- [ ] **rozpad-na-kawalki**: budowla przygotowana do zawalenia
- [ ] **proporcje-budowli**: drzwi, stopnie i poręcze mówią, jak duże jest całe
- [ ] **proporce-i-tkaniny**: ruch w martwej architekturze
- [ ] **krzewy-i-suche-galezie**: rzadkie życie, które daje skalę
- [ ] **latarnie-i-ogien**: ciepły punkt w zimnym cieniu
- [ ] **styl-jednej-kultury**: trzy kształty powtarzane w każdej budowli

Do przeczytania: github img2threejs/img2threejs (geometria, materiały); xr843/insect-world (budowniczowie); 80.lv building-a-desert-scene-with-modular-kit; 80.lv journey-to-houdini-mastery; 80.lv shadow-of-the-colossus-style-world; tiny-jain/build-for-curiosity


### Kolejka

Obiekty, skały, architektura (12, 1 etap) → Postać: jeździec (25, 3 etapy) → Stworzenie: czerw (26, 3 etapy) → Animacja (20, 2 etapy) → Menu i ekrany (20, 2 etapy) → Interfejs w czasie gry (25, 3 etapy) → Pierwsze minuty (10, 1 etap) → Teren i wydmy (16, 2 etapy) → Efekty (30, 3 etapy) → Światło i cień (25, 3 etapy) → Obraz końcowy (20, 2 etapy) → Niebo (18, 2 etapy) → Burza (14, 2 etapy) → Kompozycja kadru (15, 2 etapy) → Kamera (20, 2 etapy) → Sterowanie (14, 2 etapy) → Czucie (10, 1 etap) → Fizyka i zniszczenia (18, 2 etapy) → Przeciwnicy i reżyser (14, 2 etapy) → Poziom i tempo (24, 2 etapy) → Zasady, trudność, motywacja (20, 2 etapy) → Fabuła i świat (14, 2 etapy) → Sceny filmowe i zwiastun (14, 2 etapy) → Wydajność (22, 2 etapy) → Testy i jakość (12, 1 etap) → Produkcja: od pomysłu do wydania (25, 3 etapy) → Praca z agentem (14, 2 etapy)

### Stan dziedzin

| Dziedzina | Elementów | Umiane | Odrzucone | W próbie | Do nauki | W parze | Rozdziały |
|---|--:|--:|--:|--:|--:|--:|---|
| Dźwięk | 34 | 34 | 0 | 0 | 0 | 0 | 13 |
| Muzyka | 14 | 14 | 0 | 0 | 0 | 0 | 13 |
| Piasek | 24 | 24 | 0 | 0 | 0 | 16 | 04 |
| Obiekty, skały, architektura | 38 | 26 | 0 | 0 | 12 | 0 | 05, 04 |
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
