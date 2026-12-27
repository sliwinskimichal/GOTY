# Postacie i animacja

## Olbrzymy

- Prawdziwa fizyka daje ruch spowolniony: dla robota w „Pacific Rim: Uprising” ok. jednej siódmej prędkości. W całości byłoby to nudne, więc stosuje się kompromis: wolny główny ruch i szybkie ruchy wtórne. **[S]**
- Ciężar robi zapowiedź przed ruchem, szeroka podstawa, długie pozy przejściowe oraz uginanie i spóźniony ruch barków przy każdym kroku. **[S]**
- Otoczenie zdradza skalę: woda i piasek muszą poruszać się w skali olbrzyma, a nie człowieka. **[S]**
- Ta sama akcja z daleka wygląda na wolniejszą. Kamera jest częścią skali. **[S]**
- Potwór z „Dune: Part Two” ma kilometr długości i płynie ok. 300 km/h. **[S]** (Paul Lambert)

## Skóra potwora

- Jedna funkcja wysokości w metrach: żebra, plisy, postrzępione płyty pancerza zachodzące na siebie jak dachówki, skorupa. Wypieczona do normalnych i maski (pancerz, zagłębienie, starcie, skorupa) i odczytana z powrotem do przemieszczenia siatki. **[K]** (worm-rider, MIT)
- Ciemne płyty na jaśniejszym ciele czyta się z daleka lepiej niż jeden kolor. **[K]**
- **Stały przekrój zawsze wygląda jak rura.** Stosunek szerokości do wysokości ciała ma się zmieniać wzdłuż osi. Do tego środek najgrubszy, koniec zaokrąglony, a nie ostry stożek, bo z płytkimi fałdami robi się szyszka. **[K]** (insect-world)
- Tam, gdzie spotykają się dwie części, tylna ma być węższa i wsunięta pod przednią. Dwie siatki o różnym zagęszczeniu na tej samej powierzchni przecinają się i pękają. **[K]**

## Ruch wtórny

- Peleryna, frędzle, liczniki: sprężyna drugiego rzędu sprawia, że mały ruch palca wygląda bogato. **[K]** (game-juice)
- Krok i chód napędzać **przebytą drogą** podzieloną przez długość kroku, nie czasem. Stopy przestają się ślizgać. **[K]** (gamedev-craft)
- Każda akcja ma jedną oś czasu z chwilą kontaktu, wspólną dla zasad, animacji, dźwięku i ostrzeżenia. **[K]**
- Sprężyny liczyć wzorem zamkniętym, żeby zachowywały się tak samo przy każdej liczbie klatek. **[K]**
- Peleryna przypięta w barkach: fala narasta z **kwadratem** odległości od barków, dwie sinusoidy o różnych częstotliwościach, szerokość rośnie ku dołowi. Prosty wzór, a wygląda na tkaninę. **[K]** (worm-rider, `rider.js`)
- Lejce, liny i chorągiew łączą malutkiego jeźdźca z olbrzymem i prowadzą wzrok. **[K]**
- Stopa zapisana raz, w chwili postawienia, i trzymana nieruchomo, a noga dosięga do niej odwrotną kinematyką. Poślizg jest wtedy niemożliwy. **[K]** (snowflow)
- Tkanina: symulacja na małej siatce 36×12, a rysowanie na 72×32 wygładzone krzywą w shaderze. Fałdy są w kształcie spoczynkowym, a nie w mapie normalnych. **[K]**
- Overgrowth: cała postać z kilkunastu póz kluczowych i sprężyn. Najpierw zaprogramowana reakcja fizyczna, dopiero na niej animacja. **[S]** (David Rosen, GDC 2014)

## Ruch budowany wokół zatrzymania (img2threejs, guizang) **[K]**

- Projektować moment, w którym ruch się kończy, a dopiero potem drogę do niego.
- Cios ma co najmniej pięć póz: start, zamach z przytrzymaniem ok. 0,08 s, szybkie cięcie z wygaszaniem czwartej potęgi, przelot za cel, powrót.
- Efekty wiązać z kośćmi i punktami zaczepienia, a czas z tabelą zdarzeń zmierzoną na animacji. Nigdy z liczbą wpisaną z głowy.
- Rozwijanie skrzydeł lub szczęk: `1 − (1 − u)³` przez ok. 3 s.

## Ciężar olbrzyma, uzupełnienie **[K]**

