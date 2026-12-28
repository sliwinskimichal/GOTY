# Poziom i tempo

- **Najpierw zmierzyć bohatera.** Zasięg skoku, czas w powietrzu i promień skrętu odczytać z działającej gry, nie ze wzoru. Wymagane przerwy ok. 0,7 zmierzonego zasięgu, 0,95 tylko dla chętnych. **[K]** (awesome-gamedev-agent-skills)
- Cały poziom najpierw z szarych brył w prawdziwej skali. Upiększanie na końcu i po każdej zmianie kształtu powtórka testów. **[K]**
- **Tempo jak zęby piły:** napięcie rośnie, a przed każdym szczytem jest oddech. Zapisane jako lista z liczbą 0–1 da się sprawdzić skryptem: nigdy więcej niż dwa mocne odcinki z rzędu. **[K]**
- Każda mechanika pojawia się najpierw tam, gdzie błąd kosztuje mało, a dopiero potem pod presją. **[K]**
- Biegacz bez końca: tor uczy w bezpiecznym początku, na przemian ścisk i oddech, każde zagrożenie ma inną sylwetkę i inną zapowiedź. **[K]** (majidmanzarpour)
- Pierwsze sensowne wyzwanie w ok. minutę, a coś do zrobienia co kilka sekund. Pierwsze 30 s bez prawdziwej decyzji to sygnał do poprawki. **[K]**
- Ostrzeżenie musi zostawiać wybór. Jeżeli coś wygląda na twarde, ma być twarde. **[K]** (gamedev-craft)
- Potknięcie przed śmiercią: pierwszy błąd kosztuje prędkość, drugi w ciągu ok. 5,5 s kończy bieg. **[K]** (game-juice)
- Projektować chwilami: lista 5–7 obrazów, które gracz opowie znajomym. **[S]**

## Uczenie i pomoc

- Karta z lekcją dopiero po ok. sekundzie spokoju, jedna naraz. Znika, gdy gracz zrobi to, o czym mówi. Nigdy nie pokazywać jej komuś, kto już to umie. **[K]** (gamedev-craft)
- Wykrywanie, że ktoś utknął: trzy śmierci w tym samym miejscu, 120 s bez postępu, pięć prób w tym samym promieniu w 40 s. Jedna osoba poddała się bez śmierci i bez stania w miejscu, a złapał to dopiero licznik prób. **[K]**
- Oddzielić „nie zauważył” od „wie, ale nie umie wykonać”. Pierwsze naprawia wskazówka, drugie łagodniejsza próba. **[K]**

## Zagrożenia

- Ostrzeżenie przed atakiem: 0,45 s zwykły przeciwnik, 0,9 s boss. Przez pierwszą połowę celuje, potem jest zdecydowany i nie zmienia kierunku. **[K]**
- Alarm ustawiać z danych. Jeżeli 90% ciosów zabiera do 31% życia, alarm przy 25% przychodzi razem ze śmiercią. Zadziałało wejście przy 35% i wyjście przy 39%. **[K]**
- Fazy walki w jednej tabeli: życie, długość okna, przerwa, długość ostrzeżenia. **[K]**
- Pierwszy odcinek gry doprowadzić do pełnej jakości, zanim doda się kolejne. **[K]**

## Biegacze

- Sama rosnąca prędkość wystarcza za krzywą trudności, jeżeli naprawdę rośnie. Jeżeli nie, układać odcinki według trudności. **[S]**
- Po odpoczynku najpierw łatwa przeszkoda na rozgrzewkę, dopiero potem wielki pokaz. **[S]**
- Alto's Adventure: zadania układane ręcznie, a każde albo uczy nowej rzeczy, albo podnosi umiejętność. Trudność nigdy nie przytłacza. **[S]**

## Testy z ludźmi (Steve Bromley) **[K]** z notatek z wykładu

