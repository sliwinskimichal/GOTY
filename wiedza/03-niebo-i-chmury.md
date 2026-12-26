# Niebo i chmury

## Trzy drogi, od najdroższej do najtańszej

1. **Marsz promienia co klatkę** (Nubis w Horizon Zero Dawn: ok. 2 ms na konsoli **[S]**). Na telefonie tylko w małej rozdzielczości i kafelkami rozłożonymi na wiele klatek.
2. **Panorama odświeżana kafelkami.** Niebo zmienia się wolno, więc wystarczy liczyć po kawałku. **[K]** (michaelheina, gokayfem)
3. **Wypiek w najwyższej jakości przed wydaniem gry**, rozłożony na składowe: światło słońca, światło nieba, przezroczystość, błyskawica. W grze składa się je z bieżącym kolorem słońca za 1–2 odczyty tekstury, a ruch dodaje dwufazowa adwekcja mapą przepływu. Tą metodą zrobiono nieba w The Last of Us. **[S]** Dla telefonu to najlepszy stosunek wyglądu do kosztu.

## Przepis A: chmury z szumu i mapy pogody (gokayfem/shader-skills, MIT) **[K]**

Metoda Schneidera (Horizon Zero Dawn, 2015) i Hillaire'a (2016).

- **Dane:** `shape` 128³ RGBA8 (R Perlin-Worley, GBA Worley 4/8/16), `detail` 32³ (Worley 2/4/8), `weather` 512² (R gdzie, G jaki rodzaj, B cirrusy w smugach). W WebGL2 wypiekać warstwami przez `framebufferTextureLayer`.
- **Kluczowa sztuczka:** każdy szum rozciągnąć do pełnego 0..1 po percentylach, a pokrycie liczyć z rangi wartości mapy pogody (dystrybuanty). Dopiero wtedy „pokrycie 0,6” daje naprawdę 60% nieba.
- **Gęstość:** `local = rank + 2·cov − 1`; `density = remap(base·profil, 1−local, 1, 0, 1)·local`. Erozja detalem: na dole strzępki, na górze kalafiory, siła 0,25–0,55, dwa rozmiary: ok. 100 m i ok. 25 m.
- **Profil wysokości:** cumulus ma płaską podstawę `smoothstep(0; 0,07)` i czubek `1−smoothstep(0,6; 1)`.
- **Światło:** 4 oktawy wielokrotnego rozpraszania (siła ×0,5, głębokość ×0,45, szerokość ×0,5), faza dwugarbna g = 0,8 i −0,25 z wagą 0,7, „proszek” `1−exp(−σ·120)` tylko od strony przeciwsłonecznej. Od dołu dochodzi słońce odbite od ziemi: dlatego spody prawdziwych chmur są szare, a nie czarne. Nad pustynią ten człon jest ciepły.
- **Marsz:** próbki zagęszczone blisko (`s^1,6`), najpierw tania gęstość, potem dokładna, koniec przy przepuszczalności < 0,01. Do panoramy 32–52 kroki i 3–4 kroki do słońca.

## Przepis B: chmura rzeźbiona z elipsoid (lovisdotio/cloud-lab, MIT) **[K]**

Czysty WebGL2, bez bibliotek, jakość filmowa. Osiem gotowych rodzajów, w tym `supercell`, `mammatus` i `sea` (morze chmur).

1. Procesor układa elipsoidy (kłęby) i skleja je gładką sumą w pole odległości 112×80×112. Kowadło, wieże i półki to po prostu lista elipsoid z ziarnem losowania.
2. Shader zgina współrzędne szumem i podgryza brzeg w trzech skalach. Suche kieszenie między wieżami wpuszczają słońce do środka, a poziom kondensacji spłaszcza tylko spód. Wynik: objętość 160×112×160.
3. Pamięć światła 96×72×96, cztery kanały: widoczność słońca (15 kroków rosnących ×1,304), otwarcie na niebo (4 próbki w górę z coraz grubszych mipmap), oświetlona masa sąsiadów, otwarcie od dołu.
4. Marsz promienia kamery. Wielokrotne rozpraszanie z samej grubości optycznej τ:
   `(0,406+0,103μ)·e^(−0,32τ) + (0,221+0,02μ)·e^(−0,094τ) + 0,068·e^(−0,034τ)`, gdzie μ to cosinus kąta do słońca.
   Sąsiednie kłęby świecą na siebie: oświetlona masa z mipmapy 2 (×0,31) i 3,6 (×0,52).
