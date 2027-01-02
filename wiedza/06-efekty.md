# Efekty

## Siedem cech gotowego efektu (MRRengi/rng-vfx, MIT) **[K]**

1. Czyta się z kamery gry, i to z jednej klatki. Jeden kształt główny niesie zdarzenie i wypełnia dokładnie obszar, w którym działa.
2. Ma wagę proporcjonalną do zdarzenia. Drobne uderzenie jest małe i szybkie, wielkie na chwilę zabiera cały kadr.
3. Świat reaguje: cel drga i dostaje światło, ziemia kurzy się i zostaje ślad.
4. Czas ma kontrast: nagłe wejście, krótkie mocne trwanie, nierówne gaśnięcie.
5. Każda materia zachowuje się po swojemu. Energia świeci. **Dym, kurz, ziemia i odłamki są oświetlane przez scenę** i nigdy nie rysuje się ich dodawaniem światła.
6. Kształty są zaprojektowane: duże, średnie i małe, bez symetrii, bez równych odstępów, a każdy koniec się zwęża.
7. Ruch jest gładki: krzywe zamiast prostych, bez migotania i wyskakiwania.

Przed rysowaniem nazwać **siłę** i **materiał, który ona porusza**. Kształt, czas i sposób zaniku wynikają z tych dwóch rzeczy.

## Budowa pojedynczego efektu

- Pięć uderzeń: zapowiedź 15–25% czasu → wskazanie miejsca 10–20% → bezdech 50–110 ms i szczyt 1–3 klatki → trwanie 30–45% → stygnięcie 15–25%. **[K]** (majidmanzarpour)
- Uderzenie otwiera się w 30–70 ms i gaśnie 400–1200 ms. Nigdy symetrycznie. **[K]**
- Najjaśniejszy element żyje najkrócej, a kurz 5–10 razy dłużej. **[K]** (game-juice)
- Uderzenie składane z małych warstw: błysk 0,05 s, 4–6 szybkich iskier przez 0,2 s, 4–6 wolnych kłębów przez ok. 1 s. Każdy parametr z zakresu, nigdy stały. Przy dużym trafieniu drugi akcent po 80–180 ms. **[K]** (game-juice)
- Każdy efekt ma mieć inną **sylwetkę**. „Świecące kółko” przy wszystkim to brak projektu. **[K]**

## Kurz i dym

- Osobne cząstki wyglądają jak konfetti. Potrzebne miękkie kłęby podgryzane szumem, duże i nachodzące na siebie, oraz oświetlenie zgodne ze słońcem. **[K]** (worm-rider, `fx.js`) **[Z]**
- Film robi to samo warstwami: ziarna wielkości piłki plażowej do prób, a potem coraz drobniejsze; pod potworem piasek zachowuje się jak ciecz i „wydma topnieje”. **[S]** (Dune: Part Two, DNEG)
- Klatki dymu z oświetleniem sześciokierunkowym i wektorami ruchu można policzyć własną symulacją offline. Agent ma na to czas, telefon nie. **[S]** metoda znana z VFX Graph

## Rozpad budowli

- Rozpad przekonuje, gdy kawałki mają prawdziwy przekrój (podział przestrzeni na komórki), a każdy ruch jest policzony raz: lot, odbicie, toczenie, zagrzebanie. **[Z]** próba w `tools/rzezba/gruz.mjs`: 66 kawałków, 9887 trójkątów
- Odłamki odsuwać z toru gracza i zmniejszać przy kamerze, inaczej zasłaniają widok. **[Z]**

## Bezpieczeństwo

- Najwyżej 3 błyski na sekundę na dużej części ekranu, żadnych nasyconych czerwonych błysków, przełącznik ograniczający ruch i wstrząsy. **[K]** (game-juice)

## Fala spod olbrzyma: siatka, a nie cząstki (snowflow, MIT) **[K]**

Najmocniejsza pojedyncza technika znaleziona na studiach. Śnieg spod deski (u nas: piasek przed cielskiem) to **przeciągnięta siatka o przekroju załamującej się fali**.