- **Ruchy z własnej woli szybkie i ludzkie, a reakcje mimowolne wolne i olbrzymie.** Cios potwora ma być żwawy, ale gdy to on oberwie, wszystko zwalnia, ziemia dudni, coś pęka. (Strange, 2012)
- Przegrana, która wygląda wspaniale, o wiele mniej złości.
- Olbrzym potrzebuje olbrzymich rzeczy wokół. Na pustej równinie nikt nie zobaczy jego rozmiaru.
- Opinie testerów są ważne, ich uzasadnienia zwykle nie.
- Naraz jedna główna czynność, przekazywana z członka na członek. Wielka zapowiedź z przytrzymaną pozą, potem gwałtowny zryw. Po uderzeniu drganie wędruje przez całe ciało. (Seyeux, Total War: Warhammer II)
- Drobne potknięcia i zawahania ożywiają bestię bardziej niż dokładność.
- Projekt potwora zaczyna się od pytania, **co robi graczowi**. Pierwsza wersja z kul i walców, w skali gry i w ruchu. Większość projektów w DREDGE zmieniła się dopiero po takich próbach.
- Kolosy z Shadow of the Colossus mieszają zwierzę, minerał i roślinę: coś znajomego (zwierzę, posąg, robot) zbudowane z rzeczy, które do niego nie pasują.

## Sylwetki policzone zamiast ocenionych (Hushfall) **[K]**

- Narysować każdą postać na czarno w tej samej skali i policzyć, jaką część wspólną mają dwie sylwetki. Trzy różne postacie miały 0,82–0,91, czyli z daleka były jedną. Po przebudowie 0,50–0,54, reszta poniżej 0,47. Cel: poniżej 0,5.
- Poniżej pewnej wartości nie zejdzie się samą bryłą, bo wysokość i szerokość trzyma obszar trafienia. Wtedy rozdzielają: odcień, wysokość rekwizytu, nakrycie głowy, ruch.
- Każda zmiana projektu wyszła z prawdziwego renderu, nie z rysunku: płatki aureoli czytały się jak kwiat, a dzwon na piersi jak latarnia. Rysunek koncepcyjny nie wykrywa pomyłki w odczycie.
- Rekwizyt po jednej stronie ciała (dzwon na ramieniu) odróżnia mocniej niż ozdoby rozłożone równo. Twarz powstaje przypadkiem, gdy róg jest pośrodku, a kule pod nim.
- Profil obracanej bryły zapisany od góry do dołu daje siatkę wywróconą na lewą stronę. Kielich wygląda wtedy jak lejek i nikt nie wie dlaczego.
- Zanim skończą się poprawki geometrii, scalić nieruchome części jednego stawu w jedną siatkę. Przy śpiącym wrogu całość w jedną.

## Ludzie z kodu: lista wad z jedenastu rund (Tides of Fortune) **[K]**

- Kończyny jak rury, dłonie jak pastylki, stopy jak klocki. Potrzebne: tors w bryle, dłoń z 3–4 części, but z obcasem, fałdy płaszcza.
- **Manekiny na siedem głów.** Ludzkie proporcje z daleka są nieczytelne. Głowa ×1,15–1,25, dłonie ×1,2, podudzia −8 %, trzy różne sylwetki (krępa, brzuchata, chuda).
- Tłum z jednej pozy: osiem osób z tą samą pięścią w górze. Trzeba 6–8 póz, przesunięcia w fazie, dwóch, trzech rzędów na różnych wysokościach.
- Twarz mająca 25–50 pikseli to dwie kropki i broda. Albo kamera bliżej, albo jasne światło tylko na postaci i zimny brzeg od tyłu.
- Obrys tuszem na jednych, a na sąsiadach nie, robi z nich naklejki. Obrys dostają wszyscy albo nikt.
- Jeden ciepły kolor twarzy i jaśniejsza głowa wystarczą na 20 m. Zmarszczki nie.
- Głowa sklejona z kul to „ziemniak”. Lepiej jedna gęsta kula, z której kości policzkowe, broda, skronie i nos są **wypchnięte**, a barwa policzków, ust i brwi leży na wierzchołkach.
- Dwie rury spotykające się w łokciu zawsze dadzą szczelinę albo kulkę. Zagęścić przekroje do ok. 14 pierścieni i rozłożyć skórę na dwie kości przy barku, łokciu, biodrze i kolanie.
- Dłoń, która coś trzyma, ma być zamkniętą pięścią wokół uchwytu. Otwarta dłoń równoległa do przedmiotu od razu zdradza oszustwo.
- Skóra z miękkim, zawijanym światłem: miękkość tylko w części rozproszonej. W odblasku musi zostać prawdziwy kąt padania, inaczej przy świetle z tyłu twarze świecą na biało.
- Poprawki twarzy i dłoni było widać w zbliżeniach, a z odległości walki prawie wcale. Najpierw zmierzyć, ile pikseli ma postać w prawdziwym kadrze, potem decydować, co rzeźbić.

