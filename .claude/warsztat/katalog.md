# Katalog: wszystko, czego trzeba się nauczyć

Lista najmniejszych elementów gry. Z niej liczy się postęp nauki, plan następnych etapów i puste miejsca w pokojach orkiestratora. Stanu nie wpisuje się tu ręcznie: element jest umiany dopiero wtedy, gdy istnieje jego skill i przechodzi `skille.mjs sprawdz`.

Zapis: `## dziedzina | tytuł | rozdziały w wiedza/ | kolejność`, potem `- nazwa | pokoje | po co`. Pokoje: 1 pomysł, 2 prototyp, 3 wycinek, 4 plan, 5 układ, 6 rozgrywka, 7 treść, 8 uroda, 9 szlif, 10 stabilność, 11 wydanie, 12 po wydaniu. Element odrzucony po próbie dostaje na końcu `| odrzucone: powód`. Wiersz `> czytaj:` to lektury na ten etap.

## dzwiek | Dźwięk | 13 | 1
- klocki | 3,7 | szum, filtr, krzywa i zapis do pliku: wspólna podstawa brzmień liczonych w kodzie
- bas-na-telefonie | 8,9 | niskie uderzenie słyszalne na małym głośniku
- wiatr-predkosci | 7,9 | wiatr, który rośnie i jaśnieje z prędkością
- piasek-suchy | 7 | ślizg i sypanie piasku z pojedynczych ziaren
- glos-potwora | 7 | ryk i oddech z krtani i gardła zamiast próbki lwa
- klekot-plytek | 7 | terkot łusek ocierających się o siebie
- beben-blona | 7 | bęben obręczowy z niestrojnymi drganiami skóry
- struna-lina | 7 | napięta lina grająca jak struna
- kamienny-flet | 7 | gwiżdżący kamień
- spiewajaca-wydma | 7 | pomruk wydmy z harmonicznymi
- chor-samogloski | 7 | chór z samogłosek bez nagrań
- dzwon-niestrojny | 7 | dzwon z nieharmonicznymi składowymi
- poglos-skaly | 8 | pogłos hali i kanionu
- limiter-z-wyprzedzeniem | 8,10 | brak przesterów bez pompowania
- przyciszanie | 8,9 | ważny dźwięk robi sobie miejsce, ale z dolną granicą
- oddalenie | 8 | odległość słychać: ciszej, ciemniej i z opóźnieniem
- kategorie-glosow | 3,7 | stworzenie wydaje się mądre, bo każdy głos ma powód
- warianty-bez-powtorek | 7,9 | to samo zdarzenie nie brzmi dwa razy tak samo
- wspolny-stroj | 3,8 | efekty w tonacji muzyki
- luk-glosnosci | 4,9 | cała gra ma ciszę, narastanie i szczyt zamiast ściany dźwięku
- cisza-przed-uderzeniem | 9 | krótka cisza powiększa to, co po niej
- warstwy-uderzenia | 7 | dół, ciało, trzask i ogon jako osobne warstwy
- dwa-i-pol-planu | 9 | nie więcej niż dwie i pół grupy dźwięków naraz
- glosnosc-docelowa | 10 | docelowa głośność i szczyt całości
- pomiar-telefonu | 8,10 | miernik głośności z modelem głośnika telefonu
- start-po-dotknieciu | 5,10 | odblokowanie dźwięku w przeglądarce
- pauza-bez-trzasku | 10 | ściszenie przy pauzie i zejściu karty w tło
- synchron-z-obrazem | 9 | dźwięk i obraz uderzenia w tej samej chwili
- zbieranie-w-melodie | 8,9 | kolejne znajdźki układają się w melodię
- grzmot-z-odleglosci | 7 | bliski trzaska, daleki dudni i spóźnia się
- kierunek | 8 | strona i położenie poza kadrem bez zawrotów głowy
- klikniecia-interfejsu | 7 | krótkie, ciche, w stroju świata
- rozpad-kamienia | 7 | walący się kamień z tysięcy uderzeń
- tlo-pustyni | 7,8 | cisza pustyni, która nie jest zerem
> czytaj: media.gdcvault.com …/gdc2011/slides/Nicolas_Fournel_AudioBootCamp_Procedural_Audio_Challenges.pdf; github KilledByAPixel/ZzFX (MIT); keithclark/ZzFXM (MIT); DonMischo/synthforge (MIT)

## muzyka | Muzyka | 13 | 2
- skala-i-nastroj | 3 | skala dobrana do świata, nie do stereotypu
- motyw-przewodni | 3 | kilka nut, które poznaje się po jednym przejeździe
- warstwy-od-napiecia | 8 | instrumenty wchodzą i wychodzą razem z napięciem gry
- przejscia-na-takt | 8 | zmiana muzyki zawsze na granicy taktu
- rytm-z-ruchu | 3,8 | tempo muzyki zgodne z tempem ruchu
- cisza-jako-stan | 4,9 | długie odcinki bez muzyki są zaplanowane
- instrumenty-ze-swiata | 3,7 | cała orkiestra zrobiona z rzeczy, które widać
- akcent-na-wydarzenie | 8 | krótki akcent grający do trwającego akordu
- beben-wschodni | 7 | rytm bębna obręczowego z cichymi uderzeniami pomiędzy
- ostinato | 7 | powtarzana figura, która nie nudzi
- dron-ktory-oddycha | 7 | długi dźwięk, który żyje i czasem milknie
- fraza-z-oddechem | 7 | melodia z ozdobnikami i miejscem na oddech
- ludzka-niedokladnosc | 7,9 | drobne odchyłki czasu i siły
- menu-i-finalu | 7 | temat na wejście i na zakończenie

## piasek | Piasek | 04 | 3
- klocki-wzorow | 3,8,10 | losowość, szum z pochodną i ślad piksela: wspólna podstawa wzorów w shaderze
- barwa-dwutonowa | 3,8 | słońce i cień piasku to dwa różne odcienie, a nie jeden przyciemniony
- miekki-terminator | 3,8 | rozproszenie, przez które wydma nie wygląda jak plastik
- zmarszczki-wiatrowe | 3,8 | niesymetryczne zmarszczki ułożone w poprzek wiatru
- cien-w-zmarszczkach | 8 | zagłębienia ciemnieją nisko pod słońcem
- zanikanie-zmarszczek | 8,10 | brak mrowienia w oddali
- daleka-powierzchnia | 8,10 | utracone nierówności zamieniają się w szorstkość
- polysk-ziaren | 8 | pojedyncze ziarna błyskają pod słońce i nie migoczą
- polysk-pod-slonce | 8 | jasna tafla na grzbiecie przy niskim słońcu
- smugi-nawiewu | 8 | plamy świeżego piasku łamią jednolitą powierzchnię
- ostra-gran | 5,8 | krawędź wydmy ostra po jednej stronie, miękka po drugiej
- osypywanie | 8 | języki piasku zsuwające się po stoku
- bruzda-z-walami | 6,8 | ślad ciężkiego ciała z obwałowaniem
- odcisk-stopy | 8 | ślad z krawędzią i osypanym brzegiem
- zasypywanie-sladu | 8 | ślad starzeje się i znika
- pioropusz-z-grani | 8 | wiatr zrywa piasek z grzbietu
- pelzajacy-pyl | 8 | smugi piasku płynące tuż nad ziemią
- zaspa-za-obiektem | 7,8 | każdy obiekt ma piasek nawiany po zawietrznej
- mokry-piasek | 7 | ciemniejszy, gładszy, bardziej lśniący
- spekana-glina | 7 | wyschnięte dno z siatką pęknięć
- zwir-i-kamyki | 7 | drobne kamienie, które dają skalę
- przejscie-w-skale | 7 | piasek wchodzi w szczeliny, a nie kończy się linią
- lamanie-powtarzalnosci | 8,10 | brak widocznego kafla
- cieple-odbicie | 8 | piasek podświetla od dołu to, co na nim stoi
> czytaj: gdcvault.com/play/1017742 (streszczenia); 80.lv recreating-island-from-cast-away; 80.lv designing-a-stylized-desert-environment; github directed-games/directed-desert, dgreenheck/tidewater