5. Faza: `0,22 + 0,335·HG(0,64) + 0,043·HG(0,89) + 0,13·HG(−0,28)`.
6. Smugi w powietrzu: 13–28 próbek wzdłuż promienia, widoczność słońca z tej samej pamięci światła.

Po erozji pole odległości przestaje być bezpieczną odległością. Przeskakiwanie pustki dużym krokiem gubi cienkie strzępki. **[K]**

## Jak chmury mają wyglądać

- Jedna masa, a nie „wycinki”: niska częstotliwość pod komórkami pokrycia, kłęby rzędu 10 km, erozja ok. 0,40. **[K]**
- Jasna korona od słońca, brzuchy szaroniebieskie (0,30; 0,33; 0,39), nie brudnoszare. **[K]**
- Druga, rzadka warstwa wysoko i cirrusy z włókien. Nubis: stratusy w 3D, cirrusy w 2,5D. **[S]**
- **Trzy pułapki cirrusów** opisane w kodzie Claude-of-Duty: (1) włókna o stałym kierunku zbiegają się perspektywicznie w jeden punkt i robią „eksplozję gwiazdy”; (2) pełny obrót kierunku zamienia je w linie papilarne; (3) próg na grzbietach szumu daje długie pociągnięcia pędzla. Lekarstwo: **kształt** plamy z izotropowego szumu, a włókna tylko zmieniają jej jasność w granicach 0,35–1,2; dwie rodziny włókien pod kątem 75°. **[K]**
- Grzbiet szumu `1 − |2v−1|` ma ostre załamanie: dobre na kalafior cumulusa, złe na cirrusy. Tam `1 − (2v−1)²`. **[K]**
- Chmury przy horyzoncie są kilkadziesiąt kilometrów dalej. Bez wtopienia w mgłę zlewają się w twardą szarą ścianę. **[K]**
- Zachmurzenie, od którego zależy przyciemnienie słońca, liczyć prostą funkcją dostępną i w shaderze, i w JavaScripcie. Wtedy cień pada dokładnie wtedy, gdy chmura naprawdę zasłania słońce. **[K]**
- Fazę rozpraszania pomnożyć przez 4π, żeby światło słońca i światło nieba miały tę samą skalę. Bez tego chmury są płaskie. **[K]** (gokayfem)

## Burza i ściana pyłu

- Światło na chmurach, szaroniebieski odcień i słoneczna szczelina. Błysk to 2–3 impulsy w masie chmury, grzmot 2–4 s później. **[K]**
- Haboob: gotowego opisu nikt nie opublikował. Typowa mieszanka to duże cząstki, gęsta mgła objętościowa kolorowana punktami i szum wirowy, a przed ścianą piasek strzelający do przodu. **[S]**
- Burza w „Fury Road” to ok. 7 warstw kurzu, a trąby są osobnymi symulacjami. **[S]**
- Trąba piaskowa: obrót przez dwufazową adwekcję (ok. 6 s), nie `omega·t`, bo szum zwija się w paski. **[K]**

## Chmury z gradacją od warstwy do kłębu (ponlai, za Schneiderem, Horizon Zero Dawn) **[K]**

- Niebo nie ma osobnego kodu na pogodę. Każda pogoda to jeden wiersz parametrów, a przejście polega na ich płynnej zmianie.
- **Mapa pogody** mówi, gdzie w ogóle może stać chmura. Drugi kanał, o komórkach 14 km, przesuwa typ z miejsca na miejsce, dlatego obok siebie stoją chmury płaskie i wypiętrzone.
- Typ 0 (warstwa): miękki brzeg 0,2 grubości, małe nadgryzanie u góry, jedna podstawa. Typ 1 (kłąb): brzeg ostry 0,095, nadgryzanie u dołu 0,24, u góry 2,15.
- Kłęby pochylają się z wiatrem (przesunięcie wierzchołków ok. 1750 m).
- Daleko dokładać zachmurzenia, bo inaczej horyzont jest pusty; najdalsze kłęby rozpuszczać w powietrzu między 25 a 45 km, bo zbijają się w pasy.
- Rozpraszanie wielokrotne: trzy rzędy, każdy z połową grubości optycznej, połową energii i połową kierunkowości poprzedniego. Faza: dwa płaty, 0,8 w przód i −0,2 w tył, w stosunku 80:20.
- Światło przechodzące przez grubą chmurę maleje jak `1/(1 + 0,75·(1−g)·τ)`, a nie wykładniczo. Dlatego grube masy są ciemnoszare, a nie czarne, a cienkie szwy jaśnieją.
- Światło nieba z góry nigdy nie spada poniżej jednej piątej, bo część obchodzi chmurę bokiem.

