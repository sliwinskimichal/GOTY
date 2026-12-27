# Praca z agentem: Claude Code, Codex i pokrewne

## Co naprawdę podnosi jakość

- **Jeden właściciel i kolejne przejścia wygrywają z rozdaniem pracy.** W Claude of Duty (55 tys. linii, zero plików graficznych) sześciu agentów naraz dało +0,46 punktu w ocenie krytyków, a jedno przejście jednej osoby +1,00 i spadek liczby wad z 66 do 26. Tonemapping, niebo i światło odbite to jeden układ i nie da się go rozdzielić. **[K]** (mshumer/Claude-of-Duty)
- **Pętla „Gauntlet”:** zrzut → krytyk ze świeżym okiem → jedna największa luka → poprawka → nowy zrzut. **[K]** (Leonxlnx/claude-of-duty)
- **Krytyk zwykle dobrze widzi wadę, ale źle zgaduje przyczynę.** W trzech rundach z rzędu przyczyna była inna niż w recenzji. „Broń bez tekstury” była w rzeczywistości zalana połyskiem. Najpierw zmierzyć piksele, potem poprawiać. **[K]**
- **Laboratorium zasobu.** Najpierw pojedynczy bohater (potwór, skała) sam, pod docelowym światłem gry, aż będzie skończony. Dopiero potem świat, na końcu pętla gry. **[K]** (amirmushichge/worm-rider)
- **Jedno źródło prawdy.** Relief potwora to jedna funkcja wysokości: wypieczona do mapy normalnych i użyta drugi raz do przemieszczenia siatki. Światło i kształt mówią wtedy to samo. **[K]** (worm-rider)
- **Ślepy test.** Zrzut z gry obok zdjęcia lub wzorca, bez podpisów, i pytanie „które jest gorsze i dlaczego”. **[K]** (directed-desert, Claude-of-Duty)
- **Sufit podejścia „wszystko z kodu”** opisany przez samego autora: powierzchnie wyglądają jak szum, a nie sfotografowana rzeczywistość, postacie jak manekiny, brak światła odbitego. Dlatego skany i zdjęcia tekstur biją kolejny szum w shaderze. **[K]**
- Klon Mario Galaxy zrobiony z Claude Code: 53 dni, ok. 95% kodu od agenta, plik `CLAUDE.md` na 164 linie, najtrudniejsze były kamera i cienie. **[S]**
- Vibe Jam 2026 (945 gier): wygrały gry z jednym jasnym pomysłem i spójnym stylem, a nie z największą liczbą funkcji. **[S]**
- **Kod nie wygra ze skanem w mikroskopijnym nieładzie. Wygrywa spójnym kierunkiem i gęstością detalu.** Każdy stwór dostaje jeden, dwa główne efekty materiału, a nie wszystkie naraz. „Nie dodać efektu to też decyzja”. Na każdą grupę jeden wzorcowy model, zatwierdzany pierwszy. **[K]** (insect-world, `polish-plan.md`)
- **Etapy modelu bez przeskakiwania:** bryła → budowa → kształt → materiał → światło → ruch → optymalizacja, po każdym zrzut obok wzorca. Zła cecha rozpoznawcza oznacza porażkę, nawet gdy ogólna ocena jest wysoka. Najwyżej 3 poprawki na etap. **[K]** (img2threejs)

## Pętla testowania, która działa