## obiekty | Obiekty, skały, architektura | 05, 04 | 4
- skala-warstwy | 7 | skała osadowa z warstwami, które ścierają się nierówno
- skala-pekniecia | 7 | siatka pęknięć zgodna z ułożeniem bryły
- wietrzenie-krawedzi | 7,8 | jasne starte krawędzie i ciemne zagłębienia
- kamien-trzyplaszczyznowy | 3,7 | tekstura bez rozciągnięć na dowolnej bryle
- pole-odleglosci | 3,7 | rzeźbienie brył z kodu przez składanie prostych kształtów
- siatka-z-pola | 3,7 | siatka bez dziur z pola odległości
- luk-skalny | 7 | brama z kamienia, przez którą widać następny cel
- slupy-bazaltu | 7 | sześciokątne kolumny o różnej wysokości
- osypisko | 7 | stożek gruzu pod każdą ścianą
- gruz-rozsypany | 7,8 | odłamki w trzech wielkościach, gęsto przy źródle
- posag-kolos | 7 | olbrzym czytelny z sylwetki
- wielka-glowa | 7 | twarz w piasku, która działa z profilu i w świetle
- wielka-dlon | 7 | dłoń jako brama i punkt widokowy
- kolumna-zlamana | 7 | kolumna z bębnów, przełom i kawałki obok
- mur-z-blokow | 7 | mur z osobnych bloków, a nie z tekstury
- swiatynia | 7 | rytm kolumn, próg, ciemne wejście
- kopula-i-minaret | 7 | pionowe znaki na horyzoncie
- wrak | 7 | szkielet statku lub maszyny z czytelną historią
- szkielet-olbrzyma | 7 | żebra jako tunel, czaszka jako brama
- plaskorzezba | 7,8 | relief z głębią w cieniu
- glazura-turkusowa | 7,8 | jeden chłodny kolor na ciepłej pustyni
- zloto-starte | 7,8 | złoto tylko tam, gdzie nie sięgały ręce
- zuzycie-od-przyczyny | 7,8 | brud i ubytki mają powód
- zakopanie-w-piasku | 5,7 | obiekt wyrasta z ziemi, a nie na niej stoi
- skan-do-gry | 3,7 | z darmowego skanu do lekkiej siatki
- skala-do-gry | 7,10 | ściana skalna z mapą spękań zamiast setek tysięcy trójkątów
- uproszczenie-siatki | 7,10 | mniej trójkątów przy tej samej sylwetce
- mapa-cienia-i-normalnych | 7 | szczegół ze skanu wypalony do tekstury
- pakowanie-siatek | 7,10 | modele w jednym pliku HTML
- poziomy-szczegolu | 7,10 | wymiana modelu bez przeskoku
- powielanie-bez-kopii | 7,8 | to samo użyte sto razy i nikt nie widzi
- rozpad-na-kawalki | 6,7 | budowla przygotowana do zawalenia
- proporcje-budowli | 5,7 | drzwi, stopnie i poręcze mówią, jak duże jest całe
- proporce-i-tkaniny | 7,8 | ruch w martwej architekturze
- krzewy-i-suche-galezie | 7 | rzadkie życie, które daje skalę
- latarnie-i-ogien | 7,8 | ciepły punkt w zimnym cieniu
- styl-jednej-kultury | 3,7 | trzy kształty powtarzane w każdej budowli
- sylwetka-najpierw | 3,5 | obiekt musi działać jako czarna plama
- zestaw-klockow | 3,7 | kilka modułów składanych w wiele budowli
> czytaj: github img2threejs/img2threejs (geometria, materiały); xr843/insect-world (budowniczowie); 80.lv building-a-desert-scene-with-modular-kit; 80.lv journey-to-houdini-mastery; 80.lv shadow-of-the-colossus-style-world; tiny-jain/build-for-curiosity

## postac | Postać: jeździec | 08 | 5
- sylwetka-w-trzech-plamach | 3 | postać poznawalna w kilku pikselach
- proporcje-do-kadru | 3,7 | głowa, barki i dłonie powiększone do wielkości na ekranie | odrzucone: powiększona głowa, barki i dłonie nie dają mierzalnej różnicy z kamery gry (najmniejsza czytelna postać 35–40 px przy szumie pomiaru 3 px); czytelność robią trzy plamy jasności i wielkość w kadrze
- wielkosc-w-kadrze | 3,5 | ile wysokości ekranu zajmuje postać
- szata-warstwy | 7 | ubiór z kilku warstw o różnej grubości
- szal-symulacja | 3,7 | szal, który ciągnie za sobą wiatr
- kaptur-i-twarz | 7 | cień kaptura zamiast trudnej twarzy
- dlonie-i-chwyt | 7 | dłonie zaciśnięte na linie
- poza-dosiadu | 5,7 | ciężar w biodrach, nogi na zewnątrz
- cialo-reaguje | 6,9 | przechył i ugięcie zgodne z ruchem zwierzęcia
- liny-napiecie | 6,7 | liny napinają się i zwisają zgodnie z siłą
- material-tkaniny | 7,8 | mat z miękką jasną krawędzią
- material-skory | 7,8 | skóra, pasy i sprzączki z przetarciem
- przeswit-tkaniny | 8 | słońce przechodzi przez materiał
- kolor-wyroznik | 3,8 | jeden kolor zarezerwowany dla gracza
- kurz-na-ubraniu | 8,9 | piasek osiada od dołu
- cien-kontaktowy | 8 | postać nie wisi w powietrzu
- siatka-z-pola-postaci | 7 | cała postać z kodu
- szkielet-kosci | 7 | kilkanaście kości i gładkie wagi
- rece-odwrotna-kinematyka | 6,7 | dłonie trzymają punkt mimo ruchu ciała
- nogi-odwrotna-kinematyka | 6,7 | stopy przyklejone do podłoża
- spojrzenie | 9 | głowa wyprzedza skręt i patrzy na cel
- postac-ze-skanu | 7 | darmowy skan w roli postaci | odrzucone: posąg zgina się w siad bez rozdarć (2,2 cm), ale nogi ma zrośnięte w jedną spódnicę i brakuje mu ręki, więc nie usiądzie okrakiem ani nie pójdzie
- poziomy-szczegolu-postaci | 10 | mniej wierzchołków z daleka bez zmiany sylwetki
- tlum-z-kopii | 7 | wiele postaci jednym rysowaniem
- krawedz-swiatla | 8 | jasny obrys odcina postać od tła | odrzucone: stały jasny brzeg zostawia 43% zlanego obrysu (bez niego 49%) i robi z tkaniny glinę, a odpychanie barwy tła od sylwetki daje brzydkie plamy; trzy plamy jasności wystarczają od 37 px
> czytaj: github wolffe/three.js-skills (character-kit, character-model); hh-hang/three-player-controller; media.gdcvault.com …/gdc2017/Presentations/Copenhaver_Jacob_ItsAllIn.pdf; https://www.gamedeveloper.com/design/adding-weight-to-your-game-design-part-2-anticipation; https://www.gamedeveloper.com/programming/deep-dive-physics-based-animation-in-gibbon-beyond-the-trees

