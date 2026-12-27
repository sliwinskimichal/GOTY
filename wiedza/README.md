# Wiedza: jak robić piękne gry w przeglądarce z agentem AI

**Szukasz czegoś konkretnego? Otwórz [MAPA.md](MAPA.md).** Co już jest poznane, a co nie: [PLAN-NAUKI.md](PLAN-NAUKI.md). Gotowe przepisy na małe rzeczy: folder `.claude/skills/`.

Notatki ze studiów nad tworzeniem gier. Powstają przy pracy nad „Przed burzą” (folder `sandworm/`), ale są spisane tak, żeby dało się ich użyć w dowolnym innym projekcie. Decyzje dotyczące samej gry leżą osobno, w `sandworm/studia/`.

## Skąd wiadomo, że to prawda

Nie wszystko tu jest tak samo pewne, dlatego punkty mają znaczniki:

- **[Z]** zmierzone albo sprawdzone w tym repozytorium,
- **[K]** przeczytane wprost w kodzie lub dokumentacji autora,
- **[S]** ze streszczenia wyszukiwarki albo z drugiej ręki; sprawdzić przed użyciem.

Pełna lista źródeł z licencjami: [zrodla.md](zrodla.md).

## Działy

| Plik | O czym |
|---|---|
| [01-praca-z-agentem.md](01-praca-z-agentem.md) | Jak ludzie robią gry z Claude Code i Codexem, co daje najlepsze efekty, jak obejść ograniczenia |
| [02-obraz-i-swiatlo.md](02-obraz-i-swiatlo.md) | Ekspozycja, barwy, mgła, poświata, promienie słońca, pomiar kadru |
| [03-niebo-i-chmury.md](03-niebo-i-chmury.md) | Chmury objętościowe, wypiekane panoramy, burza |
| [04-piasek-teren-skaly.md](04-piasek-teren-skaly.md) | Wydmy, zmarszczki, brokat piasku, warstwy skał |
| [05-modele-i-tekstury.md](05-modele-i-tekstury.md) | Darmowe skany i tekstury, rzeźbienie z pola odległości, pakowanie siatek do jednego pliku |
| [06-efekty.md](06-efekty.md) | Siedem cech gotowego efektu, czasy uderzenia, kurz, rozpad, pióropusze piasku |
| [07-kierunek-artystyczny.md](07-kierunek-artystyczny.md) | Kompozycja, skala, punkty widokowe, scenariusz barwny |
| [08-postacie-i-animacja.md](08-postacie-i-animacja.md) | Olbrzymy, ciężar, ruch wtórny |
| [09-poziom-i-tempo.md](09-poziom-i-tempo.md) | Rytm, trudność, uczenie bez słów |
| [10-kamera-i-czucie.md](10-kamera-i-czucie.md) | Kamera, reakcja, wstrząs, stop-klatka: konkretne liczby |
| [11-wydajnosc-webgl.md](11-wydajnosc-webgl.md) | Telefon, budżet klatki, skalowanie obrazu, pułapki WebGL2 |
| [12-diagnoza-obrazu.md](12-diagnoza-obrazu.md) | Objaw i przyczyna, dopasowanie do wzorca, szarpanie, wiarygodny pomiar |
| [13-dzwiek.md](13-dzwiek.md) | Szyny, głośność, muzyka reagująca na grę |
| [14-interfejs-i-telefon.md](14-interfejs-i-telefon.md) | Układ na telefonie, interfejs bez ramek, pierwsza klatka |
| [15-frontlines-roblox.md](15-frontlines-roblox.md) | Studium przypadku: jak pięć osób zrobiło grę o wyglądzie AAA w Robloksie i co z tego przenosi się do przeglądarki |
| [16-maskowanie-brakow.md](16-maskowanie-brakow.md) | Katalog oszustw z wydanych gier: styki brył, sylwetki, poświaty, dym, tkaniny, niebo, zmiana szczegółowości |
| [21-proces-produkcji.md](21-proces-produkcji.md) | Etapy produkcji, zakazy na każdym z nich, kiedy wchodzi która dziedzina, warunki przejścia dalej |
| [22-narzedzia-i-silniki.md](22-narzedzia-i-silniki.md) | Jolt, meshoptimizer, FastNoise, Effekseer, Recast, ozz, Material Maker, Terrain3D, Voxel Tools: do czego, licencja, co zmierzono, kiedy brać |

## Zasada nadrzędna

Telefon ma budżet milisekund, a agent budżet godzin. Przy każdym efekcie najpierw pytanie: czy da się to policzyć wcześniej i tylko odczytać?

## Jak użyć w innym projekcie

1. Skopiuj foldery `wiedza/` i `.claude/` do repozytorium projektu. Do gry na Robloksa weź też `biblioteka/`, resztę opisuje [README zbioru](../biblioteka/roblox/README.md).
2. W pliku instrukcji projektu (`AGENTS.md` albo `CLAUDE.md`) dopisz jedno zdanie: „Zanim zaczniesz pracę nad grą, otwórz `wiedza/MAPA.md`”.
3. W `.claude/warsztat/nauka.json` zmień chronione ścieżki albo ustaw `"otwarta": false`. Inaczej hook będzie blokował kod gry.
4. Wyczyść `.claude/skills/dyrygent/gdzie-jestesmy.md`: opisuje ten projekt.
5. Punkty **[S]** traktuj jak podpowiedź, a nie jak fakt.

## Jak dopisywać

Jeden punkt to jedna rzecz, którą da się zastosować: co zrobić, z jaką liczbą, skąd to wiadomo. Bez ogólników. Jeżeli coś okazało się nieprawdą, popraw punkt zamiast dopisywać drugi.
