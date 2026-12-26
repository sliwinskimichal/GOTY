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
