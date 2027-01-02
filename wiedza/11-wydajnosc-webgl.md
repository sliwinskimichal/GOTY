# Wydajność: WebGL2 i telefon

## Ostrość na telefonie

- Scena w niższej rozdzielczości, interfejs w pełnej, a między nimi skalowanie z wyostrzaniem. **Snapdragon GSR 1** (BSD-3-Clause) robi to w jednym przebiegu: 12 próbek w stylu Lanczosa z adaptacyjnym wyostrzeniem. **[K]**
- Koszt podany przez producenta dla wejścia 1240×576: 0,48 ms (Snapdragon 888), 0,35 ms (8 Gen 1), 0,29 ms (8 Gen 2). Zwykłe rozciągnięcie: 0,25 / 0,20 / 0,16 ms. **[K]**
- Próg krawędzi 8/255 na telefonie, ostrość 1–2, zmiana jasności ograniczona do ±23/255. **[K]**
- Oryginał używa `textureGather`, którego nie ma w GLSL ES 3.00, czyli w WebGL2. Trzeba go zastąpić czterema `texelFetch`. **[K]**

## Kafelkowe układy graficzne

- Na początku przebiegu czyścić albo unieważniać bufory. Unieważniać przed odpięciem. Samo podpięcie bufora tylko po to, żeby go unieważnić, na Mali szkodzi. **[S]**
- Wygładzanie krawędzi (MSAA) rozwiązywać na układzie, bez zapisu pełnych próbek do pamięci. **[S]**
- Mniejszy bufor końcowy oszczędza pasmo bardziej niż prostszy shader. **[S]**

## Automatyczna jakość

- Mierzyć czas GPU przez `EXT_disjoint_timer_query_webgl2`. Poza pasmem 9,8–13,6 ms pomnożyć liczbę pikseli przez 11,7/zmierzone, z ograniczeniem 0,5–1,7. Szerokość skaluje się pierwiastkiem. **[S]** pomysł, jeszcze niesprawdzony na telefonie
- Zapas też wykorzystywać: jakość ma umieć iść w górę, nie tylko w dół. **[Z]** wniosek z tej gry
- Pierwsza decyzja: pominąć sekundę, zmierzyć medianę z trzech następnych. Powyżej 21 ms jeden poziom w dół, powyżej 34 ms dwa. Próg liczyć z częstotliwości ekranu, bo 90 Hz w połowie tempa daje ok. 22 ms. **[K]** (gamedev-craft)
- Rozdzielczość zmieniać krokami 0,125. W dół, gdy ponad 10% klatek w sekundowym oknie się spóźnia. W górę po kilku czystych oknach, z przerwą 600 ms i sufitem poniżej skali, która dwa razy zawiodła. **[K]**
- Na ekranach powyżej 90 Hz najpierw próbować połowy tempa, dopiero potem obcinać piksele. **[K]**
- Rozgrzewka: skompilować wszystko pod tytułem, a potem **narysować** scenę do pomocniczego bufora po kilka siatek na klatkę. Sama kompilacja nie wystarcza. **[K]**

## Pułapki

