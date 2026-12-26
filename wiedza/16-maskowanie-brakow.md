# Maskowanie braków: sztuczki z wydanych gier

Katalog według problemu. Źródło, o ile nie napisano inaczej: artykuły Simona Schreibta (simonschreibt.de), grafika efektów, który rozbiera wydane gry na siatki i tekstury. Wszystko oznaczone **[K]** pochodzi z jego opisów; miejsca, w których sam autor zgaduje, są podpisane „autor zgaduje”.

Wspólny mianownik: **oko sprawdza sylwetkę, styk i ruch**. Reszta może być tania. Większość sztuczek poniżej naprawia jedną z tych trzech rzeczy.

## Styk dwóch brył

- **Teren rysowany na końcu, półprzezroczysty przy styku** (Deus Ex: Rozłam Ludzkości). Najpierw głazy i budynki, potem teren z zanikaniem według różnicy głębi. Znika twarda linia między kamieniem a ziemią. Działa, bo teren jest prawie płaski i nigdy nie nakłada się sam na siebie, więc nie ma kłopotu z kolejnością ani z wielokrotnym rysowaniem. **[K]**
- **Szerokość przejścia nie może zależeć od kąta patrzenia.** Sama różnica głębi daje szeroki pas z góry i wąski z boku. Poprawka: podzielić różnicę głębi przez tangens kąta między normalną terenu a kierunkiem patrzenia. **[K]**
- **Trzy warstwy na jednej wyszczerbionej krawędzi** (Cyberpunk 2077: Widmo wolności): zwykły klocek ściany, wbita w niego szczegółowa bryła gruzu, na styku płaska naklejka, a na niej druga naklejka z mapą wysokości (paralaksa z zasłanianiem). Wygląda jak jedna unikalna siatka, a to klocki z zestawu. **[K]**
- **Naklejki krawędzi kasuje się w dalszych poziomach szczegółowości** (Fallout 3): z daleka i tak ich nie widać. **[K]**
- **Pień rozszerzony i rozmyty przy ziemi** (Dungeon Siege) albo **wycięcia w dolnym brzegu pnia, przez które prześwituje trawa** (Torchlight II). To drugie nie wymaga półprzezroczystości, tylko progu. **[K]**
- Zasada zbiorcza dla dowolnej bryły w piasku: ostatnie 0,5–1,5 m nad ziemią przechodzi w kolor i normalną piasku, a przy samym styku leży ciemniejszy pas okluzji. **[K]** (to samo mówią snowflow i Battlefront 2)

## Sylwetka zamiast wielokątów

- **Namalowana gałąź na dwóch trójkątach ma lepszą sylwetkę niż bryła za tysiące** (Diablo III: drzewa to lekko wygięte płaszczyzny z przezroczystością). Warunek: kamera się nie obraca. Gra na szynach spełnia go dla wszystkiego, co mija się raz i z jednej strony. **[K]**
- **Masywna bryła bez szczegółów plus małe ruchome elementy na wierzchu** (LEGO Batman: gąsienica czołgu). Baza stoi, małe płytki się przesuwają i skaczą o krok; całość wygląda jak zgięta guma. Pasuje do pierścieni i łusek olbrzymiego stworzenia. **[K]**
- **Wstęga zwrócona do kamery wzdłuż krzywej** (GTA V: strumień fontanny, Homeworld 2: smugi, Company of Heroes: miotacz ognia). Jedna płaska taśma, której wierzchołki odsuwa się prostopadle do kierunku krzywej i patrzenia, ma objętość i żywą sylwetkę z każdej strony. Smuga nie rwie się przy szybkim obrocie źródła, w przeciwieństwie do cząstek. **[K]**
- **Objętość i sylwetka osobno, połączone szablonem** (Pokémon: płonąca grzywa). Skrzyżowane płaszczyzny z animowanym brzegiem trafiają tylko do bufora szablonu, a gruba bryła z przesuwanym szumem rysuje się wyłącznie tam, gdzie szablon jest biały. Znika wrażenie „tekstury na krzyżaku”. **[K]**
- **Gwiazdy jako trójkąty, nie jako tekstura** (Wind Waker, Homeworld 2). Zostają ostre w lunecie i przy każdej rozdzielczości. **[K]**