## stworzenie | Stworzenie: czerw | 08 | 6
- luski-plytki | 7 | osobne płytki zamiast wytłoczonej tekstury
- segmenty | 7 | rytm pierścieni, który pokazuje zgięcie
- kolce-i-grzebien | 7 | linia grzbietu czytelna pod słońce
- paszcza | 7 | otwarcie, warstwy zębów i głębia
- wnetrze-paszczy | 7 | mokre, ciemne, z jednym światłem
- polysk-rogu | 8 | róg lśni inaczej niż kamień
- przeswit-krawedzi | 8 | cienkie końce łusek świecą pod słońce
- starzenie-i-blizny | 7,8 | ubytki, blade płytki, naloty
- ruch-falowy | 3,6 | cielsko płynie po krzywej bez łamania
- opoznienie-segmentow | 6,9 | tył robi to samo co przód, tylko później
- falowanie-lusek | 9 | łuski unoszą się falą przy wysiłku
- wynurzenie | 7,9 | piasek pęka, unosi się, dopiero potem widać grzbiet
- nurkowanie | 7,9 | ziemia zamyka się za ogonem
- fala-przed-czolem | 7,8 | nabrzmiewająca fala piasku
- pyl-wzdluz-ciala | 8 | kurz tylko tam, gdzie ciało trze
- oddech | 7,9 | boki pracują także w bezruchu
- pasazerowie-grzbietu | 7 | kamienie, proporce i ślady ludzi dają skalę
- skala-przez-porownanie | 3,8 | wielkość widać tylko obok znanej rzeczy
- ciezar | 6,9 | duże ciało rusza późno i hamuje długo
- reakcja-na-uderzenie | 9 | cios idzie falą przez całe ciało
- ryk-widoczny | 9 | ryk porusza powietrze, piasek i kamerę
- sylwetka-z-daleka | 3,7 | stworzenie rozpoznawalne jako cień
- siatka-instancje | 7,10 | tysiące łusek w kilku rysowaniach
- cien-wlasny | 8 | ciało rzuca cień na siebie
- slad-w-terenie | 6,8 | za stworzeniem zostaje koryto
- zachowanie-zwierzecia | 6,9 | powód każdego ruchu, a nie pętla
> czytaj: github silvestroz/tides-of-fortune docs/CREATURES.md (tylko pomysły); https://media.gdcvault.com/gdc10/slides/Nilsson_Andreas_PhysicsMeetsAnimation.pdf; https://media.gdcvault.com/gdc2019/presentations/Sheahan_Doug_ConcreteJungleGym.pdf; 80.lv testing-cricket-like-creature-animation; gamedeveloper serie Shadow of the Colossus 1–3, 5, 6

## animacja | Animacja | 08 | 7
- wyprzedzenie | 7,9 | mały ruch w przeciwną stronę przed dużym
- nachodzenie | 7,9 | części ciała kończą ruch w różnym czasie
- luki-ruchu | 7 | ruch po łuku zamiast po prostej
- sprezyna-tlumiona | 6,7 | jedna funkcja na większość żywych ruchów
- krzywe-ruchu | 6,9 | która krzywa do czego
- czas-od-masy | 3,7 | im większe, tym wolniejsze
- pozy-kluczowe | 7 | kilka czytelnych póz i szybkie przejścia
- zgniot-i-rozciagniecie | 9 | odkształcenie, które czuć, a nie widać
- mieszanie-stanow | 6,7 | przejścia bez szarpnięcia
- bezczynnosc | 7,9 | postać żyje, kiedy nic nie robi
- ruch-wtorny | 7,9 | wszystko, co luźne, reaguje z opóźnieniem
- ladowanie | 9 | ugięcie, kurz i powrót w stałej kolejności
- upadek | 7,9 | porażka wygląda dobrze i trwa krótko
- tkanina-na-krzywej | 7 | tani szal z łańcucha punktów
- petla-bez-szwu | 7 | początek i koniec pętli są nie do znalezienia
- ruch-w-shaderze | 7,10 | ruch wierzchołków liczony przez kartę
- ruch-z-tekstury | 7,10 | nagrana symulacja odczytywana z obrazka
- rytm-zatrzymania | 9 | ruch zatrzymuje się w dwóch krokach
- ruch-z-poslizgiem | 6 | stopy nie ślizgają się po ziemi
- przesada-do-odleglosci | 7,9 | z daleka ruch musi być większy
> czytaj: https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games; https://www.gamedeveloper.com/game-platforms/12-principles-for-game-animation; https://www.gamedeveloper.com/design/5-tips-to-make-your-game-animations-better; media.gdcvault.com …/Anguelov_Bobby_AnimationDrivenLocomotion.pdf; …/822154Lindquist_Jonathan_The%20Inner%20Workings.pdf

## menu | Menu i ekrany | 14 | 8
- tytul-w-kadrze | 7,8 | napis zajmuje miejsce zaplanowane w kompozycji
- znak-gry | 3,7 | własny krój i znak czytelny w miniaturze
- start-jednym-dotknieciem | 5,7 | od otwarcia do ruchu jedno dotknięcie
- wejscie-bez-ciecia | 7,9 | menu przechodzi w grę jednym ruchem kamery
- pierwsza-klatka | 7,10 | coś ładnego widać, zanim wczyta się reszta
- ladowanie-szczere | 7,10 | postęp, który nie kłamie
- pauza | 7 | zatrzymanie, które nie karze
- powrot-z-odliczaniem | 7,9 | trzy sekundy na przygotowanie
- ekran-wyniku | 7,9 | jedna liczba, jeden rekord, jeden przycisk
- jeszcze-raz-natychmiast | 6,9 | od porażki do gry poniżej sekundy
- ustawienia-minimum | 7 | tylko te opcje, których ktoś szuka
- stan-opcji-widoczny | 7,9 | zawsze widać, co jest włączone
- wybor-jakosci | 7,10 | poziomy grafiki zrozumiałe bez technicznych nazw
- kroj-i-hierarchia | 3,7 | trzy wielkości pisma i nic więcej
- ruch-w-menu | 8,9 | menu żyje, ale nie odciąga od przycisku
- przejscia-ekranow | 9 | ekrany wynikają z siebie
- tworcy-i-licencje | 7,11 | autorzy cudzych zasobów podpisani w grze
- gest-wstecz | 10 | systemowe „wstecz” działa jak w aplikacji
- powrot-z-tla | 10 | gra wraca dokładnie tam, gdzie była
- jezyk-i-teksty | 7,10 | krótkie teksty w jednym miejscu, gotowe do tłumaczenia
> czytaj: https://www.gamedeveloper.com/design/first-five-minutes-how-tutorials-make-or-break-your-social-game; https://www.pocketgamer.biz/first-impressions-count-creating-the-ultimate-first-time-user-experience/; github op7418/guizang-game-skill (tylko pomysły)

