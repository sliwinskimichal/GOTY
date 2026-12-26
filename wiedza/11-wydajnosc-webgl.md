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

## Pułapki

- 16 jednostek tekstur to twarda granica na wielu telefonach. Rozpisać je na początku projektu. **[Z]**
- Kompilacja shadera w trakcie gry to przestój 0,7–1,2 s. Rozgrzać wszystkie programy na ekranie ładowania. **[K]**
- Nazwy zaczynające się od `gl_` są zastrzeżone. Shader się nie zlinkuje, a zrzut będzie po prostu pusty. **[Z]**
- Duże dane w jednym pliku HTML: DEFLATE i base64 z własnym rozpakowaniem (ok. 40 ms na 1,3 MB na komputerze) albo wbudowany `DecompressionStream`, który jest asynchroniczny. **[Z]**