## Postać z kodu: wnioski z 25 prób **[Z]**

Przepisy: regał [postać](../.claude/skills/dyrygent/regaly/postac.md). Tu zostaje to, co nie mieści się w jednej karcie.

**Siatka i szkielet**
- Fałdy to wartość bezwzględna z kosinusa, gęstniejąca od punktu napięcia. Na kapturze muszą iść za obręczą, inaczej wygląda jak hełm.
- Części, które się stykają, dostają tę samą funkcję wag. Każda ma własną krótką listę kości. „Dwie najbliższe kości” wypadły gorzej (49,8 cm rozdarcia) niż części sztywne (15 cm).
- Zgięty punkt trzyma swoją odległość od stawu, więc łokieć nie cienieje. Przy stawach siatka jest gęstsza.
- Przy odchudzaniu każda część ubioru dostaje własny budżet trójkątów. Przy wspólnym zostawały klamry, a znikały buty.

**Poza i ruch**
- Poza dosiadu wynika z równowagi sił, a nie z ustawiania kątów. Przedramię ciągnące linę leży dokładnie w jej osi.
- Poprzeczka zamiast pętli na końcu liny trzyma nadgarstek prosto.
- Stopa wybiera płaskie miejsce w pobliżu i przestawia się pojedynczo, nigdy obie naraz.
- Nogi jako zawieszenie z ograniczeniem siły pochłaniają dwa razy więcej niż zwykła sprężyna z tłumieniem.
- Wstrząs mierz przy 240 klatkach na sekundę. Pomiar przy 60 fałszuje wynik.

**Tkanina**
- Szal ściągnięty u nasady sam robi fałdy. Rzeźbione fałdy mogą jechać na rzadkiej, liczonej klatce.
- Wiatr musi słabnąć przy grzbiecie zwierzęcia, inaczej dół szaty lata jak flaga.
- Stały jasny brzeg to gorszy pomysł niż brak brzegu. Brzeg jaśnieje tylko tam, gdzie dochodzi słońce.
- Pod światło tkanina przepuszcza blask, a fałdy oddają go sobie nawzajem. Bez tego błąd sięga 45%.

**Czytelność z odległości gry**
- Jasna góra i ciemny dół zmniejszają potrzebną wysokość postaci ze 170 do 37 pikseli CSS. Powiększanie dłoni i głowy nic nie dało.
- Skręt zapowiada tułów, a nie głowa. Sama głowa potrzebuje co najmniej 141 pikseli, a kamera daje ok. 110.
- Rozmiar postaci liczy się w pikselach CSS, nie w procentach ekranu. Dlatego kamera w poziomie musi stać bliżej.
- Zanim uwierzysz modelowi oka, sprawdź go na literach i zmieniaj światło oraz tło. Pierwsza wersja modelu widziała wszystko.
- Od 33 do 49% obrysu jeźdźca zlewa się z grzbietem. Jasna obwódka i sztuczne przyciemnianie tła przegrały w próbie. Najlepiej zapowiada się jasny pył przy stopach, bo jest prawdziwą rzeczą w świecie: czeka na próbę w dziale efektów.

**Cień i kurz**
- Cień kontaktowy z pięciu kapsuł bije okrągłą plamę (20 wobec 55% błędu), ale znaczy coś tylko w cieniu i w burzy.
- Pęknięcia w skórze są jaśniejsze i suchsze od reszty, nie ciemniejsze.
- Jasny kurz zjada czytelność ciemnego ubrania. Ciemna szata może go dostać najwyżej 22%.

**Skan zamiast postaci**
- Posąg w długiej szacie zgina się w siad bez rozdarć (2,2 cm przy wzroście 1,8 m), ale nogi są zrośnięte w jedną spódnicę. Nie usiądzie okrakiem i nie pójdzie.
- Ten sam trik nadaje się na coś innego: z jednego stojącego skanu można zrobić drugi, siedzący posąg.

