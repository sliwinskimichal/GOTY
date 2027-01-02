# Piasek, teren i skały

## Piasek

- Piasek z daleka jest **gładki**. Zdjęcie ziarna nałożone na wydmę wygląda jak beton. Detal robią zmarszczki (siła ok. 0,55), ostre dalekie cienie i ciepłe światło odbite w cieniach. **[K]** (directed-games/directed-desert, MIT)
- Malowane plamy koloru czyta się jak grochy na sukience. Zmienność ma pochodzić z kształtu i światła. **[K]**
- Brokat: liczyć liczbę błyszczących ziaren w śladzie piksela, skalować światłem i wycinać cieniem. Inaczej iskry migoczą albo znikają z odległością. **[K]**
- Styl Journey: kontrast światła mocniejszy niż w naturze, w przybliżeniu `saturate(4·dot(N·(1; 0,3; 1), L))`, do tego światło krawędziowe, odblask jak na oceanie i brokat. Studio pracowało nad piaskiem trzy lata. **[S]**
- Pióropusze zrywane z grani: małe pudełka z objętością, w których warstwa piasku grubieje z wiatrem, zakorzenione na krawędzi, nitki we współrzędnych świata, kolor o 15% bliższy bieli, rozpraszanie HG g ≈ 0,7, przycięte cieniem wydmy. 2900 pióropuszy to ok. 0,25 ms na karcie komputera. Paski i płaskie prostokąty się nie sprawdziły. **[K]**
- Piasek płynący przy ziemi widać najlepiej pod płaskim kątem. **[K]**
- Przekątne siatki terenu obracać wzdłuż grani, inaczej ostrze wydmy ma zęby. **[K]**
- Zachód słońca z grani, gdy zmarszczki łapią złoto pod światło, to gotowa pocztówka. **[K]** (Mirage-of-Solara, zrzuty)
- **Brokat, gotowe liczby** (snowflow, śnieg, do przeniesienia na piasek): dwie siatki komórek 5,2 cm i 18,5 cm, iskra w 62% komórek, odchylenie lustereczka 0,10–0,36, wykładniki 780 i 1500. Każda siatka gaśnie, gdy komórka spada poniżej kilku pikseli. Najważniejsza bramka: iskry widać tylko, patrząc **wzdłuż** powierzchni pod słońce. Bez niej robi się brokat do paznokci. **[K]**

## Skały

- **Jedna sekwencja warstw dla całego świata.** Warstwy na różnych klifach pasują do siebie jak w prawdziwej geologii. **[K]** (worm-rider, MIT)
- Twarde ławice wystają i mają pionowe spękania, miękkie są cofnięte. Do tego ciemne zacieki lakieru pustynnego i stożek piasku u podnóża. **[K]**
- Warstwy w trzech tonach z pasmem ok. 120 m czyta się z daleka. Drobne pasma mają być słabe (0,07 i 0,04), bo po korekcji kontrastu wyglądają jak poziomice. **[K]** (michaelheina)
- Ściana bez reliefu średniej wielkości „czyta się jak malowany karton, gdy padnie na nią słońce”. **[K]** (Leonxlnx)
- Kafel tekstury rozbić stochastycznie: losowe przesunięcia i ostre wagi. Do tego zmienność w skali świata i kurz na powierzchniach poziomych. **[K]**
- Ta sama wielkość plam na 2 m i na 40 m zdradza generator. Potrzebne trzy skale odcieni. **[K]**

## Ślady, które żyją (snowflow, MIT) **[K]**

- Bufor stanu gruntu wokół gracza, adresowany w kółko (`fract(pozycja / rozmiar)`), więc nic się nie kopiuje, gdy gracz jedzie.
- Cztery kanały: głębokość wgniecenia, **wysypany nadmiar**, ubicie, stan powierzchni. Drugi kanał odróżnia bruzdę z wałami od płaskiej naklejki.
- Wały osuwają się trzy razy szybciej niż ubite dno, więc ślad mięknie od brzegów do środka.
- Wiatr zasypuje z jednej strony. Zasypywanie równo z obu stron wygląda jak rozmycie, z jednej jak pogoda.
- **Pułapka dokładności:** w buforze 16-bitowym powolny zanik liczony co klatkę jest mniejszy od najmniejszej różnicy i zaokrągla się zawsze w dół, więc ślad znika w 10 s zamiast w minuty, i to zależnie od liczby klatek. Czas zaniku zbierać i odejmować większymi porcjami co kilkanaście klatek.

## Skąd się bierze ruch piasku

