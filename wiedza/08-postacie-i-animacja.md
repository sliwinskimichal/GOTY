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