1. Kręgosłup to droga, którą przejechano, próbka co 30 cm (przy olbrzymie co kilka metrów), zapisana w małej teksturze 96×3. Siatka jest stała, wierzchołki ustawia shader, więc fala 2 m i 19 m kosztuje tyle samo.
2. Przekrój opisany **kątem stycznej**, a nie położeniem: od −0,24 rad przy ziemi do 1,65 + 3,3·zawinięcie na czubku, z wykładnikiem 1,65. Jeden parametr prowadzi od niskiego wału do przewieszonej, załamującej się fali.
3. Długość fali = czas życia (0,88 s) × prędkość. Szybciej jedziesz, dłuższa fala, bez drugiej stałej.
4. Dwie ściany zaczynają się blisko siebie na dziobie i rozchodzą się za nim. Czyta się to jak wodę rozcinaną przez okręt.
5. Zewnętrzna strona zakrętu dostaje prawie cały piasek.
6. Normalne liczone różnicami z tej samej funkcji, która ustawia wierzchołki. Uwaga na lustrzaną ścianę: iloczyn wektorowy trzeba pomnożyć przez stronę.
7. Grube i nieprzezroczyste u podstawy, cienkie i **prześwietlone słońcem na grzbiecie**. Ten jeden gradient odróżnia falę od białej wstążki.
8. Wnętrze zawinięcia ciemne i chłodne (do 30%). Otwarte ściany w pełnej jasności, bo inaczej brązowieją.
9. Grudki przesuwają powierzchnię wzdłuż normalnej przekroju, silniej ku grzbietowi, i dryfują w czasie. Nieruchome grudki wyglądają jak naklejona tekstura, a jedna częstotliwość jak gąsienica.
10. Rozrywać wolno tylko górną szóstą część i koniec życia fali. Dziury w połowie wysokości wyglądają jak podarta siatka.
11. Pył i ziarna wylatują z grzbietu, który **naprawdę jest rysowany**, a nie z osobnego przybliżenia. Inaczej w zakręcie mijają się z falą.
12. Fala wyższa, niż wynika z fizyki: 1,45 m czytało się jak zmarszczka, 2,4 m jak fala.

## Dym i ogień

- Battlefront II: dym i ogień na osobnych warstwach zapętlonych klatek, idealnie zgranych, bez map normalnych i bez wektorów ruchu. **[S]** (Simon Schreibt)
- Wektory ruchu opłacają się, gdy klatek jest mało albo gra zwalnia czas. **[S]**
- Oświetlenie sześciokierunkowe: światło z góry, dołu, lewej, prawej, przodu i tyłu wypieczone w dwóch teksturach, w grze mieszane według kierunku słońca. Wada: bywa płaskie. **[S]** (Unity)

## Czytelność (przewodnik League of Legends) **[S]**

- Każdy efekt ma element główny (gdzie i kiedy boli) i poboczne (smak). Gdy się kłócą, wygrywa główny.
- Żadnej czystej czerni ani bieli w efektach, bo zleją się z postaciami i interfejsem.

## Uderzenie w ziemię krok po kroku (60 kl./s) **[K]** (rng-vfx)

| Warstwa | Początek | Szczyt | Koniec |
|---|---|---|---|
| Błysk i światło punktowe | 0 | 0–1 | 2–3 |
| Kolumna wyrzuconej ziemi, stożek 30–60° | 0 | 6–10 | opada i dryfuje do 60–90 |
| Kurz pędzący po ziemi | 1 | 10–20 | 40–70, brązowa mgiełka do 120 |
| Iskry | 0 | 0 | 20–60 |
| Odłamki | 0 | szczyt łuku 15–30 | leżą |
| Dym lub pył w górę | 2–6 | rośnie 60–120 | 180–400 |
| Ślad na ziemi | 0 | 3 | zostaje |