## interfejs | Interfejs w czasie gry | 14 | 9
- bez-ramek | 3,7 | dane leżą w świecie, a nie w pudełkach
- strefa-kciuka | 3,5 | ważne rzeczy tam, gdzie palec i gdzie nie zasłania
- pole-dotyku | 5,10 | minimalna wielkość i odstęp
- bezpieczne-krawedzie | 5,10 | wycięcia, zaokrąglenia i pasek systemu
- czytelnosc-na-jasnym | 8,10 | tekst widoczny na piasku i na niebie
- pasek-napiecia | 6,7 | jeden zasób czytany kątem oka
- dystans-zagrozenia | 6,7 | jak blisko jest burza, bez liczby
- predkosc-bez-licznika | 8,9 | prędkość widać w świecie
- punkty-ktore-rosna | 7,9 | liczba reaguje, zanim skończy się dodawać
- seria-i-mnoznik | 6,9 | seria widoczna, a jej utrata odczuwalna
- poza-kadrem | 6,7 | znacznik tego, czego nie widać
- ostrzezenie-o-przeszkodzie | 6,9 | sygnał z czasem na reakcję
- jedno-znaczenie-koloru | 3,8 | kolor nigdy nie znaczy dwóch rzeczy
- ikony-z-sylwetki | 7 | znak zrozumiały bez podpisu
- cyfry-stalej-szerokosci | 7,10 | licznik nie drży
- pojawianie-i-znikanie | 7,9 | interfejs widać tylko wtedy, gdy jest potrzebny
- odswiezanie-oszczedne | 10 | DOM zmieniany tylko przy zmianie wartości
- znaki-w-swiecie | 6,8 | wskazówki namalowane na ziemi i skałach
- uklad-poziomy | 5,10 | ten sam ekran w poziomie
- teksty-krotkie | 7,9 | trzy słowa zamiast zdania
- wibracja | 9 | krótkie impulsy tam, gdzie telefon pozwala
- odroznianie-barw | 3,10 | gra działa bez rozróżniania czerwieni i zieleni
- wielkosc-pisma | 10 | powiększony tekst nie psuje układu
- mniej-ruchu | 7,10 | ustawienie systemowe ogranicza wstrząsy i błyski
- ukryj-interfejs | 9,11 | czysty kadr do zdjęcia
> czytaj: github silvestroz/tides-of-fortune docs/UI_ZONES.md (tylko pomysły); https://media.gdcvault.com/gdc2025/Slides/BOUTIN_Remi_Prince+of+Persia.pdf; learn.microsoft.com wytyczne dostępności (streszczenia)

## samouczek | Pierwsze minuty | 09, 14 | 10
- pierwsze-trzydziesci-sekund | 7,9 | efekt, sprawczość i cel w pół minuty
- uczenie-ukladem | 5,6 | przeszkoda sama pokazuje, co zrobić
- podpowiedz-w-chwili | 6,9 | wskazówka wtedy, gdy jest potrzebna, i tylko raz
- gasnace-podpowiedzi | 9 | podpowiedzi znikają wraz z postępem
- bezpieczna-porazka | 5,6 | pierwszy błąd nic nie kosztuje
- przypomnienie | 6,9 | dawno nieużywany ruch wraca w łatwym miejscu
- jedna-rzecz-naraz | 5,6 | nowy ruch bez dodatkowych zagrożeń
- cel-na-horyzoncie | 3,5 | od pierwszej chwili widać, dokąd się jedzie
- bez-slow | 7,9 | nauka zrozumiała w każdym języku
- pomiar-nauki | 9,10 | gdzie i dlaczego nowa osoba przegrywa

## teren | Teren i wydmy | 04 | 11
- wydma-profil | 3,5 | łagodny stok od wiatru, stromy po drugiej stronie
- wydma-sierpowa | 5 | barchan z rogami w kierunku wiatru
- wydmy-podluzne | 5 | długie grzbiety wyznaczające kierunek
- trzy-skale-wydm | 5,8 | wielkie, średnie i małe formy naraz
- wielkie-wydmy | 5,8 | fale ziemi na horyzoncie
- korytarz-trasy | 5 | teren ustępuje drodze, ale tego nie widać
- siatka-wachlarz | 3,10 | gęsta siatka tylko tam, gdzie patrzy kamera
- szwy-bez-dziur | 10 | łączenie poziomów szczegółu
- normalne-z-wysokosci | 5,8 | światło z mapy wysokości bez schodków
- cien-terenu | 8 | dalekie cienie wydm liczone wcześniej
- zaglebienia | 8 | niecki ciemniejsze od nieba
- kanion | 5,7 | ściany, które prowadzą i zwężają
- plaskowyz-i-ostance | 5,7 | pionowe akcenty między wydmami
- erozja | 7 | woda i wiatr rzeźbią siatkę wysokości
- szum-bez-kratki | 3,10 | wydmy i skały nie zdradzają ukrytej siatki szumu
- kraj-swiata | 5,8 | koniec mapy nie wygląda jak koniec
- dalekie-gory | 5,8 | tanie warstwy na horyzoncie
> czytaj: advances.realtimerendering.com Terrain Tessellation 2021; github aparis69/desertscapes-simulation, keaukraine/webgl-dunes, red-reddington/web-demos (versant)

## efekty | Efekty | 06 | 12
- siedem-cech | 7,9 | lista tego, co ma gotowy efekt
- fazy-uderzenia | 7,9 | zapowiedź, błysk, ciało, rozproszenie
- bryzg-piasku | 7 | piasek leci jak ciężka ciecz, nie jak dym
- pyl-uderzenia | 7 | kurz rozchodzi się i zostaje
- odlamki | 7 | kawałki z ciężarem i odbiciem
- iskry-i-okruchy | 7 | drobne, szybkie, krótkie
- dym-z-tekstury-ruchu | 7,8 | dym, który się kłębi, z kilku klatek
- czastki-miekkie | 7,10 | brak ostrych przecięć z ziemią
- czastki-oswietlone | 8 | dym ma jasną i ciemną stronę
- smugi-predkosci | 8,9 | pęd widać na brzegach kadru
- fala-uderzeniowa | 7,9 | pierścień, który odkształca obraz
- wodospad-piasku | 7,8 | piasek spada z krawędzi i z dłoni posągu
- rozpad-budowli | 7,9 | pęknięcie, zawahanie, zawalenie, kurz
- slad-za-ruchem | 7 | wstęga za ostrzem, szalem i pociskiem
- drzenie-powietrza | 8 | gorące powietrze nad ziemią
- ogien | 7 | płomień z kilku płaszczyzn
- wir-piaskowy | 7 | słup, który wciąga
- pylki-w-swietle | 8 | drobiny widoczne tylko pod słońce
- znajdzka-blyszczy | 6,7 | cel zbierania widoczny z daleka
- zebranie | 7,9 | nagroda leci do licznika
- przejscie-portal | 7 | wejście w inną przestrzeń
- pyl-przy-stopach | 7,8 | jasny pył z głębią oddziela ciemny dół postaci od ziemi
- odciski-na-powierzchni | 7,8 | ślady, pęknięcia i plamy na terenie
- czas-zycia | 7,10 | krótkie efekty czyta się lepiej
- kolor-w-czasie | 7,8 | barwa stygnie wraz z energią
- kolejnosc-przezroczystych | 10 | brak przeskoków przy nakładaniu
- budzet-przykrycia | 10 | ile warstw dymu wytrzyma telefon
- dym-w-malym-buforze | 10 | duży dym liczony w małej rozdzielczości
- czastki-na-karcie | 7,10 | tysiące ziaren bez procesora
- hierarchia-efektow | 9 | najważniejszy efekt jest najjaśniejszy
- powtarzalnosc-z-ziarna | 7,10 | ten sam efekt da się odtworzyć
> czytaj: github mrrengi/rng-vfx, kanaworksai-hue/effekseer-vfx-skill; tympanus.net vortex, GPGPU particles, dissolve; simonschreibt.de; 80.lv lightning/fire breakdowns

