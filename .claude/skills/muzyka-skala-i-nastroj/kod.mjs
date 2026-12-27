// Skala wybrana pod nastrój miejsca. Stopnie w centach od toniki; liczba to napięcie stopnia względem drona (0 spokój, 1 prosi o rozwiązanie).
export const SKALE = {
  bayati: { centy: [0, 150, 300, 500, 700, 800, 1000], napiecie: [0, .8, .4, .15, .1, .7, .4], nastroj: 'godność, tęsknota, otwarta przestrzeń' },
  hidzaz: { centy: [0, 100, 400, 500, 700, 800, 1000], napiecie: [0, 1, .5, .2, .1, .8, .4], nastroj: 'egzotyka z pocztówki; na krótko, jako zagrożenie' },
  dorycka: { centy: [0, 200, 300, 500, 700, 900, 1000], napiecie: [0, .5, .4, .15, .1, .4, .4], nastroj: 'droga, praca, spokojna siła' },
  frygijska: { centy: [0, 100, 300, 500, 700, 800, 1000], napiecie: [0, 1, .4, .15, .1, .8, .4], nastroj: 'groźba, burza' },
  pentatonika: { centy: [0, 300, 500, 700, 1000], napiecie: [0, .4, .15, .1, .4], nastroj: 'niewinność, znajdźki; nie da się zagrać fałszywie' } };
export const nuta = (skala, stopien, tonika = 146.83) => { const S = SKALE[skala].centy, n = S.length, o = Math.floor(stopien / n); return tonika * Math.pow(2, o + S[((stopien % n) + n) % n] / 1200); };
// najspokojniejszy sąsiad danego stopnia: tam kończ frazę
export const rozwiazanie = (skala, stopien) => { const N = SKALE[skala].napiecie, n = N.length, g = (k) => N[((k % n) + n) % n]; return g(stopien - 1) <= g(stopien + 1) ? stopien - 1 : stopien + 1; };
