---
name: interfejs-ukryj-interfejs
description: "Czyste zdjęcie z gry WebGL: interfejs znika, a obraz zapisywany jest w tej samej klatce, w której powstał, w większej rozdzielczości. Sięgnij, gdy dodajesz tryb zdjęcia, udostępnianie kadru albo zrzuty do materiałów o grze."
disable-model-invocation: true
metadata:
  dziedzina: interfejs
  pokoje: szlif, wydanie
  sprawdzony: 2026-12-28
---

# Zdjęcie bez interfejsu

## Problem

`canvas.toBlob()` zawołane poza rysowaniem daje pustą kartkę w 100% prób, bo przeglądarka czyści płótno po pokazaniu klatki. Zrzut ekranu telefonu ma zawsze interfejs w kadrze.

## Przepis

1. `ukryj()` chowa cały interfejs przez `visibility`. Układ się nie zmienia, więc powrót nie szarpie.
2. `zrob()` rysuje klatkę i od razu woła `toBlob`, bez `await` i bez `requestAnimationFrame` pomiędzy.
3. Na czas zdjęcia płótno rośnie półtora raza, najwyżej do 4096 px, i wraca do swojej wielkości nawet po błędzie.
4. `wyslij()` otwiera udostępnianie telefonu, a gdy go nie ma, zapisuje plik.
5. Nie włączaj `preserveDrawingBuffer`: kosztuje kopię obrazu w każdej klatce całej gry.

## Kod

const z = new Zdjecie(plotno, () => gra.rysuj(), interfejs, { nazwa: 'przed-burza' }); z.ukryj(true); await z.wyslij(await z.zrob()); z.ukryj(false);

## Próba

Czy zdjęcie z gry coś zawiera, i czy nie ma na nim interfejsu?

| Miara | zwykła wersja | po następnej klatce | zrzut ekranu telefonu (z interfejsem) | przepis | Warunek |
|---|--:|--:|--:|--:|---|
| puste zdjęcia (%) | 100 | 100 | 0 | 0 | < 1 |
| zdjęcia z interfejsem w kadrze (%) | 0 | 0 | 100 | 0 | < 1 |
| szerokość zdjęcia (px) | 618 | 618 | 412 | 927 | > 900 |
| gra zepsuta po zdjęciu (rozdzielczość, interfejs) | 0 | 0 | 0 | 0 | < 0,5 |

Sprawdzone 2026-12-28, powtórka: `node .claude/warsztat/skille.mjs proba interfejs-ukryj-interfejs`.

## Odrzucone

Czekanie na następną klatkę i dopiero potem `toBlob`: też 100% pustych zdjęć.

## Odbiór

- [ ] Zdjęcie zrobione w pauzie i w ruchu wygląda tak samo jak gra.
- [ ] Po zdjęciu gra ma tę samą rozdzielczość co przed nim.
- [ ] Anulowanie okna udostępniania niczego nie psuje.

## Granice

`rysuj()` musi brać wielkość z płótna i powiększyć swoje bufory. Sprawdzone na prostej scenie, nie na całym silniku gry.

## Źródło

[Z] po 12 zdjęć na wersję: puste 100 → 100 → 0 (zrzut ekranu) → 0%, z interfejsem 0 → 0 → 100 → 0%, szerokość 618 → 618 → 412 → 927 px.