- Pierwsza klatka jest już duża. Rozrastanie przez 6–8 klatek czyni wybuch powolnym.
- Fali uderzeniowej nie widać. Widać kurz, który podrywa. Rośnie więc **promień miejsca, w którym rodzą się kłęby**, a same kłęby prawie stoją. Płaski świecący pierścień wygląda jak celownik.
- Z daleka czytają się ciemne masy na tle nieba, a nie jasność.
- Odłamki lecą w kilku kępach, nie w równej kuli. Rozkład wielkości: kilka dużych, bardzo dużo małych. Duże wiszą dłużej i obracają się wolniej, kilka zawsze ląduje znacznie dalej niż reszta.
- Każda faza wchodzi, zanim poprzednia się zatrzyma. Pełne zatrzymanie rozdziela efekt na dwa.

## Dym i pył z bliska **[K]** (rng-vfx)

- Kurz jest jaśniejszy i brązowszy niż dym, rozchodzi się na boki i opada, gdy tylko zniknie siła, która go podniosła.
- Kłęby rodzą się przez cały czas u źródła, więc słup nie odrywa się od ziemi.
- Turbulencja z wirowości szumu (curl), a nie z samego szumu, bo ten tworzy zbitki i dziury. Rośnie z wiekiem: najpierw spójnie, potem w strzępy.
- Znikanie przez nadgryzanie od brzegów dużymi plamami, nierówno. Równe wygaszanie całości zdradza płaską kartkę.
- Miękkie rzeczy się nie rozciągają w kierunku lotu. Smuga z dymu powstaje przez gęste rodzenie kłębów wzdłuż przebytej drogi. Rozciąga się tylko iskry i krople.
- Światło: oświetlenie z zawijaniem `(N·L + 0,5) / 1,5`, lekki odcień nieba z góry i ziemi z dołu.
- Karty dymu wygasić przy styku z ziemią (miękkie cząstki), a rodzić i gasić przez 1–3 klatki.

## Wzory do przeniesienia **[K]** (rng-vfx)

- Tłumienie niezależne od liczby klatek: `v *= exp(−k·dt)`.
- Położenie bez symulacji, dla dowolnej chwili: `p = p0 + v0(1−e)/k + g(t/k − (1−e)/k²)`, gdzie `e = exp(−k·t)`. Kurz: duże k (2–6), odłamki: małe (0,3–1).
- Iskry mają opór kwadratowy: `x(t) = ln(1 + c·v0·t)/c`, c = 0,8–2 przy uderzeniu. Z liniowym zatrzymują się w powietrzu.
- Fala wybuchu: promień rośnie jak `t^0,4`.
- **Skala to czas:** rzecz cztery razy większa ma opadać dwa razy wolniej (pierwiastek). Zawieszenie w najwyższym punkcie najmocniej mówi „to jest ogromne”.
- Co najmniej 3 piksele szerokości, inaczej znika: `szer = max(szer, 3 · jednostek_na_piksel)`.

## Piorun **[K]** (rng-vfx)

Główny kanał rozgałęziony jak delta rzeki, gałęzie cieńsze i krótsze. Uderza w 1–2 klatkach, potem dwa, trzy ponowne błyski prawie tą samą drogą, za każdym razem narysowaną na nowo. Rozpada się na odcinki, nie gaśnie jako całość. Zostawia coś, co opada. Mało, a mocno: jeden wyraźny bije pięć cienkich.

## Jasność a poświata **[K]** (rng-vfx)

Wszystko liczyć w wielokrotnościach B, czyli jasności, od której zaczyna się poświata. Dym i kurz 0,4–0,9 B, ciało ognia 0,9–1,3 B, rdzeń 1,5–2,5 B i to najwyżej przez 3 klatki. Nasycone barwy mają małą jasność: czerwień trzeba pomnożyć ok. 4,7 raza, żeby zaczęła świecić tak jak biel. Nakładające się karty sumują się do białej plamy, więc odcień sprawdzać w szczycie. Szczyty trzymać na 2–3, bo pierwsza wersja prawie zawsze wypala się na biało (guizang-game-skill).

