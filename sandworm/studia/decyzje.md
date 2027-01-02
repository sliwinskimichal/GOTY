# „Przed burzą”: decyzje ze studiów

Wspólna wiedza leży w `/wiedza`. Tu jest tylko to, co dotyczy tej gry. Stan: studia trwają, w kodzie gry nic jeszcze nie zmienione.

## Co jest dziś złe (ocena bez litości, zrzuty w gęstości telefonu)

1. Cały obraz w jednej sepii. Światło, cień, mgła i ściany mają ten sam odcień.
2. Wieże wyglądają jak brudne kartony: brak reliefu średniej wielkości i brak sylwetki.
3. Burza przypomina popcorn w niskiej rozdzielczości (tło ma ok. 224 px szerokości).
4. Niebo jest puste.
5. Odłamki wyglądają jak brązowe konfetti.
6. W pionie grzbiet czerwia zasłania ok. połowy ekranu.
7. Na ekranie tytułowym szal zasłania jeźdźca.
8. Bazalt czyta się jak kostki domina.
9. Na jakości „średnia” telefon 412×915 dostaje tylko 534×1184 pikseli: obraz jest miękki.

## Co musi zostać bez zmian

- Fizyka (`sim.js`) i układ rzeczy, w które można uderzyć. Boty muszą dać te same wyniki co w `a0e114b`: mistrz 55 215, bez ostrogi 55 920, bez pompowania 28 862, nowicjusz 29 246, spóźniony 28 929, ostrożny 7 888 (1 śmierć w burzy), bez nurkowania i skoków 9 685 (13 śmierci, tak ma być).
- Nic nie zmienia się w pasie |u| < szerokość toru + 40 m.
- Cały plik gry do ok. 6–8 MB.
- Dźwięk zostaje, jaki jest.

## Kierunek

- **Rzeźby ze skanów muzealnych** zamiast postaci z pola odległości: Atena jako strażniczka z własną koroną słoneczną i mieczem, siedząca Penelopa przy Wrotach, DeChalon (szkielet unoszący serce) w akcie IV, głowa Platona zasypana do połowy, Column03 na kolumny. Pole odległości zostaje do architektury, skał, czaszki i wraku.
- **Niebo z pieca:** panoramy i ściana burzy policzone wcześniej w najwyższej jakości, rozłożone na składowe i składane z bieżącym światłem.
- **Koniec sepii:** ciepło tylko w światłach, chłodne cienie, szaroniebieska mgła z dala od słońca, osobny zestaw barw dla każdego aktu.
- **Piasek** bez ziarna ze zdjęcia: gładka powierzchnia, zmarszczki, ostre dalekie cienie, ciepłe odbicie w cieniach, pióropusze z grani.
- **Czerw:** jedna funkcja wysokości na skórę, ciemne płyty na jaśniejszym ciele, dwie bruzdy w piasku prowadzące wzrok.
- **Ostrość:** skalowanie z wyostrzaniem i jakość, która umie też rosnąć.
- Czego nie robić: rozbijania figur żywych religii, aktów, nazw i znaków z „Diuny”.

## Mapa (metry wzdłuż toru `s`, w bok `u`)

| Akt | Co stanie |
|---|---|
| I | Dłoń s 520 u −135; głowa s 900 u +170, przechylona ok. 18°; wrak s 1500 u −120; dwoje rozbitych strażników s 1700 u ±110 |
| II | Świątynie s 2960 u +210, s 3700 u −230, s 5000 u +420; minarety s 2700 u −150, s 3350 u +190, s 4650 u −220; aleja 14 strażników s 4120–4500 zamiast wież; kolos s 5250, który pęka z krótkim spowolnieniem; powalony olbrzym s 3480 u +95 |
| III | Naturalne łuki nad torem s 5900, 6600, 7560, 8500; nowe ostańce zamiast bliskich mes |
| IV | Czaszka czerwia s ok. 10 210, paszczą do gracza, tuż przed żebrami s 10 250–10 706 |
| V | Dwa kolosy u ±62–80, s ok. 13 960; świątynie, ptaki, słońce za Wrotami |

Nowa scenografia ma własne ziarno losowania i dochodzi po zbudowaniu poziomu, żeby nie przesunąć losowości toru.

## Budżet