**Metoda**
- Stałe dobieraj na jednym kształcie, a mierz na innym. Dwa razy przepis dobrany i mierzony na tym samym wyglądał świetnie, a na nowym się sypał.
- Pamięć podręczna tekstur kluczowana początkiem danych oddała zły obraz dla podobnych klatek. Klucz to skrót całej treści.

## Sylwetka i kierunek: od twórców **[K]**

- **Riot:** kształt najpierw z daleka, bez szczegółów. Szczegół wszędzie znaczy brak szczegółu: gęsto tam, gdzie ma iść wzrok, a łydki i ramiona odpoczywają. (Teguh)
- **Team Fortress 2 i Overwatch:** wąska paleta, stałe kąty, duże spokojne pola i ścisła kolejność jasności. Najlepiej czyta się postać z jedną wielką plamą koloru. Overwatch dokłada do tego obrysy i efekty. (Coelho-Kostolny)
- **Journey:** od człowieka, przez bardzo szczegółową postać, z powrotem do „najmniej, jak się da”. Cienie malowane ręcznie i ustawione równo z siatką pikseli. (Nava)
- **Outlaw:** postać bez twarzy opowiada ubraniem i sprzętem. Gładki płaszcz wygląda pusto, więc dostaje duże plamy i przejścia koloru. Drobny szczegół nic nie wnosi. (Gereev)
- **Proporcje w głowach:** 7–8 realistycznie, od 8 bohatersko, ale twarz ginie, 2–6 rysunkowo. (Sivers)
- **Strefy:** linie S i C, a szczegół przekładany spokojem „jak w kanapce”. Fałdy w trzech przejściach. W połowie czasu sprawdź, co jeszcze trzeba wyciąć. (Gdalevich)

## Budowa z części **[K]**

- Jedyne ważne pytanie o każdą część: czy przechodzi przez staw? Jeśli nie, przybij ją do jednej kości. Metal przy stawie ma wagę 1,0. (img2threejs)
- Tkanina 1–2 cm nad skórą dostaje te same wagi co skóra pod nią. Zbyt szeroki zasięg wag skleja uda.
- Sprawdzian to przejazd przez wszystkie pozy przy zgięciu 90°.
- Błysk w oku robi z kuli oko, a włosy to 5–15 brył, nie pasma.
- Każda część musi z czegoś wynikać. Jeśli nie wynika, usuń ją.
- Faza kroku rośnie z drogą, a nie z czasem, więc stopy się nie ślizgają. Gdy postać stoi, nic nie idzie. (wolffe/three.js-skills)

## Kontakt: ręce, liny, chwyt **[K]**

- **Lone Echo:** ograniczenia liczone dwa razy. Najpierw gracz ma nieskończoną masę, dopiero potem można go przesunąć. Palce zamykają się po kolei, aż dotkną powierzchni. Gotowe chwyty są tylko do rzeczy szczególnych. Układ ma się psuć łagodnie. (Copenhaver, GDC 2017)
- **Gibbon:** poziomy szczegółu animacji, od środka masy, przez dwa, pięć i czternaście punktów, do kości. Ręka łapie prostopadle do prędkości, bo wtedy pęd nie ginie. Najpierw film na próbę, potem kod. Huśtanie z sinusa gubi wrażenie pędu. (Boxerman)
- **Liny:** oba końce zamknięte, prędkość przed ograniczeniami, zderzenia po nich, a na samym końcu prędkość z różnicy położeń. (Aidarbekov)
- **Suknia liczona i rysowana osobno:** 940 punktów w obliczeniach, 5200 w obrazie. Góra przypięta, dół swobodny. (three-drape, Codrops)

## Ciężar, zapowiedź, nastrój **[K]**

