# Proces produkcji gry

Co powstaje kiedy, czego na danym etapie się nie robi i po czym poznać koniec etapu. Z tego rozdziału wynikają pokoje orkiestratora (`.claude/skills/dyrygent/mapa.md`).

## Etapy w skrócie **[K]**

| Etap | Co powstaje | Koniec etapu | Ile czasu |
|---|---|---|---|
| Pomysł | zdanie o grze, filary, ryzyka | obca osoba umie powtórzyć, co robi gracz | dni |
| Prototyp | odpowiedź na jedno ryzykowne pytanie | ktoś sam chce zagrać jeszcze raz | z limitem czasu |
| Wycinek | dwa krótkie kawałki w jakości końcowej | nie przegrywają z wydanymi grami | razem z prototypem i planem 30–35% całości |
| Plan | plan ogólny, karta na jedną stronę, lista rzeczy z czasem | decyzja: robimy albo kończymy | |
| Produkcja | układ → rozgrywka → treść → uroda | alfa: wszystko jest w środku | 40–50% |
| Szlif i stabilność | poprawki od największego zysku, błędy, wydajność | kandydat bez znanych blokad | 20–25% |
| Po wydaniu | krótkie obiegi na uwagach i danych | wnioski zapisane | |

Procenty: Hoyt, GDC 2022. Cerny w wywiadzie podaje na przedprodukcję ok. 30% budżetu.

## Przedprodukcja decyduje o wyniku (Cerny i John, 2002) **[K]**

- Ich ocena: ok. 80% błędów w grze bierze się z przedprodukcji zrobionej źle albo pominiętej.
- Siedem mitów. Najważniejsze dla pracy z agentem:
  - „Da się zaplanować tworzenie pomysłu.” Nie da się. Daje się zaplanować limit czasu i pokazy co miesiąc lub dwa.
  - „Wyrzucona praca to strata.” Na jedną grę budują pięć poziomów o jakości zbliżonej do prawdziwej i cztery wyrzucają. To ok. 20% całej gry.
  - „Pierwsza grywalna wersja wystarczy.” Nie. Potrzebna jest taka, którą dałoby się wydać: co najmniej dwa poziomy pokazujące odmianę, a ktoś z zewnątrz wierzy, że to produkt.
  - „Skasowany projekt to porażka.” Jeżeli dwóch poziomów nie da się złożyć albo nie są lepsze niż to, co już wydano, gra „nie poprawi się cudem w produkcji”.
  - „Im dłuższy dokument, tym lepiej.” Wystarczy plan ogólny na ok. pięć stron: postać i ruchy, wyjątkowe mechaniki, budowa, wielkość i liczba poziomów, zawartość, całość na jednej karcie. Szczegóły poziomów powstają dopiero w produkcji.
- Lista gotowości: zachowanie gracza, podstawowa technika, zachowanie przeszkód i przeciwników, styl, wszystkie funkcje w danym miejscu, zapowiedź odmiany, znany zakres.
- Trzy rzeczy, które muszą być dobre najpierw: postać, kamera, sterowanie.
- Badanie grupowe mówi tylko, czego nie robić. Test gry: co najmniej dwa, lepiej cztery lub pięć. Ufać temu, co gracze robią, a nie temu, co mówią. Siedzieć w tym samym pokoju i zbierać liczby.

## Przebiegi zamiast „zrób poziom” (Burgess, Fallout 3 i Skyrim, 2014) **[K]**

| Przebieg | Robi się | Zabronione |
|---|---|---|
| 0. Plan | jedna strona, jedna rzecz wyjątkowa, lista potrzebnych elementów | układanie w edytorze, szczegółowe mapy |
| 1. Układ | całość od początku do końca, rytm, test klocków | optymalizacja, starcia, światło, drobiazgi, zasłanianie problemów |
| 2. Rozgrywka | przeciwnicy, nagrody, zastępcy, pierwsze granice wydajności | wyburzanie i zaczynanie od nowa: wychodzi inaczej, nie lepiej |
| 3. Treść | nic tymczasowego i nic brakującego, „oddać ze wstydem” | dokładna optymalizacja |
| 4. Uroda | światło, drobiazgi, efekty, dźwięk | odejście projektanta od poziomu |
| 5. Szlif | zebrane uwagi, najtańsze zyski, docelowy sprzęt | rozbudowa |