- 16 jednostek tekstur jest zajętych. Mapa rzeźby wchodzi na jednostkę 11 (używana tylko w shaderach wierzchołków czerwia) i jest potem przywracana.
- Dziś 0,84–1,48 mln indeksów wierzchołków na klatkę (jakość średnia).

## Decyzje z rozdziałów 03, 04, 06, 07 i 16 (dopisane w trakcie studiów)

**Burza**

- Wygląd superkomórki: wieże u góry podświetlone pomarańczowo niskim słońcem, podstawa zimna, granatowoszara i gładka. Pierścienie kręcą się z własną prędkością i skosem.
- Szczeliny świecą według wzoru `pow(1−d/r,12)·(wysokość nad podstawą/grubość)·(1−clamp(gęstość·5))`. W środku burzy osobne światło otoczenia.
- Daleka burza i słupy dymu: wypieczona nieruchoma ściana, a po niej przesuwa się jasny dym widoczny tylko tam, gdzie podstawa jest jasna (Bad Company 2).
- Pioruny mają rytm: błysk w chmurze, losowa przerwa, mocniejszy błysk, na końcu błysk w chmurze razem z uderzeniem w ziemię. Jedna liczba steruje światłem chmury, kanałem i odblaskiem na piasku.

**Słońce i kadr**

- Kierunek słońca ustawiony osobno dla każdego aktu względem kierunku jazdy, żeby cienie padały w bok (Anno 1800). Słońce za kamerą daje obraz bez światła.
- Odsłona Wrót jak w otwarciu Shadow of the Colossus: ciemne ściany po bokach, szczelina jasności, krok i cały widok. Muzyka cichnie w tej chwili zamiast rosnąć.
- Cel (Wrota) pokazany trzy razy, za każdym razem bliżej.
- Ekran końcowy to odjazd kamery, aż czerw z jeźdźcem staje się kropką.

**Piasek**

- Wzór niesionego piasku płynie w stronę celu (Valve: 17 % mniej złych skrętów). Dwie warstwy przesunięte o pół fazy, każda odkształca najwyżej 1/3 tekstury.
- Trzy warstwy powietrza: smugi przy ziemi, toczące się kamyki, wielkie podmuchy w tle.
- Wydma nachodzi na skałę miękko, z poprawką na kąt patrzenia (Deus Ex). Piasek leży na wszystkim, co patrzy w górę.
- Fontanna piasku w chwili, gdy czerw przełamuje się przez grań.

**Czerw**

- Fala piasku przy ciele: jeden przekrój łamiącej się fali (w poprzek i w czasie) przeciągnięty wzdłuż frontu, pierwsza i ostatnia klatka płaska.
- Ciało to gładka bryła, a sylwetkę robią małe ruchome pierścienie i płyty (LEGO Batman). Paszcza świeci od środka, mocniej tam, gdzie patrzymy na wprost.
- Strumienie piasku jako wstęga wzdłuż krzywej, zwrócona do kamery (GTA V, Company of Heroes).
- W locie plama cienia pod ciałem, żeby było widać miejsce lądowania (Mario Odyssey, Infinity Nikki).
- Z własnej woli rusza się żwawo, a gdy uderza lub obrywa, wszystko zwalnia i drży na długość ciała.

**Rozpad ruin** w pięciu warstwach: brakująca bryła, poszarpany brzeg dziury, maska uszkodzeń na sąsiedniej ścianie, cząstki, toczący się gruz. Wstrząs z granicą odległości.

**Obraz**

- Miejscowe rozjaśnianie bez aureoli z uśrednionego światła pośredniego (Far Cry 5).
- Dym barwiony z tabeli: jasność w poziomie, wiek cząstki w pionie (Fallout 4).
- Światło rozproszone z pieca, a na żywo sam połysk. W pełni wypieczona scena w ruchu wygląda martwo.

**Skala**

- Każde miejsce przejść dwa razy: raz dla czerwia, raz dla jeźdźca. Schody, drzwi i ptaki mierzone człowiekiem.
**Kolejność prac: najpierw miejsca, potem silnik** (pomiar z Hushfall, 68 map)

- Przebiegi na całą scenę podniosły tam medianę ledwo widocznie, a jedna ręcznie ułożona mapa skoczyła z ostatniego miejsca do czołówki. Dlatego przed GTAO, tablicami barw i lokalną krzywą tonów powstaje po jednym **ręcznie ułożonym kadrze na każdy akt**: światło z niebem, jeden wielki punkt orientacyjny, ustawiony widok.
- Dla każdego aktu zapisać jednym zdaniem, czego jest to obraz, zanim powstanie bryła.
- Pierwsza sekunda po starcie: cel albo olbrzym na linii jazdy, nigdy pusty piasek w mgle.
- Każdy z tych kadrów przechodzi przez cztery liczby z rozdziału 12 i przez porównanie w ciemno z obecną wersją.