## Najczęstsze powody odrzucenia **[K]**

Równomierny czas, zbyt wiele elementów naraz, gryzące się kolory, nic nie zostaje na końcu, efekt za mały wobec zdarzenia. Kształt z jednej tekstury naklejonej na prostokąt: zamiast tego siatka dopasowana do toru ruchu, przesuwany szum i nadgryzanie w czasie.

## Czas i warstwy efektu, uzupełnienie (rng-vfx, MIT) **[K]**

- **Zdarzenie czy proces?** Wybuch ma szczyt i ogon, płomień ma cykl. Mieszanie tych dwóch dróg daje efekt, który nigdy nie kończy albo nigdy nie zaczyna.
- Ostrzeżenie człowiek zauważa po 0,25 s, a reaguje po 0,65 s. Krótsza zapowiedź jest karą, nie zapowiedzią.
- Rozmiar w pikselach na metr: `wysokość ekranu / (2 · odległość · tan(kąt/2))`. Policz, zanim zaczniesz dodawać detal, którego nie widać.
- Ocena stopklatek w klatkach −2, 0, +2, +4, +8, +15, +30. Rozmyj klatkę szczytu: kształt musi przetrwać.
- Kształt z funkcji odległości, szum tylko do brzegów i wygryzania, kolejne skale co najmniej dwukrotnie różne.
- **Na jasnej pustyni światło dodawane znika.** Najpierw ciemny podkład z przezroczystością, dopiero na nim blask.
- Światła: mało i duże, spadek do 10 % w kilka klatek, promień 2–5 rozmiarów efektu.
- Jasności 0,85–1,15 progu poświaty migoczą. Trzymaj się wyraźnie pod progiem albo wyraźnie nad. Przed poświatą utnij do 256 i wyzeruj wartości nieliczbowe.
- Krzywa ACES zostawia ogień pomarańczowym, AgX przesuwa go w łosoś.
- Warstwy opisane jako niezbędne, smakowe i tło. Przy spadku płynności odpadają od końca.

## Łamiąca się fala z jednego przekroju (Horizon Forbidden West, Malan 2022) **[K]**

Niezależne potwierdzenie przepisu na falę spod olbrzyma.

- Załamujący się grzbiet wygląda jak **stały przekrój przesuwany wzdłuż czoła fali**. Wystarczy więc jeden animowany przekrój, zapisany w teksturze: w poziomie miejsce na przekroju, w pionie czas. Jedna taka tekstura obsłużyła wszystkie fale w grze.
- Przekrój wzięty z symulacji wymagał tylu poprawek, że ostatecznie powstał ręcznie.
- Pierwsza i ostatnia klatka muszą być płaskie, bo inaczej fala znika skokiem.
- Wnętrze rury musi istnieć, bo się w nie zagląda, choć to najwięcej trójkątów.
- Osobno wypieczone pochodne (do wektorów powierzchni) i przesunięcie współrzędnych tekstury, bo wierzchołki ściskają się na ostrych krawędziach.
- **Przerwy w grzbiecie** robi osobna siła deformacji z tekstury szumu, jeden wiersz na falę. Zerowanie samej animacji pokazałoby po drodze wszystkie kształty pośrednie.
- Miejsce załamania ustawia się krzywą w świecie: fala łamie się tuż za nią. Ukośna krzywa daje załamanie biegnące wzdłuż grzbietu.
- Czego brakło: trójkątów. Wysokie bryzgi trzeba było ściąć, a piana zapisana w kolorze wierzchołków migała. Pianę trzymać w teksturze.

## Rozbita ściana w pięciu warstwach (Frostbite, Kihl 2010) **[K]**

1. Znika kawałek geometrii. 2. Wokół dziury pojawiają się gotowe elementy: pręty, cegły, połamane deski. 3. Na sąsiednią ścianę wchodzi maska uszkodzeń. 4. Cząstki. 5. Odłamki jako siatki.