## Chmury wypiekane na karcie graficznej w przeglądarce (cielo-weather-card, MIT) **[K]**

- Szum kształtu 128³ (Perlin-Worley i Worley 4/8/16) i szczegół 64³ liczone warstwa po warstwie, raz, najlepiej w osobnym wątku, i trzymane w IndexedDB. Drugi start: ok. 10 ms.
- Nadgryzanie `remap(gęstość, m·0,3, 1, 0, 1)`, gdzie m przechodzi od szumu do jego odwrotności wraz z wysokością: strzępy na dole, kalafior na górze.
- Budżet 8 ms, rozdzielczość 0,32–0,6 poprawiana pierwiastkiem ze stosunku budżetu do pomiaru, co 24 pomiary i tylko przy odchyleniu ponad 12%. Pojedyncze skoki ponad 2,5-krotne ignorować.
- Składanie z poprzednich klatek po średniej głębi chmury, z odrzucaniem NaN.
- Funkcja fazowa z trzech płatów: `0,2 + 0,8·(0,54·HG(0,6) + 0,22·HG(0,87) + 0,24·HG(−0,25))`. Stała 0,2 ratuje chmury od czerni po stronie odwrotnej do słońca.
- Marsz ku słońcu zaczyna krokiem 0,07 i rośnie 1,65 raza co krok. Limit 30 kl./s i 300 tys. pikseli.

## Błyskawica w chmurze i do ziemi (ponlai, MIT) **[K]**

- **Jedno natężenie na wyładowanie** steruje naraz światłem w chmurze, kanałem i błyskiem na ziemi. Wszystko pulsuje jako jedno zdarzenie.
- Większość wyładowań zostaje w chmurze i prześwietla ją od środka. Do ziemi schodzi mniejszość.
- Kanał do ziemi: zwiastun schodzi 0,06–0,14 s i jest ledwie widoczny, potem 2–4 uderzenia co 40–150 ms, kolejne słabsze (55–95%).
- Jasność uderzenia: narasta w 6–8 ms, gaśnie jak `0,7·e^(−t/0,05) + 0,3·e^(−t/0,22)`. Na to nakłada się migotanie losowane co kilka klatek.
- Gałęzie świecą tylko przy zwiastunie i pierwszym uderzeniu. Następne idą samym pniem.
- Błysk w chmurze: 1–4 impulsy `(6,75·t·(1−t)²)²`, czas 0,25–1,6 s, drugie źródło 1–3 km obok migocze z przesunięciem 0,04–0,16 s, więc światło wędruje.
- Barwa: 70% niebieskobiałych, 20% fioletowych, 10% ciepłych.
- Kanał: podział na pół z przesunięciem proporcjonalnym do długości odcinka (chropowatość 0,93, prostość 0,88), 8 podziałów, 6 gałęzi, 3 pokolenia. Szerokość nie mniejsza niż ok. 1 piksel, a jasność dzielona przez poszerzenie.
- Miejsce i czas wynikają z ziarna i zegara sceny, więc zatrzymana klatka zawsze pokazuje to samo.

## Mgła jako jedno powietrze (ponlai, za Patry 2021) **[K]**

- Dwie warstwy: przyziemna z miękkim wierzchem i głęboka, wykładnicza. Średnia gęstość na odcinku ma wzór zamknięty, więc bez maszerowania.
- Osobne pochłanianie na kanał: powietrze traci najpierw błękit, potem czerwień. Daleki ląd szarzeje i chłodnieje, a niskie słońce się czerwieni. Mgła i pył rozpraszają szaro.
- **Kolor mgły to kolor nieba w tym samym kierunku**, więc na horyzoncie nie ma szwu o żadnej porze.
- Wierzch warstwy przyziemnej trzymać nisko (kilkanaście metrów), żeby kamera patrzyła przez czyste powietrze, a dal tonęła.

## Chmury ze zdjęć zamiast z obliczeń **[K]**

Autor Hard Road (jazda zimą, przeglądarka) tygodniami robił chmury objętościowe, które dławiły kartę. Potem sprawdził, jak robią to Euro Truck Simulator 2 i American Truck Simulator: **ok. 15 panoram nieba na różne pory dnia, przenikających się nawzajem**. Według niego obciążenie karty spadło o 90 %, a niebo wygląda lepiej.