## swiatlo | Światło i cień | 02 | 13
- jedno-slonce | 3,8 | jeden kierunek rządzi całym kadrem
- niebo-jako-swiatlo | 3,8 | cienie mają kolor nieba
- odbicie-od-ziemi | 8 | spody obiektów podświetla piasek
- pod-slonce | 3,8 | najmocniejszy kierunek dla sylwetek i pyłu
- cienie-kaskadowe | 3,10 | ostre blisko, wystarczające daleko
- cien-coraz-miekszy | 8 | cień rozmywa się z odległością od obiektu
- cien-przy-ziemi | 8 | ciemna linia styku
- zaglebienia-w-obiekcie | 7,8 | okluzja zapisana w wierzchołkach lub teksturze
- zaglebienia-w-ekranie | 8,10 | okluzja z bufora głębi w małej rozdzielczości
- snopy-swiatla | 8 | promienie między kolumnami i w pyle
- swiecaca-mgla | 8 | mgła jaśnieje w stronę słońca
- ekspozycja | 3,8 | jasność ustawiona na najważniejszą rzecz
- pora-dnia | 3,8 | każdy akt ma własne słońce
- przejscie-pory | 8,9 | zmiana światła bez skoku
- polysk-materialu | 3,7 | szorstkość niesie więcej niż kolor
- przeswit-materialu | 7,8 | tkanina, liść i róg przepuszczają światło
- rzeczy-swiecace | 7,8 | świecenie, które naprawdę oświetla otoczenie
- swiatlo-lokalne | 8,10 | lampa bez kosztu cieni
- swiatlo-prowadzi | 5,8 | najjaśniejsze miejsce pokazuje drogę
- swiatlo-z-harmonicznych | 7,8 | niebo zapisane w kilku liczbach
- wypiek-swiatla | 7,10 | nieruchome światło policzone wcześniej
- noc-czytelna | 8 | noc niebieska i jasna tam, gdzie trzeba
- cien-chmur | 8 | wędrujące plamy ożywiają równinę
- blysk-pioruna | 8,9 | jedna klatka innego światła
- cienie-bez-drzenia | 10 | cień nie pływa przy ruchu kamery
> czytaj: advances.realtimerendering.com (Uncharted 2 2010, Destiny 2013, WWII materials 2018, Callisto 2023, Hemispheres 2024); simonschreibt.de assassins-creed-3-bouncing-light, dead-space-3; github norio/three-gtvbao, vibegameengine/gtao-kit

## obraz | Obraz końcowy | 02, 12 | 14
- krzywa-tonalna | 3,8 | zakres świateł zmieszczony na ekranie bez kredy
- barwy-aktu | 3,8 | każdy akt ma swoją paletę i jedno odstępstwo
- poswiata | 8 | świeci tylko to, co naprawdę jasne
- kontrast-lokalny | 8 | szczegół w jasnym i w ciemnym naraz
- winieta | 9 | delikatne przyciemnienie brzegów
- ziarno-filmowe | 9,10 | ziarno, które maskuje pasy
- pasy-na-niebie | 10 | rozsianie, które usuwa schodki barw
- ostrzenie | 9,10 | ostrość bez obwódek
- skalowanie-w-gore | 10 | obraz liczony mniejszy i powiększony z głową
- wygladzanie-krawedzi | 8,10 | schodki na sylwetkach
- glebia-ostrosci | 8,9 | rozmycie tylko w scenach
- rozmycie-ruchu | 9 | pęd bez utraty czytelności
- cztery-liczby-kadru | 8,10 | rozpiętość, światła, cienie, kolor
- dopasowanie-do-wzorca | 3,8 | różnice do zdjęcia wzorcowego w liczbach
- czern-i-biel | 8,9 | kotwice, bez których obraz jest szary
- nasycenie-z-umiarem | 8,9 | mocny kolor w małym polu
- ocena-w-ciemno | 8,9 | wybór bez wiedzy, która wersja jest nowa
- miniatura | 8,11 | kadr działa w wielkości znaczka
- flara-i-brud | 9 | odbicia obiektywu tylko pod słońce
- bufor-jasnosci | 3,10 | format o szerokim zakresie na telefonie
> czytaj: advances.realtimerendering.com HRAA 2014, idTech6 2016, HDRP 2018, SOUSA 2025; simonschreibt.de colorbanding

## niebo | Niebo | 03 | 15
- gradient-rozpraszania | 3,8 | niebo z fizyki, nie z dwóch kolorów
- tarcza-slonca | 8 | słońce jako rzecz, a nie biała plama
- luna-wokol-slonca | 8 | rozjaśnienie, które spaja niebo i mgłę
- chmury-z-pieca | 3,7 | chmury policzone na komputerze, w telefonie odczytane
- klebiaste | 7 | wieże z ostrym brzegiem w słońcu
- pierzaste | 7 | wysokie smugi, które pokazują wiatr
- barwa-chmur | 8 | jedna mapa, wiele pór dnia
- ruch-nieba | 8,9 | chmury płyną i nie widać pętli
- gwiazdy | 7,8 | gwiazdy o różnych barwach, które nie mrugają jak lampki
- rozbity-ksiezyc | 7 | jeden znak na niebie, którego nie ma nigdzie indziej
- zmierzch | 8 | pas cienia ziemi i ciepły horyzont
- panorama-bez-szwu | 7,10 | obraz nieba dookoła bez linii
- powietrze-z-odlegloscia | 3,8 | daleko jaśniej i chłodniej
- mgla-na-wysokosci | 8 | mgła leży w dolinach
- niebo-pylowe | 8 | brudne powietrze przed burzą
- niebo-w-pionie | 5,8 | w pionowym kadrze niebo to pół obrazu
- ptaki-i-ruch-w-oddali | 8,9 | małe życie, które daje skalę
- niebo-jako-emocja | 3,4 | niebo zmienia się razem z historią

## burza | Burza | 03 | 16
- sciana-z-pieca | 3,7 | ściana pyłu o tysiącach kłębów z jednego obrazka
- ruch-sciany | 8,9 | nieruchoma mapa, która sprawia wrażenie wrzenia
- blyskawica-ksztalt | 7 | piorun z równania, a nie z łamanej
- blyskawica-swiatlo | 8,9 | chmura i ziemia rozświetlają się razem
- front-pylu | 7,8 | niska fala pyłu biegnie przed ścianą
- drobiny-w-powietrzu | 8 | ziarna lecące po ekranie z głębią
- czytelnosc-w-burzy | 6,9 | w środku burzy widać przeszkody
- ramiona-kleszcze | 4,8 | burza zachodzi z boków
- zblizanie-sie | 6,8 | rośnie, ciemnieje i cichnie świat
- wejscie-w-burze | 8,9 | zmiana światła, dźwięku i kamery naraz
- wyjscie-z-burzy | 8,9 | ulga po ciasnocie
- wiatr-boczny | 6 | siła, którą widać, zanim zadziała
- skala-burzy | 3,8 | ściana wyższa niż wszystko, co było
- detal-z-bliska | 8,10 | mapa nie rozmywa się pod nosem