- Maska to pole odległości od kilku kul położonych w miejscach ubytków, zapisane w teksturze 8×8×8, czyli jeden punkt na 2 m.
- Szczegół bierze się z drugiej tekstury, która **przesuwa próg** pola. Z rozmytej plamy robi się wyszczerbiony brzeg.
- Przy samym brzegu mocniejsza mapa normalnych, żeby krawędź wyskoczyła.
- Na mało pikseli wewnątrz kul: najpierw odczyt pola, dalej liczyć tylko gdy trzeba.

## Dym objętościowy w produkcji (007 First Light, Mueller 2026) **[K]**

- Pierwsze podejście (setki tysięcy cząstek rysowanych jako miękkie kule) po 2,5 miesiąca poszło do kosza: małe kule widać jako kropki, duże dają rozmazaną chmurę, a graficy nie umieli tym sterować.
- Drugie podejście, prosty marsz przez **symulację policzoną wcześniej**, trafiło do gry w ponad 450 miejscach.
- Do zapisu gęstości wystarczyły 4 bity na punkt. Dwa bity psuły cienie. Połowa rozdzielczości oszczędza 80–85 % pamięci.
- **Bez wypieczonego zasłonięcia dym był płaski.** Wystarczyła bardzo gruba siatka zasłonięć policzona losowymi próbkami.
- Cień rzucany przez dym może mieć 128×128 punktów, bo i tak jest miękki.
- Światło liczyć rzadziej w głębi, gdzie obraz jest już częściowo zasłonięty, a dokładnie na brzegu. Oszczędność ok. 50 % przy gęstym dymie.
- Rozdzielczości całego efektu nie obniżać: powiększanie z połowy dało smugi i widoczne brzegi.

## Trzydzieści układów cząstek naraz (The Spark, 2026) **[K]**

- **Jedna pula, wielu nadawców.** Zamiast osobnego układu dla każdego silnika jest po jednej puli na rodzaj dymu. Wybuch zabiera tylko martwe miejsca, więc przeciążona pula daje rzadszy dym, a nie spadek klatek. Programów do skompilowania przed startem ubyło ze 115 do 83.
- **Cząstka rodzi cząstkę.** Kropla ginie w wodzie i zostawia miejsce śmierci, a pierścień piany o tym samym numerze tam się pojawia. Bez odczytu z karty graficznej. Jeżeli lot da się opisać wzorem, w WebGL2 wychodzi to jeszcze prościej: miejsce i czas upadku liczy się wprost.
- **Jedna symulacja, kilka widoków.** Odbicie iskier w jeziorze to te same cząstki narysowane drugi raz do góry nogami, z grubszymi smugami, bo odbicie ma niższą rozdzielczość.
- Dym silnika: czarny z żarem na pierwszych 30 % życia, potem szary.

## Efekt w scenie, a nie na czarnym tle (Glad, Pouyez) **[K]**

- Kolorowy sześcian na czarnym tle też wygląda dobrze. Oceniaj efekt tylko w miejscu, w którym zobaczy go gracz.
- Najpierw cały efekt w brzydkiej wersji, potem szlif. Najczęstszy błąd: godziny nad doskonałą symulacją, która w grze nie działa.
- **Realistyczna pogoda to nie cząstki, tylko zmiana wszystkiego:** mgły, barwy, materiałów i obrazu końcowego, i to powoli. Burza piaskowa w małej grze to dym wokół postaci, gęstsza mgła, pomarańczowa barwa i zmiana obrazu.
- Chmura ze zdjęcia lub filmu jako podstawa, a symulacja tylko tego, czego brakuje.

## Pióropusz spod nart bez drugiego renderowania sceny (Versant, MIT) **[K]**

Zwykły sposób na miękki styk dymu z ziemią wymaga tekstury głębi. Tutaj wystarcza jedna liczba na cząstkę.