- 16 jednostek tekstur to twarda granica na wielu telefonach. Rozpisać je na początku projektu. **[Z]**
- Kompilacja shadera w trakcie gry to przestój 0,7–1,2 s. Rozgrzać wszystkie programy na ekranie ładowania. **[K]**
- Nazwy zaczynające się od `gl_` są zastrzeżone. Shader się nie zlinkuje, a zrzut będzie po prostu pusty. **[Z]**
- Duże dane w jednym pliku HTML: DEFLATE i base64 z własnym rozpakowaniem (ok. 40 ms na 1,3 MB na komputerze) albo wbudowany `DecompressionStream`, który jest asynchroniczny. **[Z]**
- Pierwszy obraz bez żadnego pobierania: grafika i krój ekranu ładowania wbudowane w dokument. **[K]**
- Pasek ładowania ma pokazywać wykonaną pracę, a nie upływ czasu. **[K]**
- Wszystko, co się wije i zmienia długość (fala, smuga, lina, wstążka): stała siatka z numerami wierzchołków i mała tekstura z kręgosłupem. Jeden mały zapis na klatkę, zero alokacji. **[K]** (snowflow)
- Wartości zmieniające się bardzo wolno nie mieszczą się w 16-bitowym buforze. Zmianę zbierać i zapisywać porcjami. **[K]**
- Zostawić 20–30% zapasu na nagrzany telefon. Podawać 95. i 99. percentyl czasu klatki, a nie średnią. **[K]**
- Czy problemem jest zamalowywanie, sprawdza się bez profilera: ta sama liczba cząstek, dziesięć razy mniejsza powierzchnia. **[K]**
- WebGL2 gwarantuje 16 jednostek tekstur na jeden etap shadera, ale 32 razem. Jednostki od 16 w górę wolno zajmować, o ile jeden program nie czyta więcej niż 16 naraz. Sprawdzone na terenie, który dostał jednostki 16–19. **[Z]**
- `gl.finish()` w Chromium nie czeka na kartę, więc pomiar jednego przebiegu pokazuje 0 ms. Narysuj ten przebieg sześć razy w jednej klatce, odczytaj jeden piksel, odejmij czas zwykłej klatki i podziel przez pięć. **[Z]**
- Gęstość siatki dobieraj do pikseli na radian, a nie do szerokości ekranu. Ten sam telefon ma w pionie ok. 600, a w poziomie ok. 340. **[Z]**

## Budżety i upraszczanie z cudzych pomiarów (2024–2026)

- Do porównań: 500 tys. trójkątów i 500 wywołań na ponad 90% telefonów w 60 klatkach (poradnik McNeilla), 1,1 mln trójkątów i 917 wywołań na telefonie w pokazie SIGGRAPH 2026. **[K]** Szczegóły: [15-frontlines-roblox.md](15-frontlines-roblox.md).
- **Usuwanie wnętrza brył nachodzących na siebie**: punkty na trójkącie, z każdego kilka promieni, brak ucieczki z żadnego punktu oznacza trójkąt do skreślenia. Robi się to raz przy wypiekaniu. **[K]**
- **Poziom szczegółowości po pokryciu ekranu i błędzie kształtu**, nie po odległości. Miara do kodu: błąd siatki w metrach × piksele na metr w tej odległości; zamiana, gdy wynik schodzi poniżej piksela. **[K]** idea, przelicznik mój
- Przy braku pamięci wybierać ulepszenie o największym **zysku widocznym na bajt**. **[K]**
- Kolejność oddawania jakości w dali: osobne materiały, potem jeden materiał z małymi teksturami, na końcu sam kolor. **[K]**
- Najpierw wszystko w niskiej jakości, ostrzenie w trakcie: 3,0 s zamiast 20,6 s do pierwszego obrazu miasta. **[K]**
- Drobiazgi znikają powyżej stałej odległości, sprawdzane porcjami i tylko po przesunięciu kamery. **[K]**

## Pomiary i pułapki z cudzych gier (fora, 2025–2026) **[K]**

