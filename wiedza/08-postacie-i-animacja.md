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