- W filmowej „Diunie” zadziałały tylko punkty. Objętości i siatki nie dały wrażenia piasku. Ruch potwora uruchamiał zapadanie się pola wysokości wydmy, a zbocza osiadały do kąta ok. 32°. **[S]** (SideFX, DNEG)
- Na planie pod piaskiem stała wibrująca blacha i to było źródło drżenia, które potem powiększono cyfrowo. **[S]**
- Uncharted 3: osypujące się hałdy to wypieczone symulacje z Houdiniego i cząstki, które stopniowo się od nich odrywają. Pustynia była dla zespołu pierwszym poziomem „bez tłoku” i najdłużej szukano, co czyni ją ciekawą. **[S]**

## Składanie powierzchni sypkiej z kilku skal (snowflow, MIT) **[K]**

- **Dodawać nachylenia, nie normalne.** Rzeźba terenu, zmarszczki i ślady są polami wysokości, więc sumuje się ich pochodne, a normalną liczy raz na końcu. Dodawanie normalnych gubi wydmę pod detalem. Tylko ziarno z tekstury dokłada się na końcu osobno.
- Cztery źródła: wydma (dziesiątki metrów do 1 m), zmarszczki (2 m do 10 cm), ziarno (10 cm do 5 mm), ślady gracza.
- Każda skala gaśnie, gdy piksel robi się od niej większy. Dla zmarszczek liczyć szerokość piksela jako średnią, a dla **śladów wąską oś piksela**, bo inaczej ślad zmienia kształt przy pochyleniu kamery.
- Daleki ślad: zamiast go wygaszać, poszerzać krok różnicowania razem z pikselem. Zostaje jako kreska tonu, gdy przestaje być kształtem.
- Normalną do odczytu cienia brać z tej samej powierzchni, którą rysował przebieg cienia, bez ziarna. Inaczej wraca szum.
- Okluzja z ekranu na otwartym piasku nic nie daje: daje szerokie ciemne plamy, które ślizgają się z ruchem kamery. Lepsza okluzja policzona z samych śladów.
- Świeżo wyrzucony materiał jest **jaśniejszy i bardziej szorstki** niż ubity. Bez tej różnicy ślad zlewa się w szarą smugę. Kolor ma się jednak trzymać odcienia podłoża, bo wyszarzony wygląda jak goła ziemia.
- Biel nigdy na 1,0. Śnieg 0,86/0,89/0,95, a piasek odpowiednio niżej. Wypalone światła czytają się jako brak tekstury.

## Kopanie w piasku na siatce (Grain by Grain, MIT) **[K]**

- Dwie siatki wysokości: `top` (piasek) i `base` (skała pod spodem). Kąt zsypu 34°. Przebieg osiadania patrzy na 8 sąsiadów i przesuwa `różnica · 0,22`.
- Liczony jest tylko prostokąt, w którym coś się rusza, z limitem 60 000 komórek na klatkę. Kierunek przeglądania odwraca się co przebieg, inaczej piasek „płynie” w jedną stronę.
- Tekstura RGBA zmiennoprzecinkowa: R wysokość, G skała, B wysokość pierwotna. Wysyłane są tylko zmienione wiersze.
- Nietknięty piasek ma zmarszczki, ruszony jest luźniejszy i ciemniejszy. Warstwa cieńsza niż kilka centymetrów znika w ziarnie, więc spod spodu wychodzi przedmiot.
- Przekątna trójkątów na zmianę co komórkę. Ze stałą przekątną zbocza mają smugi w jednym kierunku.

## Stos z tysięcy lekkich rzeczy (Leaf Me Alone, 7200 liści, 230 KB) **[K]**

- Siatka co 0,3 m zlicza elementy i daje wygładzoną wysokość stosu. Elementy głębiej są ciemniejsze (okluzja za darmo), strome brzegi się osuwają.
- Leżący element budzi się dopiero, gdy podmuch przekroczy próg rosnący z wysokością stosu. Stąd zdmuchiwanie warstwa po warstwie.
- Pierwszy test to jeden iloczyn skalarny: „za dyszą albo poza zasięgiem?”. Odrzuca większość.
- Ten sam stożek powietrza trafia do shadera trawy, więc źdźbła uginają się od tego samego podmuchu.

## Cieniowanie piasku pod światło (snowflow, MIT) **[K]**

- **Prześwit pod słońce:** wektor `L + N·zniekształcenie`, a płat mierzony względem jego przeciwieństwa. Liczenie od `−L` odwraca efekt i świeci nie ta strona.
- Cienka krawędź świeci szeroko i jasno (potęga 3, siła 1), głębia wąsko i słabo (potęga 9, siła 0,30). W cieniu zostaje 42 % prześwitu.
- Zawinięcie światła 0,62 z podziałem przez `(1+w)²`, żeby nie dodawać energii. Odbicie od ziemi w górę: 0,28 · barwa.
- **Okluzję nakładaj na końcu, na gotową jasność, z przesunięciem barwy.** Przygaszenie samego niebieskiego światła nieba robi zagłębienia brązowe i brudne.
- **Iskry:** dwie siatki w świecie, komórki 5,2 cm i 18,5 cm, zapełnione w 62 %. Krążek ma 0,17 komórki, pochylenie 0,10–0,36, ostrość 780 i 1500. Gasną, gdy piksel pokrywa od 0,55 do 2,2 komórki. Bramka: `(1−N·V)` do potęgi 1,5–5 i `N·L` w przedziale 0,02–0,35. Mnożone przez cień i 0,55.
- **Miękki cień w metrach, nie w pikselach.** Przy słońcu 13° nad horyzontem szukanie w promieniu 1,8 m to 7,8 m różnicy głębi, więc przesunięcie musi iść po płaszczyźnie odbiorcy.
- Widoki kontrolne: ślad piksela na ziemi, sam cień ze ścianami odwróconymi od słońca na czerwono, same drobne normalne.