**Technika do wzięcia**

- Cień wydm dalej niż 430 m: osiem kroków `groundH` w stronę słońca liczone w wierzchołku.
- Skały i kolumny poza kaskadą: cień jako dokładna elipsa ułożona na piasku. Kto ma cień z mapy, ten nie dostaje drugiego.
- Bryzgi piasku z wysokością nad ziemią zapisaną w cząstce, bez czytania głębi.
- Przejście między panoramami aktów z wagą zależną od chmur. Panoramy na próbę z CC0 z `dl.polyhaven.org`.
- Czerw potrzebuje naraz trzech śladów styku z piaskiem: ciemnego pasa, cienia pod sobą i czegoś wyrzucanego na boki.

## Ryzyka znalezione w obecnym kodzie (do naprawy przy budowie)

- `RIDER_VS` czyta `uB[14]`, a `SCARF_VS` czyta `uN[48]` obliczonym numerem. Na Galaxy S24 z układem Xclipse taki odczyt potrafił zwracać śmieci (zmierzone przez autorów strony Emotion, nie przeze mnie). Przenieść obie tablice do jednej małej tekstury `RGBA32F` czytanej przez `texelFetch`.
- W teście dodać dwadzieścia powrotów do menu i startów z liczeniem tekstur, buforów i programów. Wyciek kończy się przeładowaniem karty na telefonie.
- Safari przy zadyszce pokazuje stary obraz bez zmiany rytmu. `adapt()` mierzy tylko odstępy klatek, więc na iPhonie może nie zauważyć przeciążenia. Dołożyć pomiar przez `fenceSync`.
- Sprawdzone i w porządku: losowanie w shaderach nie używa `sin`, a precyzja `highp` dla `int` jest ustawiona w nagłówku.

## Dźwięk (po 48 próbach, rozdział 13)

- Obecna gra to ściana dźwięku: zakres 0,6–1,8 LU, cel 8–16. Łuk głośności: otwarcie −20 dB, szczyty po jednym na akt, największa cisza tuż przed Wrotami.
- Muzyka milknie na ok. 30% trasy: otwarcie, przed aleją, grzbiet wydmy, kanion, oko burzy, po wszystkim.
- Bayati od D zamiast hidżazu. Motyw: stopnie 0, −1, 4, 5, 4, rytm 0,5 + 1,5 + 1 + 1 + 2.
- Ryk nie przy każdym skoku. Głos czerwia zawsze z powodu, co najmniej 2,2 s przerwy, jedenaście kategorii.
- Cisza 0,34 s przed wynurzeniem, przed upadkiem kolosa i przed zamknięciem Wrót. Nigdzie więcej.
- Falowanie ciała czerwia dociągane do bębna o najwyżej 7%.
- Wiatr jest prędkościomierzem: jasność idzie za prędkością, podmuchy słabsze od niej.
- Grzmot z pozornej odległości 300–900 m, spóźniony, bliski trzaska.
- Wszystko poniżej 150 Hz przez wielokrotności, bo telefon tego nie zagra.
- Do sprawdzenia z człowiekiem: brzmienie ryku, chóru i finału.

## Jeździec (po 25 próbach, rozdział 08)

- Jasny lniany kaptur i peleryna, ciemna indygowa szata, karminowy szal `[.72,.028,.045]` z jasnym brzegiem `[.62,.55,.42]`. Dla osób nierozróżniających czerwieni i zieleni ultramaryna `[.045,.030,.55]`. Karminu nie ma nikt i nic poza graczem.
- 107–110 pikseli CSS wysokości w każdym ustawieniu telefonu. W poziomie kamera bliżej, w ostateczności skala postaci do 1,7.
- Skręt zapowiada cały tułów. Gogle świecą tylko w zbliżeniach.
- Dłonie, liny i nogi liczone z sił, szal i szata jako rzadkie klatki tkaniny, cień kontaktowy z pięciu kapsuł.
- Kurz rośnie z drogą: buty i przód nóg jaśnieją, granatowy dół zostaje ciemny.
- Daleki plan i mapa cienia: wersja 551 wierzchołków zamiast 8251. Tłum, jeśli będzie, dwoma rysowaniami.
- Obrys zlewa się z grzbietem w 33–49%. Bez świecącej kreski: spróbować jasnego pyłu przy stopach w dziale efektów.

