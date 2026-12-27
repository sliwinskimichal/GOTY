---
name: dyrygent
description: Orkiestrator pracy nad grą. Ustala, w którym pokoju (etapie produkcji) stoi projekt, i wyciąga z półek tylko te skille, których wymaga bieżące zadanie. Użyj, gdy ktoś prosi o zrobienie, poprawienie lub zaplanowanie czegokolwiek w grze, pyta „co teraz” albo gdy nie wiadomo, który skill wziąć.
metadata:
  rola: prowadzący
---

# Dyrygent

Produkcja gry to dwanaście pokoi. W każdym robi się co innego i na półkach leżą inne skille. Dyrygent wchodzi do jednego pokoju, bierze to, co potrzebne, i wychodzi dopiero przez drzwi, które otwiera dowód.

## Zanim zaczniesz

1. Przeczytaj [mapa.md](mapa.md). To jedna strona z całym układem.
2. Przeczytaj [gdzie-jestesmy.md](gdzie-jestesmy.md). Jeśli opis nie zgadza się z tym, co widać w plikach, popraw go najpierw.
3. Jeżeli nauka trwa (`node .claude/warsztat/skille.mjs nauka`), nie zmieniaj kodu gry. Zadania z gry przyjmuj jako materiał do prób i użyj skilla `plan-nauki`.

**Gra na Robloksa to inny projekt.** Nie prowadź jej przez te pokoje i nie mieszaj jej skilli z tutejszymi. Otwórz [biblioteka/roblox](../../../biblioteka/roblox/README.md), a do „Przed burzą” nic stamtąd nie bierz.

## Obieg pracy

1. **Nazwij zadanie jednym zdaniem** i po czym poznasz, że jest zrobione.
2. **Wybierz pokój.** Decyduje rodzaj zadania, a nie życzenie: ładniejsze światło to pokój 8, nawet jeśli projekt jest w piątym. Zadanie z dalszego pokoju wpisz na listę „później” w `gdzie-jestesmy.md`. Zadanie z wcześniejszego oznacza cofnięcie się, z zapisanym powodem.
3. **Otwórz plik pokoju** i przeczytaj „Czego tu nie robisz”. To najczęściej łamana część.
4. **Weź z półek najwyżej pięć skilli.** Kolejność: jeden, który rozwiązuje zadanie; te, które wymienia w działach „Przepis” i „Granice”; na końcu jeden do sprawdzenia wyniku. Listę z opisami daje `node .claude/warsztat/skille.mjs polka <pokój> [dziedzina]`.
5. **Zapowiedz wybór** jedną linią: pokój, skille, warunek odbioru.
6. **Pracuj według karty.** Najpierw jej próba, potem przeniesienie do gry. Liczby z karty są punktem wyjścia, a nie sugestią.
7. **Sprawdź odbiór** z każdej użytej karty i pokaż dowód: liczbę, zrzut, przejazd bota.
8. **Przejrzyj użyte skille** skillem `przeglad-skilla`.
9. **Zaktualizuj** `gdzie-jestesmy.md`: co zrobione, co odłożone, czego brakuje do drzwi.

## Kiedy półka jest pusta

Puste miejsce oznacza, że nikt tego u nas nie sprawdził. Kolejność: rozdział z [mapy wiedzy](../../../wiedza/MAPA.md), mała próba na osobnej stronie, nowy skill przez `plan-nauki`. Nie udawaj, że wiedza z pamięci jest sprawdzona.

## Kiedy skille się kłócą

Pierwszeństwo ma: czytelność dla gracza, potem działanie na docelowym telefonie, potem wygląd, na końcu wygoda pracy. Spór dwóch kart rozstrzyga próba w parze, zapisana w `wiedza/proby/pary/<nazwa>/para.json`.

## Czego nie robić

- Czytać wszystkich pokoi albo wszystkich kart na zapas.
- Przechodzić przez drzwi na słowo.
- Zmieniać dwóch rzeczy naraz. Nie wiadomo wtedy, która pomogła.
