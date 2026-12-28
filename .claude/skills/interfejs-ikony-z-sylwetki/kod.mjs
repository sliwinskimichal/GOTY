// Pełne sylwetki zamiast cienkich konturów. Ten sam znak na przeszkodzie i na przycisku, którym się ją pokonuje, więc gracz dopasowuje kształt, zamiast czytać.
import { BARWY } from '../interfejs-jedno-znaczenie-koloru/kod.mjs';
// Ścieżki w kwadracie 24 × 24 o środku w zerze, wypełnianie „evenodd”; najcieńsza część ma 4 jednostki
export const IKONY = {
  nurkuj: 'M-9.5-9 0-1.500 9.500-9v5.200L0 3.700-9.500-3.800ZM-9.500-.5 0 7 9.500-.5v5.200L0 12.200-9.500 4.700Z',
  skocz: 'M-9.500 9 0 1.500 9.500 9V3.800L0-3.700-9.500 3.800ZM-9.500.5 0-7 9.500.5V-4.700L0-12.200-9.500-4.700Z',
  omin: 'M-9-9.500-1.500 0-9 9.500h5.200L3.700 0-3.800-9.500ZM-.5-9.500 7 0-.5 9.500h5.200L12.200 0 4.700-9.500Z',
  ostroga: 'M1-11.500C1.600-7 8-4.400 8 2 8 7.300 4.400 11 0 11S-8 7.400-8 2.600C-8-1.200-5.500-3.200-4.700-6-3.100-5-2.200-3.700-2-2-.2-4.200 1-7.400 1-11.500Z',
  bursztyn: 'M0-12 4.200-6V10.500H-4.200V-6ZM-6-3.500V10.500H-11.500V2.500ZM6-3.500 11.500 2.500V10.500H6Z',
  spojrz: 'M0-8C-7-8-12 0-12 0S-7 8 0 8 12 0 12 0 7-8 0-8ZM0-5.300A5.300 5.300 0 1 1 0 5.300 5.300 5.300 0 0 1 0-5.300ZM0-2.800A2.800 2.800 0 1 0 0 2.800 2.800 2.800 0 0 0 0-2.800Z',
  dzwon: 'M0-11.500a2 2 0 0 1 2 2.200C5.300-8.400 7.200-5.600 7.200-2V3.500L10 7.500H-10L-7.200 3.500V-2C-7.200-5.600-5.300-8.400-2-9.300A2 2 0 0 1 0-11.500ZM-3.400 8.800H3.400A3.500 3.500 0 0 1-3.400 8.800Z',
  pauza: 'M-7-9h5V9h-5ZM2-9H7V9H2Z',
  odnowa: 'M0-8.700A8.700 8.700 0 1 0 8.700 0H4.400A4.400 4.400 0 1 1 0-4.400V-.4L7.200-6.400 0-12Z',
};
export const NAJMNIEJ = 24; // px CSS razem z płytką; mniejszy znak zostaw tylko tam, gdzie gracz patrzy wprost
// gotowy znak na ciemnej płytce o zaokrąglonych rogach. Na przycisku, który sam jest ciemny, podaj plytka: 0. Podpis dla czytników, bo znak nie ma tekstu
export const ikona = (nazwa, px = 40, { barwa = BARWY.wiedz, plytka = .8, podpis = '' } = {}) => `<svg width="${px}" height="${px}" viewBox="-13 -13 26 26" ${podpis ? `role="img" aria-label="${podpis}"` : 'aria-hidden="true"'}>${plytka ? `<rect x="-13" y="-13" width="26" height="26" rx="5" fill="${BARWY.tlo}" fill-opacity="${plytka}"/>` : ''}<path d="${IKONY[nazwa]}" fill="${barwa}" fill-rule="evenodd"/></svg>`;