## Wielkie zawalenia

- Kolos i wieża rozpadają się z nagrania policzonego wcześniej silnikiem Jolt: ok. 22 KB na scenę, jedno rysowanie, tekstura 2 × 60 liczb.
- Nagranie trzeba upiec na prawdziwym kształcie terenu pod posągiem, bo inaczej kawałki wiszą albo toną.
- Kurz i wstrząs kamery w chwilach uderzeń z nagrania, a nie z zegara.
- Dwa ujęcia: „obalenie” i „rozsypanie”.

## Głowa czerwia

- Głowa dostaje kaptur z hakiem i rogiem oraz cztery mniejsze szczęki (`stworzenie-paszcza`). Pięć równych płatów z gry odpada: wyglądają jak rozchylony kwiat, a skorupa ma cztery razy mniej szczegółu niż tułów.
- Do sprawdzenia przy przebudowie: `PETAL` w `sh_worm.js` liczy `pow(1.-ed, …)` dla `ed` większego od 1 przy brzegu płata (próbki normalnej idą o 0,03 poza krawędź). Potęga z ujemnej podstawy jest w GLSL nieokreślona i na części telefonów może dać czarne brzegi.
- Pancerz dostaje barwę ciemnego rogu, a nie brązu (`stworzenie-polysk-rogu`). Jasny brąz z ciemnymi rowkami wygląda z bliska jak drewniany gont, a do tego ginie na tle piasku. Rysunek przyrostów zostaje tylko w odblasku.
- Pod słońce cienkie brzegi łusek świecą bursztynowo (`stworzenie-przeswit-krawedzi`). To najtańszy sposób na najładniejszy kadr: jedno wyrażenie w shaderze.
- Czerw ma historię (`stworzenie-starzenie-i-blizny`): dziury po hakach dawnych jeźdźców na karku, rysy po skałach na bokach i jedno cięcie po walce tuż przed kamerą. Segmenty linieją w różnym czasie, więc mają różny odcień.

## Ruch i otoczenie czerwia (po 26 próbach i złożeniu)

**Fakty o dzisiejszej grze.** Grzbiet wypełnia dolną połowę ekranu, a 76% ciała leży za kamerą. Ciało łamie się po skoku o 11,6° na metr. W spoczynku oś unosi się o 24 cm nad piasek. Czerw nigdy naprawdę nie schodzi pod piasek. Na horyzoncie nie ma żadnych czerwi. Pył zakrywa 40% kadru i chowa pancerz.

**Ruch.** Ciało czyta tor głowy wygładzony na 10 m, faluje od 34. metra, jest sprężyste wzdłuż (tłumienie ≤ 0,05 s), a na starcie i po odrodzeniu dostaje rozbieg. Fale łusek mają trzy źródła: wysiłek (95 m/s), cios (26 m/s, 3,2 m zasięgu, tylko strona uderzona) i ryk (70 m/s). Oddech: 9 s w spoczynku, 3,4 s w wysiłku. Przechył ma okres 3,2 s z szybkim początkiem. Wstrząs kamery 1,9 i 3,1 Hz zamiast 12 Hz.

**Piasek.** Przed czołem fala z dwoma ramionami, za głową bruzda z rytmem segmentów (co 7,4 m) i przerwą na czas skoku, przy wynurzeniu kopuła i pęknięcia 0,75 s wcześniej, przy nurkowaniu lej, do którego piasek zsuwa się 1,8 s. Boki ciała są zakurzone. Przed rykiem głowa się unosi, bo fala zasłania pół paszczy.

**Grzbiet jako miejsce.** Dwadzieścia ręcznie ułożonych rzeczy: klamry od ziemi do jeźdźca, sępy, oszczep z proporcem, tobołek, kamienie. Bez czerwieni, bo ta należy do szala.

**Tytuł.** Wydma, na której stoi postać, jest grzbietem czerwia.

**Horyzont.** Daleko widać inne czerwie: łuk z prześwitem, głowa w górze, 1,5–2,8 km. Dla nich mgła `mglaDla(odległość)`, bo zwykła 0,0042/m gasi je już z 290 m. Mgła ma więc inną gęstość w każdym akcie i osobny limit dla sylwetek.

