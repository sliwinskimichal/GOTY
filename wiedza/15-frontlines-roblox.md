# Frontlines w Robloksie: jak powstał i dlaczego działa na telefonie

Strzelanka studia MAXIMILLIAN, która zasłynęła tym, że nie wygląda jak Roblox. Rozdział powstał w grudniu 2026.

**Najważniejsze zastrzeżenie:** autorzy nigdy nie opublikowali opisu technicznego gry. Są za to wywiady oraz ich własne posty na forum Robloxa z lat 2015–2022: ogłoszenia o pracę, zgłoszenia błędów, prośby o funkcje. Niżej osobno: co powiedzieli autorzy, co wiadomo o silniku, co z tego wynika dla mnie. Znaczniki: **[K]** przeczytane w całości u źródła, **[S]** z wyimków wyszukiwarki.

## Oś czasu

| Kiedy | Co |
|---|---|
| 2015 | autor buduje mapę do strzelanki i pyta forum o opinię **[K]** |
| czerwiec 2018 | beta poprzedniej gry, Operation Scorpion. Jedna z ocen: 2/10 za oryginalność, „prawie wszystko z Siege, zróbcie coś własnego” **[K]** |
| styczeń 2019 | Frontlines ma być **dodatkiem** do Operation Scorpion: 64 graczy i pojazdy. Szukają osoby od map wysokości terenu **[K]** |
| lipiec 2019 | mapa testowa z ok. 30 tys. części i terenem **[K]** |
| grudzień 2019 | „szkielet gry jest prawie gotowy”, nabór na dźwięk i modele broni. Styl w trakcie zmiany na bardziej realistyczny **[K]** |
| czerwiec 2020 | czekają na obsługę materiałów PBR w silniku, od niej zależy termin **[K]** |
| kwiecień 2021 | tekstury PBR działają w edytorze, ale jeszcze nie w grze **[K]** |
| 22 lutego 2022 | demo, ponad milion gier w pierwszym tygodniu **[S]** |
| 22 lutego 2023 | premiera. Po kilku tygodniach 5,1 mln sesji, ok. 200 tys. osób dziennie, 3–6 tys. naraz **[K]** |
| listopad 2023 | nagroda społeczności za użycie technologii **[S]** |
| kwiecień 2025 | demo następcy, Frontlines Versus: do 5 na 5 zamiast 7 na 7 **[S]**, odbicia, lepsze modele, więcej własnych zasobów i map **[K]** |

Początek bywa podawany różnie: Roblox pisze o prototypie z 2017, sam zespół mówił o 2019.

**Co z tego widać:** od „szkielet prawie gotowy” do dema minęło 26 miesięcy, do premiery 38. Z 64 graczy z pojazdami zostało 14 na piechotę. Gotowy mechanizm to dopiero około jedna czwarta drogi, resztę zjadła jakość.

## Zespół i warsztat **[K]**

- **Pięć osób, pięć ról**: mapy, dźwięk, programowanie, modele z renderami, wizja całości. Bez zawodowego doświadczenia w grach. Do tego ok. 15 osób na zlecenia.
- Cztery do pięciu lat i „miliony iteracji”; w innym wywiadzie tysiące prób na każdą część, z mechaniką włącznie.
- Zasoby powstawały **poza silnikiem**: Blender, Substance Painter, pakiet Adobe, Octane, Pro Tools. Autor mówi wprost, że to stąd bierze się wygląd.
- **Podział pracy przy modelu:** ogłoszenie szuka osoby, która zrobi gładki model o małej lub średniej liczbie trójkątów **bez tekstur**, bo teksturuje kto inny. Stawka 15–35 dolarów za sztukę. O wyglądzie decydowały materiały, nie gęstość siatki.
- **Każdy dodatek do broni ma własne cztery mapy**: kolor, metal, normalne, szorstkość. Widać to po nazwach plików w zgłoszeniu błędu.
- Jedna osoba przez pół roku zajmowała się dźwiękiem broni i tym, jak odbija się od różnych powierzchni.
- W ostatnim roku Roblox dał pieniądze i pomoc techniczną ze swojego funduszu.
- Pytanie, które ich prowadzi: czy da się zrobić grę klasy AAA, która **pobiera się w 10 sekund**.
- „Bardzo mało osób przejmuje się drobiazgami, a one składają się na coś większego.” I dalej: nie chodzi o najwyższą wierność obrazu, tylko o to, co się czuje podczas gry.
- Po premierze szukali własnego stylu poza grami: w okładkach płyt i u projektantów mody. Pierwsza wersja była hołdem dla Modern Warfare 2 z 2009 i autor sam chciał od tego odejść.