- Wniosek: przy kamerze, która nie wlatuje w chmury, panorama wygrywa z liczeniem na żywo. Moja wersja: panorama wypieczona własnym kodem, rozbita na składowe (słońce, niebo, błysk), żeby dało się ją doświetlać.
- Krzywa tonów potrafi zjeść prześwit słońca przez chmurę. Autor generatora chmur szukał błędu w shaderze, a winna była krzywa ACES. Chmury oceniaj z wyłączoną krzywą i z włączoną.
- Zachwyt i zarzut z wątku o chmurach WebGL 2 (496 głosów): zachwyca ilość szczegółu i to, że ta sama chmura przy innym położeniu słońca ma inny nastrój. Zarzut paralotniarza: brak rozpadu z wiatrem i wirów, czyli chmura stoi. Ruch jest częścią wyglądu.

## Chmury z Horizona, trzy wykłady autora (Schneider, 2015, 2017, 2022, 2023) **[K]**

**Zanim zaczniesz liczyć chmury.** Killzone, strzelanka z wyznaczoną drogą gracza, miała niebo malowane ręcznie i płaskie karty z chmurami. Chmury liczone na żywo powstały dopiero dla Horizona, bo tam świat jest otwarty, a pora dnia się zmienia. Gra na szynach należy do pierwszej grupy.

- `remap(v, a, b, c, d)` to podstawowe narzędzie: nakłada jeden zakres na drugi. Pokrycie działa jak **nadgryzanie**, a nie mnożenie: `remap(szum, 1−pokrycie, 1, 0, 1)`.
- Profil chmury to iloczyn gradientu wysokości i pokrycia. Gęstość: `clamp(szum − (1 − profil))`. Najpierw liczony jest sam profil i jeśli wynosi zero, kończy się bez czytania szumu.
- Strzępy (szum odwrócony) na dole, kłęby u góry, przejście wąskie: ±0,1 wysokości wokół typu chmury.
- **Drobniejszy szum za darmo.** Zamiast kolejnego odczytu składa się na pół wartość już odczytaną: `1. - pow(abs(abs(g*2.-1.)*2.-1.), 4.)` daje cztery razy gęstsze strzępy, a `pow(abs(abs(a*2.-1.)*2.-1.), 2.)` gęstsze kłęby. Używane tylko bliżej niż 150 m.
- Kształt trzymany w siatce co 8 m (512×512×64), a szum dorabia szczegół co 0,5 m. Pełna siatka kosztowała ponad 30 ms, ta droga 10 ms, a po optymalizacjach 2,2–4 ms w 960×540 na PS5.
- Krok marszu rośnie z odległością: `3 + 60·d/16384` metrów. Wersja z 2023: `max(odległość od chmury, 1 m, √d·0,08)`, a rozrzut startu animowany tylko bliżej niż 250 m, dalej stały.
- Światło otoczenia z samego profilu: `√(1 − profil)`. Wnętrze ciemnieje bez żadnej dodatkowej próbki.
- Drugie rozpraszanie: `profil · exp(−gęstość do słońca · 0,25)`, a w stronę słońca wykładnik maleje do 0,05. Stąd świecące brzegi.
- Dal: poza 15 km przejście do kłębów z pokryciem 50 %, żeby **horyzont zawsze był ciekawy**. Mniejszy promień planety pozwala zobaczyć więcej chmur naraz.
- Ruch: animować szczegół, a duży układ zostawić prawie nieruchomy. Wierzchołki przesunięte z wiatrem o 500 m.
- Najdroższe pozycje i co dało ich obcięcie (PS4): start 22 ms → krok i poziomy szczegółu 8,1 → światło liczone tylko tam, gdzie jest gęstość 3,3 → nic pod horyzontem 1,8 → nic za górami 1,2 ms.
- Smugi światła z rozmycia promienistego nie są dodawane do obrazu, tylko **mnożą światło mgły po stronie słońca**. Dzięki temu mają jej kolor i nie wchodzą na bliskie przedmioty.
- Wzorce, do których autor wraca: Constable (warstwy głębi), Bierstadt (chmura przedłuża górę w pionie, najjaśniejsze miejsce prowadzi oko), Ansel Adams (kontrast tonów).
- Jego własne ostrzeżenie: bez pilnowania powstaje system świetny w produkowaniu brzydoty. Pierwszy cel to 80 % niebrzydkiego nieba.
- Wzory z notatek autora, gotowe do przepisania:
  - kowadło: `pokrycie = pow(pokrycie, remap(h, .7, .8, 1., mix(1., .5, kowadło)))`,
  - światło: `max(HG(.6), siła_srebra · HG(.99 − rozlanie_srebra))`,
  - pochłanianie: `max(exp(−d), exp(−d·.25)·.7)`, dzięki czemu ciemna strona nie jest czarna,
  - rozpraszanie w środku: `.05 + pow(gęstość, remap(h, .3, .85, .5, 2.))` razy `pow(remap(h, .07, .14, .1, 1.), .8)`.