**Rysowanie.** Łuski to kopie na krzywej ciała: stały bufor 8 liczb na łuskę, tekstura 256×3 na klatkę, trzy poziomy siatki, rysowane tylko 34 m przed kamerą. Osobna mapa cieni 1024×384 wzdłuż ciała. Dla niej potrzebna jest wolna jednostka tekstur, a dziś wszystkie 16 jest zajętych: zwolnić miejsce przez połączenie mapy modeli z krzywą albo atlas.

**Uwaga na testy.** Własna wola zwierzęcia zmienia tor, więc przejazdy botów. Włączyć ją osobno i sprawdzić, czy nadal wygrywają te same boty.

## Ruch (po próbach animacji)

**Grawitacja.** Szybka (20 m/s²) zostaje tylko dla czerwia, którym steruje gracz. Gruz (dziś 22), bryzgi piasku (20) i zrzucony jeździec (21) dostają 9,81. Nie zasłania to więcej kadru, bo kamera mija wieżę po pół sekundzie.

**Za szybkie widowiska.** Dzwon: okres 4,9 s zamiast 2,03. Dziki czerw: łuk 42 m trwa 5,85 s zamiast 2,73, czyli około 31 m/s wzdłuż ziemi. Trzeba go uruchomić co najmniej 5,1 s przed graczem, a nie 3,1.

**Gładzenie.** `damp` w kamerze i w tym, co za czymś jedzie, zamienia się na sprężynę z celem jadącym w trakcie klatki. Przejścia interfejsu: `odpowiada`, znikanie w 60–70% czasu wejścia.

**Jeździec.** Szykuje się do lądowań i uderzeń (przysiad 17 cm, 0,2 s wcześniej), a przy skoku, nurkowaniu i ostrodze ugina się o 12 cm już w trakcie ruchu. Z tyłu widać tylko przysiad, ręce i przechył w bok, więc pochylenia do przodu nie warto robić. Stany przechodzą gasnącą różnicą, a nie przenikaniem. Biodra, tułów i głowa jadą łańcuchem sprężyn, a napięcie lin decyduje, jak bardzo się rozjeżdżają. Do pasa dochodzą trzy luźne rzeczy różnej długości.

**Kamera z tytułu do jazdy** idzie po łuku wokół jeźdźca, nie bliżej niż 7 m. Po prostej przejechałaby 3,3 m od niego.
**Pozy jeźdźca.** Pięć: jazda, skręt w lewo, skręt w prawo, nurkowanie (zwarta kostka), skok (rozpostarty, jedna ręka w górze jak na rodeo). Skręt przewidziany o 0,12 s, poza trwa najmniej 0,3 s. Czas przejścia z drogi ciała, a nie stały. W trzymanej pozie wolna ręka i tułów zawsze lekko się ruszają.

**Lądowanie** rozchodzi się w czasie: ciało, kamera, pierścień, pył. Jeździec reaguje także na czyste lądowanie, dziś stoi wtedy nieruchomo. Gdy ląduje w nurkowaniu, siłę pokazują tułów, piach i kamera, bo biodra są już na dole.

**Zatrzymanie świata przy rozbiciu** (dziś go nie ma): 65 ms i 240 ms rozpędu, siła według rzeczy: kolumna, kieł i płyta 0,3, żebro 0,35, mur 0,5, łuk 0,55, wieża 0,6, kolos 1. W serii słabiej, poniżej 0,3 nic.

**Upadek.** Najwyżej 2 s od uderzenia do sterowania. Przez pierwsze pół sekundy kadr trzyma przyczynę i jeźdźca razem. Lot 1,15 s ze zwykłą grawitacją, piach z lądowania zasłania przestawienie, dotknięcie po 0,4 s przyspiesza. Zamiast panelu jednozdaniowa podpowiedź nad nową próbą, muzyka gra dalej. Panel zostaje tylko po burzy.

**Tytuł.** Oddech co najmniej 4 piksele, gest co 38–64 s, pierwsze dotknięcie przerywa gest od razu.

**Zgniatanie** z zachowaniem objętości: głowa czerwia najwyżej 6%, licznik na ekranie 12%, kamień 0.

