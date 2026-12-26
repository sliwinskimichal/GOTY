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

## Budżety i upraszczanie z cudzych pomiarów (2024–2026)

- Do porównań: 500 tys. trójkątów i 500 wywołań na ponad 90% telefonów w 60 klatkach (poradnik McNeilla), 1,1 mln trójkątów i 917 wywołań na telefonie w pokazie SIGGRAPH 2026. **[K]** Szczegóły: [15-frontlines-roblox.md](15-frontlines-roblox.md).
- **Usuwanie wnętrza brył nachodzących na siebie**: punkty na trójkącie, z każdego kilka promieni, brak ucieczki z żadnego punktu oznacza trójkąt do skreślenia. Robi się to raz przy wypiekaniu. **[K]**
- **Poziom szczegółowości po pokryciu ekranu i błędzie kształtu**, nie po odległości. Miara do kodu: błąd siatki w metrach × piksele na metr w tej odległości; zamiana, gdy wynik schodzi poniżej piksela. **[K]** idea, przelicznik mój
- Przy braku pamięci wybierać ulepszenie o największym **zysku widocznym na bajt**. **[K]**
- Kolejność oddawania jakości w dali: osobne materiały, potem jeden materiał z małymi teksturami, na końcu sam kolor. **[K]**
- Najpierw wszystko w niskiej jakości, ostrzenie w trakcie: 3,0 s zamiast 20,6 s do pierwszego obrazu miasta. **[K]**
- Drobiazgi znikają powyżej stałej odległości, sprawdzane porcjami i tylko po przesunięciu kamery. **[K]**