- Chmury przytulone do zbocza: `pow(1−h, 1.5) · pow(h, 2.) · remap(odległość od krawędzi, 0, 35 m, 1, 0)`.
- Zmiana pogody trwa 10–30 s. Niebo nad ważną walką to **ręcznie namalowana mapa chmur z dziurą wokół słońca**, a nie losowanie.
- Siatka zsumowanej gęstości w stronę słońca (256×256×32, odświeżana przez 8 klatek) zabrała 40 % kosztu. Bliskie chmury (do 200 m) w 480×270 i dalekie w 960×540 osobno: około połowy mniej.

## Superburza z Horizon Forbidden West (Schneider 2022) **[K]**

- Ma dwie części: gładką, wirującą podstawę i kowadło rozlane wysoko. Na zdjęciu wzorcowym wierzchołek jest rozpalony niskim słońcem na pomarańczowo, a podstawa zimna i granatowa. **Ten kontrast robi grozę, nie sama czerń.**
- Obrót w pierścieniach: każdy pierścień ma własną prędkość, środek wiruje najszybciej, a do tego dochodzi skręt pierścieni względem siebie. Szum czytany jest w obróconych współrzędnych.
- W środku burzy osobny zestaw światła otoczenia, mieszany według odległości i wysokości. Bez tego wnętrze jest płaską plamą.
- Żar w środku: `(1 − d/r)¹² · (wysokość nad podstawą / grubość) · (1 − clamp(gęstość·5))`. Trzeci czynnik zastępuje pochłanianie: świecą szczeliny, a nie masa.
- **Rytm wyładowań:** błysk w chmurze, losowa przerwa, błysk mocniejszy i tak dalej, aż do kulminacji, czyli błysku w chmurze razem z uderzeniem w ziemię. Napięcie rośnie, zamiast losowego migania.
- Budżet: do 4 ms na PS4 (960×540, 60–90 próbek, 6 do światła), 2–3 ms na PS5 (1920×1080, 96–180 próbek, 10 do światła).

## Niebo w Ghost of Tsushima (Patry 2021) **[K]**

- Chmury liczone do jednej tekstury 768×768 z trzema liczbami: światło rozproszone do przodu, światło nieba, przezroczystość. Kolor słońca i nieba doklejany dopiero przy rysowaniu. Dwie tekstury przenikają się dla ruchu, a trzecia liczy się w tle przez 60 klatek.
- **Cień zabiera światło rozproszone do przodu (od słońca), a zasłonięcie nieba zabiera światło nieba.** Pomylenie tych dwóch robi z mgły brud.
- Srebrna obwódka bez sztuczki z „proszkiem”: kierunkowość rozpraszania zależy od przejrzystości, od −0,15 w gęstym środku do 0,85 na cienkim brzegu.
- Mgła trzyma w siatce 128×64×64 **światło podzielone przez krycie**, a krycie liczy się na nowo dla każdego piksela. Inaczej na horyzoncie widać schody.
- Cząstki oświetlone wzorem mgły wychodzą za ciemne, gdy słońce jest za kamerą. Pomaga mnożnik zależny od krycia cząstki.
- Drugie i dalsze rozpraszanie w powietrzu ma największe znaczenie o wschodzie i zachodzie.

## Mgła wysokościowa jednym wzorem (Decima 2017, Quilez) **[K]**

- `ilość = (a/b)·exp(−y₀·b)·(1 − exp(−t·kierunek.y·b)) / kierunek.y`, gdzie y₀ to wysokość kamery. Bez maszerowania.
- Osobno pochłanianie, osobno dosypywane światło, każde z innym współczynnikiem na kanał barwy.
- Kolor w stronę słońca (1; 0,9; 0,7), poza nim (0,5; 0,6; 0,7), waga `max(dot(patrzenie, słońce), 0)⁸`.
- W Decimie ta sama prosta formuła dostaje kolor słońca i nieba z wypieczonych tablic. Dwie tablice, pogodna i zamglona, wystarczyły na wszystkie pogody.