**Tkaniny.** Pełna symulacja tylko dla szala na zbliżeniu i w grze przy jeźdźcu. Proporce, pasażerowie i dalecy jeźdźcy: wstążka z fal. Duży sztandar we Wrotach: nagranie 12 KB. Trawy, lampiony i drobne ozdoby kołysze karta graficzna.

**Małe i dalekie postacie** dostają pozy przesadzone, tym mocniej, im są mniejsze (do 1,9 raza przy 27 pikselach).

## Menu i ekrany (po 20 próbach)

**Kolejność w pliku.** Na początku mały obraz jeźdźca i napis „Przed burzą” jako ścieżka, potem reszta. Kroje pisma na końcu pliku, a nie w stylu przed treścią.

**Tytuł.** Napis w miejscu policzonym z kadru, nie w rogu. Linia z rekordem na ciemniejszym tle, bo dziś ma kontrast 3,4. Grę zaczyna cały ekran, a małe przyciski mają 14 px zapasu.

**Start.** Bez cięcia i bez czarnego ekranu, ster po 1,2 s zamiast 2,6. Pasek ładowania korzysta z czasów poprzedniego uruchomienia.

**Pauza.** Scena zostaje widoczna. „Jedź dalej” na dole, na całą szerokość, „Zakończ” daleko od niego. Powrót: gra stoi, aż palec wróci na ster, najwyżej 3 s, potem rozpędza się przez 0,55 s.

**Upadek.** Bez panelu. Gra co sekundę pamięta bezpieczną chwilę i wraca do ostatniej, około 2–3 s przed przeszkodą, a nie na początek aktu. Decyzja, ile to ma kosztować (punkty, bliższa burza), należy do etapu zasad.

**Wynik.** Jedna liczba, jedno zdanie, „Jeszcze raz”. Osiem wierszy tabeli pod „Szczegóły”.

**Ustawienia.** Wstrząsy i błyski (jedna opcja, wartość z systemu), ster, dźwięk, muzyka, wibracje. Czułości steru dziś nie ma, a gracze o nią proszą. Jakość obrazu schodzi z pierwszego miejsca, bo nikt o nią nie pytał. Po próbie: opcja jakości znika z ustawień. „Auto” i „Płynny” dają ten sam obraz, a ręczny wybór dziś wyłącza automat i w 42% przypadków kończy się zacinaniem.

**Wszystkie opcje** mają nazwane wartości i haczyk przy wybranej, bez samych gałek.

**Jedna linia.** Główny przycisk leży na każdym ekranie w tym samym miejscu, 24 px od dołu, 72 px wysokości, w poziomie po prawej. Drobne przyciski nad nim. Ekran wyniku z próby miał je pod spodem, więc trzeba je przenieść.

**Pismo.** Trzy wielkości: 72, 20 i 16. Krój ozdobny tylko w największej.

**Ruch na tytule.** Zostaje dzisiejszy. Dochodzą dwie niezgodne fale kołysania i jeden oddech przycisku po 6 s bez dotknięcia.

**„Wstecz”.** W czasie jazdy otwiera pauzę, w pauzie wraca na tytuł, na tytule wychodzi ze strony.

**Zapis przejazdu.** Co 5 s jazdy i przy każdym ukryciu karty. Po powrocie zatrzymana scena z „Jedź dalej”. Tak samo po utracie karty graficznej zamiast komunikatu o błędzie.

**Napisy.** Jedna tabela z odmianą przez liczby. „29 246 punktów”, ale „22 punkty”.

**Twórcy.** Ekran z tytułu: Arsenal SC i National Park z treścią licencji, potem wszystko, co dojdzie. Dziś w grze nie ma ich wcale.

## Interfejs jazdy (po 25 próbach i złożeniu)

Gotowa klasa do przeniesienia: `wiedza/proby/pary/interfejs/hud.mjs`. Gra woła `krok(m, dt)` raz na klatkę.

**Stałe wskaźniki.** Dwa grube paski bez ramek: burza i chwyt. W pionie w lewym górnym rogu, w poziomie w jednym rzędzie na środku góry. Pokazują się, zanim coś znaczą, i znikają. W pierwszym akcie są stale, żeby gracz je poznał.

**Prędkość** pokazuje ziemia, nie liczba: nieregularne łachy i kamyki, a regularne zmarszczki gasną przy dużej prędkości. **Trasa i akt** tylko jako karta aktu.