- Zmiana → uruchomienie → pauza → obserwacja → poprawka. OpenAI opisuje to w skillu `develop-web-game`: zrzuty z Playwrighta i funkcja `render_game_to_text`, która wypisuje stan gry słowami. **[S]**
- Zrzuty muszą być powtarzalne: świeża strona, stałe ziarno losowania, stały zegar. Bez tego porównanie obrazów nic nie znaczy. **[K]**
- Porównywać tę samą trasę z efektem i bez niego, przy tej samej kamerze i porze dnia: stop-klatka, powolny ruch kamery i najbardziej ruchliwa chwila, w wielkości, w jakiej ogląda to gracz. **[K]** (awesome-gamedev-agent-skills, game-visuals)
- **Zrzut w gęstości telefonu.** Obraz oceniany w 1:1 na dużym ekranie kłamie: na telefonie widać rozmycie z niskiej skali renderu, której na zrzucie z komputera nie ma. **[Z]**
- **Boty o różnych stylach gry** (mistrz, nowicjusz, spóźniony, ostrożny) przechodzą cały poziom bez grafiki w kilka sekund. Jeżeli po zmianie wyglądu wyniki nie drgnęły co do punktu, fizyka jest nietknięta. **[Z]**
- **„Efekt nic nie robi”?** Najpierw pomalować jego maskę na jaskrawy kolor. **[K]** (michaelheina)
- **Shader, który się nie skompilował, potrafi dać wiarygodny zrzut** (pusty albo stary obraz). Konsola musi być czytana przy każdym zrzucie. **[Z]**
- Średnia klatek kłamie: 94 kl./s w teście i 12–17 w grze, a przestoje 0,7–1,2 s od kompilacji shaderów w trakcie. Rozgrzać wszystkie programy przed startem i patrzeć na p95 oraz p99. **[K]**
- **Kolejność oglądania zepsutego shadera:** współrzędne → surowe pole → identyfikatory → normalne → liczba kroków → składowe światła, a dopiero na końcu pełny obraz. Tryby podglądu wbudować od razu w shader. **[K]** (gokayfem)
- **Kolejność przeglądu jakości:** sylwetka → wartości w szarości → materiał → światło → powietrze → ruch → koszt. Najpierw ma być czytelnie, potem szczegółowo. **[K]**
- **Zielone testy nie znaczą, że wygląda dobrze.** W projekcie z 63 owadami rzeźbionymi kodem przechodziło ponad 4000 testów, a przegląd wzrokiem znalazł 10 gatunków wyraźnie do siebie niepodobnych. Test pilnuje, żeby się nie zepsuło drugi raz. Wygląd ocenia się na obrazie. **[K]** (xr843/insect-world, `docs/model-audit-notes.md`)
- **Miniatury kłamią.** Każdy model na polu co najmniej 340 px i z czterech stron: góra, bok, przód, skos. Przy 300 px widać, czy część jest, ale nie widać, że ma złe proporcje. **[K]**
- **Dziury w siatce wykrywać różnicą sylwetek:** wszystkie materiały na świecącą biel, raz jednostronnie, raz dwustronnie, i odjąć obrazy. To, co zostało, to brakujące ściany. Porównanie zwykłych obrazów nic nie daje, bo topi je szum wygładzania i przezroczystości. **[K]**
- **Czyj to piksel?** Każdy obiekt w innym jednolitym kolorze bez światła. Jedno spojrzenie zamiast zgadywania. **[K]**
- **Skrypt diagnostyczny też kłamie.** Każda próba wypisuje: jakie wartości naprawdę wpisano, ile obiektów trafiono i ile pikseli się zmieniło. Zero zmienionych pikseli znaczy „próba nie zadziałała”, a nie „parametr nie ma wpływu”. **[K]**

## Mierniki kadru, które łapią brzydotę bez patrzenia

- Entropia kolorów poniżej 3 bitów albo kolor dominujący powyżej 60% kadru: scena jest pusta. **[K]** (majidmanzarpour)
- Gęstość krawędzi poniżej 0,04: widać gołe prymitywy. **[K]**
- Kontrast jasności poniżej 60 (w skali 0–255): za dużo mgły. **[K]**
- Percentyle jasności p1, p5, p50, p99 porównane z wzorcem. „Płaski” obraz miał p1 = 18 zamiast 7 i p99 = 190 zamiast 229. **[K]** (michaelheina)
- Automatyczna porażka w karcie ocen: „mgła, ciemność, bloom albo cząstki zastępują brakującą geometrię”. **[K]**

## Ograniczenia agenta i obejścia

