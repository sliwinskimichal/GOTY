# Rzeźbienie z pola odległości

Narzędzia bez zależności (Node 22): kształt opisany wzorem → siatka → uproszczenie → jeden plik tekstowy do wklejenia w grę. Nie są jeszcze używane przez grę.

```
node rzezb.mjs <katalog> <nazwa> [mnożnik oczka]   # jeden model do <katalog>/<nazwa>.json
node pakuj.mjs <katalog> ../../src/js/dane.js      # wszystkie modele do jednego pliku
```

| Plik | Rola |
|---|---|
| `sdf.mjs` | kształty podstawowe, gładkie łączenie, szum |
| `siatka.mjs` | *surface nets*, dociąganie do powierzchni, upraszczanie kwadrykami błędu, okluzja i starcie krawędzi |
| `modele.mjs` | spis modeli: pole, granice, wielkość oczka, liczba trójkątów, materiały |
| `straznik`, `glowa`, `dlon`, `budowle`, `natura` | same kształty |
| `gruz.mjs` | podział bryły na komórki, każda z prawdziwym przekrojem |
| `pakuj.mjs` | kwantyzacja, różnice, DEFLATE, base64; rozpakowuje to `src/js/inflate.js` |
| `fbx.mjs` | czytnik binarnych plików FBX (pozycje, normalne, UV, trójkąty) |