## Wydmy, które nie wyglądają jak sztruks (snowflow, MIT) **[K]**

- Trzy skale: falowanie 210 m o wysokości 26 m, wydmy 58 m o wysokości 15,5 m ściśnięte 2,1 raza wzdłuż wiatru, zaspy 13,5 m o wysokości 2,9 m.
- Zaspy tylko w zaciszu, a ich siatka jest ścięta przez dużą wysokość. Dzięki temu stok zawietrzny jest stromszy.
- **Wiatr lokalnie skręca** o ±0,42 rad (szum co ok. 120 m), a wydłużenie zmienia się od 2,3 do 4,7 (szum co ok. 80 m). Bez tego cały teren jest prążkowany jak sztruks.
- Zmarszczki 42 cm o wysokości 2,4 cm, skręcone o połowę tego, co wiatr. Miejscami wywiane do gładkiego.

## Góry na horyzoncie (snowflow, MIT) **[K]**

- Liczone promieniem po polu wysokości w shaderze nieba, z własnym cieniem i mgłą zależną od odległości.
- Powolne pole „masywów” decyduje, gdzie w ogóle jest łańcuch. Pusty horyzont między nimi jest częścią kompozycji.
- **Wygięcie dziedziny o 1,35 km** zakrzywia granie. To największa różnica między „szumem z grzbietami” a górami.
- Cztery oktawy i drugi zestaw w innej skali. Trzy oktawy wyglądają jak beza. Ostrość grani: `raw³·0,55 + raw·0,45`.

## Płynący wzór na powierzchni: mapa przepływu (Valve, Left 4 Dead 2 i Portal 2) **[K]**

- Tekstura z kierunkami, mała, ok. 4 punkty na metr. Wzór przesuwa się wzdłuż kierunku, ale tylko o jedną trzecią swojej długości, bo dalej się rwie.
- Dwie warstwy przesunięte o pół fazy, każda znika w chwili powrotu do początku. Każdy cykl zaczyna w innym miejscu wzoru, inaczej w kółko płynie to samo.
- Pulsowanie całej powierzchni usuwa szum dodany do fazy.
- Siła wypukłości rośnie z prędkością przepływu: stojące jest gładkie.
- Kolor (a nie wypukłość) przesuwać od −połowy do +połowy, żeby najlepiej widoczna chwila była niezniekształcona.
- Koszt względem zwykłego przewijania: 2 dodatkowe odczyty i 21 instrukcji. Działało na Xboxie 360.
- **Przepływ prowadzi gracza.** Gdy woda płynęła w stronę wyjścia, testerzy skręcali źle o 17 % rzadziej. Na pustyni tę samą pracę może wykonać piasek niesiony wiatrem w kierunku celu.

## Szum i góry (Inigo Quilez) **[K]**

- Zniekształcenie dziedziny: `fbm(p + 4·fbm(p + 4·fbm(p)))`. Pośrednie wyniki od razu służą do barwienia, dlatego kolor zgadza się z kształtem.
- Pochodne szumu liczyć wzorem, nie różnicami: pięć razy taniej.
- Tłumienie kolejnych oktaw przez nachylenie sumy poprzednich daje góry z gładkimi dolinami i poszarpanymi graniami, czyli tanią namiastkę erozji.
- Progi wysokości i stromości, od których zależy materiał, rozchwiać szumem. Równa linia piasku na skale zdradza komputer.

## Teren w Call of Duty (Etienne, SIGGRAPH 2023) **[K]**

