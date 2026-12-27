---
name: obiekty-latarnie-i-ogien
description: "Ogień w misach i ażurowe latarnie, które rzucają na ściany wzór gwiazd: tempo migotania z wielkości ognia, barwny płomień bez przepalenia i ciepła plama światła w chłodnym cieniu. Sięgnij, gdy scena jest w cieniu, o zmierzchu lub we wnętrzu albo gdy trzeba przyciągnąć wzrok do wejścia."
disable-model-invocation: true
metadata:
  dziedzina: obiekty
  pokoje: tresc, uroda
  sprawdzony: 2026-12-27
---

# Latarnie i ogień

## Problem

Sinus i biała plama to najczęstszy ogień w małych grach. Miga za szybko (błąd tempa do 834%), środek jest biały, a światło rozlewa się równo po ścianie i niczego nie pokazuje.

## Przepis

1. Tempo oddechu licz z wielkości: `1,5/√D` razy na sekundę. Pochodnia 10 cm pulsuje 5 razy na sekundę, misa 55 cm dwa razy, wielki stos 3 m mniej niż raz. Wolny ogień wygląda na wielki.
2. `migot(t, D, z)` dokłada do oddechu szum słabnący ku wyższym tempom i rzadkie przygaśnięcia od podmuchu. Ta sama wartość steruje jasnością płomienia i światła.
3. Płomień to trzy czworokąty z `plomien(q, t, D, z)`: kształt łzy, im wyżej, tym mocniej rozrywany szumem. Barwa idzie od ciemnej czerwieni na brzegu przez pomarańcz do żółci w środku. Bieli nie ma nigdzie.
4. Światło: `blask` z kwadratem odległości i promieniem płomienia, barwa `OGN` (1 : 0,37 : 0,085). Stawiaj je w chłodnym cieniu, inaczej go nie widać.
5. Misa zasłania światło pod sobą (`misa`). Ciemny krąg wokół postumentu sadza ogień w przestrzeni.
6. Ażurowa latarnia: `azur(kierunek, 12, rozmycie)` mnoży światło przez wzór gwiazd. Rozmycie rośnie z odległością. Jedna linijka zmienia pustą ścianę w scenę.

## Kod

float j=migot(uT,.55,aLos.x); m.swiec+=m.alb*blask(p,N,L,7.5*j,.35)*misa(normalize(p-L));
m.swiec+=m.alb*blask(p,N,LAT,13.*migot(uT,.08,.8),.12)*(.05+1.7*azur(normalize(p-LAT),12.,.03+.012*l));

## Próba

Czy ogień ma skalę, barwę i oddech, a nie jest migającą białą plamą?

| Miara | sinus i biały ogień | losowe skoki | przepis | Warunek |
|---|--:|--:|--:|---|
| błąd tempa migotania dla ognia 10 cm, 55 cm i 3 m (%) | 834 | 451 | 2,5 | < 25 |
| różnica barwy światła i cienia | 5,8 | 5,8 | 10,3 | > 9 |
| najjaśniejsze miejsca przepalone do bieli (%) | 97,4 | 97,4 | 0 | < 10 |

Sprawdzone 2026-12-27, powtórka: `node .claude/warsztat/skille.mjs proba obiekty-latarnie-i-ogien`. Ta sama brama w cieniu. Po lewej płaskie, białe światło, po prawej żywe płomienie w misach i ośmioramienne gwiazdy rzucone na mur nad ostrołukiem.

![Porównanie wariantów](wynik.webp)

## Odrzucone

Sinus o stałym tempie. Losowe skoki jasności (błąd tempa 451%, wygląda jak zwarcie). Dodawanie warstw płomienia do siebie: 97% najjaśniejszych miejsc przepalało się do bieli.

## Odbiór

- [ ] Najmocniejsze tempo w nagraniu jasności zgadza się z 1,5/√D do 25%.
- [ ] Barwa światła i cienia różni się w OKLab o co najmniej 0,09.
- [ ] W płomieniu nie ma białych pikseli.
- [ ] Ogień stoi tam, gdzie ma spojrzeć gracz, i nigdzie indziej.

## Granice

Każde światło liczy się w każdym pikselu, więc trzymaj 2–3 na ekranie i tylko w scenach w cieniu. W pełnym słońcu ognia prawie nie widać: zostaw sam płomień i drżenie powietrza. Przyzwyczajenie oka do ciemności to osobny skill.

## Źródło

[Z] próba i widmo. [S] zależność tempa pulsowania ognia od średnicy (1,5/√D) znana z badań pożarów, zapisana z pamięci, do potwierdzenia w źródle. [K] płomień z prostej maski i zniekształcenia, migotanie żaru sinusem z szumem, fałszywe cienie w ruchu: Campfire VFX, 80.lv. [S] pochodnia w Uncharted 4 jako siatka ze zniekształceniem i fresnelem.
