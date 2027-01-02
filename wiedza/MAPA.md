# Mapa bazy wiedzy

Jeden plik, od którego się zaczyna. Mówi, gdzie co leży, żeby nie czytać wszystkiego. Dolną część odświeża automat (`node .claude/warsztat/skille.mjs mapa`), górną tabelę poprawia się ręcznie.

## Szukasz czegoś? Idź tutaj

| Potrzebuję… | Otwórz |
|---|---|
| zacząć zadanie przy grze | [skill dyrygent](../.claude/skills/dyrygent/SKILL.md) i [mapę pokoi](../.claude/skills/dyrygent/mapa.md) |
| gotowego, sprawdzonego przepisu na jedną małą rzecz | regał dziedziny, lista niżej w dziale „Skille” |
| zrozumieć temat, zanim wybiorę rozwiązanie | rozdział z listy „Rozdziały” |
| wiedzieć, co jest już poznane, a co nie | [PLAN-NAUKI.md](PLAN-NAUKI.md) |
| pokazać człowiekowi, którędy agent idzie z prośbą | `node .claude/warsztat/widok.mjs <plik.html>` rysuje plan z pokojami i regałami z aktualnych plików |
| sprawdzić, skąd pochodzi twierdzenie i czy wolno użyć kodu | [zrodla.md](zrodla.md) |
| zobaczyć, co postanowiono w tej grze i czego nie wolno zepsuć | [decyzje.md](../sandworm/studia/decyzje.md) |
| ustalić, co robi się na którym etapie produkcji | [21-proces-produkcji.md](21-proces-produkcji.md) |
| uruchomić próbę, zmierzyć dźwięk albo złożyć porównanie obrazów | `.claude/warsztat/` (`node .claude/warsztat/skille.mjs` wypisze polecenia) |
| naprawić coś, co „wygląda źle, ale nie wiem czemu” | [12-diagnoza-obrazu.md](12-diagnoza-obrazu.md) |
| ukryć brak budżetu albo umiejętności | [16-maskowanie-brakow.md](16-maskowanie-brakow.md) |
| wybrać gotowe narzędzie albo silnik (fizyka, teren, efekty, szukanie drogi, tekstury) | [22-narzedzia-i-silniki.md](22-narzedzia-i-silniki.md) |
| zrobić grę na **Robloksa** | [skill dyrygent](../.claude/skills/dyrygent/SKILL.md), dział „Gra na Robloksa”: te same pokoje, a obok naszych przepisów kandydaci z [biblioteka/roblox](../biblioteka/roblox/README.md) |
| sprawdzić, co lepiej rozwiązało zadanie: nasz przepis czy skill ze zbioru | [porownania.md](../biblioteka/porownania.md) |

Znaczniki w rozdziałach: **[Z]** zmierzone tutaj, **[K]** przeczytane wprost u autora, **[S]** z drugiej ręki, do sprawdzenia przed użyciem.

<!-- auto: początek -->
## Rozdziały

Liczba przed nazwą działu to numer linii, w której się zaczyna. Do przeczytania jednego działu wystarczy `sed -n 'od,dop' plik`.

**[01 Praca z agentem: Claude Code, Codex i pokrewne](01-praca-z-agentem.md)**: Jak ludzie robią gry z Claude Code i Codexem, co daje najlepsze efekty, jak obejść ograniczenia.\
180 linii. **3** Co naprawdę podnosi jakość · **17** Pętla testowania, która działa · **35** Mierniki kadru, które łapią brzydotę bez patrzenia · **43** Ograniczenia agenta i obejścia · **54** Kapelusze do przeglądu · **66** Jedna wada na jeden obrót · **78** Siedem typowych porażek gier robionych z agentem · **92** Przyrządy, które gra powinna mieć w sobie · **96** Wyszukiwarka myli rozmówców · **102** Co mówią ci, którzy naprawdę coś wydali · **117** Prototyp w obcym miejscu · **123** Kiedy wykład z najwyższej półki nie jest dla Ciebie · **128** Praca z agentem nad wyglądem: co działa u twórców stron 3D · **135** Recenzent, który sądzi w ciemno · **145** Prawda symulacji i prawda obrazu · **156** Surowy przegląd własnej gry · **167** Setki małych skilli bez bałaganu i