- **Drugi, powiększony odczyt tej samej tekstury w oddali**: te same współrzędne przeskalowane w dół, odczyt koloru i normalnej jeszcze raz, przejście według odległości od kamery. Leczy sytuację, w której z daleka wszystkie szczegóły zlewają się w jeden kolor. Najlepiej działa na skałach.
- **Ukrywanie powtórzeń**: każdemu narożnikowi siatki materiału przypisuje się jeden z 16 obrotów, wyliczony z położenia w świecie, i miesza cztery odczyty. Kosztuje do czterech odczytów zamiast jednego, a zespół uznał, że warto.
- **Zniekształcenie współrzędnych szumem 256×256 przed odczytem mapy materiałów** usuwa schodkowane granice między piaskiem a ziemią.
- **Przejście między materiałami robi mapa wysokości, a nie średnia**: piasek najpierw wypełnia zagłębienia skały. Bez tego granica jest ostra albo rozmazana.
- Upraszczanie siatek zostawia dwie liczby na wierzchołek (x, y), a wysokość czyta się z mapy. Osiem bajtów na wierzchołek, zachowana sylwetka i duże trójkąty, które karty graficzne lubią bardziej niż drobne.
- Tekstura całego terenu liczona na żądanie w kafelkach (wirtualna) to rozwiązanie dla świata otwartego. Dla gry na szynach zbędne: wiadomo z góry, co i kiedy będzie widać.
- Podobnie w Far Cry 5: maska unikalna o niskiej rozdzielczości razem z powtarzalną maską szczegółu, a jedno przesunięcie progu animuje wietrzenie albo zasypywanie.

## Cień terenu za zasięgiem mapy cieni (wolffe/three.js-skills, MIT) **[K]**

- W wierzchołku terenu osiem kroków w stronę słońca: 8, 14, 24, 40, 65, 105, 170, 270 m. W każdym `h(d) − (wysokość + tan(słońca)·d + 1,5 m)`, z tego maksimum, przejście na 4 m, siła 0,7.
- Zastąpiło daleką kaskadę zajmującą 64 MB. Działa, gdy tangens wysokości słońca jest niższy od ok. 0,6, czyli dokładnie wtedy, gdy długie cienie robią obraz.
- Narasta z wysokością słońca (sinus 0,02–0,12), a tangens nigdy poniżej 0,02, bo przy horyzoncie marsz nie ma końca.
- Bliska kaskada nie krótsza niż ok. 100 m, bo inaczej widać miejsce zmiany.
- Ten sam wynik w południe służy za tanie zaciemnienie dolin.

## Dokładny cień skały jedną elipsą (Versant, MIT) **[K]**

Bryła podobna do elipsoidy rzuca na płaski grunt **dokładnie elipsę**. Nie potrzeba tekstury, mapy cieni ani plamy styku.

- Trzy osie elipsoidy (kierunek razy półoś) rzutować na dwie osie na ziemi: w poprzek słońca i od słońca. Drugi wiersz dostaje jeszcze `wysokość·(1/tan(słońca))`. Z macierzy 2×3 powstaje forma `Q = (M·Mᵀ)⁻¹`, czyli trzy liczby na skałę.
- W pikselu `e = pᵀQp`, krycie `1 − smoothstep(0,18, 1, √e)`. Mieszanie przez mnożenie, więc kolejność nie ma znaczenia.
- **Zakopana część skały nie rzuca cienia.** Liczyć tylko wystającą kopułę: spłaszczyć pionowo do zakresu od piasku do szczytu, a środek elipsy odsunąć od słońca o `0,5·wysokość·(1/tan)`. Bez tego skała stoi w środku własnego cienia.
- Rozmiar brać z prawdziwych rozmiarów siatki, a nie ze średniego promienia, bo na płaskiej skale daje połowę wysokości.
- Łatka z kilkunastu trójkątów kładzie się na terenie w shaderze wierzchołków tym samym wzorem, którym rysowany jest grunt.
- **Jedna bryła ma albo cień z mapy, albo rysowany.** Oba naraz ciemnią to samo miejsce dwa razy i żadne przejście tego nie ukryje.
- Dla drzew i posągów zamiast elipsy sylwetka namalowana raz od strony słońca i położona na grunt jednym ścięciem.
- Warunek: rzadko ustawione obiekty (pokrycie poniżej 1 % gruntu). Gęsto ustawione cienie ciemnią się nawzajem.

## Powierzchnia śniegu i piasku w ruchu (Versant, MIT) **[K]**

- Krok pochodnej przy liczeniu normalnej rośnie z odległością (`0,35 + 0,05·odległość`). Znika drżenie drobnych fal w dali bez mapy normalnych.
- Iskry: jedna na komórkę 0,25 m, tylko 20 % komórek, mały krążek, mruganie `pow(0,5+0,5·sin(t·(2,5+6r)+30r), 8)`, wygaszone między 120 a 340 m. **Cień słońca gasi iskry**, inaczej świecą w cieniu i kłamstwo wychodzi na jaw.
- Przy bardzo niskim słońcu brakuje odbić od nieba: podłoga `albedo·0,40` zastępuje je i bryły nie robią się czarne.
- Czas i współrzędne świata zawijać do małego zakresu, zanim trafią do `float32`. Po kilku kilometrach iskry i fale zaczynają skakać.

## Co wyszło w 24 próbach piasku