## Poświata i światło, które tylko udaje objętość

- **Lampy w Need for Speed to zwykłe płaszczyzny i wyglądają lepiej w oddali niż prawdziwe światło objętościowe w Watch Dogs: Legion**, bo tamto ze względu na koszt zanika już blisko gracza. Starsza sztuczka potrafi wygrać z nowszą techniką. **[K]**
- **Dwie płaszczyzny poświaty obracane przeciwnie do siebie** (GTA V). Tekstura ma drobne promieniste nitki, jak smugi w oku. Powolny ruch dwóch warstw daje drżenie, którego nie widać świadomie. Rozmiar maleje, gdy patrzy się z boku. Zostaje też wtedy, gdy ktoś wyłączy rozbłysk. **[K]**
- **Czysty kolor mimo dużej jasności to sprawa krzywej tonów**: krzywa liczona osobno dla R, G i B zostawia zero jako zero, więc bardzo jasna czerwień pozostaje czerwienią. Krzywe filmowe z mieszaniem kanałów zbielą rdzeń. Wybór artystyczny, a nie błąd. **[K]**
- **Delikatny brokat bez krzyku**: większa cząstka z poświatą namalowaną w teksturze zamiast małej cząstki o ogromnej jasności. **[K]**
- **Czworokąt z jednym wypychanym wierzchołkiem**: płaszczyzna zwrócona do kamery, a jeden róg unosi się tym bardziej, im bardziej patrzymy z boku. Z radialnym gradientem wygląda jak stożek światła. Cztery wierzchołki. **[K]**
- **Trzy kule jedna w drugiej**, zanikające według kąta powierzchni i lekko pulsujące (silniki w Homeworld 2), albo rząd malejących kółek dla mniejszych. **[K]**
- **Prostokątne źródło światła** (Doom 3): obrys prostokąta rozsuwa się według kąta patrzenia i dostaje kolor w wierzchołkach. Rysowane tylko od przodu, więc poświata gaśnie, gdy źródło znika z oczu. **[K]**
- **Koło z trójkątów zamiast tekstury** (X Rebirth): biały środek, czarny brzeg, mieszanie addytywne. Zero artefaktów kompresji przy poświacie na pół ekranu. **[K]**
- **Światło ze środka bryły** (balon w World of Warcraft): emisja `pow(dot(n,v), k)`, czyli odwrócony efekt brzegowy, razy maska. Jasny środek podąża za patrzącym i bryła wygląda na podświetloną od wewnątrz. Dobre dla paszczy, latarni, lampionu, namiotu. **[K]**
- **Mrugające światełka z jednej tekstury** (Sacred 2): R = opóźnienie, G = czas świecenia, B = czas ciemności. Ciąg lamp „biegnie” bez ani jednej animacji. **[K]**

## Dym, ogień i wybuch

