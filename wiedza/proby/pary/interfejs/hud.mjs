// Cały interfejs jazdy złożony z 21 przepisów. Gra woła krok(m, dt) raz na klatkę; wszystko, co należy do świata, przychodzi już w px ekranu.
import { css as uCss, html as uHtml, miejsca, pilnuj } from '../../../../.claude/skills/interfejs-uklad-poziomy/kod.mjs';
import { naRem, wReku, css as duzeCss } from '../../../../.claude/skills/interfejs-wielkosc-pisma/kod.mjs';
import { Pasek } from '../../../../.claude/skills/interfejs-pasek-napiecia/kod.mjs';
import { Pogon } from '../../../../.claude/skills/interfejs-dystans-zagrozenia/kod.mjs';
import { Seria } from '../../../../.claude/skills/interfejs-seria-i-mnoznik/kod.mjs';
import { Cyfry, css as cyCss } from '../../../../.claude/skills/interfejs-cyfry-stalej-szerokosci/kod.mjs';
import { Licznik, Dopisek, liczba } from '../../../../.claude/skills/interfejs-punkty-ktore-rosna/kod.mjs';
import { Widocznosc, potrzeby } from '../../../../.claude/skills/interfejs-pojawianie-i-znikanie/kod.mjs';
import { Ostrzezenie, znak, polowa } from '../../../../.claude/skills/interfejs-ostrzezenie-o-przeszkodzie/kod.mjs';
import { PozaKadrem, pole, znacznik } from '../../../../.claude/skills/interfejs-poza-kadrem/kod.mjs';
import { IKONY } from '../../../../.claude/skills/interfejs-ikony-z-sylwetki/kod.mjs';
import { naEkranie } from '../../../../.claude/skills/interfejs-teksty-krotkie/kod.mjs';
import { Wibracja } from '../../../../.claude/skills/interfejs-wibracja/kod.mjs';
import { Ruch, css as rCss } from '../../../../.claude/skills/interfejs-mniej-ruchu/kod.mjs';
import { Pole } from '../../../../.claude/skills/interfejs-odswiezanie-oszczedne/kod.mjs';
import { BARWY, css as bCss } from '../../../../.claude/skills/interfejs-jedno-znaczenie-koloru/kod.mjs';
import { napis } from '../../../../.claude/skills/interfejs-czytelnosc-na-jasnym/kod.mjs';

// Trzy uzgodnienia, bez których części wchodzą na siebie. Próba wyłącza je po jednym i liczy, co się psuje.
export const UZGODNIENIA = { swiat: true, kolejka: true, pierwszenstwo: true };
const wlasne = `.uj{contain:strict}.uj-sw{inset:0;width:100%;height:100%;overflow:hidden}.uj-do{left:0;top:0;font-weight:700;line-height:1;white-space:nowrap;visibility:hidden;${napis(32, { barwa: BARWY.wez })}}.uj-ko,.uj-ak{visibility:hidden}.uj-ko.jest,.uj-ak.jest{visibility:visible}`;
export const css = bCss + naRem(wReku(uCss + wlasne)) + cyCss + rCss + duzeCss;
export const slowoDrgan = (e) => (e.t === 'crash' ? 'cios' : e.t === 'bell' || (e.t === 'smash' && e.e?.big) ? 'sukces' : e.t === 'smash' ? 'trafienie' : e.t === 'land' && e.close > 20 ? 'cios' : null);
const WSTRZAS = { crash: .8, smash: .35, strike: .5, bell: .2, land: .4 }, mn = (a, b, v) => (a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)));