**Bursztyn** to łuk przy przycisku ostrogi. **Punkty** małe w rogu, a „+250” wyskakuje przy rozbitej rzeczy. **Seria** to pasek na środku góry, który pęka na pół, gdy przepada. Dziś koniec serii nie ma żadnego sygnału.

**Przyciski** w tym samym miejscu od prawego dolnego rogu w pionie i w poziomie. Lewy dół pusty, bo tam pojawia się ster. Ostroga dostaje płomień zamiast błyskawicy, bo błyskawica w tej grze zabija.

**Ostrzeżenie** stoi na samej przeszkodzie, w punkcie, w który jedzie czerw, i tylko wtedy, gdy obecny tor w nią trafia. Chwila zależy od manewru: bazalt 1 s, płyta 1,3 s, próg 2,8 s przed.

**Znaki wyryte na przeszkodach.** Na płytach podwójna strzałka w dół, na progach w górę, jasne na tablicy z ciemnego bazaltu, co około 34 m. Ten sam znak co na przycisku nurkowania. Na piasku tylko lewo i prawo.

**Barwy.** Cztery znaczenia: kremowa „wiedz”, bursztynowa „weź”, czerwona „uważaj”, niebieska „uciekaj”. Czerwień szala nigdy nie trafia do interfejsu. Krąg pioruna ma ciemny środek i nasycony niebieski brzeg. W kodzie jedna zmienna na barwę: dzisiejsze `#ffb84d` i `#ffc02e` z przepisów to dla oka to samo, zostaje `#ffc02e`.

**Komunikaty** najwyżej trzy słowa, pokazane tyle metrów wcześniej, ile trwa czytanie i manewr. Miejsca w poziomie trzeba przesunąć, na przykład kręgi piorunów około 8 630 m zamiast 8 840, bo karta aktu IV zaczyna się przy 8 800.

**Wibracja** to cztery słowa: trafienie, sukces, cios, koniec. **Błyski** najwyżej dwa na sekundę. „Mniej ruchu” z telefonu działa od razu, także w środku jazdy, a opcja „Wstrząsy i błyski” z menu ma nad nim pierwszeństwo.

**Tekst** rośnie razem z ustawieniem telefonu do 200%. Dochodzi własna opcja „Wielkość pisma” ×1, ×1,3, ×1,6.

**Zdjęcie.** Interfejs znika jednym ruchem, obraz zapisuje się w klatce, w której powstał.

## Pierwsze minuty (po 10 próbach i złożeniu)

Gotowe do przeniesienia: `wiedza/proby/pary/samouczek/nauczyciel.mjs` (lekcje) i `poczatek.mjs` (ułożenie pierwszych 2,4 km). Gra woła `krok(naciska, dt, teraz)` raz na klatkę i dostaje najwyżej jedną rzecz do pokazania oraz tempo czasu.

**Pierwsze 30 sekund.** Kolumna na osi trasy w s = 236 (pęka w szóstej sekundzie także u kogoś, kto nie dotyka ekranu), dwie z boku w 296 i 312, wieża w 505, długi mur w 700, piorun obok trasy w 930. Znika obecny odcinek od 500 do 1100. Napisy: ster w 70, taranowanie w 335.

**Trzy miejsca lekcji** na wyrównanym piasku: płyta w 1400, próg w 1805 i trzecie w 2150. Dwa pierwsze są dla wszystkich. Trzecie dostaje ten ruch, który jeszcze nie wyszedł samodzielnie, a kto oba umie, ma tam wieże. Dwie wieże i mur za progiem odsuwają się do 2262, 2290 i 2310, bo w ciszy 5 s przed lekcją i 2 s po niej nic innego się nie dzieje. Przeszkody z trzeciego miejsca trzeba narysować od razu i tylko odsłaniać, bo siatki powstają na początku.

**Bursztyn** przed płytą i progiem schodzi pod piasek w świecącej bruździe. Pierwsza bruzda leży na pustym piasku 260 m przed płytą, nic tam nie grozi. Zmienia to paliwo i punkty, więc boty trzeba policzyć od nowa.

**Pasek z lekcją** zamiast zdania: rysunek z boku, ruch w prawdziwym tempie, pod nim pasek „tu naciśnij, tu puść”. W pionie na środku pod serią, w poziomie przy lewej krawędzi. Na niskim telefonie zmniejsza się do 68%.

**Ratunek** działa jak dziś, ale rusza tuż przed granicą i tylko u kogoś, kto jeszcze się uczy. Słowa ratunku zdejmują pasek.