Każdy element stał najpierw sam: zwykła wersja przeciw przepisowi, z miarą i obrazkiem. Potem wszystkie razem w jednym kadrze (`proby/pary/caly-piasek/`). Gotowe przepisy: `skille.mjs polka tresc piasek`.

1. **[Z]** Największą różnicę robią cztery rzeczy, w tej kolejności: dwa odcienie zamiast jednego (cień różni się odcieniem o 20°, nie samą jasnością), ostra grań ze stokiem 31°, zmarszczki z rozwidleniami, klin piasku za każdym obiektem. Od nich zaczynaj, gdy brakuje czasu.
2. **[Z]** Dobra miara nie wystarcza. Jęzory osypującego się piasku przeszły wszystkie progi, a na obrazku nie było ich widać (pokrycie 3%). Dopiero oglądanie arkusza to wykryło. Każdy element ma więc liczbę i obrazek.
3. **[Z]** Element dobry osobno potrafi zepsuć całość. Smugi nawiewu wygładziły cały pierwszy plan, a pył wyglądał jak pasy na jezdni. Próba w całości obniżyła siłę obu o jedną trzecią.
4. **[Z]** Cień na piasku nie może mieć stałej jasności. Niebo świeci mocniej od strony słońca, więc do udziału nieba dodaj `.42 · dot(N.xz, stronaSłońca)`. Zmarszczki w cieniu wracają.
5. **[Z]** Pułapki telefonu: `pow` z ujemną podstawą daje NaN (czarne plamy), losowość z `sin` powtarza się daleko od początku świata, pochodne `dFdx` mylą się na krawędziach. Stanowisko próbne wyłapuje dwie pierwsze samo.
6. **[Z]** Zmarszczki w oddali: wygaszenie ich bez korekty jasności myli się średnio o 58%, a pod światło ponad dwukrotnie. Daleki piasek trzeba rozjaśnić lub przyciemnić zależnie od kierunku słońca.
7. **[Z]** Bilans masy wygląda prawdziwie: to, co wyjęte z rowu, leży w wałach (70%), a w odcisku stopy ok. 65%. Zaspa, wał i jęzor mają ściany pod kątem zsypu, nigdy bardziej strome.
8. **[Z]** Wszystko, co niesie wiatr, licz w układzie jadącym z wiatrem (`x − v·t`). Wtedy prędkość pyłu, pióropusza i smug zgadza się sama, bez strojenia.

## Światło na pustyni (directed-desert, tidewater, MIT) **[K]**

- Zacieniona ściana wydmy ma ok. jednej trzeciej jasności nasłonecznionej. Niskie słońce jest bursztynowe (1, .72, .5), nie czerwone. Tarcza ma mały, biały środek i poświatę.
- Ciepło w stronę słońca dają mgła i snopy światła, a nie filtr na cały kadr. Winiety na każdej klatce nie ma.
- Wygładzanie z poprzednich klatek migocze na linii wydm. Czterokrotne próbkowanie krawędzi (MSAA) jest tam spokojne.
- Drgające powietrze: falowanie w mierze kątowej, a nie w pikselach. Miraż to kilka przerywanych plam tuż pod horyzontem, a nie równy pas.
- Nachylenia z mapy szczegółów ogranicz do ok. 55°, bo stromsze dają czarne kropki. Skała ma trzy skale szczegółu (27, 6,1 i 1,3 m), a każda gaśnie według rozmiaru piksela.
- Skała: pasy warstw na stromych ścianach, pionowe zacieki, rdzawe plamy na ok. 18% powierzchni.

## Trzy rady z 80.lv o piasku w scenie **[K]**

- Trzy materiały zamiast jednego: nietknięty, zdeptany, mokry.
- Piasek musi mieć powód: nawiany przez okno, zebrany pod ścianą, rozdeptany w przejściu. Bez powodu wygląda na rozsypany.
- Podstawa obiektów łapie barwę piasku. To zmiękcza linię styku lepiej niż przezroczystość.

## Skały: jak je robią studia i co wyszło w próbach

**Skąd bierze się kształt [K]** (Skidmore, Gunfire Games; Von Berg; Zwikker; Vejzovic; forum three.js, 100 tys. skał)
- Kolejność: bryła i skala, potem przesunięcie szumem komórkowym tylko w poziomie, potem cięcie na ławice, na końcu drobny szum. Przesuwanie wzdłuż normalnych rozmywa krawędzie.
- Każdą ławicę skaluje się osobno o 0,8–1,2. To daje półki bez rzeźbienia.
- Najpierw obrys, i to dobry z każdej strony. Dwie wielkie skały zakrywają 60% sceny, trzy średnie i trzy małe resztę. Duża skała ma więcej krzywizn i szczegółu niż mała.
- Na całą scenę wystarcza 5–6 modeli po 500–5000 trójkątów z mocnym obrysem i dużymi spokojnymi płaszczyznami.
- Sto tysięcy skał to osiem kształtów w czterech poziomach szczegółu. Odmiana sztuki: skala, spłaszczenie, obrót, kolor, wilgotność, chropowatość. Mapa cieni odświeżana co 4 metry ruchu kamery.