| Ograniczenie | Obejście |
|---|---|
| Brak generatora obrazów i modeli 3D | Skany muzealne i tekstury CC0, rzeźbienie z pola odległości, wypieki map (dział 05) **[Z]** |
| Zamknięta sieć w kontenerze | GitHub jest dostępny, a wiele projektów trzyma w repozytorium kopie tekstur CC0 z Poly Haven **[Z]** |
| Nie widać ruchu, tylko stop-klatki | Paski klatek obok siebie (np. 8 klatek co 0,1 s), nagranie z Playwrighta, wykres pozycji i prędkości **[Z]** |
| Nie da się zmierzyć prawdziwego telefonu | Budżet z liczb producenta, automatyczna jakość mierząca czas GPU na urządzeniu gracza **[S]** |
| Nie słychać dźwięku | Analiza widma i poziomów pliku wyrenderowanego offline **[Z]** |
| Szum w shaderze wygląda jak szum | Piec: policzyć raz w najwyższej jakości, zapisać do tekstury, w grze tylko odczytać **[K]** |

## Kapelusze do przeglądu

Zamiast roju agentów: jeden autor i kilka kolejnych przeglądów, za każdym razem z jednym pytaniem. Lista ról pochodzi z Claude-Code-Game-Studios. **[K]**

1. Dyrektor artystyczny: czy z miniatury wiadomo, co to za gra i co jest ważne?
2. Technical artist: co kosztuje najwięcej i czy to widać?
3. Projektant poziomów: gdzie gracz patrzy, co wie, a czego jeszcze nie?
4. Animator: czy olbrzym ma ciężar?
5. Efekty: czy każde zdarzenie ma inną sylwetkę?
6. Operator kamery: czy kamerę widać wtedy, gdy nie powinno jej być widać?
7. Tester: co zepsuje nowicjusz w pierwszych 30 sekundach?

## Jedna wada na jeden obrót

Metoda z img2threejs (Apache-2.0) i insect-world (MIT), sprawdzona przez autorów na dziesiątkach modeli. **[K]**

1. Wyrenderować i nazwać **najgorszą** wadę jednym zdaniem. Sylwetka jest ważniejsza niż połysk.
2. Zmierzyć ją i przypisać do konkretnej części.
3. Poprawić tylko tę część, wyrenderować ponownie, zmierzyć.
4. Zostawić albo cofnąć. Cofnięcie to też wynik.
5. Po dwóch nieudanych obrotach przestać i zmienić podejście, a nie parametry.

Przebudowę kodu bez zmiany wyglądu przyjmuje się dopiero, gdy domyślny kadr wychodzi identyczny co do piksela.

## Siedem typowych porażek gier robionych z agentem

Z chińskiego poradnika guizang-game-skill (AGPL-3.0, same wnioski, bez kodu). Autor sprowadza je do jednego zdania: projekty nie padają dlatego, że nie da się napisać kodu, tylko dlatego, że nikt nie obejrzał obrazu, nie posłuchał i nie wcisnął klawiszy. **[K]**

- Bryły i dźwięki sklejone samodzielnie, choć istnieją gotowe zasoby na wolnej licencji.
- Kąty stawów zgadywane zamiast brane z ruchu.
- Efekt będący obrazkiem na prostokącie.
- Gracz i przeciwnik, którzy się nie dotykają: cios nie przesuwa, nie błyska, nie zatrzymuje.
- Poświata wypalona do bieli.
- Sterowanie zepsute nadmiarem zabezpieczeń.
- Pakowanie i wydanie odłożone na koniec.

W raporcie oddzielać trzy rzeczy: co zostało obejrzane lub usłyszane, co tylko nie zgłosiło błędu, czego nie da się tu sprawdzić.

## Przyrządy, które gra powinna mieć w sobie

`krok(n)` przesuwający symulację o n klatek, tryb automatyczny, tryb nieśmiertelności, ustawienie dowolnej chwili i kamery. Wnioski opierać na liczbach ze stanu gry, a zrzut traktować jako potwierdzenie. **[K]** (guizang, awesome-gamedev-agent-skills)

## Wyszukiwarka myli rozmówców

- Wyimek z artykułu o czterech twórcach przypisał zdanie „dałem 4K na wszystko” autorowi Frontlines. W pełnym tekście mówi to ktoś inny. Tak samo „wpis pracownika Robloxa” okazał się gościnnym poradnikiem eksperta z zewnątrz. **[Z]**
- Reguła: cytat z imieniem wolno zapisać dopiero po otwarciu strony. Do tego czasu nosi znacznik [S] i nie stoi przy nazwisku.
- Najlepsze źródło o czyjejś pracy to nie wywiad, tylko **jego własne posty na forum technicznym**: zgłoszenia błędów, prośby o funkcje, ogłoszenia o pracę. Tam widać daty, nazwy plików, stawki i prawdziwe kłopoty. Forum Discourse ma wyszukiwarkę `search.json?q=@nazwa` i czysty tekst pod `/raw/<numer tematu>`. Po kilku zapytaniach zwraca 429, więc między nimi odczekać 5–10 sekund.