- Zapisać hipotezę: „gracz zrobi X, bo Y”, i sprawdzać te najbardziej ryzykowne.
- Żeby zmierzyć, użyć ankiety. Żeby zrozumieć, obserwować. Żeby wiedzieć dlaczego, zapytać.
- Zachowanie jest dowodem, opinia tylko tropem. Dziesięć małych testów zamiast jednego dużego.

## Pierwsze sekundy

- Gracz decyduje w 15–30 s. Przy grze na dziesięć godzin najważniejsze okazało się pierwsze pół minuty. **[S]**
- Pierwsze uruchomienie bez menu: jeden dotyk i już się gra. **[S]**
- Jedna, prosta rzecz do pokazania znajomym. Wordle rozniósł się dzięki wynikowi, który daje się wkleić w rozmowę. **[K]** (notatki GDC 2026)

## Co gracze chwalą i co karzą (wątki o grach w przeglądarce) **[K]**

**Messenger** (trzy osoby, 2131 głosów na Hacker News):

- Chwalone: jeden spójny styl, płynność na słabym telefonie, muzyka, mała i gęsta planeta („prawie każdy kadr wygląda dobrze”), zapamiętany postęp, sekrety w miejscach, do których trzeba się wdrapać. Projekt zaczął się od pytania, **co gracz ma czuć**.
- Karane: kamera, która sama się obraca i jest zbyt czuła. Dwanaście osób na 338 komentarzy pisze o mdłościach, część wyszła po 30 sekundach do 5 minut. Podejrzani: wąski kąt widzenia, pagórki i obrót bez udziału gracza.
- Karane: nie wiadomo, co robić, niewidzialne ściany, brak możliwości rozejrzenia się przy ładnym widoku, biały ekran bez informacji, że coś się ładuje.

**Vesper:** „10/10 za oprawę, 5/10 za zrozumiałość”. Nazwy i opisy były nastrojowe zamiast mówić, co nacisnąć.

**Tides of Fortune:** walka ruszała, zanim gracz skończył czytać kartę. Teraz czeka na „gotowe”. Powiadomienia zasłaniały widok.

**Drift World:** wielu graczy wychodziło na początku trasy. Autor uznał, że brakuje bodźca, i ustawił wyścig z rywalami jako tryb domyślny zamiast jazdy solo.

**Taco Rush:** gracz nie wiedział, co to za gra. Pomogła postać, która podaje cel z liczbą i czasem, oraz strzałka na start.

**Grid Hour:** link do gry z duchem i własną tabelą wyników. Znajomy dostaje wyzwanie, a nie reklamę.

- Wspólny wniosek: ludzie wybaczają prostą grafikę, nie wybaczają mdłości, niejasnego celu i ekranu, który nic nie mówi.
- Po pierwszych pięciu sekundach widać „DNA prototypu”: głębia, spójność i szlif nie dorównują pierwszemu wrażeniu. To najczęstszy zarzut wobec gier robionych z agentem.

## Przepływ jako drogowskaz (Valve, 2010) **[K]**

W Left 4 Dead 2 gracze gubili się na bagnach: miękkie światło bez kierunku, drzewa wszędzie. Woda płynąca w stronę wyjścia zmniejszyła liczbę złych skrętów o 17 % i skróciła przejście poziomu. Nikt z testerów nie musiał wiedzieć, że coś go prowadzi. Odpowiedniki na lądzie: niesiony piasek, chorągwie, ptaki, dym, kierunek zmarszczek.

## Rytm biegacza z klocków (Raimbault, 2016) **[K]**

Rozbiór kilku znanych biegaczy na cztery rodzaje odcinków. Każdy odcinek ma jedno zadanie.

| Klocek | Co się w nim dzieje | Ile trwa |
|---|---|---|
| Rozgrzewka | Nie da się przegrać. Gracz widzi główny ruch i rzeczy do zbierania | 7–12 s na początku |
| Kalibracja | Jedna przeszkoda, której prawie nie sposób trafić, ustawiona **obok** spodziewanej drogi | jedna sztuka |
| Nagroda | Bezpiecznie, ładny widok, zmiana wyglądu świata | krótko, przed prawdziwym wyzwaniem |
| Odpoczynek | Mało przeszkód, dużo miejsca | 2–3 razy dłużej niż nagroda |

