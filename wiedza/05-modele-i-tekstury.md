# Modele i tekstury bez grafika i bez generatora

## Darmowe źródła, które da się pobrać z samego GitHuba

| Co | Gdzie | Licencja |
|---|---|---|
| 12 skanów rzeźb muzealnych, 14–21 tys. trójkątów, z mapami normalnych, okluzji i krzywizny | `keijiro/ThreeDScans` | „These models are not copyrighted, and thus you can use them without restriction.” (`Acknowledgement.txt`). Autor skanów: Oliver Laric. Uwaga: część kart na MyMiniFactory ma sprzeczną etykietę BY-NC-SA. **[K]** |
| Tekstury kamienia i piaskowca CC0 z Poly Haven | kopie w cudzych repozytoriach; szukać po nazwie pliku, np. `cliff_side_nor_gl_2k.jpg` | CC0 (Poly Haven) **[K]** |
| Skany z polskich muzeów (ponad 1000) | opis na CG Channel | sprawdzić przy każdym modelu **[S]** |

Jak szukać: `gh api -X GET search/code -f q='filename:rock_face_03'`. Zapytania z 2–3 słów działają, długie nie zwracają nic. **[Z]**

## Rzeźbienie z pola odległości (narzędzia w `sandworm/tools/rzezba/`) **[Z]**

Agent nie narysuje modelu, ale potrafi go opisać wzorem. Łańcuch, który tu działa:

1. `sdf.mjs`: kształt jako pole odległości, z gładkimi połączeniami i materiałami.
2. `siatka.mjs`: siatka metodą *surface nets*, wierzchołki dociągnięte do powierzchni, potem upraszczanie kwadrykami błędu. Osobna, rzadsza siatka na daleki plan.
3. Okluzja i starcie krawędzi policzone w polu i zapisane w wierzchołkach.
4. `pakuj.mjs`: pozycje i normalne jako różnice kolejnych wartości, indeksy jako odległość od najwyższego znanego wierzchołka, na końcu DEFLATE i base64.

Wynik: 13 modeli z dwoma poziomami szczegółów, ok. 1,28 MB tekstu w pliku, rozpakowanie 42 ms na komputerze.

- Dobre do: architektury, skał, czaszek, wraków, kopuł.
- Słabe do: twarzy i dłoni. Tu skan muzealny wygrywa bez dyskusji.
- Poziomy szczegółów z jednej siatki pękają. Osobna siatka na daleki plan jest prostsza i ładniejsza.

## Mapy detalu w jednym pliku HTML

- Skan bez mapy normalnych traci połowę uroku. Cztery kanały (normalna x, normalna y, okluzja, krzywizna) mieszczą się w jednym obrazie WebP jako cztery ćwiartki, ok. 0,5–0,7 MB na posąg w 1024². **[Z]** szacunek z prób pakowania
- W przeglądarce: `createImageBitmap(new Blob([bajty], {type: 'image/webp'}))` i jeden przebieg GPU, który składa ćwiartki w RGBA8 z mipmapami. **[K]**

## Czego nie brać

- Popularne modele testowe (króliki, smoki, `common-3d-test-models`) mają różne, często niekomercyjne licencje. Sprawdzać każdy osobno. **[Z]**

## Kiedy model wygląda na zrobiony byle jak **[K]** (insect-world, img2threejs)

- Równe odstępy i pierścień jednakowych kulek to podpis lenistwa. Rozrzucać wielkości, kąty i przerwy.
- Ciemna plama na jasnym czyta się jako brud, a nie jako konstrukcja.
- Krawędzie muszą mieć ścięcie, bo dopiero ono łapie ruchomy połysk.
- Zanim dojdzie detal, sprawdzić trzy ujęcia: szara glina, widok z ukosa, samo światło główne.
- Prosta forma (jajo, kula, kamień) potrzebuje albo rozpoznawalnej powierzchni, albo prawdziwego otoczenia.
- Głębia jednej rzeczy bije liczbę rzeczy: goście wystawy z 63 gatunkami oglądali pięć, sześć.

## Słownik brył i kolejność pracy (wolffe/three.js-skills, MIT) **[K]**

- Zanim powstanie kod, nazwać operację: wyciągnięcie po krzywej, przejście między przekrojami, obrót profilu, wyciągnięcie z grubością, zaokrąglenie, ścięcie, wcięcie, skorupa, szczelina między płytami. Nazwa operacji daje lepszą bryłę niż opis wyglądu.
- Kolejność: sylwetka → proporcje → duże powierzchnie → krzywizna → konstrukcja → części, które coś robią → drobiazgi. Przeskok do drobiazgów to najczęstszy powód brzydkich modeli.
- Pytanie kontrolne: jak ktoś by to zbudował i złożył?
- Najpierw miejsce i skala: człowiek 1,8 m, drzwi 2,1 m, stopień 0,17 m. Potem grunt, niebo i światło, dopiero potem bryły, materiały, zarastanie, pogoda, na końcu postać.

## Drzewo na jednej karcie (Versant, MIT) **[K]**

