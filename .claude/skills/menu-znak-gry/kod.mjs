// Znak „Przed burzą”: kadr z ekranu tytułowego sprowadzony do trzech plam – ciemna burza, jasny piasek i czerwona peleryna z głową. Ten sam rysunek w ikonie, na karcie przeglądarki i obok nazwy.
export const BARWY = { burza: '#5b3b29', piasek: '#ffc266', szal: '#cf1710', glowa: '#1c0e07' };
// rysunek w polu 64 × 64. Peleryna ma jedną trzecią pola i dochodzi do dołu: to ona zostaje w pamięci. Między nią a głową jest szczelina, żeby znak działał w jednej barwie
export const PELERYNA = 'M28.4 17.6C33.6 15.4 40 15.8 44 18.6C46.6 28 53.4 36.4 52.8 47.6C52.4 53.4 48.6 57.2 43.6 59.4C38.4 57 33.6 58.4 29.4 61.6C21.6 59.2 13.4 63.4 3.6 60.2C11.4 57 17.4 52.4 19.2 44.4C21.4 34.4 23.6 25 28.4 17.6Z';
export const GLOWA = 'M36.4 1.6A6.5 6.5 0 1 1 36.3 1.6Z';
export const HORYZONT = 39;
export const znak = ({ burza = BARWY.burza, piasek = BARWY.piasek, szal = BARWY.szal, glowa = BARWY.glowa, px = 64, promien = 0 } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${px}" height="${px}">${burza ? `<clipPath id="k"><rect width="64" height="64" rx="${promien}"/></clipPath><g clip-path="url(#k)"><path fill="${burza}" d="M0 0H64V64H0Z"/><path fill="${piasek}" d="M0 ${HORYZONT}H64V64H0Z"/></g>` : ''}<path fill="${szal}" d="${PELERYNA}"/><path fill="${glowa}" d="${GLOWA}"/></svg>`;
// jedna barwa: do pieczątek, powiadomień i druku. Zostaje sama postać
export const jednobarwny = (barwa = '#fff', o = {}) => znak({ burza: null, szal: barwa, glowa: barwa, ...o });
// do <link rel="icon"> w jednym pliku HTML
export const ikona = (o = {}) => 'data:image/svg+xml,' + encodeURIComponent(znak({ promien: 12, ...o }));