- Zapowiedź daje wagę i skupia uwagę. Dłuższy zamach obiecuje mocniejsze uderzenie. To, jak ktoś się przygotowuje, pokazuje, jak myśli. (Jungbluth)
- Bezruch z przyczyną i kolejnością: zadyszka, potem deszcz, potem spokój. Tę samą informację podaj kilka razy. Luźne kawałki na rekwizycie dodają mu wagi. (Colin, Guerrilla)
- **Konie w Red Dead Redemption 2:** chód pokazuje wysiłek, a nie prędkość. Przyspieszanie to wyciągnięte ciało i głowa w dół, hamowanie to zebrane ciało i głowa w górze. Teren i zmęczenie są „karami prędkości”. Nastrój widać na zwierzęciu, a nie na ekranie. Koń dba o siebie sam. (Kleanthous, GDC 2021)
- Jeźdźca prowadzą dwie warstwy danych z ruchu konia, ale nie jeden do jednego. Wspólny jest rytm.
- **Tides of Fortune:** ucieczka zawsze działa, a pojedynczy cios nigdy nie zabija. Długie stworzenie to 14–60 punktów sterujących liczonych na procesorze, a gładką krzywą składa shader. (tylko pomysł, licencja nie pozwala na kod)

## Materiał ubrania **[K]**

- Tkanina odbija ok. 4% światła. Wełna i luźne włókna jaśnieją na brzegach, a środek jest ciemny. Sztuczny jedwab odwrotnie. (Mahon)
- Odległość kamery liczy się z tego, jaką część ekranu ma zajmować postać. **[S]** (Game Developer, październik 2002)
- Peleryna w odświeżonym „Shadow of the Colossus” jest liczona tylko dla oka, poza zasadami gry. (Bluepoint)

## Długie ciało na torze: trzy projekty w kodzie **[K]**

- **Ciało idzie dokładnie tam, gdzie przeszła głowa.** Głowa zapisuje swój ślad, a każdy pierścień czyta z niego punkt w swojej odległości. Tak pełza prawdziwy wąż i dlatego brzuch nie ślizga się na boki. Wszystkie trzy projekty robią to samo. (snakey-locomotion, erg-sandboard, sandworm MK-X)
- Falowanie na boki dostaje **głowa**, a nie ciało. Ślad sam staje się literą S, a reszta przechodzi przez niego za darmo. Fazę fali posuwa przebyta droga, nie czas, więc gdy zwierzę staje, falowanie też staje. (snakey-locomotion)
- Wzór skóry przyczepić do przebytej drogi albo do odległości od głowy, nigdy do świata. (snakey-locomotion)
- Pierścień leżący na ziemi bada grunt w trzech miejscach swojej szerokości i siada na najwyższym. Zbocza przestają przebijać ciało. (snakey-locomotion)
- Fala ściskania: odstępy między pierścieniami zmieniają się o ±4,5 % i ta zmiana wędruje wzdłuż ciała. To jedyny ruch, który widać, gdy olbrzym jedzie prosto. (sandworm MK-X)
- Długie ciało w jednej siatce: cała krzywa to 28 punktów w zmiennych programu, a karta sama wygina siatkę. Skok to parabola, a jej długość policzona na 24 odcinkach daje czas trwania. Średnia prędkość się zgadza, chwilowa już nie, bo punkty są równe w poziomie, a nie wzdłuż łuku. (erg-sandboard)
- Przejazd na grzbiecie: wysokość gruntu to średnia z pięciu miejsc wokół punktu (13 m wzdłuż, 6 m w poprzek), potem dwa wygładzenia wzdłuż ciała i tłumienie w czasie. Bez tego jeździec skacze na każdej zmarszczce. (erg-sandboard)
- **Paszcza z dwóch siatek:** każdy wierzchołek ma położenie „zamknięte” i „otwarte” razem z dwiema normalnymi, a rozwarcie jest jedną liczbą. Tanie, ale punkt idzie między nimi po prostej, więc w połowie otwierania szczęki się skracają. (erg-sandboard)
- Kolejność szczęk przy połknięciu: wynurza się z otwartą paszczą i zamyka ją po jednej trzeciej łuku. Gdy trafi, zaczyna dwa razy wcześniej i zamyka szybciej (wygaszanie 11 zamiast 7 na sekundę). (erg-sandboard)
- Zapowiedź: kopiec sunie obok gracza przez 3 s, przyspiesza w miejsce, w którym gracz będzie za 1,5 s, piasek wrze przez 1,6 s i dopiero wtedy skok. Atak czeka, aż gracz dotknie ziemi, najwyżej 7 s. (erg-sandboard)
- Co wychodzi słabo i warto zrobić lepiej: łuski to wycięte rowki w jednej gładkiej powierzchni, więc z bliska wyglądają jak bieżnik opony, a krawędź ciała pod światło jest gładką rurą. Widać to na zrzutach w `docs/` tego projektu. **[Z]**

## Olbrzymy, smoki i łuski: od twórców **[K]**