**[02 Obraz i światło](02-obraz-i-swiatlo.md)**: Ekspozycja, barwy, mgła, poświata, promienie słońca, pomiar kadru.\
166 linii. **5** Słońce i pora dnia · **12** Ekspozycja · **19** Barwa: największa pułapka to jedna sepia · **26** Mgła i powietrze · **33** Kontakt z ziemią i cienie · **42** Połysk, metal, poświata · **49** Obiektyw · **59** Bezpieczne shadery · **65** Lokalna krzywa tonów · **75** Ekspozycja mierzona padającym światłem · **79** Krzywa tonów z warunków zamiast z gotowca · **83** Tablica barw · **92** Poświata bez migotania · **99** Blask słońca bez flar i duchów · **103** Okluzja otoczenia na WebGL2 · **107** Promienie słońca zza wydm · **116** Zestaw świateł na dwór · **126** Światło pośrednie, które przeżyje zmianę pory dnia · **136** Kontrast sceny bez aureoli · **144** Wygładzanie w dwóch klatkach · **151** Trzy różne rzeczy nazywane światłem · **159** Droga słońca na wodzie i na piasku bez migotania (Tides of Fortune)

**[03 Niebo i chmury](03-niebo-i-chmury.md)**: Chmury objętościowe, wypiekane panoramy, burza.\
180 linii. **3** Trzy drogi, od najdroższej do najtańszej · **9** Przepis A: chmury z szumu i mapy pogody · **20** Przepis B: chmura rzeźbiona z elipsoid · **35** Jak chmury mają wyglądać · **46** Burza i ściana pyłu · **53** Chmury z gradacją od warstwy do kłębu · **64** Chmury wypiekane na karcie graficznej w przeglądarce · **73** Błyskawica w chmurze i do ziemi · **85** Mgła jako jedno powietrze · **92** Chmury ze zdjęć zamiast z obliczeń · **100** Chmury z Horizona, trzy wykłady autora · **127** Superburza z Horizon Forbidden West · **136** Niebo w Ghost of Tsushima · **145** Mgła wysokościowa jednym wzorem · **152** Mgła w bryle widzenia · **163** Niebo z fotografii, które przechodzi z pory w porę · **176** Góry na horyzoncie z trzech wycinanek

**[04 Piasek, teren i skały](04-piasek-teren-skaly.md)**: Wydmy, zmarszczki, brokat piasku, warstwy skał.\
270 linii. **3** Piasek · **15** Skały · **24** Ślady, które żyją · **32** Skąd się bierze ruch piasku · **38** Składanie powierzchni sypkiej z kilku skal · **49** Kopanie w piasku na siatce · **57** Stos z tysięcy lekkich rzeczy · **64** Cieniowanie piasku pod światło · **74** Wydmy, które nie wyglądają jak sztruks · **81** Góry na horyzoncie · **88** Płynący wzór na powierzchni: mapa przepływu · **98** Szum i góry · **105** Teren w Call of Duty · **115** Cień terenu za zasięgiem mapy cieni · **123** Dokładny cień skały jedną elipsą · **136** Powierzchnia śniegu i piasku w ruchu · **143** Co wyszło w 24 próbach piasku · **156** Światło na pustyni · **165** Trzy rady z 80.lv o piasku w scenie · **171** Skały: jak je robią studia i co wyszło w próbach · **189** Co wyszło w 17 próbach terenu · **235** Jak rosną wydmy · **243** Dlaczego ściana na siatce terenu wygląda jak pod prześcieradłem · **252** Obliczyć dokładnie, a nie rozmyć · **258** Filtr, który udaje erozję · **264** Góry i kaniony w produkcji studiów