- Po co kalibracja: po restarcie palce pamiętają prędkość z końca poprzedniej próby. Pierwsza przeszkoda ma ostrzec, a nie zabić.
- Wyzwania nie powtarzają się pod rząd. Odpoczynek losowany, ale z gwarancją: przychodzi najpóźniej po ustalonej liczbie wyzwań.
- Po odpoczynku najpierw wyzwanie podstawowe, dopiero potem to jedyne w swoim rodzaju.
- Po odrodzeniu zawsze czas na ponowne wejście w rytm: pusty tor albo nagroda.

## Mieszanka ręcznej roboty i losowania **[K]**

- Alto's Odyssey: tryb bez monet, celów i punktów, tylko jazda, okazał się dla części graczy ważniejszy od głównego. Tani do dodania i odpowiada na inną potrzebę.
- Alto's Odyssey: ręcznie ułożone niezwykłe chwile wplecione w losowany teren. Zbyt częste przestają cieszyć. **[S]**
- Sure Footing (Thompson, 2018): najpierw losowany jest ciąg **czynności** (skok, wślizg, sprint) z budżetem trudności, a dopiero potem kształt, który tę czynność wymusza. Odwrotna kolejność daje ładne odcinki, które nic nie znaczą.
- Przeszkody mają wynikać ze świata gry. Jeżeli trzeba tłumaczyć, skąd się wzięły, gracz ich nie zapamięta.

## Prowadzenie bez strzałek (Shadow of the Colossus) **[K]**

- Miecz skupia światło w stronę celu, ale trzeba się zatrzymać albo oddać sterowanie. Wskazówka ma cenę, więc gracz patrzy na świat, a nie na kompas.
- Po każdym pokonanym kolosie zostaje słup światła aż do chmur, widoczny prawie zewsząd. Ślad po własnym czynie jest zarazem punktem orientacyjnym.

## Miara zabawy w dziesięciu punktach (Hushfall, sprawdzona na 68 mapach) **[K]**

1. Miejsce, a nie wykres: pokoje różnych wielkości, żadnego lustrzanego odbicia (nakładanie połówek poniżej 0,85).
2. Droga zawraca do siebie: co najmniej jedna pętla i jeden skrót otwierany od drugiej strony.
3. Brama, do której się wraca, a powrót wygląda inaczej niż droga tam.
4. Wysokość: choć jedno miejsce, które **widać, zanim da się do niego dojść**.
5. Trzy do pięciu prawdziwych starć, każde z osłoną i dwoma wyjściami.
6. Rytm: zagrożenie przez 40–70 % czasu. Powyżej 75 % to hałas, a ponad 90 m bez niczego to dziura.
7. Dwa do czterech sekretów, co najmniej dwóch rodzajów, każdy z widoczną wskazówką.
8. **Jedna pocztówka na mapę**, zapisana w opisie, zanim powstanie plansza.
9. Zawsze wiadomo, dokąd iść.
10. Właściwy rozmiar: 12 map było za dużych i za pustych, po zmniejszeniu o jedną trzecią zyskały.

- Liczby pokazują, gdzie szukać, a o zabawie rozstrzyga gra. Bot jest szybki: człowiek potrzebuje trzy do pięciu razy więcej czasu.
- Cztery z siedmiu bossów walczyły tak samo (pierścień fali do przejścia). Lista sposobów walki obok siebie wykrywa to w minutę.

## Test na trzech obcych osobach (Hushfall) **[K]**