- Wszystkie poziomy przechodzą przebieg 1, zanim ktokolwiek zacznie przebieg 2. Przerwa daje świeże oko, a problemy wspólne widać wcześniej.
- Najlepsze pomysły przychodzą pod koniec, bo dopiero wtedy wiadomo, czym gra jest. Dlatego w planie musi być czas na okazje.
- Poziom, który nie działa: użyć gdzie indziej, zmniejszyć, raz zacząć od nowa, wyciąć, zebrać mały zespół ratunkowy.
- Równy poziom całości jest ważniejszy niż jedno doskonałe miejsce.

## Kiedy cała gra ma być w środku (Hoyt, 2022) **[K]**

Chwila, w której wszystko zaprojektowane już jest w grze, zależy od rodzaju projektu:

- praca w pojedynkę za własne pieniądze: zaraz po wycinku, a prawie cały czas idzie na poprawianie,
- gra wieloosobowa, dużo strojenia: ok. 27% produkcji,
- mała gra na telefon, kolejna część serii, dużo fabuły: ok. 80%.

Wniosek dla gry robionej z agentem: szybko doprowadzić do brzydkiej, ale kompletnej całości, a resztę czasu wydać na poprawianie. Dotyczy to produkcji, a nie nauki.

- Alfa oznacza komplet funkcji i treści. Samouczek i pierwsze minuty, ostateczny dźwięk i plan testów należą do szlifu. Wydajność, zgodność ze sprzętem i sprawdzanie tłumaczeń należą do czasu po becie.
- Kolejność liczenia: co ma powstać → jaką drogą → z jakich zadań → ile to trwa → kto to robi → co wypada. Dźwignie: jakość, koszt, czas, zakres.

## Szlif **[K]** (BioWare, Epic, Obsidian, Robomodo)

- Zaczyna się, gdy wszystko działa, i trwa 10–20% projektu. Ostatnie 10% jakości kosztuje tyle co pierwsze 90.
- Potrzebuje własnego miejsca w planie. Zapas na opóźnienia zawsze zostanie zjedzony.
- Lista × czas × ważność. Najpierw to, co wielu zobaczy, a naprawia się szybko.
- Od pewnej chwili zmiany w pamięci i wydajności są zamknięte. Każda późna naprawa może wprowadzić nowy błąd.

## Kiedy wchodzi która dziedzina

| Dziedzina | Pomysł, prototyp | Wycinek | Układ, rozgrywka | Treść, uroda | Szlif, stabilność | Wydanie |
|---|---|---|---|---|---|---|
| Ruch, kamera, sterowanie | **tu powstają** | ostateczne liczby | drobne strojenie | bez zmian | tylko błędy | |
| Wygląd | tablica wzorców | **ustalony styl** | szare bryły | wszystkie zasoby, światło | równy poziom | kadry |
| Światło | | jeden wzorcowy kadr | światło robocze | **główne przejście** | poprawki po zmianach | |
| Dźwięk | pomysł na brzmienie | kierunek i kilka wzorów | zastępcy we wszystkich miejscach | **komplet do alfy** | wymiana najsłabszych, miks | |
| Muzyka | | kierunek, lista utworów | szkice | **całość oddana do alfy** | tylko głośności | |
| Interfejs | | **układ na papierze i test** | pierwsza wersja | wygląd, ruch | samouczek, teksty | |
| Dostępność | | **lista potrzeb** | po trochu w każdym zadaniu | po trochu | sprawdzenie | opis na stronie |
| Wydajność | | **budżety** | grube granice | pilnowanie budżetów | ostateczna robota | |
| Fabuła | zdanie | plan całości na papierze | surowa całość | sceny, teksty zamknięte | tylko błędy | |
| Testy z ludźmi | czy bawi | czy rozumieją | co z odcinka na odcinek | odbiór | nowe osoby na pierwsze minuty | uwagi |
| Promocja | zdanie | | | materiały po ustaleniu stylu | zwiastun | **strona, wersja demo, terminy** |

Skąd poszczególne wiersze:

- **Dźwięk** (Bridgett, 2008): alfa dźwięku trzy tygodnie po alfie gry, beta dźwięku trzy tygodnie po becie. W tym czasie co najmniej tydzień na wymianę najsłabszych i najważniejszych brzmień ze świeżymi uszami i dwa–trzy tygodnie miksu. Przesuwa się gra, przesuwa się dźwięk. Miks potrzebuje stabilnej wersji.
- **Interfejs** (McAllister, 2014): najpierw zrozumiałość, potem wygoda, dopiero potem wrażenia. Większość gier odpada na najniższym poziomie. Ocena układu przed budową, bo „jeśli już to zbudowano, jest za późno”.
- **Dostępność** (Boutin, Prince of Persia, 2025): naprawianie jej na końcu jest prawie niemożliwe. Większość funkcji zaplanowano trzy lata przed premierą i dokładano drobnymi zadaniami w każdym obiegu.
- **Światło i grafika otoczenia** (McGowan, 2017): brief → obraz przewodni i ogólny układ → bryły → zastępcy → końcowe elementy podporządkowane jednemu punktowi → dekoracje. Światło towarzyszy wszystkim krokom.
- **Poziom** (Rebouche, Horizon Forbidden West, 2022): lista wydarzeń → papier → szare bryły z jaskrawym kolorem na drodze i ważnych rzeczach → pierwsza grywalna wersja → testy → lata równoległych poprawek. Zamiast nowych maszyn przez długi czas chodzili ludzie z laserami na twarzach.
- **Promocja** (Rose, 2020; Reisenegger, 2018): zapowiedź cztery do sześciu miesięcy przed premierą, języki wybrane przed zapowiedzią, dwa–trzy tygodnie między wiadomościami, kody do recenzji trzy tygodnie przed premierą.

## Kamienie milowe, które mają sens **[K]**

- Najpierw najtrudniejsze. Łatwe zadania na początku dają fałszywe tempo.
- Ktoś trzeci musi umieć ocenić, czy kamień milowy jest osiągnięty.
- Wycinek służy do nauki wartości funkcji i do poprawienia planu (Clinton Keith), a nie do pokazu.
- Przy grze opartej na opowieści lepszy jest cienki przekrój przez całość: surowe 40 minut w miesiąc (Nifty Llama).
- Działy, które pracują osobno, rozjeżdżają się. Dlatego DeMarle rozpisuje całą grę na papierze i prosi o zgodę przed produkcją, a każdy blok ma listę potrzebnych elementów. Taki blok da się wyciąć bez psucia reszty.

## Co z tego wynika dla pracy z agentem **[Z]**

- Agent nie męczy się przy pisaniu, więc najłatwiej łamie zakazy etapów. Każdy pokój orkiestratora ma dział „Czego tu nie robisz”.
- Agent nie wie, czy gra bawi. Drzwi z prototypu do wycinka i z planu do produkcji otwiera człowiek.
- W tym projekcie dwa razy jeden element (chmury, potem dźwięk) pochłonął cały etap. Stąd licznik elementów liczony z plików, limit trzech podejść i zamknięty kod gry do końca nauki.

## Źródła

M. Cerny i M. John, „Method” (Game Developer, czerwiec 2002) i rozmowa z Cernym (GDC Europe); B. Hoyt (GDC 2022); J. Burgess (GDC 2014); G. McAllister (GDC China 2014); R. Bridgett (Game Developer, styczeń 2008; „Getting Game Audio Right”); B. Rebouche (GDC 2022, relacja); R. Boutin (GDC 2025); M. Rose (GDC Summer 2020); T. Reisenegger (GDC 2018); A. Parizeau (GDC 2011); M. DeMarle (GDC Online 2011); B. Florencio (2022); J. McGowan (80.lv, 2017); „The Art of Game Polish”; „Milestones and Glass Houses”; „Why We Should Stop Saying Vertical Slices”; „Iterative Narrative Design”. Adresy: [zrodla.md](zrodla.md).

## Dwie lekcje o zmianach w połowie drogi

- **„Zmieniamy tylko grafikę” to największe kłamstwo remaku** (Dalton, Bluepoint, Shadow of the Colossus, GDC 2019) **[K]**. Nowe modele zmieniły kolizje i ścieżki. Pierwszą rzeczą, którą zbudowano, były testy porównujące nową wersję ze starą. U nas: boty z powtórkami przejazdów muszą dać te same wyniki po każdej wymianie modelu.
- **Element sprawdzony sam nie jest sprawdzony** **[Z]**. Próba wspólna 25 obiektów wykryła siedem zgrzytów, których nie było widać osobno: 80% trójkątów w skałach, płaski cień, rzeczy uciekające z pionowego kadru, wiszące okruchy. Po każdej dziedzinie rób jeden kadr ze wszystkim naraz i licz jego koszt.