**[05 Modele i tekstury bez grafika i bez generatora](05-modele-i-tekstury.md)**: Darmowe skany i tekstury, rzeźbienie z pola odległości, pakowanie siatek do jednego pliku.\
95 linii. **3** Darmowe źródła, które da się pobrać z samego GitHuba · **13** Rzeźbienie z pola odległości · **28** Mapy detalu w jednym pliku HTML · **33** Czego nie brać · **37** Kiedy model wygląda na zrobiony byle jak · **46** Słownik brył i kolejność pracy · **53** Drzewo na jednej karcie · **61** Od skanu i pola odległości do gry: droga, która się sprawdziła · **72** Pułapki, które kosztowały najwięcej czasu przy obiektach · **83** Rzuty tekstury bez UV · **87** Drobne rzeczy z etapu obiektów

**[06 Efekty](06-efekty.md)**: Siedem cech gotowego efektu, czasy uderzenia, kurz, rozpad, pióropusze piasku.\
306 linii. **3** Siedem cech gotowego efektu · **15** Budowa pojedynczego efektu · **23** Kurz i dym · **29** Rozpad budowli · **34** Bezpieczeństwo · **38** Fala spod olbrzyma: siatka, a nie cząstki · **55** Dym i ogień · **61** Czytelność · **66** Uderzenie w ziemię krok po kroku (60 kl./s) · **84** Dym i pył z bliska · **94** Wzory do przeniesienia · **103** Piorun · **107** Jasność a poświata · **111** Najczęstsze powody odrzucenia · **115** Czas i warstwy efektu, uzupełnienie · **128** Łamiąca się fala z jednego przekroju · **141** Rozbita ściana w pięciu warstwach · **150** Dym objętościowy w produkcji · **160** Trzydzieści układów cząstek naraz · **167** Efekt w scenie, a nie na czarnym tle · **174** Pióropusz spod nart bez drugiego renderowania sceny · **189** Od zamiaru do paska klatek · **199** Czasy, szerokości i skala · **208** Piasek wyrzucony z krateru: co zmierzono · **216** Wektory ruchu w klatkach dymu · **222** Rzemiosło z opisów autorów · **230** Co wyszło w próbach efektów · **282** Wstęga, pocisk, pierścień, ogień, szkło i odcisk · **293** Wir, ognisko i znajdźki z opisów autorów · **299** Ogień i wiry w liczbach

**[07 Kierunek artystyczny](07-kierunek-artystyczny.md)**: Kompozycja, skala, punkty widokowe, scenariusz barwny.\
183 linie. **3** Skala · **9** Kompozycja i prowadzenie wzroku · **19** Scenariusz barwny · **25** Architektura i świat · **33** Świecący olbrzym · **38** Skala w Shadow of the Colossus · **60** Ruch też buduje skalę · **65** Pustynia, która nie jest pusta · **73** Co naprawdę podniosło obraz: jeden projekt, pomiar przed i po · **97** Pierwszy obraz każdego odcinka · **108** Co wraca w każdej rundzie krytyki · **120** Siedem reguł, którym podlega każdy kadr · **132** Rzecz, na którą gracz patrzy cały czas · **143** Gramatyka świata · **151** Obiekty w kadrze: czego nauczyły próby · **165** Język otoczenia · **175** Skala i cel wnętrz oraz budowli

**[08 Postacie i animacja](08-postacie-i-animacja.md)**: Olbrzymy, ciężar, ruch wtórny.\
255 linii. **3** Olbrzymy · **11** Skóra potwora · **18** Ruch wtórny · **30** Ruch budowany wokół zatrzymania · **37** Ciężar olbrzyma, uzupełnienie · **48** Sylwetki policzone zamiast ocenionych · **57** Ludzie z kodu: lista wad z jedenastu rund · **71** Postać z kodu: wnioski z 25 prób · **114** Sylwetka i kierunek: od twórców · **123** Budowa z części · **132** Kontakt: ręce, liny, chwyt · **139** Ciężar, zapowiedź, nastrój · **147** Materiał ubrania · **153** Długie ciało na torze: trzy projekty w kodzie · **167** Olbrzymy, smoki i łuski: od twórców · **178** Potwór jako przeciwnik na długim dystansie · **186** Fizyka i animacja razem · **195** Czerw: wnioski z 26 prób i złożenia · **207** Ruch: od twórców gier · **223** Ruch: wnioski z 20 prób i złożenia