## Praktyka widoczna w postach zespołu **[K]**

1. **Termin zależny od cudzej funkcji ma plan B.** Autor pyta inżynierów Robloxa, kiedy będzie PBR, i dodaje: jeśli nie za kilka miesięcy, użyjemy zwykłych materiałów. Obok wkleja tę samą broń z PBR i bez, żeby było wiadomo, o co walczy.
2. **Szczegółowość liczy się od punktu uwagi kamery, a nie od kamery.** Programista ustawiał położenie kamery, ale nie jej punkt uwagi. Skutek: znikające połacie mapy, zdeformowany teren, płaszczyzny wody znikąd. Każdy własny system poziomów szczegółowości ma ten sam słaby punkt.
3. **Pętla dźwięku nie może mieć przerwy.** Kilka milisekund ciszy między końcem a początkiem wystarczało, żeby kroki rozjechały się z animacją. Lista życzeń dźwiękowca: brak opóźnienia, pogłos z otoczenia (splot), ogranicznik szczytów, wyrównanie głośności, lepsza zmiana wysokości. W przeglądarce wszystko to jest od ręki w Web Audio.
4. **Przejścia między animacjami muszą być nieliniowe.** Silnik umiał tylko liniowe, więc zespół mieszał wagi ręcznie. Obejście z forum: waga 0,0001 zamiast zera, bo zero zatrzymywało animację.
5. **Synchronizacja ruchu ma własny rytm.** Programista prosi o zdarzenie tuż przed wysyłką danych, bo bez niego kolejka albo się przepełnia, albo liczy rzeczy, których nikt nie wyśle.
6. **Słaby sprzęt w zespole.** Programista pracował na MacBooku Air z procesorem 1,3 GHz, więc spadki klatek widział od razu.
7. **Błędy obrazu na jednej rodzinie układów.** Na komputerach z M1 rozbłyski na całym ekranie, w warsztacie broni czarne plamy. Zmiana wszystkich ustawień światła nie pomogła, bo wina leżała po stronie silnika. Takie rzeczy wychodzą tylko na prawdziwym urządzeniu.
8. Jeszcze w 2016 autor prosił o „rozmytą mgłę” w dali, żeby **nie musieć budować dobrego tła mapy**. To dobry opis roli mgły i głębi ostrości: chowają brak budżetu.

## Wydajność według autorów

- 2023: wydajność jest do poprawy, kłopoty mają urządzenia sprzed 10–15 lat, zwykły aktualny telefon wystarcza **[K]**. Telefony i konsole obsługiwane „dość skromnie”, w planach sterowanie, czytelność interfejsu i osobne serwery **[K]**.
- Rada na stronie gry: ustawić grafikę ręcznie na 1–3 albo włączyć własny **tryb niskiej wierności** **[S]**. Czyli nie ufają samemu automatowi silnika.
- Recenzent w tygodniach po premierze: w pierwszym meczu postać bez broni w rękach, kilka meczów później dźwięk zniknął **[K]**. Mimo to nazwał grę równą produkcjom ze Steama. Wygląd kupił wybaczenie dla błędów.

## Co wiadomo o silniku

### Budżety do porównania z własną grą **[K]**

| Źródło | Wywołania rysowania | Trójkąty | Pamięć |
|---|---|---|---|
| Peter McNeill (Fruit Ninja, Jetpack Joyride), poradnik na forum: 60 klatek na ponad 90% telefonów | 500 | 500 tys. | poniżej 1,3 GB dla telefonów z 2 GB |
| jego przykładowa gra w praktyce | ok. 100 | ok. 150 tys. | |
| scena z wykładu SIGGRAPH bez upraszczania | 3526 | 59,4 mln | 204 MB na karcie |
| ta sama scena, komputer | 2432 | 4,78 mln | 186 MB |
| tablet | 1535 | 2,4 mln | 169 MB |
| **telefon** | **917** | **1,1 mln** | 137 MB |

