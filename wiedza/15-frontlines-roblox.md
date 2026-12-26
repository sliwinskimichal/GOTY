# Frontlines w Robloksie: jak powstał i dlaczego działa na telefonie

Strzelanka studia MAXIMILLIAN, która zasłynęła tym, że nie wygląda jak Roblox. Rozdział powstał w grudniu 2026.

**Najważniejsze zastrzeżenie:** autorzy opowiadali o zespole, narzędziach i ambicji, ale nie opublikowali opisu technicznego. Nie znalazłem ich wypowiedzi o oświetleniu, poziomach szczegółowości ani kodzie sieciowym. Dlatego niżej są osobno: słowa autorów, wiedza o silniku i moje wnioski. Znaczniki jak w całej bazie: **[K]** przeczytane u źródła, **[S]** z wyimków wyszukiwarki (stron wywiadów nie dało się tu otworzyć w całości).

## Oś czasu **[S]**

| Kiedy | Co |
|---|---|
| 2017 | prototyp we dwoje: Clarence Maximillian i jedna osoba do pomocy (wywiad Robloxa, 2026) |
| czerwiec 2019 | wpis autora: gra „w pełnej produkcji”; część źródeł liczy początek od tego roku |
| 2020 | testy alfa, plan trzech map na jesień |
| 22 lutego 2022 | darmowe demo, ponad milion gier w pierwszym tygodniu |
| 22 lutego 2023 | premiera, 13 mln wizyt w niecały miesiąc |
| listopad 2023 | nagroda Roblox Innovation Awards za użycie technologii (głosami graczy, nie komisji technicznej) |
| 20 kwietnia 2025 | demo następcy, Frontlines Versus: mecze najwyżej 5 na 5 zamiast 7 na 7 |
| 2026 | Versus dostaje odbicia, dokładniejsze modele, mapy na zamówienie i tekstury 4K |

Liczba wizyt według źródeł z różnych dat: 53 mln tuż po premierze, 100 mln w niecały rok, 169 do 214 mln później.

## Zespół i warsztat **[S]** (słowa autora)

- **Pięć osób, pięć ról**: mapy, dźwięk, programowanie, modele 3D z renderami, wizja całości. Nikt nie miał wcześniej zawodowego doświadczenia w grach. Później doszło kilkanaście osób na zlecenia.
- Cztery do pięciu lat pracy i „miliony iteracji”. W innym wywiadzie: tysiące prób na każdą część, razem z mechaniką.
- Zasoby powstawały **poza silnikiem**, w narzędziach branżowych: Blender, Substance Painter, pakiet Adobe, Octane do renderów, Pro Tools do dźwięku. Silnik był tylko miejscem, gdzie to się wyświetla.
- Jedna osoba przez sześć miesięcy zajmowała się wyłącznie dźwiękiem broni i tym, jak odbija się od różnych powierzchni.
- Pytanie, które prowadzi autora: czy da się zrobić grę klasy AAA, która **pobiera się w 10 sekund**.
- Dofinansowanie z funduszu dla twórców Robloxa.

## Co autorzy powiedzieli o wydajności **[S]**

- W 2023 przyznali wprost, że wydajność jest do poprawy, a kłopoty mają urządzenia mające 10–15 lat. Hasło brzmiało: wystarczy zwykły, aktualny telefon.
- Telefony i konsole były na starcie wspierane „dość skromnie”: w planach lepsze sterowanie, czytelniejszy interfejs i osobne serwery dla telefonów i Xboksa.
- Oficjalna rada na stronie gry: ustawić grafikę ręcznie na 1–3 albo włączyć własny **tryb niskiej wierności**. Czyli nawet oni nie polegają na samym automacie silnika.
- Według wiki graczy pierwsza wersja spadała do ok. 60 klatek z wyższych wartości, a do czerwca 2023 trzymała ponad 120.

## Co wiadomo o silniku

### Budżety, z którymi da się porównać własną grę

| Źródło | Wywołania rysowania | Trójkąty | Pamięć |
|---|---|---|---|
| Dokumentacja Robloxa, przykład słabego urządzenia **[K]** | poniżej 1000 | poniżej 1 mln | |
| Projekt pracownika Robloxa: 60 klatek na większości telefonów przy jakości 10 **[S]** | 500 | 500 tys. | poniżej 1,3 GB na telefonie z 2 GB |
| SLIM, SIGGRAPH 2026, scena przykładowa **[S]** | ok. 3500 przed | 59,4 mln przed; 4,7 mln komputer, 2,4 mln tablet, **1,1 mln telefon** | |

Kto gra **[K]**: ok. 65% to Android, a z tego 60% ma 2–4 GB pamięci. Emulator nie pokazuje ani pamięci, ani przegrzewania. Test na prawdziwym telefonie ma trwać 10–15 minut, bo dopiero wtedy widać spadek od temperatury.

### Jak silnik upraszcza dalekie modele (SLIM) **[K]** z dokumentacji, liczby **[S]**

1. Blisko: zwykłe części.
2. Dalej: cały model jako **jedna siatka z jednym materiałem**. W przykładowej furgonetce 60 siatek zrobiło się jedną, a 13 materiałów jednym. Tekstury trafiają do wspólnej tablicy.
3. Jeszcze dalej: tekstury znikają, zostaje **jednolity kolor**.
4. Cały model przełącza się naraz. Przełączanie części osobno było widoczne.
5. Wybór wersji to jedno wspólne pytanie: który megabajt daje teraz najwięcej na ekranie.