- **Każdy kłąb niesie swoją wysokość nad ziemią.** Rogi kwadratu podnoszą się o `viewMatrix[1].x·róg.x + viewMatrix[1].y·róg.y`, a piksel gaśnie `smoothstep(0, 0,4 m, wysokość)`. Znika twarda linia przecięcia.
- Przy patrzeniu prosto w dół kwadrat leży płasko i cały by zgasł. Ratunek: `wysokość + wzniesienie + miękkość·(1 − clamp(rozpiętość/miękkość, 0, 1))`.
- **„Rzucone, a nie urodzone”:** obwiednia `smoothstep(0, 0,10, wiek)·(1 − smoothstep(0,32, 1, wiek))`. Szybkie wejście, długie znikanie.
- Kłąb to 5–9 miękkich płatków i 90 drobnych kryształków z przezroczystym brzegiem, w atlasie 2×2 z obrotem i drganiem proporcji. Jedna plama Gaussa zawsze wygląda jak kropka z komputera.
- Liczby na człowieka: życie 0,85 s ± 45 %, połowa wielkości 0,18 m i 0,62 m przyrostu, 300 sztuk na sekundę przy pełnym skręcie, 38 w pierścieniu lądowania, najwyżej 26 na klatkę z jednego źródła.
- Wyrzut 3,4 m/s w bok i 2,1 w górę, plus **55 % prędkości postaci**. Opór 2,9/s policzony dokładnie, grawitacja 5,6 (lżej niż w naturze).
- Kolor od cienia do słońca zmienia się z wysokością. Światło z przodu: `pow(max(dot(widok, słońce), 0), 3)·0,42`. Przy samej kamerze (1,6 m) wygasić.
- Opadły kłąb staje (prędkość ×0,35) i topi się jako niski kopiec, zamiast znikać w powietrzu.
- Pula 900, przy braku miejsca ginie najstarsza z trzech losowych. Martwe zamieniane z ostatnią, a na kartę idzie tylko żywy początek tablicy.
- **Te same liczby sterują pyłem i dźwiękiem**, więc nigdy się nie rozjeżdżają.

## Od zamiaru do paska klatek (effekseer-vfx-skill, MIT) **[K]**

- Zanim powstanie warstwa: po co jest efekt, jaki kształt ma być odczytany pierwszy, jak duży jest wobec postaci, kiedy jest styk i co zostaje. Trzy klatki opisane słowami: najwcześniejsza czytelna, ta, w której ciało przejmuje uwagę od styku, i ostatni celowy ślad.
- Jasność i objętość to **dwie osobne krzywe**. Jasność ma szczyt przy styku, objętość później.
- Każda warstwa musi nazywać problem, który naprawia. Warstwa „żeby było bogaciej” wypada.
- „Naklejka” to obrazek, który tylko zmienia barwę, wielkość i przezroczystość. Ratuje go: nadgryzanie, zmiana kształtu, nierówna prędkość (zryw, potem zawiśnięcie), jasny środek z ciemnym obrzeżem i reakcja kadru. Bez reakcji kadru efekt nadal ma działać.
- Gdy wszystko zlewa się w białą plamę, wyłączać warstwy po jednej. W ich przykładzie błysk trwał 14 zamiast 3 klatek i zasłaniał kształt.
- **Czerwone flagi z paska klatek** (zmiana obrazu względem pustej sceny): ledwo widać (poniżej 0,25% kadru w najmocniejszej klatce), martwy ogon (ostatnie 35% czasu bez klatki powyżej 5% szczytu), wypalenie (ponad 10% czystej bieli dłużej niż 2 próbki), ucięcie (w ostatniej klatce nadal widać), szczyt dalej niż 6 klatek od zapowiedzianego styku, prawie biel dłużej niż 12 klatek.
- Jedna klasa problemu na rundę, potem porównanie z poprzednim paskiem.

## Czasy, szerokości i skala (effekseer-vfx-skill, MIT) **[K]**