Kto gra: ok. 65% to Android, a z tego 60% ma 2–4 GB pamięci. Najmocniejsze obsługiwane urządzenie jest ok. 800 razy szybsze od najsłabszego. Test na telefonie ma trwać 10–15 minut, bo dopiero wtedy widać spadek od temperatury.

### Jak silnik upraszcza całe modele (SLIM) **[K]**

1. Wszystkie części modelu trafiają do wspólnej przestrzeni i jednej siatki. Furgonetka: 60 siatek i 13 materiałów, po zmianie po jednym.
2. **Usuwanie wnętrza:** na każdym trójkącie losuje się punkty i z każdego puszcza promienie w kilku kierunkach. Jeśli żaden promień z żadnego punktu nie ucieka na zewnątrz, trójkąt jest niewidoczny i znika. Reguła celowo ostrożna, więc nie robi dziur.
3. Potem zwykłe upraszczanie krawędzi z karą za utratę powierzchni i za ostre załamania. Poziom najdokładniejszy 8400 trójkątów, czwarty 1600.
4. Blisko osobne materiały, dalej jeden materiał z pomniejszonymi teksturami w tablicy, najdalej **sam kolor**.
5. **Poziom wybiera pokryty ekran i błąd kształtu, a nie odległość.** Dlatego w podglądzie nie widać pierścieni: bliski drobiazg bywa uproszczony mocniej niż daleki dom.
6. Gdy brakuje pamięci, wygrywa ulepszenie, które usuwa **najwięcej widocznego błędu na bajt**.
7. Ruchome części zostają ruchome: każda dostaje własną kość w połączonej siatce, więc koła kręcą się w jednym wywołaniu.
8. Kiedy się nie opłaca: modele używane raz, często przebudowywane oraz duże i rzadkie, bo trudniej je odrzucić poza kadrem.

### Budowanie mapy **[K]** (McNeill)

- Budżet przed budową: 300 tys. trójkątów na mapę, 200 tys. na postacie i efekty. Najwyżej osiem widocznych stref, więc strefa ma 40 tys. trójkątów i 40 wywołań.
- **Składanie z powtarzalnych brył**: ta sama siatka i materiał w różnej skali, obrocie i kolorze to jedno wywołanie. Ścinany sześcian z kolorem w wierzchołkach (ok. 80 trójkątów) robi za większość ścian. Las drzew z czterech siatek kosztuje dwa wywołania.
- Dom ze stu części i 12 wywołań po połączeniu według materiałów: sześć siatek, sześć wywołań, a kolejne domy dokładają się do tych samych.
- Test siatki: jeśli w widoku krawędzi model wygląda prawie tak samo jak pełny, ma za dużo trójkątów.
- **Widoczność z góry**: mapa w strefach, każda ma ręcznie wpisaną listę 5–8 stref, które z niej widać. Reszta jest wyjęta ze sceny.
- **Drobiazgi znikają powyżej ustalonej odległości**: 50 tys. trójkątów i 30 wywołań mniej, trudno zauważyć. Sprawdzanie tylko po przesunięciu kamery i najwyżej 50 obiektów na klatkę.
- Kilka małych świateł bez cieni przełamuje płaskie ściany i prawie nic nie kosztuje.
- Każdy emiter cząsteczek to osobne wywołanie, nawet gdy świeci jedną iskrą.

### Szybki start **[K]**

Tekstury ładują się najpierw w niskiej jakości, w kolejności ważności na ekranie, i ostrzą się w trakcie. Miasto pokazowe: gotowe do gry po 3,0 s zamiast 20,6 s, pełna jakość po 9,9 s, pobranych 110 MB zamiast 236 MB, tekstury 155 MB zamiast 280 MB. Tekstury 4K są od stycznia 2026 i słabsze telefony ich nie dostają.

## Co z tego brać do gry w przeglądarce (moje wnioski)