## kompozycja | Kompozycja kadru | 07 | 17
- jeden-bohater | 3,8 | w kadrze jest jedna najważniejsza rzecz
- trzy-plany | 3,8 | blisko, średnio, daleko
- skala-z-czlowieka | 3,8 | wielkość potrzebuje miarki
- linie-prowadzace | 5,8 | wszystko wskazuje w jedno miejsce
- rama-w-kadrze | 5,8 | łuk albo ściana zamyka obraz
- pusta-przestrzen | 3,8 | cisza wokół bohatera
- punkt-widokowy | 5,8 | miejsce, w którym trasa oddaje scenę
- sylwetka-na-jasnym | 3,8 | ciemne na jasnym albo odwrotnie
- cel-na-horyzoncie | 4,5 | widoczny cel ciągnie do przodu
- rytm-kadrow | 4,8 | szeroko, ciasno, szeroko
- kontrast-temperatury | 3,8 | ciepłe światło, chłodny cień
- pionowy-kadr | 3,5 | co się mieści w siedemnastu stopniach
- powtorzenie-i-zlamanie | 7,8 | rząd kolumn i jedna przewrócona
- mapa-spojrzenia | 9,10 | gdzie pada wzrok w pierwszej sekundzie
- tablica-wzorcow | 1,3 | zdjęcia, z których bierze się decyzje, a nie nastrój

## kamera | Kamera | 10 | 18
- podazanie-ze-sprezyna | 2,6 | kamera spóźnia się i dogania bez kołysania
- wyprzedzanie-zakretu | 6,9 | patrzy tam, gdzie za chwilę będzie droga
- pole-widzenia-od-predkosci | 6,9 | szybciej znaczy szerzej, z umiarem
- wysokosc-i-odchyl | 3,6 | ile ziemi, ile nieba
- kadr-pionowy | 5,10 | osobne ustawienia na telefon w pionie
- przechyl | 9 | horyzont pochyla się w skręcie
- wstrzas-z-urazu | 9 | wstrząs z kwadratu siły i szumu, nie z losu
- kopniecie | 9 | jedno pchnięcie w kierunku ciosu
- ladowanie-czytelne | 6,9 | cień i kąt pokazują miejsce lądowania
- bez-przenikania | 6,10 | kamera nie wchodzi w ziemię ani w ścianę
- powolny-czas | 9 | krótkie zwolnienie w szczycie
- spojrzenie-na-cud | 8,9 | kamera odsłania widok bez odbierania sterowania
- kamera-startu | 7,9 | od menu do pleców postaci jednym ruchem
- kamera-porazki | 7,9 | widać przyczynę
- kamera-finalu | 7,9 | oddalenie, które pokazuje całą drogę
- priorytety-kamery | 6,10 | jedna rzecz naraz steruje kamerą
- drzenie-predkosci | 9 | delikatne drgania przy dużej prędkości
- komfort | 3,10 | nic nie wywołuje mdłości
- niezaleznosc-od-klatek | 6,10 | ten sam ruch przy 60 i 120
- tryb-zdjecia | 9,11 | zatrzymanie i swobodny kadr
> czytaj: https://media.gdcvault.com/gdc2016/Presentations/Eiserloh_Squirrel_JuicingYourCameras.pdf; gamedeveloper programming/the-foundation-of-a-third-person-camera; design/camera-evolution-in-third-person-games

## sterowanie | Sterowanie | 10, 14 | 19
- jeden-palec | 2,5 | cała gra jednym palcem
- przytrzymanie-i-puszczenie | 2,6 | siła z czasu nacisku
- odpowiedz-natychmiast | 2,9 | widoczna reakcja w pierwszej klatce
- bufor-wejscia | 6,9 | naciśnięcie chwilę za wcześnie też działa
- czas-kojota | 6,9 | naciśnięcie chwilę za późno też działa
- krzywa-odpowiedzi | 6,9 | mały ruch precyzyjny, duży szybki
- martwa-strefa | 6,10 | drżenie palca nie steruje
- klawiatura-i-pad | 6,10 | ta sama gra bez dotyku
- zmiana-przypisan | 7,10 | własne klawisze
- gesty-systemowe | 5,10 | przesunięcie od krawędzi nie wyrzuca z gry
- wiele-palcow | 10 | drugi palec niczego nie psuje
- pomoc-w-sterowaniu | 6,7 | łagodne naprowadzanie, które można wyłączyć
- zapis-i-odtworzenie | 2,10 | ten sam przejazd odtworzony co do klatki
- opoznienie-zmierzone | 10 | ile milisekund od palca do obrazu

## czucie | Czucie | 10 | 20
- zatrzymanie-klatki | 9 | kilka klatek bezruchu przy uderzeniu
- warstwy-reakcji | 9 | obraz, dźwięk, kamera i liczba w jednej chwili
- przesada-wazona | 9 | najmocniej reaguje najważniejsze
- waga | 6,9 | ciężkie rzeczy zaczynają i kończą wolno
- nagroda-za-ryzyko | 6,9 | o włos od przeszkody i gra to zauważa
- narastanie-serii | 9 | seria brzmi i wygląda coraz mocniej
- pierwsza-reakcja | 2,9 | coś dzieje się w sto milisekund
- cisza-po | 9 | po szczycie chwila spokoju
- suma-efektow | 9,10 | za dużo naraz osłabia wszystko
- lista-soczystosci | 9 | każde zdarzenie sprawdzone tą samą listą
> czytaj: github m4bwav/game-juice; gamedeveloper design/game-feel-the-secret-ingredient, design/squeezing-more-juice

## fizyka | Fizyka i zniszczenia | 17 | 21
- staly-krok | 2,6 | symulacja niezależna od liczby klatek
- wygladzanie-stanu | 6,10 | płynny obraz między krokami
- skok-zaprojektowany | 2,6 | parabola z wysokości i czasu, nie z grawitacji
- opadanie-szybsze | 6,9 | w dół szybciej niż w górę
- ruch-po-krzywej | 2,6 | ciało przyklejone do toru z poślizgiem
- przyczepnosc-i-poslizg | 6 | utrata przyczepności jest zapowiedziana
- zderzenie-hojne | 6,9 | przeszkoda mniejsza, znajdźka większa niż na oko
- zderzenia-szybkich | 6,10 | nic nie przelatuje przez ścianę
- lina-z-punktow | 3,6 | lina z ograniczeń odległości
- tkanina-z-punktow | 3,7 | szal i proporzec z siatki punktów
- wiatr-jako-sila | 6,7 | wiatr z porywami, które widać
- rozpad-z-podporami | 6,7 | budowla wali się tam, gdzie straciła podparcie
- kawalki-z-ciezarem | 7 | odłamki toczą się i zasypiają
- cialo-bezwladne | 7 | upadek postaci bez głupich póz
- powtarzalnosc | 2,10 | ten sam wejściowy ruch daje ten sam wynik
- ped-i-hamowanie | 2,6 | rozpędzanie, które da się wyczuć
- piasek-jak-ciecz | 7 | tani model płynięcia piasku
- strojenie-na-zywo | 2,6 | suwaki do liczb w trakcie gry
> czytaj: https://media.gdcvault.com/gdc10/slides/Nilsson_Andreas_PhysicsMeetsAnimation.pdf; advances.realtimerendering.com; tympanus.net fluid simulations; github sahilk-027/the-erdtree