- W klatkach przy 60 na sekundę: zapowiedź 2–14, styk 2–5 (i 1,5–2 razy większy od ciała efektu), ciało 8–20, drugi plan 10–40, rozproszenie 20–60. Wybuch ognia 1,3 s: błysk 9–12, kula 6–40, dym 14–76.
- Film rozciąga czas jak pierwiastek z wielkości, **gry jak wielkość do potęgi 0,25**: rzecz 8 razy większa trwa 1,7 raza dłużej, 40 razy większa 2,5 raza. Przy olbrzymach: mniej, ale większych kawałków, dłuższy ogon, wolniejszy drugi plan.
- Gorący rdzeń 0,2–0,5 szerokości ciała, ciemny podkład 1,1–1,4. Zamiast pełnego pierścienia kilka łuków po 60–200°.
- Odłamki lecą zgodnie z kierunkiem uderzenia. Dwa efekty z jednej rodziny muszą się różnić w co najmniej trzech z pięciu: kształt, ruch, rytm, materiał, drugi plan.
- Budżet: trafienie do 60 cząstek, pocisk do 100, umiejętność do 150, boss do 250. Najwyżej 3 dodawane światłem warstwy na cały ekran.
- Klatki dymu: sprawdzić czytelność przy 32 pikselach, nie robić mniejszych kopii atlasu bez odstępów, pamiętać, że zatrzymanie gry zatrzyma też klatki.

## Piasek wyrzucony z krateru: co zmierzono **[S]**

Źródła znam ze streszczeń w wyszukiwarce, nie z pełnych prac.

- Ziarna z miejsca bliżej środka startują wcześniej i szybciej, z dalszego później i wolniej. Prędkość spada jak potęga odległości. Dlatego wszystkie razem tworzą **cienką, ukośną ścianę**, a nie chmurę.
- Kąt startu: najpierw ok. 50°, potem spada do ok. 40°, a pod koniec otwierania się dziury rośnie do ok. 60°.
- Uderzenie pod kątem daje ścianę niesymetryczną, wyższą po stronie ruchu i bardziej rozproszoną.

## Wektory ruchu w klatkach dymu **[S]**

- Mapa ruchu może mieć połowę rozdzielczości klatek albo mniej. Zawodzi, gdy sąsiednie klatki za bardzo się różnią: działa tylko tam, gdzie ich kształty się nakładają.
- Zła siła przesunięcia daje albo zwykłe przenikanie, albo ślizganie się obrazu.
- Star Citizen: 32 klatki rozciągnięte ponad 30 razy dzięki mieszaniu z ruchem, dym policzony w świetle z pięciu kierunków i zamieniony na mapę barwy i normalnych, temperatura jako osobna mapa barwiona gradientem. **[K]** (80.lv)

## Rzemiosło z opisów autorów (80.lv, Simon Schreibt) **[K]**

- Andreas Glad: najpierw cały efekt zgrubsza, potem szczegóły. Wstrząs kamery z granicą odległości. Ślad i odłamki opowiadają, co się stało, komuś, kto akurat nie patrzył.
- Fabio Silva (Naughty Dog): najpierw jakość, potem koszt. Skala i czas oceniane w prawdziwym miejscu, a nie na pustej scenie. Połowę wrażenia robią rozmycie, poświata i dźwięk.
- Guillermo Rossell: każda warstwa osobno ma narastanie, szczyt i skutek, a razem składają się na jedno takie narastanie. **Przed wielkim uderzeniem ma być czysto**, bo inaczej szczyt ginie. Iskry zaczynają jako kreski, a kończą jako kropki.
- Gregory Silva (wybuch jak w Zeldzie): kolczasta kula, fala z kawałków pierścienia, odłamki, rozgrzany dym, rozproszenie. Trzy pierwsze trwają chwilę, dwa ostatnie się ciągną. Dym najpierw rozciąga się od środka, potem zachowuje się jak karta zwrócona do kamery. Cztery kanały jednej tekstury: cień, żar, wzór nadgryzania, krycie.
- RiME i The Showdown Effect: wzór, którym dym się nadgryza, ma pochodzić **z tej samej bryły co jego światło** (mapa wysokości i mapa normalnych jednego rzeźbienia). Wtedy kłąb znika, zachowując objętość. Przypadkowy wzór niszczy ją w pierwszej chwili zanikania.