## Co mówią ci, którzy naprawdę coś wydali (fora, 2025–2026) **[K]**

- **Trzy rundy krytyki na system, nie jedna na całość.** Tides of Fortune (otwarty świat piracki, jeden plik ok. 2 MB): każdy system przechodził trzy razy przez ocenę świeżych zrzutów względem spisanej „biblii stylu” i budżetu klatki; 22 testy naprawdę grają w grę.
- **Dziennik „lubię / nie lubię” w repozytorium.** Drift World: agent dopisuje do pliku każdą decyzję smaku, bo nowa rozmowa nie pamięta starej. Bez tego te same uwagi wracają co sesję.
- **Pytaj o wspólne moduły, zanim zapytasz o wygląd.** Ten sam autor odkrył, że kamera i fizyka były napisane osobno dla każdej mapy. Raz na kilka dni jedno pytanie: „co jest zrobione dwa razy?”.
- **Praca równoległa działa dopiero z zamkiem na wdrożenie.** Tour du Pain: sześć sesji naraz, blokada publikacji i sprawdzenia bez okna. Bez zamka sesje nadpisują sobie wynik.
- **Najpierw suwaki, potem prośby.** Zamiast dziesięciu próśb „trochę wolniej” agent buduje panel strojenia, a człowiek ustawia ręką i odsyła liczby.
- **Najpierw narzędzie, które daje wspólny język.** Do 3D: podpisane osie, rzuty prostokątne, etykiety, tekst z liczbami. Dopiero potem poprawki na oko.
- **Pytaj oko o wybór, nie o ocenę.** „Czy zakręt jest dobry?” zawsze daje „tak”. „Który z tych dwóch jest ostrzejszy i o ile?” daje odpowiedź.
- **Duży krok na raz bije dwadzieścia drobnych.** Drobne poprawki psują sąsiednie rzeczy, jeśli architektura ich nie przewidziała. Drobiazgi zbierać i robić razem.
- **27 flag na jeden błąd.** Tyle zostawił agent w projekcie wyrzuconym do kosza (jedna wystarczała). Gdy poprawka trzeci raz dokłada warunek, cofnij się i przepisz miejsce od zera.
- **Karta graficzna testera pokaże to, czego nie pokaże testowa.** Mara Vey była czarna na Radeonie (nieskończoności w kilku shaderach), AFK City miało paski na RTX 4090. Ratunek: zero dzieleń bez podłogi, a po utracie kontekstu start o jeden stopień jakości niżej.
- **Czego agent nie widzi:** układu interfejsu, dłoni trzymających przedmiot i tego, czy gra bawi. Te trzy rzeczy ogląda człowiek.
- **Dlaczego gry „z jednej prośby” nudzą po dwóch minutach:** ta sama mechanika, to samo tempo, brak własnego pomysłu. Technika jest już tania, więc widać tylko zamysł. Każ modelowi zaproponować dziesięć rzeczy i skreślaj, aż zostanie coś, czego nie znasz.

## Prototyp w obcym miejscu (007 First Light, 2026) **[K]**

Autor systemu dymu po nieudanych 2,5 miesiąca w dużym silniku napisał nową wersję w kilka wieczorów w zupełnie osobnym, pustym projekcie. Zobaczył tam wygląd i koszt, a dopiero potem przeniósł pomysł do gry. Dla pracy z agentem to zasada: ryzykowną technikę najpierw sprawdzić na pustej stronie z jednym obiektem i licznikiem czasu, a nie w działającej grze.

Druga lekcja z tego wykładu: technika, której nie da się wygodnie ustawiać, daje brzydkie wyniki niezależnie od jakości wzorów. Każdy efekt powinien mieć kilka pokręteł z nazwami i podgląd.

## Kiedy wykład z najwyższej półki nie jest dla Ciebie **[Z]**