**[09 Poziom i tempo](09-poziom-i-tempo.md)**: Rytm, trudność, uczenie bez słów.\
179 linii. **13** Uczenie i pomoc · **19** Zagrożenia · **26** Biegacze · **32** Testy z ludźmi (Steve Bromley) z notatek z wykładu · **38** Pierwsze sekundy · **44** Co gracze chwalą i co karzą · **65** Przepływ jako drogowskaz · **69** Rytm biegacza z klocków · **85** Mieszanka ręcznej roboty i losowania · **92** Prowadzenie bez strzałek · **97** Miara zabawy w dziesięciu punktach · **113** Test na trzech obcych osobach · **122** Pierwsze minuty „Przed burzą” w liczbach · **149** Co wychodzi dopiero po złożeniu pierwszych minut · **161** Uczenie bez samouczka: co powtarzają ludzie z branży · **173** Pamięć i pomoc w badaniach

**[10 Kamera i czucie gry: liczby](10-kamera-i-czucie.md)**: Kamera, reakcja, wstrząs, stop-klatka: konkretne liczby.\
104 linie. **5** Reakcja · **11** Uderzenie · **26** Kamera · **34** Poczucie prędkości · **40** Sterowanie na telefonie · **47** Trzy stopnie odpowiedzi · **60** Kontakt z terenem przy szybkiej jeździe · **68** Kamera za plecami: częste błędy i naprawy · **78** Co wysusza grę · **85** Wstrząs od wybuchu · **91** Kamera z tyłu na stoku · **100** Mdłości od kamery

**[11 Wydajność: WebGL2 i telefon](11-wydajnosc-webgl.md)**: Telefon, budżet klatki, skalowanie obrazu, pułapki WebGL2.\
136 linii. **3** Ostrość na telefonie · **10** Kafelkowe układy graficzne · **16** Automatyczna jakość · **25** Pułapki · **41** Budżety i upraszczanie z cudzych pomiarów · **51** Pomiary i pułapki z cudzych gier · **65** Silnik pod telefon od zera · **75** Telefony w liczbach · **84** Cztery pułapki telefonów z jednej dużej strony · **99** Światło z pieca w przeglądarce · **110** Rozdzielczość i równe tempo jako jeden układ · **129** Droga od otwarcia pliku do pierwszego obrazu

**[12 Diagnoza obrazu: co jest nie tak i czym to naprawić](12-diagnoza-obrazu.md)**: Objaw i przyczyna, dopasowanie do wzorca, szarpanie, wiarygodny pomiar.\
99 linii. **5** Zasada kolejności · **13** Tabela objawów · **26** Dopasowanie do obrazu wzorcowego · **35** Polowanie na usterkę · **52** Szarpanie ruchu · **60** Pomiar szybkości, któremu można wierzyć · **67** Zanim powiesz „nic się nie zmieniło” · **73** Cztery liczby, które łapią płaski kadr · **88** Wady, które wracały na 29 mapach jednej gry

**[13 Dźwięk](13-dzwiek.md)**: Szyny, głośność, muzyka reagująca na grę.\
92 linie. **5** Szyny i głośność · **12** Muzyka, która reaguje · **18** Projektowanie efektu dźwiękowego · **23** Wiatr i jazda z samego szumu · **32** Journey: dźwięk, który opowiada · **42** Stworzenia i uderzenia · **50** Miks · **58** Muzyka i cisza · **64** Czego nauczyły próby · **77** Audyt dźwięku gry „Przed burzą”, wersja z grudnia 2026 · **89** Pomysł: pustynia śpiewa