**Co wyszło u nas [Z]**
- Jedna lista ławic dla całego świata sprawia, że osobne skały pasują do siebie pasami.
- Skała z samych ławic wygląda jak piramida schodkowa. Dopiero pionowe filary i żleby robią z niej ścianę.
- Szczeliny mają odstępy zbliżone do grubości ławicy i kończą się na jej granicy. Bez tego wygląda to na losowe rysy.
- Stożki gruzu pod ścianą i głazy, które stoczyły się najdalej, dają więcej prawdy niż kolejny szczegół na ścianie.
- Ściana z pola ma 438 tys. trójkątów. Sama redukcja daje kolce. Działa podział ról: siatka niesie filary i półki (6 tys.), a jedna płytka 32 × 48 m, przyłożona według wysokości, niesie bloki i szczeliny wszystkich skał świata.
- Pierwsza płytka z równymi blokami wyglądała jak mur z cegły. Trzeba zamknąć co trzecią szczelinę, część rozewrzeć i pochylić ściany bloków.
- Lakier pustynny jest ciemny, a wiatr go zdziera: jasna strona nawietrzna, ciemna zawietrzna, zacieki pod półkami.

## Co wyszło w 17 próbach terenu

Przepisy: `skille.mjs polka uklad teren`. Każdy stał sam przeciw zwykłej wersji, na dwunastu prawdziwych kamerach z gry. Potem piętnaście z nich złożyło się w prawdziwej grze (`wiedza/proby/pary/teren/`) i jedenaście trzeba było poprawić. Liczby poniżej są po poprawkach.

**Kompozycja: wydmy prowadzą, nie wypełniają [Z]**
1. Oko prowadzi wolny pas, nie kierunek wydm. Wcięcie horyzontu nad celem ma 2,6° przy wydmach ustawionych w poprzek i 2,7° przy grzbietach wzdłuż drogi. Najpierw wyznacz korytarz, potem kieruj wydmy.
2. Rzędy tej samej wysokości chowają się za pierwszym i dają tyle co jeden (1,7 widocznej warstwy). Działa jeden rząd, który oddycha: co ok. 1,5 km wznosi się do 380–400 m, pomiędzy opada do zera, na przemian z lewej i z prawej. Widać wtedy 2,2 warstwy zamiast 1,5. Dwa dalsze rzędy za nim nie dodały nic.
3. Wydmę kotwicz stopą poza pasem jazdy, a jej wysokość licz od stopy. Wygaszanie wydm przy drodze zostawia rynnę, którą widać od razu.
4. Granica korytarza jest widoczna dopiero daleko: ±130 m wchodzi w pionowy kadr po ok. 425 m, ściana 60 m od osi po 185 m.
5. Punkty orientacyjne stawia rachunek, nie ręka i nie rytm. Losowe ostańce widać w 3–8% kadrów. Ustawione co 1100 m na zmianę widać w 89%, ale w 39% kadrów stoją w świetle celu. Dobrane rachunkiem widać tak samo często i nigdy w tym świetle. Sąsiednie muszą się różnić sylwetką, a licznik musi znać mgłę: skała schowana w burzy to skała zmarnowana.
6. Kanion odsłania widok tylko za łukiem drogi. Łuk ma odejść od prostej o co najmniej 1,3 odległości ściany. Wysoka ściana stoi po zewnętrznej stronie łuku i naprzeciw słońca.

**Kształt [Z]**
7. Ostrą grań daje profil w metrach: długi łagodny stok, krótki zsyp 33°. Zsyp licz z miejscowego rozstawu wydm (`długość fali / |gradient fazy|`), inaczej na zakrętach robi się za stromy lub znika.
8. Trzy skale potrzebują jednego wiatru. Sam szum też daje kontrast, ale nie mówi, skąd wieje.
9. Małe wydmy kładź tylko na łagodnych stokach. Na zsypie i tuż przy grani robią z linii zęby piły.
10. Zapamiętuj w kafelku to, co gładkie: przesunięcie fazy i wysokość. Grań policz wzorem w każdym pikselu. Kafelek z gotową wysokością rozmywa ją zawsze.
11. Doliny z sensem daje prawo rzek: licz, ile wody spływa przez punkt, i kop od ujścia w górę. Krople symulowane osobno zostawiają dwie trzecie terenu bez odpływu. Siatkę węzłów lekko rozrzuć, bo woda płynie po kratce (43 → 18% dolin, przypadek dałby 25%).
12. Płaskowyż, ostaniec i iglica to ta sama skała w różnym wieku. Zatrzymuj erozję, gdy zostanie zadany procent wierzchu, a nie po liczbie kroków.
13. Ścianę opisuj głębokością w skale, nie wysokością. Wtedy żleby i półki wcinają się w głąb i nic nie wchodzi na drogę.