- Z kilkunastu wykładów SIGGRAPH przeczytanych jednym ciągiem mniej więcej połowa rozwiązuje problem, którego mała gra nie ma: setki lamp, świat otwarty, strumieniowanie tekstur. Pytanie filtrujące przed czytaniem: **„czy mam ten problem?”**, a nie „czy to jest imponujące?”.
- Z takich wykładów i tak warto wyjąć trzy rzeczy: liczby (co ile kosztuje na jakim sprzęcie), nieudane próby i zdjęcia ekranów „przed i po”.

## Praca z agentem nad wyglądem: co działa u twórców stron 3D (2026) **[K]**

- „Prompt?” to złe pytanie. Prawdziwym poleceniem są setki małych poprawek, a najwięcej daje **panel z suwakami**, który agent dobudowuje do każdego efektu: człowiek ustawia okiem, a potem wartości przepisuje się do kodu. (Deguigne)
- Kilka wersji jednego przejścia pod osobnymi przyciskami i porównanie na miejscu zamiast opisywania rytmu słowami.
- Obrazy koncepcyjne z generatora służą do zobaczenia głowy autora, a nie jako gotowa grafika.
- Projekt stanął na dwa miesiące, bo główny element stał „w środku niczego”. Ruszył, gdy najpierw powstało **miejsce**, a dopiero potem bohater. Otoczenie nie jest dodatkiem.

## Recenzent, który sądzi w ciemno (Tides of Fortune) **[K]**

- Osobna rola: tylko ocenia i pisze listę poprawek, nigdy nie dotyka plików. Sam robi świeże zrzuty.
- **Wzorzec opisuje z pamięci, zanim zobaczy nasz obraz** (kompozycja, światło, materiały, ruch). Inaczej opis wzorca nagina się do tego, co już jest.
- Oceny 1–10 na każdej osi osobno dla nas i dla wzorca. Zwycięstwo tylko wtedy, gdy każda oś jest lepsza i przeciętna osoba wybrałaby nasz obraz dziewięć razy na dziesięć. Wszystko inne to porażka, także „bardzo blisko”.
- Najwyżej 12 poprawek, od najważniejszej, każda z miejscem, oczekiwanym wyglądem i techniką. „Zrób ładniej” nie jest poprawką.
- Porównanie „przed i po” też w ciemno: pary losowo podpisane A i B, klucz odczytany dopiero po wyborze. W rundzie 11 „po” wygrało 15 par z 17, a dwie przegrane okazały się prawdziwymi cofnięciami (w jednej bohater przestał się rysować).
- Każda runda ma osobny dział **„co się pogorszyło”**. Bez niego poprawki psują po cichu.
- Braku urody nie wolno tłumaczyć „rendererem programowym”, dopóki się tego nie udowodni.

## Prawda symulacji i prawda obrazu (Hushfall, 68 map) **[K]**

- Dwie osobne kontrole i żadna nie zastępuje drugiej: czy zasady działają (bot, skróty stanu) i **co naprawdę zostało narysowane**, w świecie, względem podłoża symulacji.
- Każde zdanie w raporcie ma etykietę: ZBUDOWANE (kod jest), SPRAWDZONE (test to uruchamia), NIEWIDZIANE (odpowie tylko prawdziwe urządzenie). Dokument o telefonie zaczyna się od słów „nikt tego nie widział na telefonie”.
- Bot przechodzi każdą mapę na trzech poziomach trudności. Mapa, której nie skończy, nie jest gotowa.
- **Inne modele jako napastnicy**: „bądź najgorszą osobą, jaka to pobrała”. Wyszły pętle awarii z uszkodzonego zapisu (gra pada, wczytuje ten sam zapis, znowu pada) i komunikaty dłuższe niż odcinek, na którym miały wybrzmieć (62 s mowy na 25 s drogi).
- **Napastnik też się myli.** „Można utknąć w przepaści” sprawdzono 1740 losowymi skokami: ani razu. Skrypt przeniósł gracza w miejsce nieosiągalne w grze. Każde zgłoszenie odtworzyć, zanim się naprawi.
- Zmiana samego rysunku ma dowód: skrót trasy bota przed i po musi być identyczny.
- Po trzech uczciwych próbach bez skutku zatrzymać się i to powiedzieć.
- Dokument projektu ma mówić, czego **nie** relearnować: krótka lista „czego nauczyły nas pierwsze kadry” oszczędza następnej sesji tych samych błędów.

