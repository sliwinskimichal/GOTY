# Mapa pokoi

Plik tworzy `skille.mjs mapa`. Opisy pokoi zmieniaj w `pokoje/`, a przypisanie skilli do pokoi w `.claude/warsztat/katalog.md`.

```
 KORYTARZ: mapa, stan projektu, pomiar, zapis, przegląd skilli
    │
 [1 Pomysł] → [2 Prototyp] → [3 Wycinek] → [4 Plan]
                                              ║ brama: „budujemy”
 [8 Uroda] ← [7 Treść] ← [6 Rozgrywka] ← [5 Układ]
    ║ brama: alfa (wszystko jest w środku)
 [9 Szlif] → [10 Stabilność]
                 ║ brama: kandydat (tylko działające i sprawdzone)
              [11 Wydanie] → [12 Po wydaniu]
```

| Nr | Pokój | Co się w nim robi | Drzwi dalej otwiera | Skille |
|---|---|---|---|---|
| 1 | [Pomysł](pokoje/01-pomysl.md) | Ustalasz, o czym jest gra i co może ją zabić, zanim powstanie cokolwiek. | Osoba z zewnątrz po dwudziestu sekundach umie powtórzyć, co robi gracz, a największe ryzyko ma zapisane pytanie do prototypu. | 0/16 |
| 2 | [Prototyp](pokoje/02-prototyp.md) | Sprawdzasz w szarych bryłach, czy to w ogóle jest zabawa. | Ktoś sam z siebie chce zagrać jeszcze raz, a najgroźniejsze ryzyko ma odpowiedź tak albo nie. | 0/26 |
| 3 | [Wycinek](pokoje/03-wycinek.md) | Robisz mały kawałek w jakości końcowej, żeby wiedzieć, jak i za ile zrobić resztę. | Dwa krótkie kawałki wyglądają i grają jak z gotowej gry, a w porównaniu w ciemno nie przegrywają z wydanymi tytułami. Jeśli przegrywają, projekt zatrzymuje się albo wraca do pokoju 2. | 32/82 |
| 4 | [Plan](pokoje/04-plan.md) | Zapisujesz całą grę na papierze i liczysz, ile kosztuje. | Cała gra mieści się na jednej karcie, każdy odcinek ma listę potrzebnych rzeczy, suma czasu jest mniejsza od dostępnego, a lista cięć leży gotowa. | 2/39 |
| 5 | [Układ](pokoje/05-uklad.md) | Cała trasa stoi w szarych bryłach i da się ją przejechać od początku do końca. | Program i człowiek przejeżdżają całość, rytm odcinków zgadza się z krzywą napięcia, a w każdym miejscu widać, dokąd jechać. | 11/56 |
| 6 | [Rozgrywka](pokoje/06-rozgrywka.md) | Dodajesz zasady, przeszkody i przeciwników, aż brzydka gra zaczyna bawić. | Gra bawi mimo braku grafiki, boty o różnej wprawie kończą tam, gdzie powinny, a każdy odcinek czegoś uczy albo coś sprawdza. | 22/101 |
| 7 | [Treść](pokoje/07-tresc.md) | Wszystko, co ma być w grze, już w niej jest, nawet jeśli jeszcze nie lśni. | Lista rzeczy tymczasowych jest pusta. Grę dałoby się oddać, choć ze wstydem. | 132/228 |
| 8 | [Uroda](pokoje/08-uroda.md) | Światło, powietrze, efekty, kompozycja i miks zamieniają komplet w obraz. | Alfa: wszystkie funkcje i cała treść są w środku, kadry z każdego odcinka mieszczą się w liczbach i wygrywają w ciemno z poprzednią wersją. | 62/155 |
| 9 | [Szlif](pokoje/09-szlif.md) | Usuwasz wszystko, co wybija z gry, w kolejności od największego zysku do najmniejszego. | Nowa osoba przechodzi pierwsze minuty bez pomocy, żadne miejsce nie odstaje od reszty, a na liście zostały tylko drobiazgi. | 47/136 |
| 10 | [Stabilność](pokoje/10-stabilnosc.md) | Zamykasz zmiany i pilnujesz, żeby gra działała wszędzie, zawsze i długo. | Kandydat: pełne przejście bez błędu na każdym docelowym urządzeniu, wydajność trzymana przez dziesięć minut, lista odbioru odhaczona dowodami. | 29/114 |
| 11 | [Wydanie](pokoje/11-wydanie.md) | Sprawiasz, że obca osoba chce kliknąć, a po kliknięciu od razu gra. | Ktoś spoza projektu otwiera link na czystym telefonie i gra po kilku sekundach, a strona, obrazek linku, numer wersji i podpisy autorów są na miejscu. | 2/18 |
| 12 | [Po wydaniu](pokoje/12-po-wydaniu.md) | Naprawiasz to, co widać dopiero u ludzi, i zapisujesz, czego nauczył cię projekt. | Najczęstsze skargi są zamknięte, wnioski trafiły do skilli, a decyzja o dalszym ciągu jest zapisana. | 0/6 |

## Jak się po tym poruszać

1. Sprawdź w [gdzie-jestesmy.md](gdzie-jestesmy.md), w którym pokoju stoi projekt.
2. Otwórz jeden plik pokoju. Pozostałych nie czytaj.
3. Z półek weź tylko to, czego wymaga bieżące zadanie: zwykle jeden do pięciu skilli. Regał dziedziny pokazuje, po co jest każdy z nich.
4. Zadanie z innego pokoju zapisz na listę „później”, zamiast robić je teraz. Wyjątek: błąd, który blokuje pracę.
5. Przez drzwi przechodzi się z dowodem, czyli liczbą, zrzutem albo próbą, a nie z przekonaniem.
6. Cofnąć się wolno zawsze. Powód wpisz do `gdzie-jestesmy.md`.
7. Puste miejsce na półce oznacza, że nikt tego u nas nie sprawdził. Zajrzyj do rozdziału wiedzy i potraktuj temat jak próbę.
8. Gra na Robloksa idzie tymi samymi pokojami. Ostatnia linia półek podaje dodatkowych kandydatów, a kolejność kroków jest w [SKILL.md](SKILL.md), dział „Gra na Robloksa”.

## Korytarz

Rzeczy potrzebne w każdym pokoju: działy [Praca z agentem](regaly/agent.md), [Testy i jakość](regaly/testy.md) i [Produkcja](regaly/produkcja.md).