**Siatka, światło, cień [Z]**
14. Kolumny siatki prowadź wzdłuż grani. Każda siatka ustawiona obojętnie wycina w grani zęby, a zagęszczanie tylko je zmniejsza.
15. Przejście między poziomami szczegółu licz od kamery i kończ je jedną kratkę przed granicą. Inaczej w szwach widać niebo.
16. Nachylenia dodawaj, normalnych nie. Mieszanie normalnych daje największy błąd ze wszystkich sprawdzonych sposobów (7,5% wobec 2,1%).
17. Do cienia zapisz kąt horyzontu, a nie „cień lub nie”. Jedna mapa 1,6 MB działa dla całej drogi słońca, jednym odczytem. Osiem kroków w stronę słońca gubi prawie cały cień wielkich wydm.
18. Ta sama mapa policzona w ośmiu kierunkach mówi, ile nieba widzi dolina. Popularne „wysokość minus rozmyta wysokość” pomaga mało (w dolinach 9,1% błędu wobec 11,9% bez niczego i 4% z mapą i jedną linijką wzoru).
19. Cień dużych wydm sięga drogi dopiero przy niskim słońcu. Dla słońca 62° od kierunku jazdy: 18° wysokości to 1% drogi w cieniu, 15° 6%, 13° 17%, 10° 54%, 7,5° 76%. Najlepszy rytm światła i cienia daje 10–13°. Gdy słońce stoi prawie na wprost (8°), cień wchodzi na drogę dopiero poniżej 7,5°.

**Pułapki pomiaru [Z]**
20. Próbna kamera w losowym miejscu stoi twarzą w zbocze. Używaj kamer z prawdziwego przejazdu.
21. Miara, w której zwykły szum wypada dobrze przypadkiem, jest zła. Każdą sprawdzaj na czymś, co ma przegrać.
22. Wzór to nie siatka. Ścianę kanionu narysuj też z trójkątów i policz piksele bez trójkąta.

**Co wyszło dopiero po złożeniu w prawdziwej grze [Z]**
23. Przekrój to nie stok. Profil wydmy policzony w poprzek drogi bywa dobry, a cała powierzchnia i tak za stroma, bo grzbiet jednocześnie wznosi się wzdłuż drogi. Cztery przepisy, które solo przeszły, miały 25–66% takiej powierzchni. Mierz pełny stok w metrach i zsuwaj piasek, aż się utrzyma.
24. Przy naturalnych stokach wydma obok prostej drogi nie wzniesie się wyżej niż 8–9° nad horyzont. Wysokość w kadrze muszą dać skały, łuki, posągi i cel.
25. Jeden zakres zanikania dla wysokości i dla światła. Zsyp wygaszony tylko w świetle daje jasną plamę na czymś, co w siatce nadal jest ścianą.
26. Góra malowana na niebie bierze barwę z nieba za sobą, pomnożoną, nigdy własną. Nie może też być ciemniejsza niż zamglone rzeczy przed nią, więc jej stopy giną w tym samym pyle.
27. Telefon poziomo widzi trzy razy szerzej i ma o połowę mniej pikseli na metr. Wystarczy połowa rzędów siatki, ale boki kadru potrzebują drugiego wachlarza obróconego o 90°. Nigdy nie ucinaj listy kawałków, lepiej zmniejsz gęstość.
28. Test na dziury: pomaluj niebo pod horyzontem na różowo i policz różowe piksele w prawdziwych kadrach. Trwa minutę i znajduje to, czego nie widać okiem.
29. Wielkość wady mierz w prawdziwej grze. Na kopii bez wygładzania krawędzi szwy prześwitywały w 79% kadrów, w grze w 3 z 51, po jednym lub dwóch pikselach.
30. Budynek na stoku stoi na najniższym miejscu pod podstawą. Przy fundamencie liczonym z dwóch punktów 9 z 43 wież i łuków wisiało do 2 m nad ziemią.
31. Skały dalekie i bliskie mają inne reguły. Dalekie nigdy w świetle celu. Bliskie, przy samej drodze, wypadają w nim zawsze, więc wolno im zasłonić do 45% jego wysokości. Bez bliskich akt ze skałami traci wąwóz.
32. Suma trzech dopuszczalnych stoków bywa za stroma: duża wydma, średnia i drobny grunt dały razem 7,1% takiego gruntu, choć każda osobno 0,4–2,4%. Liczenie zsypu od poziomu, a nie od zbocza, prawie nic nie zmieniło (7,1 → 7,07%). Zostawione, bo z kamery widać z tego tylko cienkie ciemne kreski.