## Surowy przegląd własnej gry (Hushfall, 68 map w cztery tygodnie z Claude) **[K]**

- **Dowody mówiły, że nic nie jest zepsute, a milczały o tym, czy cokolwiek jest dobre.** Zielone testy na 68 mapach i zero map przejrzanych przez człowieka. Potrzebne są dwa osobne liczniki: „działa” i „ktoś powiedział, że dobre”.
- **Zakres mierzony liczbą map, a nie jakością,** nagradza kończenie. Autor wprost radzi: jedna część na poziom docelowy, potem dopiero reszta, i mniej map niż planowano.
- Mechaniki dodane po to, żeby odhaczyć listę, sam nazwał odhaczaniem listy i wskazał do wycięcia.
- Liczby trudności strojone pod bota dowodzą, że mapę da się skończyć. Nie mówią, czy walka jest napięta, uczciwa czy nudna.
- Siatka bezpieczeństwa, która przy każdej zmianie wymaga 90 minut dowodów, zabija dopracowywanie. Potrzebny jest szybki tor (testy logiki i jeden przejazd prawdziwej strony) i pełny dopiero przy wydaniu.
- Dokument z zasadami urósł do 125 KB i każda nowa sesja płaciła za historię. Zasady na kilka stron, historia osobno.
- Testy sprawdzające, czy plik **zawiera napis**, psują się przy porządkach i przepuszczają prawdziwe błędy.
- Tekst w grze wykonywał pracę poziomu: tłumaczył, gdzie iść i co jest osłoną. Gdy miejsce uczy samo, takie kwestie się wycina.

## Setki małych skilli bez bałaganu **[K]** i **[Z]**

Pięć projektów, które uczą agenta na jego własnej pracy: `UniM0cha/self-improving-skills` (MIT), `kulaxyz/self-learning-skills` (MIT), `victorzhong0110/skill-evolution` (MIT), `ethanbytes/Self-Evolving-Skill` (CC BY-SA), `Donchitos/Claude-Code-Game-Studios` (MIT).

- **Rozrost jest głównym zagrożeniem.** Pierwsza wersja UniM0cha zapisywała skill w 92% z 378 przebiegów, a biblioteka rosła o ok. 10 dziennie. Przy 385 skillach lista sesji pokazywała tylko 13. Domyślną decyzją ma być „nic nie zapisuj”.
- **Lista skilli ma budżet:** ok. 1% okna kontekstu, a pojedynczy opis jest ucinany. Setka małych skilli musi być ukryta przed listą (`disable-model-invocation: true`), a dobiera je jeden skill prowadzący. **[Z]** U nas widoczne są trzy.
- **Kolejność zapisu nowej lekcji:** popraw skill, który właśnie był użyty → inny pasujący → dopisz plik pomocniczy → nowy skill na samym końcu.
- **Czego nie zapisywać:** jednorazowych historii, awarii zależnych od środowiska, zdań w rodzaju „narzędzie X nie działa”, chwilowych błędów.
- **Awans tylko z dowodem:** sprawdzian, który przechodzi, nazwany wzorzec porażki i co najmniej jedna wykluczona ślepa uliczka (kulaxyz). Lepsza ocena opisu skilla nie znaczy, że skill lepiej działa (Donchitos).
- **Usuwanie jest pełnoprawną decyzją** (victorzhong0110). Biblioteka, z której nic nie wypada, przestaje być używana.
- **Hook na koniec tury** musi mieć zabezpieczenie przed pętlą (`stop_hook_active`), przypominać raz i przy własnym błędzie przepuszczać pracę.
- **[Z]** Hook z repozytorium zaczyna działać także w trwającej sesji. Odświeżanie map po zapisie i blokada kodu gry zadziałały od razu, a stan nauki wypisał się sam po skróceniu kontekstu.
- **[Z]** Zmiana parametru w skillu klocków unieważnia próby wszystkich skilli, które go importują, bo skrót liczony jest razem z importami. Bez tego stare liczby udają świeże.