**[14 Interfejs i telefon](14-interfejs-i-telefon.md)**: Układ na telefonie, interfejs bez ramek, pierwsza klatka.\
195 linii. **3** Układ na telefonie · **11** Interfejs, który nie wygląda jak interfejs · **20** Pierwsza klatka · **25** Skargi z telefonów · **33** Napisy na żywym obrazie · **42** Dotyk w grze z widokiem z oczu · **50** Menu jako część gry · **62** Menu „Przed burzą” w liczbach · **79** O co proszą gracze gier 3D w przeglądarce · **98** Dotyk w liczbach · **107** Strona, karta i „wstecz” · **114** Co wychodzi dopiero po złożeniu menu · **124** Interfejs jazdy „Przed burzą” w liczbach · **150** Co wychodzi dopiero po złożeniu interfejsu · **165** Wzrok kątem oka · **173** Znaki w świecie gry · **180** Wielkość tekstu z telefonu · **189** Dostępność w produkcji

**[15 Frontlines w Robloksie: jak powstał i dlaczego działa na telefonie](15-frontlines-roblox.md)**: Studium przypadku: jak pięć osób zrobiło grę o wyglądzie AAA w Robloksie i co z tego przenosi się do przeglądarki.\
118 linii. **7** Oś czasu · **27** Zespół i warsztat · **40** Praktyka widoczna w postach zespołu · **51** Wydajność według autorów · **57** Co wiadomo o silniku · **98** Co z tego brać do gry w przeglądarce · **112** Źródła

**[16 Maskowanie braków: sztuczki z wydanych gier](16-maskowanie-brakow.md)**: Katalog oszustw z wydanych gier: styki brył, sylwetki, poświaty, dym, tkaniny, niebo, zmiana szczegółowości.\
96 linii. **7** Styk dwóch brył · **16** Sylwetka zamiast wielokątów · **24** Poświata i światło, które tylko udaje objętość · **37** Dym, ogień i wybuch · **49** Woda, wodospad, piasek spływający · **56** Skrzenie · **61** Tkanina, skrzydła, chorągwie · **67** Niebo i dal · **73** Światło ustawione pod obraz · **79** Czytelność · **84** Zmiana poziomu szczegółowości · **89** Lekcja z małej gry skończonej w 650 godzin

**[21 Proces produkcji gry](21-proces-produkcji.md)**: Etapy produkcji, zakazy na każdym z nich, kiedy wchodzi która dziedzina, warunki przejścia dalej.\
115 linii. **5** Etapy w skrócie · **19** Przedprodukcja decyduje o wyniku · **32** Przebiegi zamiast „zrób poziom” · **48** Kiedy cała gra ma być w środku · **61** Szlif · **68** Kiedy wchodzi która dziedzina · **93** Kamienie milowe, które mają sens · **101** Co z tego wynika dla pracy z agentem · **107** Źródła · **111** Dwie lekcje o zmianach w połowie drogi

**[22 Gotowe narzędzia i silniki: co wziąć, kiedy i dlaczego](22-narzedzia-i-silniki.md)**: Jolt, meshoptimizer, FastNoise, Effekseer, Recast, ozz, Material Maker, Terrain3D, Voxel Tools: do czego, licencja, co zmierzono, kiedy brać.\
142 linie. **9** Tabela: jedno spojrzenie · **25** Jak wybierać · **33** Jolt Physics · **43** meshoptimizer · **57** FastNoise Lite i FastNoise2 · **73** Effekseer · **85** Recast Navigation, recast-navigation-js, navcat · **93** ozz-animation · **100** Material Maker · **107** Terrain3D · **119** Voxel Tools · **130** Praca z agentem: antialgorithm, feature-dev, claude-md-management · **137** Czego nie udało się sprawdzić

**[Źródła](zrodla.md)**: autorzy, licencje, co wolno wziąć.\
279 linii. **5** Repozytoria przeczytane w kodzie · **40** Artykuły, wykłady i strony · **100** Simon Schreibt, sztuczki z gier · **106** Game Developer, 80.lv i Codrops · **116** Proces produkcji · **128** Skille, które uczą się na sobie · **133** Dźwięk i muzyka · **149** Piasek · **156** Obiekty, skały, posągi, architektura · **167** Gotowe narzędzia i silniki · **179** Biblioteka: cudze zbiory · **183** Postać · **196** Stworzenie · **204** Stworzenie: ruch i wielkość · **209** Animacja · **222** Menu i ekrany · **240** Interfejs w czasie jazdy · **254** Pierwsze minuty i uczenie gracza · **261** Teren · **271** Efekty

