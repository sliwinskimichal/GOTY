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
**Umiane 168, odrzucone po próbie 3, zostało 427 z 598.** Nauka: otwarta, kod gry zamknięty.

### Następny etap: Animacja

- [ ] **pozy-kluczowe**: kilka czytelnych póz i szybkie przejścia
- [ ] **zgniot-i-rozciagniecie**: odkształcenie, które czuć, a nie widać
- [ ] **bezczynnosc**: postać żyje, kiedy nic nie robi
- [ ] **ladowanie**: ugięcie, kurz i powrót w stałej kolejności
- [ ] **upadek**: porażka wygląda dobrze i trwa krótko
- [ ] **tkanina-na-krzywej**: tani szal z łańcucha punktów
- [ ] **petla-bez-szwu**: początek i koniec pętli są nie do znalezienia
- [ ] **animacja-w-shaderze**: ruch wierzchołków liczony przez kartę
- [ ] **animacja-z-tekstury**: nagrana symulacja odczytywana z obrazka
- [ ] **rytm-zatrzymania**: ruch zatrzymuje się w dwóch krokach
- [ ] **ruch-z-poslizgiem**: stopy nie ślizgają się po ziemi
- [ ] **przesada-do-odleglosci**: z daleka ruch musi być większy

Do przeczytania: https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games; https://www.gamedeveloper.com/game-platforms/12-principles-for-game-animation; https://www.gamedeveloper.com/design/5-tips-to-make-your-game-animations-better; media.gdcvault.com …/Anguelov_Bobby_AnimationDrivenLocomotion.pdf; …/822154Lindquist_Jonathan_The%20Inner%20Workings.pdf


### Kolejka

Animacja (12, 1 etap) → Menu i ekrany (20, 2 etapy) → Interfejs w czasie gry (25, 3 etapy) → Pierwsze minuty (10, 1 etap) → Teren i wydmy (17, 2 etapy) → Efekty (31, 3 etapy) → Światło i cień (25, 3 etapy) → Obraz końcowy (20, 2 etapy) → Niebo (18, 2 etapy) → Burza (14, 2 etapy) → Kompozycja kadru (15, 2 etapy) → Kamera (20, 2 etapy) → Sterowanie (14, 2 etapy) → Czucie (10, 1 etap) → Fizyka i zniszczenia (17, 2 etapy) → Przeciwnicy i reżyser (14, 2 etapy) → Poziom i tempo (24, 2 etapy) → Zasady, trudność, motywacja (20, 2 etapy) → Fabuła i świat (14, 2 etapy) → Sceny filmowe i zwiastun (14, 2 etapy) → Wydajność (22, 2 etapy) → Testy i jakość (12, 1 etap) → Produkcja: od pomysłu do wydania (25, 3 etapy) → Praca z agentem (14, 2 etapy)

### Stan dziedzin

| Dziedzina | Elementów | Umiane | Odrzucone | W próbie | Do nauki | W parze | Rozdziały |
|---|--:|--:|--:|--:|--:|--:|---|
| Dźwięk | 34 | 34 | 0 | 0 | 0 | 0 | 13 |
| Muzyka | 14 | 14 | 0 | 0 | 0 | 0 | 13 |
| Piasek | 24 | 24 | 0 | 0 | 0 | 16 | 04 |
| Obiekty, skały, architektura | 39 | 39 | 0 | 0 | 0 | 25 | 05, 04 |
| Postać: jeździec | 25 | 22 | 3 | 0 | 0 | 17 | 08 |
| Stworzenie: czerw | 26 | 26 | 0 | 0 | 0 | 19 | 08 |
| Animacja | 20 | 8 | 0 | 0 | 12 | 0 | 08 |
| Menu i ekrany | 20 | 0 | 0 | 0 | 20 | 0 | 14 |
| Interfejs w czasie gry | 25 | 0 | 0 | 0 | 25 | 0 | 14 |
| Pierwsze minuty | 10 | 0 | 0 | 0 | 10 | 0 | 09, 14 |
| Teren i wydmy | 17 | 0 | 0 | 0 | 17 | 0 | 04 |
| Efekty | 31 | 0 | 0 | 0 | 31 | 0 | 06 |
| Światło i cień | 25 | 0 | 0 | 0 | 25 | 0 | 02 |
| Obraz końcowy | 20 | 0 | 0 | 0 | 20 | 0 | 02, 12 |
| Niebo | 18 | 0 | 0 | 0 | 18 | 0 | 03 |
| Burza | 14 | 0 | 0 | 0 | 14 | 0 | 03 |
| Kompozycja kadru | 15 | 0 | 0 | 0 | 15 | 0 | 07 |
| Kamera | 20 | 0 | 0 | 0 | 20 | 0 | 10 |
| Sterowanie | 14 | 0 | 0 | 0 | 14 | 0 | 10, 14 |
| Czucie | 10 | 0 | 0 | 0 | 10 | 0 | 10 |
| Fizyka i zniszczenia | 18 | 1 | 0 | 0 | 17 | 0 | 17 |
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