## Mgła w bryle widzenia (Assassin's Creed IV, Wroński 2014) **[K]**

- Bryła 160×90×64 ustawiona wzdłuż widoku, głębokość rośnie wykładniczo, zasięg 50–128 m. Dalej zwykły wzór. Całość 1,1 ms na konsoli z 2013 roku, a z tego 0,43 ms to gęstość i światło.
- Trzy kroki: gęstość i światło w każdej komórce → sumowanie od kamery w głąb → jeden odczyt przy rysowaniu dowolnego przedmiotu, także półprzezroczystego.
- **Cień do mgły jest rozmyty celowo**: mapa cienia zmniejszona czterokrotnie, zapisana wykładniczo (1024×256) i wygładzona. Ostry cień w rzadkiej siatce migocze.
- Gęstość to jedna oktawa szumu niesiona wiatrem razy spadek z wysokością. Więcej nie trzeba.
- Barwa: dwa kolory wybrane ręcznie, ku słońcu i od słońca. Fizyka przyszła dopiero później.
- **Bez światła nieba w cieniu mgła przyciemnia zamiast rozjaśniać** i wygląda jak brud. Najpierw dodać światło otoczenia, potem słońce.
- Rozrzut próbek co klatkę i mieszanie z poprzednią usuwa schody. W bryle jest to łatwiejsze niż na płaskim obrazie, bo odsłonięte miejsca mają poprawne dane.
- Dla WebGL2 na telefonie: bryłę da się ułożyć jako atlas 2D, ale taniej wychodzi wzór na wysokość i kilka dużych płaszczyzn pyłu. Bryła ma sens dopiero, gdy słońce świeci przez bramy i ruiny.

## Niebo z fotografii, które przechodzi z pory w porę (wolffe/three.js-skills, MIT) **[K]**

- Górna połowa zdjęcia w rzucie równokątnym na kopule jadącej z kamerą kosztuje 1–3 odczyty tekstury, poniżej 1 ms. Marsz po chmurach w tej samej scenie: 2,3–5 ms. Cena: chmury stoją.
- Słońce zdjęcia w kolumnie 0,5, obrót `u = fract(atan(z,x)/2π + 0,5 − azymut/2π)`. Wysokość słońca dopasować naciąganiem w pionie (horyzont i zenit bez zmian), najwyżej 2,2 raza.
- Między dwoma zdjęciami przełączać tam, gdzie ich naciągnięte słońca się spotykają. W innym miejscu widać **dwa słońca**.
- **Przenikanie, które zna chmury:** wagę zdjęcia pomnożyć przez `exp(4·chmurność)`, gdzie chmurność to `jasność·(1−nasycenie)`, a potem znormalizować. Chmury zostają kryjące i nie ma podwójnej ekspozycji.
- Poniżej `dir.y = 0,22` niebo schodzi do koloru mgły, kopiowanego co klatkę. Zamglony teren nigdy nie odcina się od nieba.
- Szew przy ±π: pochodną policzyć wzorem `(x·dz − z·dx)/(x²+z²)/2π` i czytać przez `textureGrad`. Inaczej w jednej kolumnie pojawia się pasek z najmniejszej mipmapy.
- Podmieniać zdjęcie w gnieździe tylko wtedy, gdy jego waga wynosi 0.
- 4096×1024 w WebP to 45–380 KB na dysku i 22 MB pamięci karty. Przy 2048 chmury się trzymają, mięknie tylko słońce.
- Jednolite zachmurzenie wygląda jak mgła. Zdjęcie musi mieć widoczny kształt chmur.
- Zdjęcia nieba CC0 w HDR: `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/<nazwa>_4k.hdr`.

## Góry na horyzoncie z trzech wycinanek (Versant, MIT) **[K]**

- Trzy pierścienie szumu grzbietowego (0,55 / 0,30 / 0,15 przy 4 / 11 / 27 powtórzeniach na okrąg, potęga 1,8), żeby wyszło kilka panujących masywów zamiast równej piły.
- W kolorach wierzchołków zapieczona wysokość, strona słońca i mgła. Dolny rząd ma dokładnie kolor horyzontu, więc góry wyrastają z powietrza bez linii styku.