export class Hud {
  constructor(korzen, { okno = window, nav = okno.navigator, uz = {}, akty = ['Zew', 'Aleja', 'Kanion', 'Burza', 'Wrota'], teksty = [] } = {}) {
    this.uz = { ...UZGODNIENIA, ...uz }; this.karty = akty.map((a, i) => `${['I', 'II', 'III', 'IV', 'V'][i]}. ${a}`); this.teksty = teksty; korzen.innerHTML = uHtml; const u = (this.u = korzen.firstElementChild), q = (s) => u.querySelector(s); this.q = q;
    u.insertAdjacentHTML('afterbegin', '<svg class="uj-sw" aria-hidden="true"></svg>'); u.insertAdjacentHTML('beforeend', '<div class="uj-do" aria-hidden="true"></div>'); this.doEl = q('.uj-do');
    this.pg = new Pogon(q('.pg')); this.pn = new Pasek(q('.pn')); this.se = new Seria(q('.se')); this.cy = new Cyfry(q('.uj-pk')); this.li = new Licznik(0); this.dp = new Dopisek(); this.os = new Ostrzezenie(); this.pk = new PozaKadrem(); this.wi = new Wibracja({ nav }); this.ru = new Ruch({ okno });
    this.W = { burza: new Widocznosc(q('.pg')), chwyt: new Widocznosc(q('.pn')), bursztyn: new Widocznosc(q('.uj-lu')) }; this.czysto();
    const F = (f, o) => new Pole(f, o), wlacz = (s) => (v) => { const e = q(s); if (v) e.textContent = v; e.classList.toggle('jest', !!v); }, b = q('.uj-lu').children[1]; this.fSw = F((v) => { q('.uj-sw').innerHTML = v; }); this.fDo = F((v) => { this.doEl.textContent = v; }); this.fDs = F((v) => { this.doEl.style.cssText = v; }); this.fKo = F(wlacz('.uj-ko')); this.fAk = F(wlacz('.uj-ak')); this.fLu = F((v) => { b.style.strokeDasharray = `${v * 100} 200`; b.style.stroke = v < .08 ? BARWY.uwazaj : BARWY.wez; }, { krok: .01 });
    this.uklad(); this.ob = pilnuj(u, () => this.uklad());
  }
  uklad() { const M = (this.M = miejsca(this.u, this.teksty, this.karty)), por = M.h > M.w; this.pole = this.uz.swiat ? { x: M.x0 + 18, y: M.gora.napis + 26, w: M.x1 - M.x0 - 36, h: Math.max(20, (por ? M.y1 : Math.min(M.y1, M.h - 200)) - M.gora.napis - 52) } : pole(M.w, M.h); }
  czysto() { this.p = potrzeby(); this.kol = []; this.ko = this.kaCzeka = null; this.karta = this.kaT = 0; this.dp.t = 9; this.gdzie = 0; this.Z = []; this.stl = 0; this.y0 = this.M?.gora.paski ?? 0; }
  // powrót po upadku: nic z poprzedniej próby nie zostaje na ekranie
  odNowa(punkty = 0) { this.czysto(); this.li = new Licznik(punkty); this.pn.v = this.pn.slad = 100; this.se.byla = 0; this.se.k = 9; this.fAk.ustaw(''); }
  // pilne – komunikat, po którym trzeba coś zrobić przed doS; zwykły czeka, aż zejdzie karta aktu
  mow(tekst, doS, pilne = true) { this.kol.push({ tekst, doS, pilne }); }
  akt(nr) { this.kaCzeka = this.karty[nr]; }
  // m: { t, s, x, act, v, grip, gap, fuel, score, chain, chainT, spur, robi, przed, ev, rzut(x, y, s) → {x, y, z}, f (ogniskowa w px), W (tor), rzeczy, cel }
  krok(m, dt) {
    const { uz, M } = this, { w, h } = M; this.stl = 0; this.byl = m; const chce = this.kol.length || this.kaCzeka, G = this.ko || this.karta || chce ? M.gora.napis : m.chain >= 2 ? M.gora.seria : M.gora.paski; this.y0 += (G - this.y0) * (1 - Math.exp(-dt / .05)); const y0 = G > this.y0 && G - this.y0 < 3 ? G : this.y0;
    for (const e of m.ev) { const s = slowoDrgan(e); if (s) this.wi.daj(s, m.t); if (WSTRZAS[e.t]) this.ru.wstrzasnij(e.e?.big ? 1 : WSTRZAS[e.t]); if (e.t === 'strike') this.ru.blysnij(.55, m.t); if (e.t === 'act') this.akt(e.act); if (e.t === 'reset') this.odNowa(m.score); if (e.t === 'score' && e.s !== undefined) { const p = m.rzut(e.x, e.y + 4, e.s); if (p.z > 2) this.dp.dodaj(e.p, p.x, p.y, w, h); } }
    if (m.score !== this.li.cel) this.li.dodaj(m.score - this.li.cel); this.cy.pisz(liczba(this.li.krok(dt)));
    // świat: najpierw ostrzeżenia, potem strzałka, na końcu punkty. Każde ustępuje poprzednim
    const O = this.os.krok(m.W, m.rzeczy, m.robi, dt), Z = [], naj = uz.swiat ? Math.min(90, .135 * m.f, (Math.min(M.y1 - M.gora.napis, M.x1 - M.x0) / 2 - 6) / 1.29) : 90; let sw = ''; for (const o of O) { const r = o.rzecz, p = m.rzut(o.x, r.y, r.s); if (p.z < 4) continue; const d = 2 * Math.min(r.r, 6) * m.f / p.z, /* długa płyta: znak ma szerokość ciała czerwia, nie płyty */ k = polowa(d, o.za, naj); let x = p.x, y = p.y; if (uz.swiat) { x = mn(M.x0 + k, M.x1 - k, x); y = mn(y0 + k, M.y1 - k, y); } if (uz.pierwszenstwo && Z.some((z) => Math.abs(z.x - x) < z.k + k && Math.abs(z.y - y) < z.k + k)) { this.stl++; continue; } Z.push({ x, y, k, dy: Math.hypot(x - p.x, y - p.y) }); sw += `<g data-z="${r.co}">${znak(x, y, d, r.co, o.za, m.x < r.x ? -1 : 1, naj)}</g>`; } this.Z = Z;
    if (m.cel) { const z = this.pk.krok(m.cel.X, m.cel.Y, m.cel.Z, m.f, w / 2, h / 2, this.pole, dt); if (z && !(uz.pierwszenstwo && Z.some((q) => Math.abs(q.x - z.x) < q.k + 34 && Math.abs(q.y - z.y) < q.k + 34))) { sw += `<g data-p>${znacznik(z, IKONY.dzwon)}</g>`; Z.push({ x: z.x, y: z.y, k: 34 }); } } else this.pk.jest = false; this.fSw.ustaw(sw);
    // jeden pas napisów: komunikat ma termin, więc idzie przed kartą aktu, a wisząca karta ustępuje mu po 1,2 s
    const kol = uz.kolejka; if (this.ko && ((this.ko.t += dt) > naEkranie(this.ko.tekst) || m.s > this.ko.doS + 40)) this.ko = null; const miejsce = !uz.swiat || !Z.length || M.gora.napis - y0 < 4; if (!this.ko && this.kol.length && miejsce && (!kol || !this.karta || (this.kol[0].pilne && this.kaT > 1.2))) { const q = this.kol.shift(); if (m.s < q.doS) { this.ko = { ...q, t: 0 }; if (kol) this.karta = 0; } } if (this.kaCzeka && miejsce && (!kol || !this.ko)) { this.karta = 3.6; this.kaT = 0; this.fAk.ustaw(this.kaCzeka); this.kaCzeka = null; } if (this.karta) { this.kaT += dt; this.karta = Math.max(0, this.karta - dt); } if (!this.karta) this.fAk.ustaw(''); this.fKo.ustaw(this.ko ? this.ko.tekst : '');
    // punkty przy rozbitej rzeczy: gdy miejsce zajął znak, najbliższe wolne nad nim albo pod nim
    const D = this.dp.krok(dt); if (D) { this.fDo.ustaw(D.tekst); const pw = D.tekst.length * 10 + 8, X = (v) => (uz.swiat ? mn(M.x0 + pw, M.x1 - pw, v) : v), Y = (v) => (uz.swiat ? mn(Math.max(y0, G) + 24, M.y1 - 24, v) : v), wolne = (x, y) => !uz.pierwszenstwo || !Z.some((q) => Math.abs(q.x - x) < q.k + pw && Math.abs(q.y - y) < q.k + 24), x = X(D.x); if (this.dp.t <= dt * 1.5) this.gdzie = 0; let y = Y(D.y + this.gdzie), jest = wolne(x, y); if (!jest) { const L = Z.flatMap((q) => [q.y - q.k - 28, q.y + q.k + 28]).filter((v) => Y(v) === v && wolne(x, v)).sort((a, b) => Math.abs(a - y) - Math.abs(b - y)); if (L.length) { this.gdzie = L[0] - D.y; y = L[0]; jest = true; } } this.fDs.ustaw(jest ? `visibility:visible;opacity:${D.krycie.toFixed(2)};transform:translate(${x.toFixed(0)}px,${y.toFixed(0)}px) translate(-50%,-50%) scale(${D.skala.toFixed(2)})` : 'visibility:hidden'); } else this.fDs.ustaw('visibility:hidden');
    const p = this.p({ gap: m.gap, grip: m.grip, fuel: m.fuel, ostroga: m.spur, chain: m.chain }, m.przed), st = m.act === 0; this.W.burza.krok(st || p.burza, dt); this.W.chwyt.krok(st || p.chwyt, dt); this.W.bursztyn.krok(p.bursztyn, dt);
    this.pg.krok(m.gap); this.pn.krok(m.grip, dt); this.se.krok(m.chain, Math.max(0, Math.min(1, m.chainT / 4.2)), dt); this.fLu.ustaw(m.fuel / 100); return this.ru.krok(dt, m.t);
  }
}