**Dziesięć stałych napisów** znika. Zostają słowa przy pierwszych dwóch spotkaniach i jedno przypomnienie po dłuższej przerwie. Znak na przeszkodzie zostaje na zawsze.

**Pierwszy błąd** w lekcji nie zabiera chwytu ani prędkości, najwyżej dwa razy na ruch.

**Cel na horyzoncie**: dwa rogi skalne i światło między nimi zamiast masywu Wrót, od pierwszej sekundy, rosną od 0,10 do 0,78 radiana.

**Zapis nauki**: na ekranie wyniku przycisk „Kopiuj zapis testu”. Jedna linijka bez imion, nic się nie wysyła.

**Do sprawdzenia na ludziach** (model tego nie rozstrzygnie): czy pasek jest zrozumiały bez słowa, czy rogi czyta się jako cel, czy bruzda wygląda na zaproszenie, a nie na przeszkodę.

## Teren (po 17 próbach i złożeniu w prawdziwej grze)

Gotowe do przeniesienia: `wiedza/proby/pary/teren/swiat.mjs` (wysokości, mapy, shadery) i `gra.mjs` (lista podmian w kodzie gry, każda sprawdzona). Fizyka i układ przeszkód bez zmian: siedem botów jedzie identycznie.

**Układ.** Trasa biegnie wolnym pasem między wydmami zakotwiczonymi stopą poza pasem jazdy. Dzisiejsza rampa w kształcie V znika. Po każdej stronie jeden rząd, który co ok. 1,5 km wznosi się do 380–400 m i pomiędzy opada do zera, na przemian z lewej i z prawej. Bliski łańcuch 90 m tylko jako opcja na mocne telefony. Między 12 900 a 13 800 m wydmy schodzą do zera, żeby odsłonić Wrota.

**Skale.** Średnie wydmy tylko na stokach łagodniejszych niż 24° i do 1,2–3 km od oka, małe do 200–500 m. Jeden wiatr. Kształt z kafelka fazy 2 MB, światło liczone wzorem w każdym pikselu.

**Skały.** Dziewięć dalekich w policzonych miejscach, żadnej w burzy i żadnej w świetle celu. W akcie III zostaje 29 dzisiejszych bliskich skał w nowym kształcie. Po ustawieniu ruin, dłoni i głowy miejsca trzeba policzyć od nowa. Masyw przy Wrotach z prawa rzek.

**Budynki na stokach.** Fundament sięga najniższego miejsca pod podstawą. Dotyczy wież, łuków i przyszłych posągów.

**Światło.** Cień wydm z mapy kąta horyzontu (1,6 MB, dwa kierunki słońca), światło nieba w dolinach z mapy 100 KB. Przy słońcu 13–10° cienie wydm kładą się na drogę na przemian, to jest rytm aktu IV. Wyżej droga jest cała jasna, niżej prawie cała ciemna.

**Horyzont.** Osiem dalekich szczytów w shaderze nieba, w barwie nieba za nimi, za dwoma rogami skalnymi. Nad celem przerwa. W burzy stopy rogów giną w pyle.

**Siatka.** Wachlarz z kolumnami wzdłuż grani: 56 rzędów w pionie (ok. 49 tys. wierzchołków), 28 w poziomie (ok. 55 tys.), dla szerokiego kadru drugi wachlarz obrócony o 90°, jedno wywołanie rysowania. Skrzynka wysokości terenu rośnie z 78 do co najmniej 340 m.

**Koszt.** Tabele i mapy 0,5 s raz przy starcie i 3,7 MB. Bez karty graficznej sam teren kosztuje 1,6 raza więcej, a cała klatka 1,1 raza. Trzeba to zmierzyć na telefonie, zanim wejdzie do gry. Jeśli będzie za drogo, pierwsze do zamrożenia w teksturze są nachylenia średnich wydm.

**Do decyzji przy planie gry**
- Kanion wymaga prawdziwego zakrętu trasy: łuk musi odejść od prostej o co najmniej 1,3 odległości ściany. Dzisiejsze zwężenie (10 240–10 720) jest proste i może być tylko ciasnym przejściem.
- Jedna wielka wydma po wewnętrznej stronie zakrętu jako bohater kadru.
- Co nowe wydmy zasłonią z ruin, dłoni i głowy. Sprawdzić przed budową.