## przeciwnicy | Przeciwnicy i reżyser | 17 | 22
- rezyser-napiecia | 4,6 | napięcie narasta, trwa i opada
- goniacy-z-guma | 6,9 | pościg zawsze blisko, ale uczciwy
- zapowiedz-ataku | 6,9 | każdy atak widać wcześniej
- okna-ataku | 6 | chwila, w której można odpowiedzieć
- drzewo-zachowan | 6 | kolejność decyzji czytelna w kodzie
- wybor-przez-ocene | 6 | działanie o najwyższym wyniku
- zmysly | 6 | przeciwnik wie tylko to, co mógł zobaczyć
- stado | 6,7 | wiele stworzeń z trzech reguł
- zywy-ekosystem | 6,7 | stworzenia mają własne sprawy
- pozorna-madrosc | 6,9 | widoczny powód jest ważniejszy niż algorytm
- losowosc-pod-kontrola | 6 | przypadek bez serii pechowych
- trudnosc-na-biezaco | 6,9 | dopasowanie, którego nikt nie zauważa
- blad-jak-czlowiek | 6,10 | bot, który spóźnia się i myli
- fale-przeszkod | 6 | gęstość z planu, nie z losu
> czytaj: https://www.gamedeveloper.com/design/crafting-the-complex-chaotic-ecosystem-of-i-rain-world-i-; https://www.gamedeveloper.com/design/structure-or-ai-director-; https://www.gamedeveloper.com/design/the-discomfort-zone-the-hidden-potential-of-valve-s-ai-director; streszczenie L4D AI; tides-of-fortune rundy 2 i 4 (tylko pomysły)

## poziom | Poziom i tempo | 09 | 23
- karta-taktow | 4 | poziom rozpisany na jedną stronę
- krzywa-napiecia | 4,6 | szczyty i doliny narysowane przed budową
- miary-swiata | 2,3 | długość skoku i szerokość toru ustalone na początku
- szare-klocki | 2,5 | układ bez grafiki, za to z kolorami znaczeń
- lekcja-proba-mistrzostwo | 4,6 | każdy ruch wraca trudniejszy
- jedna-rzecz-na-odcinek | 4,5 | odcinek da się opisać jednym zdaniem
- widocznosc-z-wyprzedzeniem | 5,6 | ile sekund wcześniej widać przeszkodę
- rytm-przeszkod | 5,6 | odstępy w taktach, nie w metrach
- odpoczynek | 4,5 | spokojne odcinki mają czas
- zapowiedz-i-nagroda | 4,5 | najpierw widać, potem się dociera
- kulminacja | 4,6 | szczyt łączy wszystko, czego uczyła trasa
- droga-boczna | 5,6 | ryzykowna ścieżka z lepszą nagrodą
- sekret | 7 | nagroda za ciekawość
- punkt-powrotu | 5,6 | ile traci się po błędzie
- szerokosc-i-ciasnota | 5 | zmiana szerokości zmienia emocje
- orientacja | 5,9 | nikt nie pyta, dokąd jechać
- przejscie-aktow | 4,8 | granica aktu jest wydarzeniem
- odmiana-przez-zamiane | 6,7 | ten sam układ w innym świetle
- generowanie-z-ziarna | 5,6 | losowy układ, który zawsze da się przejechać
- sprawdzenie-przejezdnosci | 6,10 | program jedzie trasą przed człowiekiem
- mapa-ciepla | 9,10 | gdzie giną gracze
- dlugosc | 4,9 | ile trwa poziom i dlaczego
- przejscia-warstwami | 4,5 | cała trasa w pierwszej wersji, potem druga
- gestosc-szczegolu | 7,8 | szczegół tam, gdzie kamera zwalnia
> czytaj: gamedeveloper the-level-design-of-super-mario-odyssey; rozdział 21 (Burgess); github bytecauldron/awesome-level-design; github StarKnightt/golden-line

## zasady | Zasady, trudność, motywacja | 18 | 24
- petla-podstawowa | 1,2 | co robi się co kilka sekund
- petla-w-trzech-skalach | 1,4 | sekundy, minuty, dni
- jeden-czasownik | 1,2 | gra opisana jednym czasownikiem
- ryzyko-i-nagroda | 2,6 | lepszy wynik zawsze coś kosztuje
- zasob-do-zarzadzania | 2,6 | jeden pasek, który tworzy decyzje
- punktacja-uczciwa | 6,9 | punkty mierzą to, co jest trudne
- mnoznik-serii | 6 | powód, żeby nie odpuszczać
- przegrana-zrozumiala | 6,9 | wiadomo, czyja to wina
- trudnosc-do-wyboru | 4,7 | poziomy, które nie obrażają
- opcje-pomocy | 7,10 | pomoc w częściach, a nie jeden łatwy tryb
- cel-krotki-i-dlugi | 4,6 | zawsze jest coś na teraz i coś na później
- duch-przejazdu | 7,12 | wyścig z własnym najlepszym czasem
- wyzwanie-dnia | 7,12 | powód, żeby wrócić jutro
- medale | 7 | trzy progi zamiast listy osiągnięć
- odblokowania | 4,7 | nowe rzeczy zmieniają zabawę, nie tylko liczby
- balans-botami | 6,10 | strojenie na tysiącu przejazdów
- wynik-do-pokazania | 7,11 | coś, co chce się wysłać
- odkrywanie | 4,7 | wiedza jako nagroda
- uczciwy-los | 6 | przypadek nigdy nie decyduje o porażce
- petla-powrotu | 9,12 | co mówi gra przy drugim uruchomieniu
> czytaj: github takaoumehara/intuitive-game-design-skill (MIT); gamedeveloper check-out celeste assist options; rozdziały 09 i 04 (Portal, Left 4 Dead 2)

## fabula | Fabuła i świat | 19 | 25
- jedno-zdanie | 1 | o czym jest ta gra dla kogoś, kto w nią nie gra
- fantazja-gracza | 1 | kim się staję
- wlasny-swiat | 1,3 | inspiracja bez kopiowania cudzego świata
- swiat-bez-tekstu | 4,7 | historia w układzie przedmiotów
- trzy-pytania-budowli | 3,7 | kto to zbudował, jak wchodził, kto to utrzymuje
- luk-emocji | 4 | co się czuje w każdym akcie
- przeciwnik-bez-twarzy | 1,4 | żywioł jako antagonista
- nazwy | 1,7 | nazwy, które brzmią jak z jednego języka
- tekst-otwarcia | 7 | dwa zdania, nie akapit
- final-ze-znaczeniem | 4,7 | zakończenie odpowiada na pytanie z początku
- tajemnica | 4,7 | jedna rzecz bez odpowiedzi
- symbol | 3,7 | znak powtarzany od menu do finału
- kanon | 3,4 | jedna strona zasad świata
- opowiadanie-ruchem | 6,7 | historia dzieje się, gdy się gra
> czytaj: media.gdcvault.com …/Glenn%20Winters_JourneyNarrativeReview; …/Blythe+Watson+-+Monument+Valley.pdf