- **Pamięć w Safari (Taco Rush):** każde płótno użyte jako źródło tekstury trzymało do czterech kopii (razem ok. 800 MB). Po wysłaniu ustaw `width = height = 0`. Każdy bufor GL kosztuje co najmniej 16 KB, więc 27 000 małych buforów zajęło 600 MB przy 212 MB danych. Łącz bufory. Sterta JavaScriptu wygląda przy tym zdrowo.
- Zabita karta w Safari przeładowuje się w kółko. Zapisuj krótki kod etapu ładowania i pokaż go po powrocie.
- **Budowa świata w plasterkach po 1,5 ms na klatkę** zamiast jednego długiego przycięcia. Pieczenie w wątkach pobocznych.
- **Cień skały bez mapy cieni:** elipsoida oświetlona kierunkowo rzuca dokładnie elipsę. Jedno rozwiązanie na skałę (trzy iloczyny skalarne i odwrotność 2×2), w shaderze śniegu cztery mnożenia z dodawaniem, bez tekstury i bez drugiego przebiegu. Mapa cieni zostaje ostra tylko dla bohatera.
- **Bloki po 60 m** w mieście: do przebiegu cieni trafia tylko to, co trzeba. Prostopadłościany zastępcze w cieniach i odbiciach.
- **NVIDIA interpoluje stałe `varying` z drobnym błędem.** Skrót (hash) z takiej wartości migocze na pojedynczych pikselach. Używaj `flat`, a numer ściany bierz z zaokrąglenia, nie z `floor()` na równej liczbie.
- **Gorąca pętla bez śmieci:** pętla z indeksem zamiast `for…of` i warunek wpisany w miejscu (funkcje zwracające liczby były pakowane na stercie) zmniejszyły sprzątanie pamięci ok. pięciokrotnie.
- **Obiekty przezroczyste i cząstki ukryj w przebiegu głębi dla okluzji.** Inaczej kopuła nieba i kurz odbijają ciemne obwódki (Summit Rush).
- **Stopień jakości według możliwości, nie według kształtu urządzenia.** Mocny telefon dostaje pełny obraz, a strażnik przez pierwsze 10 s ścina rozdzielczość i ciężkie przebiegi. Werdykt zapamiętany.
- **WebGPU w three.js jest wolniejsze od WebGL przy tysiącach obiektów** (od ok. 4000 o 40–50 % po stronie procesora). Powód do przesiadki to obliczenia na karcie, a nie liczba obiektów.
- **Rozmiar:** Messenger 5,7 MB na start i 17,5 MB razem. Cały świat: 81 tys. wierzchołków w 333 KB po kompresji Draco, największy plik to muzyka 2,3 MB. Mara Vey: ekran tytułowy najpierw, scena budowana za nim, z 4,7 na 0,9 MB przed pierwszym obrazem (30 → 3 s na 4G).

## Silnik pod telefon od zera (HypeHype, Aaltonen 2023) **[K]**

- Miara oczekiwań: zwykły telefon ma kartę graficzną klasy **Xboxa 360 i PS3**, drogi klasy Xboxa One, ale przegrzewa się, zanim to pokaże. Cel wizualny to najładniejsze gry tamtej generacji, a nie dzisiejsze konsole.
- Wiele telefonów zapisuje dane przekazywane z shadera wierzchołków do pikseli **w pamięci głównej**. Każde zbędne `out` kosztuje przepustowość.
- Dane wszystkich obiektów wysłać raz na przebieg jednym `bufferSubData`, a nie przed każdym rysowaniem. W ich wersji WebGL2 samo to dało ok. trzykrotnie szybszy procesor.
- Siatki trzymać w jednym dużym buforze i zmieniać tylko przesunięcie. Na telefonach 30–40 % szybciej.
- Powtarzalne rzeczy grupować według częstości zmian: kamera i światło raz na przebieg, materiał raz na grupę, obiekt za każdym razem.
- Wszystkie warianty shaderów zbudować przy starcie. Budowa w trakcie gry to zacięcie.
- Głębia przeliczona na liniową i zapisana w 16 bitach oszczędza przepustowość w każdym efekcie, który ją czyta (Far Cry 5).

## Telefony w liczbach (HypeHype 2025, Tencent 2024) **[K]**

- Tani telefon z układem Adreno 610: około 15 GB/s pamięci i 250 GFLOP/s, czyli poziom Xboxa 360 i PS3, ale przy 3 W i bez wentylatora. Szczyt z górnej półki: około 85 GB/s i 5 W.
- **Przeniesienie jednego bajtu do pamięci kosztuje około stu razy więcej prądu niż proste działanie.** Dlatego na telefonie wygrywa mniej przebiegów i mniej odczytów, a nie krótszy wzór.
- Liczyć w `mediump` wszędzie, gdzie wynik na to pozwala: układy mobilne robią dwa razy więcej działań w 16 bitach.
- Cienie słońca liczone raz na kwadrat 2×2 piksele zamiast na piksel dały obraz prawie taki sam, tylko minimalnie miększy cień.
- **Grubsza bryła do mapy cienia**: około 100 zamiast 200 poleceń rysowania i różnica „ledwo zauważalna”. Najskuteczniejsze jest i tak zapamiętywanie cienia rzeczy nieruchomych.
- Przy rysowaniu 80 milionów trójkątów w grupach po 128 na pięcioletnim telefonie najdroższe było **cieniowanie materiału**, a nie odrzucanie ani geometria.

## Cztery pułapki telefonów z jednej dużej strony (Emotion, 2026) **[K]**