- Duże formy przesadzić, bo łuski i tak je zakryją. Szkic ustawić w pozie wcześnie i oglądać z wielu stron. (El Frangi)
- Wielkie płyty brzucha i grzbietu to osobne części układane wzdłuż krzywych ciała. Między małymi łuskami trzeba im zrobić miejsce. (El Frangi, Pubben)
- Małe łuski tam, gdzie skóra się zgina. Duże blokują zgięcie. (Taliadorou)
- Powtórzony wzór łusek od razu wygląda sztucznie. Pomagają trzy szerokości tej samej łuski, które idą za kształtem ciała. Łuski to „uporządkowany chaos”: nieregularne, ale każda łączy się z sąsiadem. (Taliadorou, Morel)
- Brud leży **między** łuskami i ma barwę przeciwną do nich. Rogi, zęby i pazury są twardsze od skóry, więc to na nich są rysy i pęknięcia. Cienkie części przepuszczają światło. (Pubben)
- Jasne partie trzymać ciemniej, niż się chce, bo inaczej zabraknie miejsca na światło. (Morel)
- Płyty brzucha na krzywej z krokiem równym połowie ich długości dają idealną zakładkę. Trzeba też wiedzieć, kiedy porzucić „wszystko z procedury”. (Naghiyev)
- Kilka punktów steruje, reszta ciała reaguje. Najtrudniejsze są ograniczenia i wagi, a nie sam ruch. (Gilani)

## Potwór jako przeciwnik na długim dystansie (Tides of Fortune) **[K]**

- Porządek spotkania: okrzyk z oka → ślad na wodzie płynący prosto na statek → wynurzenie w zasięgu 260 m → walka. Gracz wie o potworze, zanim go zobaczy.
- Po każdej utraconej jednej trzeciej życia nurkuje i wychodzi z drugiej strony. Ucieczka zawsze działa, a sam cios nigdy nie kończy gry.
- Jeden potwór to jedna siatka i jedno rysowanie: 14–60 punktów kontrolnych liczy procesor, resztę wygina karta.
- Nic się nie ładuje przed pierwszym spotkaniem, a programy karty kompilują się, gdy potwór jest jeszcze daleko.
- Jednolicie jasny grzbiet wieloryba wyglądał jak biały pas. Dopiero plamista szarość zrobiła z niego zwierzę.

## Fizyka i animacja razem **[K]**

