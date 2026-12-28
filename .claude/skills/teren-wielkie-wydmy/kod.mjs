// Fale ziemi na horyzoncie: jeden rząd wydm po każdej stronie, który co półtora kilometra wznosi się wysoko, a pomiędzy opada do zera. Lewa strona ma szczyt tam, gdzie prawa przerwę, więc w kadrze zawsze stoi coś bliskiego i coś dalekiego.
import { szum } from '../teren-szum-bez-kratki/kod.mjs';
import { Korytarz } from '../teren-korytarz-trasy/kod.mjs';
// gora: co ile metrów wysoka wydma po tej samej stronie; dno: jaka część wysokości zostaje w przerwie; nierowno: jak bardzo szczyty odchodzą od równego rytmu
export const fala = ({ gora = 1500, dno = 0, nierowno = 1.2 } = {}) => (s, strona) => dno + (1 - dno) * (.5 + .5 * Math.sin(s / gora * 6.28319 + (strona > 0 ? 0 : 3.14159) + nierowno * szum(s / 1700, strona * 3.7)));
export class Fale extends Korytarz { constructor(pas, { gora, dno, nierowno, ...o } = {}) { super(pas, { fala: fala({ gora, dno, nierowno }), ...o }); } }