## Jak rosną wydmy (Desertscapes, Paris i inni 2019, MIT) **[K]**

- Kod przeczytany, nie uruchamiany. Losujesz pole siatki, wiatr podnosi 0,1 m piasku i niesie go do trzech skoków. W cieniu wiatru piasek zawsze opada, na piasku z szansą 60%, na gołej skale 40%.
- Wiatr na stoku zwróconym do niego przyspiesza nawet dwa razy. Cień wiatru sięga 10 m i zaczyna się od kąta 5–15°.
- Po każdym opadnięciu piasek osuwa się do ośmiu sąsiadów, aż stok zejdzie poniżej kąta zsypu. Skała osuwa się dopiero przy 68°.
- Z tych samych zasad wychodzą cztery krajobrazy. Dużo piasku (3–5 m) daje wydmy poprzeczne, mało (0,5–2 m) i mocniejszy wiatr barchany, bardzo mało i ścieranie skały jardangi, a rośliny nebki.
- **[S]** Proporcje z terenu: zsyp ok. 34°, stok od wiatru 10–15°, barchan szeroki na 10,3 wysokości + 4 m, wydmy podłużne do 300 m wysokości co 1,5–2,5 km.

## Dlaczego ściana na siatce terenu wygląda jak pod prześcieradłem (wayfarer-canyon-run, red-mesa-rally, MIT) **[K]**

- Jedna funkcja wysokości opisuje dno, ścianę, żleby i ławy. Żleby (11 m co 41 m i 4,5 m co 15 m) wcinają się tylko w głąb.
- To samo falowanie ławic liczy kształt i kolor, więc pasy barwy leżą dokładnie na półkach.
- Siatka co 9,8 m gubi żleby. Autor zagęścił ją do 2,45 m wzdłuż trasy, i to raz na starcie, bo kamera jedzie znaną drogą.
- Pionowe zacieki to szum, który pomija wysokość. Zmienność bierze się z jednej wspólnej tekstury, nie z liczenia szumu w każdym pikselu.
- Formacje w oddali to bryły obrotowe 22 × 16 z trzema profilami: iglica, ostaniec z rozszerzoną stopą w dolnej ćwiartce, stoliwo z osypiskiem w dolnej trzeciej. Trzydzieści cztery sztuki wystarczają na cały horyzont.
- Uwaga z cudzego dziennika prac (canyonworks, bez licencji, tylko obserwacja): filary bez rozszerzonej stopy wyglądają na ucięte, a łuk z belek na płytę. Pomaga stopa, wcięcie w talii i pochylony kamień na szczycie.

## Obliczyć dokładnie, a nie rozmyć (Inigo Quilez) **[K]**

- Wzór powtarzalny uśrednij wzorem: wartość piksela to różnica całki na jego końcach podzielona przez szerokość. Działa dla pasów, krat, szachownicy i dla profilu wydmy.
- Cosinus węższy niż piksel gaś funkcją `smoothstep(2π, 0, szerokość)`, każdą oktawę szumu osobno.
- Miękki cień w marszu promienia: najmniejszy stosunek `k · odległość / droga`. Poprawka Aaltonena bierze dwa kolejne kroki i usuwa pasy.

## Filtr, który udaje erozję (Johansen 2026) **[K]**

- Paski ułożone wzdłuż stoku, w kilku skalach. Nachylenie z większej skali kieruje mniejszą. Nic nie czyta sąsiadów, więc działa w shaderze i na nieskończonym terenie.
- Potrzebuje szumu z dokładnymi pochodnymi. Sąsiednie żleby nie łączą się w prawdziwą sieć rzek, co przyznaje autor.
- Nasza uproszczona wersja tego pomysłu przegrała: 100% masywu bez odpływu. Filtr nadaje się na dalekie tło, nie na góry, przez które się jedzie. Oryginał ma licencję MPL-2.0, więc nie kopiujemy kodu.

## Góry i kaniony w produkcji studiów (80.lv) **[K]**

- Scrape-Goat: ściany kanionu mają piętra jak po wietrze i wodzie, a wielkie odsłonięcie czeka za każdym zakrętem. Najpierw blok z pudełek, potem materiał skały w trzech skalach.
- Disintegration: ta sama góra wraca w innej skali i z innym materiałem. Krajobraz składa się z trzech warstw: dalekie szczyty, falujący środek i teren, który łączy je z bliskim planem.
- Epic Landscape Production: gęstość powtórzeń tekstury zależy od odległości, do cienia służy uproszczona bryła, a strefy mają być wyraźnie rozdzielone, bez bardzo długich widoków.
- Podział siatki przez połowienie najdłuższego boku (Unity, SIGGRAPH 2021) z budowy nie ma szwów, ale wymaga shaderów obliczeniowych, których WebGL2 nie ma.