- Rzecz obrotowo symetryczna wystarcza na jednym kwadracie obracanym do kamery wokół pnia. Wygięcie karty w łuk daje linię styku z ziemią i poprawne zasłanianie.
- Normalna z położenia w poprzek karty (na zewnątrz od osi, lekko w górę) i miękkie światło `dot·0,5+0,5`. Do tego ciemniej przy pniu i u dołu.
- Maluje się **szkielet**: pień, okółki, opadające gałęzie, a igły i śnieg idą wzdłuż gałęzi. Rozrzucone kępki bez osi zawsze wyglądają jak mech.
- Wiatr z kwadratem wysokości, a faza z rozmiaru, nie z położenia, bo przy przesuwaniu początku świata położenie skacze.
- To samo podejście pasuje do dalekich wież, minaretów i kolumn.

## Od skanu i pola odległości do gry: droga, która się sprawdziła **[Z]**

1. **Rzeźba ze skanu** wygrywa z rzeźbą z pola odległości: twarz i fałdy są prawdziwe. Pole odległości zostaje dla skał, architektury, czaszki i wraku.
2. **Odchudzenie do 5000 trójkątów**, dopiero potem nowa mapa z 84 dużych płatów. Automatyczna mapa skanu ma ponad 1500 płatów i prawie każdy wierzchołek leży na szwie.
3. **Normalne w układzie płata**, a nie wierzchołka. Światło jest wtedy takie samo na każdym poziomie szczegółu i nawet 900–1600 trójkątów trzyma twarz z 17 metrów.
4. **Wersja daleka na tej samej mapie.** Posąg: 25 KB bliska, 12 KB daleka, 146 KB mapa.
5. **Pakowanie:** 4,1 bajta na trójkąt. Surowe tablice binarne pakują się gorzej niż tekst JSON (15,7 wobec 12,5), dopiero różnice między sąsiadami i kolejność wierzchołków robią różnicę.
6. **Podmiana modelu:** odległość z błędu w pikselach, rozproszenie przez 0,3 s i jeden stały cień. Z 44% skaczących pikseli zostaje 0,5%.

Mapa normalnych prawie dorównuje prawdziwej głębi w świetle bocznym (73 wobec 82%), ale w najgorszym świetle zawodzi (20 wobec 43%). Relief, który ma być widoczny zawsze, musi być w siatce.

## Pułapki, które kosztowały najwięcej czasu przy obiektach **[Z]**

- **Miara może kłamać.** „2% zmienionych pikseli” dostała ściana zamieniona w kolce. Dwa razy pomiar czytał obraz o innym rozmiarze, niż zakładał. Zanim uwierzysz liczbie, porównaj wzorzec z nim samym i z jego sąsiadem, a potem obejrzyj obraz.
- **Pudełko siatki** zgadnięte z głowy obcina bryłę. Licz je z pola.
- **Okruchy** po odchudzaniu wiszą w powietrzu. Usuwaj wyspy mniejsze niż 3% siatki.
- **Przełomy kawałków** prześwitują przez linie cięcia. Rysuj je dopiero, gdy kawałek ruszy.
- **Dwie siatki w mapie cieni** podczas podmiany robią plamy. Cień niech rzuca zawsze ta sama, lekka i cofnięta.
- **Gałązka cieńsza niż piksel** migocze, a poszerzona robi z krzewu czarną kulę. Poszerzaj do piksela i o tyle samo zmniejszaj krycie.
- **Tkanina na sinusie** rozciąga się o 42%. Zginaj nić o stałej długości, wtedy zostaje 1,6%.
- **Drewno w kolorze piasku** znika. Musi być dwa, trzy razy ciemniejsze.

## Rzuty tekstury bez UV (Inigo Quilez) **[K]**

Dwa odczyty zamiast trzech („biplanar”): bierze się dwie osie najbardziej prostopadłe do powierzchni i pochodne liczone przed wyborem osi (`textureGrad`), inaczej na styku widać kreskę. Różnica odległości do dwóch najbliższych komórek nie jest odległością do granicy: prawdziwą daje rzut na symetralną w drugim przejściu.

## Drobne rzeczy z etapu obiektów **[K]**

- W scenie zawsze stoi człowiek i pudełka 1, 2 i 3 m. Moduły sprawdza się w silniku od razu po bryłach. (Sychov)
- Bryły bez szczegółu mają już wyglądać dobrze z najważniejszych punktów widzenia. (Brizitskiy)
- Sto tysięcy skał: szum w normalnych wyłączony w połowie odległości drugiego poziomu szczegółu oszczędza 12 odczytów na piksel. Pełne odrzucanie w każdej klatce wygrało z rozkładaniem go na raty.
- Zacienienie i wypukłość wydobywają rzeźbę kolumny bardziej niż kolor.
- Widzisz podmianę poziomu szczegółu? Przesuń próg dalej, zamiast upiększać przejście.
- Ze stojącego posągu w długiej szacie da się zrobić siedzący: ugięcie w biodrach i kolanach o 80° rozciąga krawędzie o 2,2 cm przy wzroście 1,8 m. Dwa posągi z jednego skanu. **[Z]**, tylko sprawdzone, bez próby wyglądu w scenie.