- Osoby, które gry nie widziały ani o niej nie słyszały. Co najmniej jedna gra często i co najmniej jedna rzadko. Nikt na tyle bliski, żeby być uprzejmym.
- Dostają link i jedno zdanie: „graj, jak długo chcesz, i myśl na głos”. Bez objaśniania sterowania, bo właśnie to się sprawdza.
- Obserwator siedzi z tyłu i nie pomaga. Pytanie „co mam zrobić?” dostaje odpowiedź „a co by się chciało spróbować?”. Po pięciu minutach utknięcia jedna podpowiedź, zapisana.
- Najważniejszy wynik: **dlaczego przestali**, słowo w słowo.
- Z góry zapisana tabela „jeżeli zrobią X, zmieniamy Y”. Przykłady: nie użyli ruchu w dwóch pierwszych mapach → lekcja przychodzi za późno; trzy śmierci w jednym miejscu → to skok trudności; „nie widać było, skąd” → zapowiedź ciosu na tę odległość.
- Nic się nie zmienia, dopóki nie zagrają wszyscy troje.

## Pierwsze minuty „Przed burzą” w liczbach **[Z]**

Człowiek jest tu modelem (pamięć, ręka, czytanie, w szerokich widełkach), a fizyka, trasa i obraz są prawdziwe. Liczba mówi więc, która wersja jest lepsza, a nie ilu ludziom się uda. Skille: `samouczek-*`.

| Pytanie | dziś | przepis |
|---|--:|--:|
| Zwolniony czas u kogoś, kto zna ruch | 2,4 s | 0,16 s |
| Sekundy stracone na 100 okazji przez błędy i zbędne słowa | 70 | 26 |
| To samo po przerwie w graniu | 73 | 14 |
| Nowe rzeczy, do których dojeżdża się z wiedzą | 85% | 97,5% |
| Koszt nauki na osobę (powtórki, chwyt, przerwy) | 61 s | 46 s |
| Pierwsze kruszenie u kogoś, kto nie dotyka ekranu | 15,4 s | 5,3 s |
| Miejsca trasy, z których widać cel | 4 z 12 | 12 z 12 |
| Kto jedzie tylko za bursztynem, przejeżdża płytę i próg | 9% | 94% |
| Pierwsze udane podejście bez znajomości języka | 23% | 80% |
| Zepsuta lekcja rozpoznana razem z przyczyną (8 osób) | 0% | 89% |

Co z tego wynika dla każdej gry:

- **Zdanie nie uczy rytmu.** „Zanurkuj przed progiem i puść” nie mówi, jak długo trzymać. Kto rozumie każde słowo, też udaje w 27%, czyli prawie jak zgadywanie. Rysunek z paskiem „tu naciśnij, tu puść” w prawdziwym tempie gry daje 80%.
- **Nagroda położona przed przeszkodą jest instrukcją.** Bursztyn metr nad piaskiem uczy jechać prosto w płytę. Ten sam bursztyn schodzący pod piasek uczy nurkować.
- **Ratunek w ostatniej chwili** ratuje wszystkich, ale tylko wtedy, gdy rusza tuż przed granicą. Ruszający wcześniej przeszkadza tym, którzy umieją.
- **Łatwiejsza przeszkoda nie pomaga, gdy trudny jest rytm**, a nie wysokość.
- **Słowa gasną po drugim udanym razie, znak na przeszkodzie zostaje na zawsze.** Wraca jedno przypomnienie, gdy szansa, że ktoś pamięta, spadnie poniżej połowy.
- **Mapa śmierci zawsze oskarża najtrudniejszą przeszkodę**, także gdy nic nie jest zepsute.
- **Prawdziwa perspektywa ukrywa cel podróży.** Coś oddalonego o 14 km przez połowę drogi prawie nie rośnie. Cel ma rosnąć o podobny procent w każdym akcie.

## Co wychodzi dopiero po złożeniu pierwszych minut **[Z]**

Dziesięć przepisów razem na prawdziwej trasie: `wiedza/proby/pary/samouczek/`. Po dwóch minutach następna płyta wychodzi bez pomocy 62% osób zamiast 28%, a następny próg 63% zamiast 18%.