- **Szary zapętlony film plus tablica barw** (Fallout 4: grzyb atomowy). Film nie zawiera ognia. Kolor bierze się z tablicy 2D: w poziomie szarość z filmu, w pionie wiek cząstki. Na początku większość szarości trafia w pomarańcz, na końcu w czerń. Ta sama tablica ma kanał przezroczystości, więc kształt też dojrzewa. Film można zapętlić, więc czas życia jest dowolny bez dokładania klatek. **[K]**
- **Dwa filmy z tym samym ruchem** (Battlefront II): sześć kierunków światła w RGB obu tekstur, przezroczystość w alfie pierwszej, żar w alfie drugiej. Dym i ogień to dwie nałożone cząstki w tym samym miejscu, dopasowane co do piksela. **[K]**
- **Maska zanikania musi pochodzić z tej samej rzeźby co normalna** (The Showdown Effect). Gdy dym znika według wysokości, z której policzono światło, do końca wygląda na bryłę. Przypadkowy szum jako maska rozbija wrażenie objętości w ostatniej sekundzie. **[K]**
- **Klatki filmu mieszane ze sobą, a nie przełączane** (Wayward Terran Frontier): 14 klatek wystarcza, a niedopasowane końce pętli przestają przeskakiwać. **[K]**
- **Toczenie się dymu**: druga, powtarzalna tekstura przesuwa się po cząstce zawsze ku środkowi wybuchu (Fallout 4), albo po siatce w kształcie pierścienia (Fallout 3). To daje „zawijanie”, którego nie da samo obracanie obrazków. **[K]**
- **Daleka kolumna dymu nie jest układem cząstek** (Battlefield: Bad Company 2): nieruchomy namalowany słup, a na nim przesuwa się jasny dym, widoczny tylko tam, gdzie malunek jest jasny. Działa od pierwszej klatki, kosztuje jeden czworokąt i zawsze wygląda tak, jak ją namalowano. Autor zgaduje przepis z obrazu. Pasuje do całej ściany burzy. **[K]**
- **Światło na dymie z czterech trójkątów** (Company of Heroes, 2006, według komentarza osoby pracującej przy grze): czworokąt cząstki podzielony na piramidę, zewnętrzne normalne odchylone na boki, światło liczone w wierzchołkach. Odchylanie normalnych od środka **całego układu**, a nie pojedynczej cząstki, daje jedną jasną i jedną ciemną stronę chmury. **[K]**
- **Małe rozbryzgi jako siatki, wielkie jako film** (Jedi: Upadły zakon): 95% chlapnięcia pod nogami to prawdziwe kształty bez marnowania pikseli, a upadek machiny to film na czworokątach. Autor zgaduje, że decyduje skala i liczba kropel. **[K]**
- **Płonąca postać** (Divinity: Grzech pierworodny II): kopia siatki postaci wypchnięta w górę proporcjonalnie do `normal.y`, tekstura ognia według pozycji w świecie (inaczej się rozciągnie), zanik brzegowy i ta sama maska do wygaszania u góry. Ten sam zabieg zrobi piasek zrywany z grzbietu. **[K]**

## Woda, wodospad, piasek spływający

- Zestaw na wielki spływ: **nieprzezroczysta nieruchoma siatka** z kilkoma teksturami o różnych prędkościach, przed nią **półprzezroczysta druga siatka** falująca w wierzchołkach, u dołu **kilka wielkich płaszczyzn mgły** (Jedi: Upadły zakon). **[K]**
- Wodospad w Death Stranding ma **jedną teksturę**: normalna w RGB, struktura wody w alfie. Kształt i zanik są w kolorach wierzchołków. **[K]**
- Tekstura płynąca po siatce wygląda sztucznie, jeśli siatka jest płaska i widać ją z boku. Pomaga skrzyżowana płaszczyzna albo wstęga do kamery. **[K]**
- **Rzeka schodzi stopniami, nie równą pochyłością**: odcinki prawie płaskie i krótkie progi. Tekstury i cząstki zmienia się według oznaczenia „początek progu, próg, koniec progu”. **[K]**

## Skrzenie

- **Dwie maski przesuwane względem siebie** (opis wspólny dla kilku gier): białe plamy przecięte losową maską dają iskry na wodzie bez liczenia odbić. Najlepiej wygląda przy dużej prędkości patrzącego. **[K]**
- Tani dodatek: mały układ błyszczących cząstek tuż nad powierzchnią (The Sims 4). **[K]**

## Tkanina, skrzydła, chorągwie

- **Fala przesuwana po płaszczyźnie, zagęszczona przy mocowaniu** (skrzydła w Diablo III). Płaszczyzna zwężona u nasady ogranicza ruch tam, gdzie tkanina jest przypięta; dodatkowe podziały pilnują, by tekstura się nie rozciągnęła. Druga maska na osobnych współrzędnych zwęża koniec, trzecia ścisza poświatę na końcach. Kilka płaszczyzn z przesuniętą fazą i całość żyje. **[K]**
- Czego tam brakowało, według autora: **ruchu wtórnego**. Przy zmianie kierunku skrzydła jadą sztywno z postacią. Kilka kości ze sprężyną to naprawia (Heroes of the Storm). **[K]**
- **Falująca tkanina bez ruszania siatki** (Deus Ex: Bunt Ludzkości): paralaksa z małej tekstury szumu rozciągniętej tak, by filtrowanie zrobiło z niej łagodne fałdy. Z boku widać, że siatka stoi, więc tkanina musi mieć ramę. **[K]**