- **`sin` liczy się inaczej na każdym układzie.** Losowanie `fract(sin(x)·43758)` dało inny krajobraz na różnych telefonach, a na części układów ARM całe niebo zamieniło się w jedną gwiazdę. Świat budować tylko z losowania bez `sin` (Dave Hoskins) albo na liczbach całkowitych.
- **`int` w shaderze fragmentów ma domyślnie 16 bitów.** Bez `precision highp int` cząstki zbiły się w kulę na Androidzie.
- **Tablica `uniform` czytana obliczonym numerem zwracała śmieci** na Galaxy S24 z układem Xclipse. Bezpieczniej trzymać takie dane w teksturze.
- **Przeglądarka przeładowała kartę** po ok. dziesięciu przejściach, bo każde zostawiało 20 MB obrazu na karcie graficznej. Zwalniać przy wyjściu i sprawdzać w teście wielokrotnym.

Do tego:

- Fizyka cząstek w stałym kroku 1/60 s, a na ekran pozycja przesunięta o resztę czasu. Bez tego przy 120 Hz zachowuje się inaczej.
- Najpierw spada ostrość do 1,5, dopiero potem wygładzanie krawędzi. Schodki widać najbardziej, więc znikają ostatnie.
- Safari przy zadyszce trzyma rytm i pokazuje poprzedni obraz, więc zwykły pomiar klatek kłamie. Opóźnienie trzeba czytać z `fenceSync`.
- Kompilować shadery w tym samym układzie celu, w którym będą użyte. Zły wariant kosztował 1555 ms przy pierwszym przejściu, dobry 1,5 ms.
- Rady autorów: budżet telefonu ustalić pierwszego dnia i przyjąć, że część projektu powstanie dwa razy.

## Światło z pieca w przeglądarce (Deguigne i Forged, 2025–2026) **[K]**

- **Całość wypieczona wygląda pięknie, dopóki się nie poruszysz, a potem jest martwa.** Forged piecze światło rozproszone, a na żywo dolicza tylko połysk: `kolor = wypiek + połysk · suwak`. Ten drobny ruch światła wystarcza, żeby oko uwierzyło.
- Mapy normalnych prawie nie było widać przy wypieczonym świetle, więc wyleciały. Do pobrania z 8,8 MB zrobiło się ok. 3 MB.
- Kamera prawie się nie rusza, więc eksportuje się tylko widoczne ściany.
- Odbicie w podłodze w jednej trzeciej rozdzielczości i rzadziej niż obraz, na telefonie policzone raz i zamrożone.
- Prąd powietrza liczony na **jednej płaszczyźnie** ustawionej do kamery zamiast w całej objętości.
- 120 000 punktów kształtu zapisanych w losowej kolejności: telefon czyta sam początek pliku i też ma cały kształt, tylko rzadszy.
- Cztery stopnie jakości wybierane po nazwie układu, automatyczne schodzenie w dół i **zapamiętany wynik** na następną wizytę. Na Galaxy A54 wyszło 50–60 klatek.
- Metoda: zmierz każdy efekt, wyłącz go, oceń okiem, co znika, i dopiero wtedy zdecyduj.

## Rozdzielczość i równe tempo jako jeden układ (Tides of Fortune) **[K]**

Licencja kodu nie pozwala go kopiować, więc tu są tylko reguły i progi.