### Zasady budowania mapy **[K]** dokumentacja, **[S]** wpis pracownika

- Te same siatki i materiały wiele razy, za każdym razem inna skala, obrót i kolor. Mało materiałów to mało wywołań.
- Kafelkowana tekstura może mieć niską rozdzielczość, bo powtarza się gęsto. Paski detali (trim sheet) dzielone przez całą architekturę.
- Pamięć zależy od liczby pikseli, a nie od wagi pliku: 1024² to cztery razy więcej niż 512². Większości rzeczy starcza 512, drobnym 256.
- Kolor zmieniać mnożnikiem na jednej teksturze zamiast wgrywać kopie.
- **Widoczność policzona z góry**: mapa podzielona na strefy, a dla każdej strefy lista tego, co z niej widać. Reszta znika z pamięci sceny.
- Cienie wyłączyć na drobiazgach i na obrzeżach. Częściowo przezroczyste rzeczy nakładają się i kosztują wielokrotnie.
- Efekty i widok broni w dłoniach liczyć tylko u gracza, serwer zna samo miejsce zdarzenia.
- Postacie trzymać w puli zamiast tworzyć od nowa. Nie zmieniać ich rozmiaru ani części w trakcie gry, bo silnik przebudowuje całą grupę.

### Szybki start **[K]**

- Najpierw to, co jest przy graczu, reszta w tle. Tekstury zaczynają od niskiej jakości i ostrzą się według ważności na ekranie.
- Z góry ładować tylko obrazy ekranu startowego, menu i otoczenie miejsca startu. Dać przycisk pominięcia.

## Co z tego brać do gry w przeglądarce (moje wnioski)

1. **Wygląd ma się bronić na najniższym ustawieniu.** Autorzy sami każą grać na 1–3. Oceniać i poprawiać najpierw niski poziom, a wysoki traktować jako dodatek.
2. **Tryb niskiej wierności to osobny projekt**, a nie ta sama scena w gorszej rozdzielczości: inne materiały, mniej kurzu, ta sama sylwetka i kolory.
3. **Czas do pierwszego ruchu jest cechą gry.** Dziesięć sekund to cel dla AAA. Plik HTML z kilkoma megabajtami ma ruszyć w dwie, trzy, a ostre tekstury może dociągnąć w trakcie.
4. **Trasa po linii prostej daje darmową widoczność z góry**: dla każdego odcinka da się wypiec listę rzeczy, które w ogóle mogą się pojawić.
5. **Dalekie budowle: jedna siatka, jeden materiał, na końcu sam kolor.** Mgła zakrywa zamianę.
6. **Jakość bierze się z warsztatu poza silnikiem.** W ich przypadku Substance i Blender. U mnie wypiekanie offline: skany, normalne, okluzja, chmury.
7. **Dźwięk dostał pół roku jednej osoby z pięciu.** To jedna z tych rzeczy, które robią „drogie” wrażenie, choć nikt nie potrafi wskazać dlaczego.
8. **Najpierw darmowe demo, potem reszta.** Rok między demem a premierą i milion gier na próbę.
9. Przestroga: po premierze tempo zmian spadło, a gracze pytali, czy gra żyje. Sam wygląd przyciąga, zatrzymuje regularna zawartość. **[S]**

Porównanie z tym repozytorium **[Z]**: „Przed burzą” rysuje na średnim poziomie ok. 0,28–0,49 mln trójkątów na klatkę, czyli mieści się w najostrzejszym z powyższych budżetów. Jest miejsce na dokładniejsze posągi.

## Źródła

- [Roblox Newsroom, lipiec 2026: twórcy o własnych stylach](https://about.roblox.com/newsroom/2026/07/roblox-studio-fidelity-creator-interviews-twin-atlas-fluorlite-maximillian-ecos)
- Wywiady: [Dexerto](https://www.dexerto.com/roblox/roblox-frontlines-creator-reveals-how-he-made-viral-call-of-duty-inspired-game-2338310/), [PocketGamer.biz](https://www.pocketgamer.biz/maximilian-studios-on-the-success-of-frontlines-you-dont-need-a-3000-rig-or-a-500-console-you-can-boot-it-up-on-your-mobile-device/), [Insider Gaming](https://insider-gaming.com/roblox-frontlines-developers/), [Wagner James Au](https://wjamesau.substack.com/p/interview-with-frontlines-lead-creator), [GamesBeat](https://gamesbeat.com/young-developers-are-gamings-rising-stars-on-roblox-the-deanbeat/)
- [Strona Frontlines Versus](https://www.roblox.com/games/123804558118054/FRONTLINES-VERSUS), [NamuWiki](https://en.namu.wiki/w/FRONTLINES), [Early Game](https://earlygame.com/gaming/frontlines-fps-roblox), [mapa Containment na ArtStation](https://www.artstation.com/artwork/baAyRa)
- [Roblox/creator-docs](https://github.com/Roblox/creator-docs) (CC BY 4.0, kod MIT): działy performance-optimization i workspace/streaming, przeczytane w całości lub w dużej części
- [Wpis pracownika Robloxa o optymalizacji prawdziwej mapy](https://devforum.roblox.com/t/real-world-building-and-scripting-optimization-for-roblox/3127146)
- [SIGGRAPH 2026: SLIM, Sergey Makeev](https://advances.realtimerendering.com/s2026/content/SMAK_SIG26_SLIM-Scaling_User-Generated_3D_Worlds_on_Roblox_8_Aug_2026.pdf)