## Skille

Łącznie 276 sprawdzonych. Regał to lista skilli z jednej dziedziny, z opisem i liczbą z próby.

- [Dźwięk](../.claude/skills/dyrygent/regaly/dzwiek.md): 34 z 34
- [Muzyka](../.claude/skills/dyrygent/regaly/muzyka.md): 14 z 14
- [Piasek](../.claude/skills/dyrygent/regaly/piasek.md): 24 z 24
- [Obiekty, skały, architektura](../.claude/skills/dyrygent/regaly/obiekty.md): 39 z 39
- [Postać: jeździec](../.claude/skills/dyrygent/regaly/postac.md): 22 z 25
- [Stworzenie: czerw](../.claude/skills/dyrygent/regaly/stworzenie.md): 26 z 26
- [Animacja](../.claude/skills/dyrygent/regaly/animacja.md): 20 z 20
- [Menu i ekrany](../.claude/skills/dyrygent/regaly/menu.md): 20 z 20
- [Interfejs w czasie gry](../.claude/skills/dyrygent/regaly/interfejs.md): 25 z 25
- [Pierwsze minuty](../.claude/skills/dyrygent/regaly/samouczek.md): 10 z 10
- [Teren i wydmy](../.claude/skills/dyrygent/regaly/teren.md): 17 z 17
- [Efekty](../.claude/skills/dyrygent/regaly/efekty.md): 24 z 31
- [Fizyka i zniszczenia](../.claude/skills/dyrygent/regaly/fizyka.md): 1 z 18

## Biblioteka: cudze zbiory

Leżą poza `.claude/skills/`, więc nic nie ładuje się samo. Zasady: [biblioteka/README.md](../biblioteka/README.md). Zapis, co lepiej rozwiązało zadanie, nasz przepis czy skill ze zbioru: [porownania.md](../biblioteka/porownania.md).

- **[Sposób pracy z Claude Code](../biblioteka/agent/README.md)** (2 skille): trzy zbiory o tym, jak pracuje agent: ucieczka od banalnych pomysłów, prowadzenie większej funkcji krok po kroku, porządek w `CLAUDE.md`. Kiedy używać: gdy zakładasz nowy projekt z Claude Code, planujesz większą funkcję w istniejącym kodzie albo pomysły wychodzą nijakie. W tym repozytorium te zadania prowadzą własne skille: `dyrygent`, `plan-nauki` i `przeglad-skilla`.
- **[Skille do gier na Robloksa](../biblioteka/roblox/README.md)** (40 skilli): 40 krótkich instrukcji do gry na Robloksa: od pomysłu, przez kod w Luau i ekonomię, po wydanie i aktualizacje. Kiedy używać: przy grze na Robloksa, w pokojach podanych w spisie, jako dodatkowi kandydaci obok naszych przepisów. Co wziąć, rozstrzyga próba na tym samym zadaniu. Przy „Przed burzą” zbiór na razie leży nieużywany.

## Próby większe niż jeden skill

- [kadry](proby/kadry/README.md): Kadry docelowe: najpierw obraz, potem silnik
- [piec-chmur](proby/piec-chmur/README.md): Piec na chmury i ściany pyłu

## Decyzje o samej grze

**[decyzje.md](../sandworm/studia/decyzje.md)**\
304 linie. **5** Co jest dziś złe · **17** Co musi zostać bez zmian · **24** Kierunek · **34** Mapa · **46** Budżet · **51** Decyzje z rozdziałów 03, 04, 06, 07 i 16 · **108** Ryzyka znalezione w obecnym kodzie · **115** Dźwięk · **128** Jeździec · **138** Wielkie zawalenia · **145** Głowa czerwia · **153** Ruch i otoczenie czerwia · **171** Ruch · **198** Menu i ekrany · **230** Interfejs jazdy · **256** Pierwsze minuty · **280** Teren
<!-- auto: koniec -->