## Co wyszło w próbach efektów **[Z]**

Dwanaście przepisów, każdy sprawdzony osobno na tym samym stole: piasek, niebo i słońce z aktów gry, kamera 45 metrów od zdarzenia. Liczby to zwykła wersja → przepis.

| Przepis | Co się zmieniło |
|---|---|
| `efekty-bryzg-piasku` | bryła widoczna mimo rozmycia wzroku, bez pyłu 2,4 → 14% kadru |
| `efekty-pyl-uderzenia` | pył zasłania zdarzenie 31 → 8%, a po 3 s zostaje 1 → 43% |
| `efekty-odlamki` | droga toczenia różni się od prawdziwej o 127 → 10%; w piątej sekundzie jeszcze się kręci 100 → 2% |
| `efekty-iskry-i-okruchy` | błąd toru 171 → 9% |
| `efekty-czastki-oswietlone` | odtworzone światło prawdziwej bryły 46 → 86% |
| `efekty-czastki-miekkie` | błąd krycia przy ziemi i murach 12 → 3% |
| `efekty-fazy-uderzenia` | główny kształt 0,2 s po styku 17 → 80% obrazu |
| `efekty-siedem-cech` | właściwa nazwa wady 50 → 94%, zero fałszywych zarzutów |
| `efekty-smugi-predkosci` | brzeg kadru, na którym widać pęd 8 → 43%, środek wolny |
| `efekty-fala-uderzeniowa` | front widoczny na gładkim piasku 59 → 83% okręgu, a samo wyginanie obrazu 0% |
| `efekty-wodospad-piasku` | prędkość wzoru różni się od spadania o 28 → 4% |
| `efekty-dym-z-tekstury-ruchu` | skoki między klatkami 107 → 10%, kłąb ma bryłę i cień |

- **Dzisiejsze uderzenie w grze** dostaje od przeglądu średnio 2,8 wady, a przy każdej sile „nic nie zostaje”. Siła zmienia w nim liczbę ziaren i ich prędkość, a nie wielkość kłębów.
- **Krycie nasyca się do jedynki.** Kto gasi kłąb przez krycie, dostaje twardą bryłę, która nagle znika. Zapisuj ilość pyłu i gaś właśnie ją: wtedy giną najpierw cienkie brzegi.
- **Jasny efekt na jasnym piasku nie istnieje.** Dotyczy smug, iskier i fal. Działa para jasne i ciemne obok siebie albo ciemniejszy spód.
- **Równy znaczy sztuczny.** Równa korona wygląda jak wiadro, równy pierścień kurzu jak celownik, równe płatki jak kwiat. Wystarczy zmiana prędkości o ćwierć i kilka fal o różnej długości.
- **Przypinaj wzór do chwili narodzin, a nie do miejsca.** Piasek z krawędzi, kurz i strugi same wtedy przyspieszają i się rozciągają.
- **Mapa drogi nie czyni cudów.** Przy tej samej pamięci błąd obrazu spada z 20 do 14%. Najwięcej zysku jest na początku, gdy wszystko jedzie szybko; pod koniec drobne wiry i tak rozchodzą się w różne strony. Ważniejsze okazało się gęste ułożenie pierwszych klatek i klatka przybliżona do dymu.
- **Prawdziwa symulacja mieści się w repozytorium.** Siatka 64³ i 400 tysięcy drobin w czystym JavaScripcie to 25 sekund liczenia i plik 86 KB. Blendera ani Houdiniego nie trzeba.
- **Zakładany wynik to nie wynik.** W próbie smug kierunek przepisu był najpierw wpisany jako zero, bo „wynika ze wzoru”. Zmierzony na obrazie ma 3,4°, a kreski przyklejone do ekranu 12,6°.