- **Jeden głos naraz.** Obraz lekcji, rada po błędzie, ratunek i zwykły napis osobno są dobre, a razem mówiły jednocześnie przez 2,9 s. Kolejność: ratunek, rada, obraz, reszta czeka.
- **Miejsca na lekcje przygotowuje się z góry.** „Powtórka 10 s po błędzie” stawiała przeszkodę tam, gdzie akurat było coś innego.
- **Sukces z pomocą to jeszcze nie umiejętność.** Taki ruch wraca, dopóki raz nie wyjdzie samodzielnie.
- **Ratunek psuje pomiar.** Gra, która pomaga w ostatniej chwili, zapisuje same sukcesy. Zapisywać trzeba to, co ktoś zrobił, zanim mu pomogła.
- **Lekcja nie może zasłaniać tego, czego uczy.** W poziomie pasek na środku zakrywał miejsce przejazdu przez 92–96% czasu.
- **Uzgodnienia nie uczą lepiej**, tylko usuwają zgrzyty. Druga grupa osób wypadła raz trochę gorzej, raz trochę lepiej niż bez nich.
- **Błąd modelu wygląda jak odkrycie.** Pierwszy przebieg pokazał trzy razy dłuższe zwolnienie niż dziś. Winna była osoba z modelu, która decydowała, zanim mogła obejrzeć obraz do końca.

## Uczenie bez samouczka: co powtarzają ludzie z branży **[K]**

- Samouczek ma być grany, a nie czytany (Alex Pine). Osobny poziom z samouczkiem ludzie pomijają, a pokazana raz rzecz potrzebna godzinę później jest już zapomniana (Caleb Compton).
- Kolejność, która wraca w każdym opisie: ruch sam na pustym polu, potem z drugą rzeczą, na końcu tam, gdzie błąd boli (Josh Bycer). „Inside” uczy tak sześciu ruchów w około osiem minut bez jednego słowa (Joey Simas).
- Przeszkoda, której nie da się minąć bez nowego ruchu, sprawdza naukę sama. Pierwszy ekran Mario działa właśnie tak.
- W pamięci roboczej mieszczą się około trzy rzeczy. Uczyć w działaniu, z powodem, i nie karać podczas nauki. Potem przypominać: ruch A, przypomnienie A, ruch B, znowu A (Celia Hodent, 2016).
- Ozdoba, która wygląda jak przycisk albo przejście, uczy fałszu. Wrogowie w Mario Galaxy mają pole trafienia mniejsze od modelu, żeby gracz czuł się traktowany uczciwie (Celia Hodent, 2014).
- Projekt to hipoteza, a test to doświadczenie. Patrzeć, co ludzie robią, a nie co mówią. Średnia ukrywa skrajności (Mike Ambinder, Valve, 2009).
- Dostosować do tego, co ktoś już zna, dopiero potem uczyć nowego, na końcu przyspieszyć (Aki Järvinen, 2010).
- Osobne zdarzenie w pomiarach dla każdego kroku nauki. Najpierw wiele małych kroków, potem scalanie. Powrót 45% osób następnego dnia uchodzi za dobry początek (Elran Ettinger, 2025).
- Słup światła po pokonanym kolosie widać prawie z każdego miejsca, więc staje się drogowskazem (Ian Colquhoun o Shadow of the Colossus, 2017).

## Pamięć i pomoc w badaniach **[S]**

- Osiem wersji samouczka, trzy gry, 45 000 graczy: samouczek wydłużył granie najwyżej o 29%, i to tylko w najbardziej złożonej grze (Andersen i inni, 2012).
- Zapominanie: szansa, że ktoś pamięta, maleje o połowę co pewien czas, a ten czas rośnie z każdą udaną powtórką (Duolingo). To podstawa `samouczek-przypomnienie`.
- Pomoc dobra dla nowych szkodzi wprawnym. Metaanaliza na 5 924 osobach potwierdza ten kierunek.
- Bruce Shelley: gra ma wciągnąć w pierwszych 15 minutach. W przeglądarce to nadal za długo, tam liczy się pierwsze pół minuty.