## Niebo i dal

- **Niebo namalowane w wierzchołkach** (Homeworld 2): kula gęsto dzielona tam, gdzie obraz ma kontrast, rzadko tam, gdzie jest gradient. Kolor siedzi w wierzchołkach. Nie ma pasków ani kwadratów kompresji, plik jest mały, a brak ostrych szczegółów pilnuje, żeby **tło zostało w tle**. Gwiazdy dokłada się osobno. W cudzym projekcie ten zabieg oszczędził 196 MB. **[K]**
- Szczegół nad głową i pod nogami jest zbędny. Szczegóły tylko w pasie horyzontu dają też orientację: gracz wie, gdzie jest góra. **[K]**
- **Woda tylko tam, gdzie trzeba** (Wind Waker): morze to jedna nieruchoma płaszczyzna, a gęsta falująca siatka jedzie pod łodzią i pojawia się dopiero, gdy fale mają znaczenie. Ruch udaje przesuwana tekstura fali. **[K]**

## Światło ustawione pod obraz

- **Słońce jedzie razem z kamerą** (Anno 1800, domyślnie). Cienie zawsze padają w bok ekranu. Przy słońcu nieruchomym w świecie zdarzają się ustawienia, w których cienie chowają się za budynkami i obraz wygląda jak bez światła. Na szynach robi się to samo ręcznie: kierunek słońca dobiera się do kierunku trasy w każdym akcie. **[K]**
- **Cień jako wskazówka lądowania** (Infinity Nikki): w skoku prawdziwy cień zanika, a pojawia się miękka plama pod postacią. Super Mario Odyssey rzuca cień bohatera zawsze pionowo w dół, niezależnie od słońca. **[K]**
- Decyzja o plamie bez liczenia odległości (Yooka-Laylee): projekcja leży kilka centymetrów **pod** ziemią i sama wychodzi na wierzch, gdy postać się uniesie. **[K]**

## Czytelność

- **Mniej ważne ma słabszy obrys** (The Binding of Isaac: ściany, kamienie i podłoga mają łagodniejsze linie niż wrogowie i bohater). Równy obrys wszystkiego spłaszcza obraz. **[K]**
- **Znacznik przesuwa się nad przeszkodę** (Zelda: Breath of the Wild). Błysk przy jabłku unosi się tym wyżej, im wyższa jest trawa. Nikt tego nie zauważa, a przedmiot zawsze widać. Cząstki przy powierzchni przesuwa się też w stronę kamery, żeby nie wchodziły w bryłę. **[K]**

## Zmiana poziomu szczegółowości

- Trzy sposoby: przeskok (najtaniej, widać), przenikanie półprzezroczyste (ładnie, ale mgła i światło łatwo się rozjeżdżają), **przenikanie ziarnem** (Assassin's Creed III): próg na szumie, bez półprzezroczystości i bez kłopotu z mgłą. **[K]**
- Teren w Call of Duty: wierzchołki **zjeżdżają** ku położeniu z uboższej siatki w miarę oddalania, a przełączenie następuje dopiero, gdy obie siatki są identyczne. **[K]** (Etienne, SIGGRAPH 2023)

## Lekcja z małej gry skończonej w 650 godzin (Cozy Space Survivors)

- „Najpierw cudze, podmienię później”: gotowy zestaw grafik na start, własne obrazki po kolei. Rozgrywka była sprawdzona, zanim powstała grafika. **[K]**
- Wersja w przeglądarce od pierwszego dnia, aktualizowana razem z główną. Nikt nie chce pobierać archiwum od nieznajomego, a tłumacze i testerzy widzą zmianę od razu. **[K]**
- **Numer wersji w menu.** Gdy ktoś pokaże błąd na nagraniu, wiadomo, czy to stara wersja. **[K]**
- Reguła na nowe pomysły: dodaje się tylko to, co naprawia odczucie. Zapis gry nie był w planie, ale bez niego gra stresowała, a miała uspokajać. **[K]**
- Wydane bez rozgłosu: 1608 sztuk w miesiąc, 6994 w rok. Największe skoki dały artykuł w serwisie o Linuksie i jeden film z grania, a nie własne posty. **[K]**