- **Sufit = mniejsza z dwóch liczb:** limit poziomu jakości i budżet pikseli (2,2 / 2,8 / 3,7 / 8,3 Mpx od najniższego do najwyższego). Sam `devicePixelRatio` nic nie mówi o koszcie na dużym ekranie.
- **Okres ekranu zmierzyć, zanim gra cokolwiek narysuje.** Pierwsze 24 odświeżenia puste (0,2–0,4 s pod ekranem ładowania). Potem najkrótsza grupa przedziałów, w której jest co najmniej 5 % próbek, a z niej średnia. Wynik w granicach 3 % od typowej częstotliwości przyciągnąć do niej. Zmiana dopiero po czterech zgodnych odczytach.
- Gdy wszystkie klatki się spóźniają, odczyt pokazuje wielokrotność okresu. Wielokrotność 2–4 znanego okresu to nadal ten sam ekran.
- **Decyzja raz na sekundę i na percentylu, nie na średniej.** 60. percentyl powyżej 1,08 okresu: krok w dół. Osobno: więcej niż jedna klatka na dziesięć powyżej 1,3 okresu też daje krok w dół, bo nierówne tempo widać mocniej niż miększy obraz.
- W górę przy 0,78 okresu albo po 4 s w normie. Skala, która zawiodła, jest zablokowana na 20 s, potem na 40 i tak do 5 minut. Bez tego gra co chwilę sama sobie robi szarpnięcie.
- **Każda zmiana skali przydziela na nowo wszystkie bufory, czyli sama jest zacięciem.** Dlatego dwie sekundy po starcie bez żadnej decyzji, a przedziały dłuższe niż 250 ms nie są klatkami.
- **Zapamiętać skalę, która wytrzymała 10 s**, razem z rozmiarem okna i poziomem. Następna sesja zaczyna od niej, a nie od zgadywania. Nie zapisywać niczego w przeglądarce sterowanej automatem.
- Szybki ekran (od 75 Hz): najpierw piksele w dół do 0,8, dopiero potem co druga klatka, nigdy poniżej 48 klatek na sekundę. Co 45 s dwusekundowa próba powrotu, po trzech nieudanych koniec prób.
- Krok symulacji zaokrąglić do pełnych odświeżeń, gdy różnica nie przekracza 25 %. Resztę oddawać po 5 % na klatkę, wtedy czas gry nie odjeżdża od prawdziwego, a ruch nie drży.
- Mocniejszy albo słabszy poziom gra **proponuje jednym zdaniem i tylko raz**. Nie przełącza go sama w środku zabawy.
- **Mniejszy obraz leczy tylko wolny obraz.** Druga gra (Hushfall) oceniała 95. percentyl i niepotrzebnie zeszła z 640 na 400 pikseli, bo zacięcia robiła symulacja, a nie piksele. Dlatego ocenia się typową klatkę, a skoki zostawia się innym narzędziom.
- Drugi stopień ratunku, gdy piksele są już na podłodze: po kolei gasić efekty. Najpierw ślady na podłożu i cienie kontaktowe, potem liczbę świateł. Efekty wracają **przed** rozdzielczością.
- Dziennik na urządzeniu: histogram czasów klatek z całej próby (50., 95. i 99. percentyl), końcowa skala i nazwa układu graficznego, z przyciskiem „kopiuj”. Nic nie jest wysyłane, a testujący może przesłać liczby zamiast wrażenia „tnie”.
- Test długiej gry: 16 minut nieśmiertelnego gracza w niekończącej się walce i porównanie rozmiaru wszystkiego, co świat przechowuje, w pierwszej i ostatniej tercji. Łapie wycieki, których nie widać w krótkich próbach.

## Droga od otwarcia pliku do pierwszego obrazu **[Z]**

- Plik gry ma 715 KB, z czego 444 KB to kroje pisma zapisane w stylu przed `<body>`. Przeglądarka nie pokaże niczego, dopóki ich nie pobierze: 2,4 s czerni przy łączu 1,6 Mb/s.
- Kolejność bajtów jest ważniejsza niż ich liczba. Mały obraz i napis zapisany jako ścieżka (2,5 KB zamiast kroju 221 KB) na początku pliku dają pierwszy obraz po 0,11 s przy 10 Mb/s i 0,38 s przy 1,6 Mb/s. Dziś 8,4 i 11,5 s.
- Pasek postępu liczony według kroków dochodzi do 97% po jednej trzeciej czasu, a potem stoi do 3,8 s. Pasek oparty na zapamiętanych czasach poprzedniego ładowania myli się o 2 punkty zamiast 18.
- Animacja `transform` z CSS albo WAAPI płynie także wtedy, gdy wątek główny stoi (87 klatek w czasie blokady 1,5 s). Ta sama zmiana z JavaScriptu stoi.
- Pierwsze użycie dźwięku go dekoduje, a pierwsza cząsteczka kompiluje swój shader. Autorzy gier z forum wskazują to jako przyczynę zacięć w pierwszej minucie, więc wszystko trzeba wywołać raz przed startem. **[K]**