## sceny | Sceny filmowe i zwiastun | 20 | 26
- otwarcie | 7,9 | pierwsze ujęcie ustawia skalę i pytanie
- najazd-na-cud | 8,9 | odsłonięcie w trzech krokach
- ciecie-na-takt | 9,11 | montaż w rytmie muzyki
- przejscie-do-gry | 7,9 | nikt nie wie, kiedy zaczyna się sterowanie
- pominiecie | 7,10 | scenę da się przerwać zawsze
- final | 7,9 | oddech, obraz, wynik
- lista-ujec | 7,11 | każde ujęcie ma jeden powód
- zwiastun-pierwsze-sekundy | 11 | najlepszy obraz w pierwszych trzech sekundach
- zwiastun-budowa | 11 | co i w jakiej kolejności
- nagranie-z-gry | 11 | czysty film z silnika klatka po klatce
- zrzuty-do-pokazania | 11 | pięć kadrów, każdy o czymś innym
- karta-udostepniania | 11 | obrazek widoczny po wklejeniu linku
- krotka-petla | 11 | kilka sekund bez dźwięku, które zatrzymują kciuk
- wersja-pionowa | 11 | zwiastun na telefon
> czytaj: https://www.gamedeveloper.com/business/salvage-your-game-trailer; https://media.gdcvault.com/gdc2024/Slides/GDC+slide+presentations/MARIE_Adrien_AllGameTrailers.pdf; 80.lv game-dev-unchained-making-game-trailers; tympanus.net Cerebrium

## wydajnosc | Wydajność | 11 | 27
- pomiar-klatki | 3,10 | czas klatki, któremu można wierzyć
- budzet-na-uklad | 3,10 | ile milisekund ma każda część
- jakosc-automatyczna | 6,10 | gra sama dobiera poziom i nie skacze
- rozdzielczosc-zmienna | 10 | mniej pikseli wtedy, gdy trzeba
- mniej-rysowan | 7,10 | łączenie i instancje
- zaslanianie | 7,10 | nie rysuje się tego, czego nie widać
- przykrycie-pikseli | 8,10 | ile razy maluje się ten sam piksel
- tekstury-lekkie | 7,10 | format, rozmiar, kanały
- pamiec-na-telefonie | 7,10 | limit, po którym karta się przeładowuje
- kompilacja-bez-zaciecia | 7,10 | shadery przygotowane przed użyciem
- bez-odsmiecania | 6,10 | pętla gry nie tworzy obiektów
- szybkie-wczytanie | 7,10 | dziesięć sekund to za długo
- rozmiar-pliku | 7,10 | co waży najwięcej w jednym pliku
- przegrzanie | 10 | wydajność po dziesięciu minutach
- karta-w-tle | 10 | pauza i oszczędzanie
- utrata-kontekstu | 10 | gra podnosi się po utracie karty graficznej
- pulapki-iphone | 10 | znane różnice Safari
- kafelkowy-procesor | 3,10 | jak rysuje telefon
- dokladnosc-liczb | 10 | mediump i drżenie daleko od środka
- wyprzedzanie-glebi | 10 | kolejność rysowania od przodu
- piec-zamiast-liczyc | 3,7 | wszystko, co stałe, policzone wcześniej
- polowa-klatek | 10 | drogie rzeczy co drugą klatkę
> czytaj: simonschreibt.de renderhell; web.dev (streszczenia); github snapdragongamestudios/snapdragon-gsr

## testy | Testy i jakość | 01, 21 | 28
- bot-przechodzi-gre | 6,10 | program gra w każdą wersję
- zrzut-wzorcowy | 8,10 | różnica obrazu między wersjami
- oglad-wlasnymi-oczami | 5,8 | zrzuty w ustalonych miejscach po każdej zmianie
- test-sterowania | 6,10 | dotyk, klawisze i utrata okna
- dwadziescia-startow | 10 | wycieki po wielu uruchomieniach
- rozne-ekrany | 5,10 | mały telefon, tablet, poziom, duży tekst
- lista-odbioru | 9,10 | co musi działać przed oddaniem
- playtest-bez-podpowiedzi | 2,9 | patrzeć, milczeć, notować
- pytania-po-probie | 2,9 | pytania, które nie podsuwają odpowiedzi
- zgloszenie-bledu | 9,10 | opis, z którego da się odtworzyć
- numer-wersji | 10,11 | wiadomo, o której wersji mowa
- liczby-z-przejazdow | 9,12 | anonimowe dane o tym, gdzie jest trudno

## produkcja | Produkcja: od pomysłu do wydania | 21 | 29
- filary | 1 | trzy zdania, które rozstrzygają spory
- lista-ryzyk | 1,2 | najpierw to, co może zabić projekt
- pytanie-do-prototypu | 2 | jeden prototyp odpowiada na jedno pytanie
- prototyp-do-kosza | 2 | kod prototypu nie wchodzi do gry
- kryterium-zabawy | 2,3 | po czym poznać, że to działa
- wycinek-gotowy-do-sprzedazy | 3 | dwa poziomy jak z gotowej gry
- drzwi-dalej-albo-stop | 2,3,4 | decyzja o przerwaniu bez wstydu
- makro-na-piec-stron | 4 | cała gra na papierze
- karta-makro | 4 | jedna strona: co gdzie występuje
- lista-zasobow | 4 | wszystko, co trzeba zrobić, policzone
- szacowanie-z-wycinka | 4 | czas z tego, co już zmierzono
- cztery-dzwignie | 4,9 | jakość, czas, zakres, koszt
- ciecie-zakresu | 4,9 | co wyrzucić, żeby reszta była dobra
- przebiegi-w-odstepach | 4,5 | cała gra o jeden stopień wyżej
- czego-teraz-nie-robic | 5,6,7 | lista zakazów na każdy etap
- zastepcy | 5,6 | tymczasowe rzeczy, które nikogo nie blokują
- oddac-ze-wstydem | 7 | wszystko jest, choć brzydkie
- lista-szlifu | 9 | efekt podzielony przez koszt
- rowny-poziom | 9 | jedno doskonałe miejsce psuje resztę
- zamkniecie-zmian | 10 | od kiedy tylko naprawiamy
- strona-gry | 11 | opis, obrazki i pierwsze zdanie
- premiera-lista | 11 | kolejność ostatniego dnia
- pierwsze-poprawki | 12 | co naprawiać najpierw
- wnioski-po-projekcie | 12 | co zmienić w sposobie pracy
- dziennik-decyzji | 1,4,9 | co i dlaczego wybrano
> czytaj: rozdział 21; github donchitos/claude-code-game-studios (MIT); ndragun92/gamedev-craft; GDM April 2013, November 2010

## agent | Praca z agentem | 01 | 30
- krotka-petla | 2,6 | zmiana, obraz, wniosek w minutę
- oczy-agenta | 5,8 | zrzuty, które agent sam ogląda
- liczby-zamiast-wrazen | 8,10 | pomiar przed zdaniem „lepiej”
- jeden-element-naraz | 3,7 | osobna strona na jeden element
- przyklad-przed-opisem | 1,3 | wzorzec działa lepiej niż przymiotnik
- ocena-w-ciemno-przez-agenta | 8,9 | porównanie bez wiedzy, co nowe
- stan-na-dysku | 4,10 | praca przeżywa utratę kontekstu
- zapis-co-krok | 5,10 | małe commity i powrót
- cudzy-kod-bezpiecznie | 3,7 | licencja, przegląd, brak uruchamiania w ciemno
- szukanie-zrodel | 1,3 | gdzie leżą dobre materiały
- sprawdzanie-faktow | 1,3 | streszczenie to nie źródło
- dlugie-zadania | 7,10 | praca w tle, czas i przerwanie
- brief-od-klienta | 1,4 | z luźnych słów do listy odbioru
- raport-szczery | 9,11 | co nie działa i czego nie sprawdzono
> czytaj: github majidmanzarpour/threejs-game-skills; michaelheina/threejs-cinematic-skill-for-agents; leonxlnx/claude-of-duty; gamedev-skills/awesome-gamedev-agent-skills