1. **Wygląd ma się bronić na najniższym ustawieniu.** Autorzy sami każą grać na 1–3. Najpierw poprawiać niski poziom, wysoki traktować jako dodatek.
2. **Trasa po prostej daje widoczność z góry za darmo**: dla każdego odcinka można wypiec listę rzeczy, które w ogóle mogą się pojawić.
3. **Bryły składane na zakładkę czyścić z wnętrza** metodą promieni przy wypiekaniu. Ruiny z nachodzących bloków są do tego idealne.
4. **Poziom szczegółowości wybierać po pokryciu ekranu**, z zapasem dla rzeczy, na które patrzy kamera filmowa.
5. **Pierwszy ruch w 3 sekundy, ostrość później.** Jeden plik HTML to umożliwia: geometria od razu, tekstury posągów w tle.
6. **Materiał ważniejszy od siatki.** Tanie, gładkie modele plus dobre cztery mapy dały wygląd, który ludzie brali za grę za 70 dolarów.
7. **Dźwięk dostał jedną piątą zespołu** i pół roku na samą broń.
8. **Zacząć od hołdu, potem znaleźć własny język.** Pierwsza ocena poprzedniej gry brzmiała: kopia. Autor sam mówi o zmianie stylu na własny.
9. Przestroga: twórca przyznał, że nie myślał o życiu gry po premierze, bo miała być odskocznią do następnej **[K]**. Wiki graczy opisuje spowolnione aktualizacje **[S]**.

Porównanie **[Z]**: „Przed burzą” rysuje na średnim poziomie ok. 0,28–0,49 mln trójkątów na klatkę, czyli mieści się w najostrzejszym budżecie z tabeli. Jest miejsce na dokładniejsze posągi.

## Źródła

- Posty zespołu na forum: [dodatek na 64 graczy, 2019](https://devforum.roblox.com/t/220924), [mapa z 30 tys. części](https://devforum.roblox.com/t/318386), [nabór dźwiękowca](https://devforum.roblox.com/t/401301), [nabór modelarza](https://devforum.roblox.com/t/404875), [czekanie na PBR](https://devforum.roblox.com/t/645061), [PBR tylko w edytorze](https://devforum.roblox.com/t/1177827), [dźwięk co do milisekundy](https://devforum.roblox.com/t/650609), [mieszanie animacji](https://devforum.roblox.com/t/656170), [błędy na M1](https://devforum.roblox.com/t/1839438), [mapy PBR dodatków](https://devforum.roblox.com/t/1862789), [rozmyta mgła, 2016](https://devforum.roblox.com/t/28609)
- Wywiady: [Roblox Newsroom 2026](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos), [Dexerto](https://www.dexerto.com/roblox/roblox-frontlines-creator-reveals-how-he-made-viral-call-of-duty-inspired-game-2338310/), [PocketGamer.biz](https://www.pocketgamer.biz/maximilian-studios-on-the-success-of-frontlines-you-dont-need-a-3000-rig-or-a-500-console-you-can-boot-it-up-on-your-mobile-device/), [Insider Gaming](https://insider-gaming.com/roblox-frontlines-developers/), [Wagner James Au](https://wjamesau.substack.com/p/interview-with-frontlines-lead-creator), [GamesBeat](https://gamesbeat.com/young-developers-are-gamings-rising-stars-on-roblox-the-deanbeat/)
- Tylko z wyimków: [strona Frontlines Versus](https://www.roblox.com/games/123804558118054/FRONTLINES-VERSUS), [NamuWiki](https://en.namu.wiki/w/FRONTLINES), [mapa Containment na ArtStation](https://www.artstation.com/artwork/baAyRa)
- Silnik: [Peter McNeill, optymalizacja prawdziwej mapy](https://devforum.roblox.com/t/3127146), [SIGGRAPH 2026: SLIM, Sergey Makeev](https://advances.realtimerendering.com/s2026/content/SMAK_SIG26_SLIM-Scaling_User-Generated_3D_Worlds_on_Roblox_8_Aug_2026.pdf), [strumieniowanie tekstur](https://devforum.roblox.com/t/4144855), [tekstury 4K](https://devforum.roblox.com/t/4316229), [Roblox/creator-docs](https://github.com/Roblox/creator-docs) (CC BY 4.0, kod MIT)