- Ruch całej postaci oddzielić od pozy. Kto siedzi na czymś, co jedzie, żyje w układzie tego czegoś. (Just Cause 2, GDC 2010)
- Zamiast przełączać gotowe stany, podawać do mieszania pozy wartości ciągłe: przyspieszenie, prędkość, obrót, wejście gracza. Nic się wtedy nie powtarza. Sygnał z fizyki najpierw wygładzić i mieć wyjście awaryjne na przypadki brzegowe. (Just Cause 2)
- Wybuch, który rozdaje wszystkim ten sam pęd, wygląda jak pływanie synchroniczne. Oś obrotu losować w stożku 45°. (Just Cause 2)
- „Żadna lina jest lepsza niż zła lina”: gdy nie ma dobrego punktu zaczepienia, nie pokazywać byle jakiego. (Marvel's Spider-Man, GDC 2019)
- Punkty zaczepienia wybierać sumą ważoną ocen: kierunek wejścia, odległość, nachylenie, premia za narożnik. Prędkość przy zaczepieniu mieszać ku stycznej, a nie przestawiać skokowo. (Marvel's Spider-Man)
- Wahadło liczyć 120 razy na sekundę, po cztery kroki na klatkę. Zapis historii (tor, punkty zaczepienia, wejście, kamera) jest bezcenny przy testach. (Marvel's Spider-Man)

## Czerw: wnioski z 26 prób i złożenia **[Z]**

- **Wielkość bierze się z porównania, nie z modelu.** Czerw 132 m i czerw 33 m dają ten sam obraz, dopóki obok nie stoi coś o znanej wielkości. Ile kadru zmienia każda wskazówka: mgła 33%, pasażerowie grzbietu 22%, jeździec 14%, ptaki 6%, zmarszczki piasku 0%.
- **Wielkość bierze się też z czasu.** Zwykły przechył w grze porusza się jak zwierzę jednometrowe. Okres ruchu rośnie z pierwiastkiem długości (podobieństwo Froude'a), a oddech ssaka zwalnia z masą do potęgi około −0,26 **[S]**.
- **Z daleka liczy się prześwit pod łukiem ciała.** Nic innego na pustyni go nie ma. Razem z uniesioną głową i przesadzonym grzebieniem sylwetkę widać od 31 pikseli zamiast 76.
- **Równe łuski to szyszka.** Pomogły cztery rzeczy: segmenty z większym kołnierzem, łuski drobniejące ku pyskowi z gołym dziobem, piach na bokach i rany z konkretną przyczyną. Ciemny róg z bursztynowym brzegiem zamiast brązu, bo brąz z rowkami wygląda jak gont.
- **Fala i oddech muszą być zaczepione w ziemi**, nie w czasie. Gdy stwór staje, falowanie też staje.
- **Pusty ślad na starcie rozciąga ogon.** Tor głowy trzeba wypełnić prostą, zanim zacznie się jazda.
- **Ryk zza głowy zmienia 5% obrazu.** Czytelny jest dopiero ciąg: wdech, cofnięcie głowy, rzut w przód, fala po łuskach, pierścień w piasku (23%).
- **Cień drobnych części:** mapa cieni ułożona wzdłuż ciała ma 2,4 raza mniejszy piksel przy 2,7 raza mniejszej teksturze niż mapa wokół kamery. Wzór na cień łuski okazał się dwa razy gorszy od grubej mapy.
- **Koszt:** cały ruch 0,39 ms na klatkę na procesorze stanowiska, pancerz 35 zamiast 184 tysięcy trójkątów, wysyłka 12 zamiast 104 kB.

## Ruch: od twórców gier **[K]**

Przeczytane w całości: J. Cooper („Game Anim”, rozdział 3), D. Bleja (Spryke), C. Totten (Little Nemo) oraz wykłady GDC B. Anguelova (2012) i J. Lindquista z „Fortnite” (2013).

- **Wyprzedzenie jest dla widza, a nie dla gracza.** Postać gracza rusza natychmiast, a zamach chowa się w środku ruchu. Przeciwnik zapowiada długo, a większy skutek zapowiada się dłużej. Rayman nie ma zamachu przed skokiem wcale, dawny „Prince of Persia” miał go prawie sekundę.
- **Dokończenie ruchu sprzedaje ciężar, ale nie może trzymać gracza.** Są trzy wyjścia: szybkie, cały ruch jest dokończeniem (pierwsza klatka to już koniec zamachu) albo ciężar niesie osobna rzecz, np. smuga za bronią, a sterowanie wraca od razu.
- **Najczęstszy błąd:** wszystkie części ruszają albo stają w tej samej klatce.
- **Miękki początek i koniec nie są do wszystkiego.** Kamień rusza wolno i staje martwo, miecz rusza szybko i hamuje.
- **Łuk przerwany przyciąga oko.** Same czyste łuki unoszą się jak pod wodą, więc głowa po ciosie ma szarpnąć.
- **Zgniot tylko przez kilka klatek, a kolizja stoi w miejscu.** Silniki źle znoszą skalowanie kości, więc zgniot robi się pozą: wyprostowane kończyny przy odbiciu, zebrane przy lądowaniu.
- **Jedna karykaturalna klatka na uderzenie, i tylko jedna.** Rozmazana klatka składa oba końce ruchu, a nie ich średnią.
- **Bogactwo robi liczba prostych ruchów.** Bąbel z sześciu warstw, drzwi z około 12 ruchami o trochę różnych czasach, ponad 30 ruchomych części przy 70 pikselach.
- **Pozy kluczowe sprawdza się z kamery gry**, a całość trzyma jak najdłużej w stanie szkicu od pozy do pozy.
- **Kroki da się zaplanować.** Błąd najwyżej pół kroku rozkłada się na wszystkie kroki. Około 10% błędu na odcinku jest niewidoczne, a drogi dłuższej o 10–15% nikt nie zauważa. Klipy różnej długości muszą trafiać w ważne momenty w tym samym procencie.
- **Ruch przedmiotów w shaderze („Fortnite”).** Trafienie to `(1 − odległość / promień) · kierunek · narysowana krzywa`, ten sam kod daje odbicie po dotknięciu. Ściany składają się deska po desce: numer kolejności i oś zapisane w wierzchołkach, postęp to `clamp(numer − czas)`. Rzecz znika, malejąc do swojej osi, a nie w kropkach. Opóźnienie części zależne od odległości od osi działa tylko w pierwszych i ostatnich 20% ruchu. Pudełko widoczności trzeba powiększyć, a kolizja się nie rusza. Kolejność części lepiej ustalić ręcznie.

## Ruch: wnioski z 20 prób i złożenia **[Z]**

Wszystkie liczby pochodzą z prób skilli `animacja-*` i z próby całości `wiedza/proby/pary/animacja`. Trasa to prawdziwe przejazdy botów, po 50 sekund.

**Czas i wielkość.**
- Szybkość ruchu mówi, jak duża jest rzecz. Dzisiejszy dziki czerw rusza się jak 4,6 raza mniejszy, a dzwon jak 6 razy mniejszy. Swobodny upadek, kołysanie i przewracanie mają swój czas z grawitacji i nie wolno go skracać dla tempa.
- „Miękko na obu końcach” wszędzie jest średnio dalej od prawdziwego ruchu niż zwykła prosta. Krzywą dobiera się od przyczyny: spada, hamuje, sięga, odpowiada na palec, znika.
- Zwykłe „co klatkę zabierz ułamek różnicy” daje inną grę na telefonie 60 i 120 Hz: kamera stoi 14 m gdzie indziej. Sprężyna liczona dokładnie: 0.

**Ciało, a nie jedna liczba.**
- Kiedy cały jeździec jedzie jedną wartością, jest o 79% od prawdziwej fizyki. Łańcuch trzech sprężyn (biodra, tułów, głowa) schodzi do 17%.
- Pozy muszą się różnić wielkością całej sylwetki. Dwie pozy, które w widoku z boku wyglądały inaczej, z kamery gry miały trzy czwarte wspólnej plamy.
- Trzymana poza nie może stać. Bez drobnego ruchu jeździec zastygał nawet na 6 sekund lotu. Wystarczy wolna ręka ±10 cm i tułów ±3°.
- Oddech w spoczynku rysuje się w pikselach, a nie w centymetrach: prawdziwe 1,4 cm to 1,6 piksela, czyli nic.

**Przejścia.**
- Przenikanie dwóch póz, przerwane w połowie, przestawia dłoń o 30 cm w jednej klatce. Gasnąca różnica: 5 cm.
- Czas przejścia bierze się z drogi, jaką ma przebyć ciało: √(5,77 · droga / 100). Stałe 0,16 s szarpie głową przy wyjściu z nurkowania w skok, a stałe 0,26–0,42 s psuje odczyt pozy (84 zamiast 89%).
- Warstwy (zapowiedź, lądowanie, kołysanie) dokłada się do celów ciała, a kości stawia na końcu, z pilnowaniem długości rąk i nóg. Mieszanie gotowych punktów po prostej skraca rękę nawet o 79%.

**Uderzenia.**
- Zatrzymanie świata zależy od tego, w co się trafiło: nic poniżej skały, 65 ms przy wieży. Bez tego czerw jest 6 m za rozbitą rzeczą, zanim ktokolwiek zobaczy trafienie.
- Skutki lądowania muszą przyjść po kolei: ciało 80–130 ms, kamera 150–200, pierścień 170–270, pył do 800. Dziś trzy błyskają w jednej klatce.
- Po upadku liczy się, kiedy gracz znowu steruje. Dziś po 3,5 s, w przepisie po 1,6 s, a przeszkodę widać przy jeźdźcu 0,77 s zamiast 0,13.

**Tanio.**
- Setki małych kołysań liczy karta graficzna ze wspólnego zegara: 132 bajty na klatkę zamiast 169 KB.
- Zegar w shaderze musi się zawijać co 64 s, a każda częstotliwość być wielokrotnością 1/64 Hz. Inaczej po trzech godzinach gry ruch drży.
- `sin` i `cos` na karcie mylą się o 0,0002. Dzielone przez małe zgięcie dają 4 mm błędu, więc przy małych kątach liczy się szereg.
- Wstążka z trzech fal zastępuje tkaninę: 2 µs zamiast 95, a kształt jest o 8% inny. Nagranie prawdziwej tkaniny jako kilkadziesiąt kształtów z wagami mieści się w 12 KB zamiast 263.

**Czego nie wiadomo.** Nikt z ludzi nie oglądał tych póz ani lądowań. Odczyt liczy model oka na czarnych plamach. Tempo i siłę zatrzymania trzeba ustawić na telefonie z graczem.
