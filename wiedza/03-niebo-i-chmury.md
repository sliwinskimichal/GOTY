# Niebo i chmury

## Trzy drogi, od najdroższej do najtańszej

1. **Marsz promienia co klatkę** (Nubis w Horizon Zero Dawn: ok. 2 ms na konsoli **[S]**). Na telefonie tylko w małej rozdzielczości i kafelkami rozłożonymi na wiele klatek.
2. **Panorama odświeżana kafelkami.** Niebo zmienia się wolno, więc wystarczy liczyć po kawałku. **[K]** (michaelheina, gokayfem)
3. **Wypiek w najwyższej jakości przed wydaniem gry**, rozłożony na składowe: światło słońca, światło nieba, przezroczystość, błyskawica. W grze składa się je z bieżącym kolorem słońca za 1–2 odczyty tekstury, a ruch dodaje dwufazowa adwekcja mapą przepływu. Tą metodą zrobiono nieba w The Last of Us. **[S]** Dla telefonu to najlepszy stosunek wyglądu do kosztu.

## Przepis A: chmury z szumu i mapy pogody (gokayfem/shader-skills, MIT) **[K]**

Metoda Schneidera (Horizon Zero Dawn, 2015) i Hillaire'a (2016).

- **Dane:** `shape` 128³ RGBA8 (R Perlin-Worley, GBA Worley 4/8/16), `detail` 32³ (Worley 2/4/8), `weather` 512² (R gdzie, G jaki rodzaj, B cirrusy w smugach). W WebGL2 wypiekać warstwami przez `framebufferTextureLayer`.
- **Kluczowa sztuczka:** każdy szum rozciągnąć do pełnego 0..1 po percentylach, a pokrycie liczyć z rangi wartości mapy pogody (dystrybuanty). Dopiero wtedy „pokrycie 0,6” daje naprawdę 60% nieba.
- **Gęstość:** `local = rank + 2·cov − 1`; `density = remap(base·profil, 1−local, 1, 0, 1)·local`. Erozja detalem: na dole strzępki, na górze kalafiory, siła 0,25–0,55, dwa rozmiary: ok. 100 m i ok. 25 m.
- **Profil wysokości:** cumulus ma płaską podstawę `smoothstep(0; 0,07)` i czubek `1−smoothstep(0,6; 1)`.
- **Światło:** 4 oktawy wielokrotnego rozpraszania (siła ×0,5, głębokość ×0,45, szerokość ×0,5), faza dwugarbna g = 0,8 i −0,25 z wagą 0,7, „proszek” `1−exp(−σ·120)` tylko od strony przeciwsłonecznej. Od dołu dochodzi słońce odbite od ziemi: dlatego spody prawdziwych chmur są szare, a nie czarne. Nad pustynią ten człon jest ciepły.
- **Marsz:** próbki zagęszczone blisko (`s^1,6`), najpierw tania gęstość, potem dokładna, koniec przy przepuszczalności < 0,01. Do panoramy 32–52 kroki i 3–4 kroki do słońca.

## Przepis B: chmura rzeźbiona z elipsoid (lovisdotio/cloud-lab, MIT) **[K]**

Czysty WebGL2, bez bibliotek, jakość filmowa. Osiem gotowych rodzajów, w tym `supercell`, `mammatus` i `sea` (morze chmur).

1. Procesor układa elipsoidy (kłęby) i skleja je gładką sumą w pole odległości 112×80×112. Kowadło, wieże i półki to po prostu lista elipsoid z ziarnem losowania.
2. Shader zgina współrzędne szumem i podgryza brzeg w trzech skalach. Suche kieszenie między wieżami wpuszczają słońce do środka, a poziom kondensacji spłaszcza tylko spód. Wynik: objętość 160×112×160.
3. Pamięć światła 96×72×96, cztery kanały: widoczność słońca (15 kroków rosnących ×1,304), otwarcie na niebo (4 próbki w górę z coraz grubszych mipmap), oświetlona masa sąsiadów, otwarcie od dołu.
4. Marsz promienia kamery. Wielokrotne rozpraszanie z samej grubości optycznej τ:
   `(0,406+0,103μ)·e^(−0,32τ) + (0,221+0,02μ)·e^(−0,094τ) + 0,068·e^(−0,034τ)`, gdzie μ to cosinus kąta do słońca.
   Sąsiednie kłęby świecą na siebie: oświetlona masa z mipmapy 2 (×0,31) i 3,6 (×0,52).
5. Faza: `0,22 + 0,335·HG(0,64) + 0,043·HG(0,89) + 0,13·HG(−0,28)`.
6. Smugi w powietrzu: 13–28 próbek wzdłuż promienia, widoczność słońca z tej samej pamięci światła.

Po erozji pole odległości przestaje być bezpieczną odległością. Przeskakiwanie pustki dużym krokiem gubi cienkie strzępki. **[K]**

## Jak chmury mają wyglądać

- Jedna masa, a nie „wycinki”: niska częstotliwość pod komórkami pokrycia, kłęby rzędu 10 km, erozja ok. 0,40. **[K]**
- Jasna korona od słońca, brzuchy szaroniebieskie (0,30; 0,33; 0,39), nie brudnoszare. **[K]**
- Druga, rzadka warstwa wysoko i cirrusy z włókien. Nubis: stratusy w 3D, cirrusy w 2,5D. **[S]**
- **Trzy pułapki cirrusów** opisane w kodzie Claude-of-Duty: (1) włókna o stałym kierunku zbiegają się perspektywicznie w jeden punkt i robią „eksplozję gwiazdy”; (2) pełny obrót kierunku zamienia je w linie papilarne; (3) próg na grzbietach szumu daje długie pociągnięcia pędzla. Lekarstwo: **kształt** plamy z izotropowego szumu, a włókna tylko zmieniają jej jasność w granicach 0,35–1,2; dwie rodziny włókien pod kątem 75°. **[K]**
- Grzbiet szumu `1 − |2v−1|` ma ostre załamanie: dobre na kalafior cumulusa, złe na cirrusy. Tam `1 − (2v−1)²`. **[K]**
- Chmury przy horyzoncie są kilkadziesiąt kilometrów dalej. Bez wtopienia w mgłę zlewają się w twardą szarą ścianę. **[K]**
- Zachmurzenie, od którego zależy przyciemnienie słońca, liczyć prostą funkcją dostępną i w shaderze, i w JavaScripcie. Wtedy cień pada dokładnie wtedy, gdy chmura naprawdę zasłania słońce. **[K]**
- Fazę rozpraszania pomnożyć przez 4π, żeby światło słońca i światło nieba miały tę samą skalę. Bez tego chmury są płaskie. **[K]** (gokayfem)

## Burza i ściana pyłu

- Światło na chmurach, szaroniebieski odcień i słoneczna szczelina. Błysk to 2–3 impulsy w masie chmury, grzmot 2–4 s później. **[K]**
- Haboob: gotowego opisu nikt nie opublikował. Typowa mieszanka to duże cząstki, gęsta mgła objętościowa kolorowana punktami i szum wirowy, a przed ścianą piasek strzelający do przodu. **[S]**
- Burza w „Fury Road” to ok. 7 warstw kurzu, a trąby są osobnymi symulacjami. **[S]**
- Trąba piaskowa: obrót przez dwufazową adwekcję (ok. 6 s), nie `omega·t`, bo szum zwija się w paski. **[K]**
