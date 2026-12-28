// Pismo rośnie razem z ustawieniem telefonu, z powiększeniem strony i z własną opcją gry, a ekran się przebudowuje, zamiast ucinać. Szerokość ekranu liczona w rem mówi, ile liter się zmieści, bez względu na to, kto powiększył.
// 1. Bez tego znacznika w <head> telefon nie ruszy pisma na stronie. Działa też, gdy gra jest w ramce
export const META = '<meta name="text-scale" content="scale">';
export const NAJ = 40; // px: od tej wielkości pismo jest już duże i nie musi rosnąć dalej
export const rozmiar = (px) => (px >= NAJ ? `min(${px}px,${+(px / 3.6).toFixed(2)}vmin)` : `min(${px / 16}rem,${NAJ}px)`);
// 2. gotowy arkusz stylów: pismo z px na rem, a układ poziomy tylko dla telefonu obróconego (sama mała wysokość znaczy też powiększoną stronę w pionie)
export const naRem = (css) => css.replace(/font-size:\s*([\d.]+)px/g, (_, p) => `font-size:${rozmiar(+p)}`).replace(/(font:[^;}]*?)([\d.]+)px/g, (_, a, p) => a + rozmiar(+p)).replace(/@media ?\(max-height:480px\)\{/g, '@media (max-height:480px) and (orientation:landscape){');
// 3. ekran jazdy: przyciski, paski i odstępy zostają tej samej wielkości w ręku także po powiększeniu strony, rośnie tylko pismo. Liczy od najwęższego telefonu, 360 px
export const wReku = (css) => css.replace(/(font-size:[^;}]*|font:[^;}]*|-webkit-text-stroke:[^;}]*|text-shadow:[^;}]*|@media[^{]*|@supports[^{]*)|(?<![-\w.])([\d.]+)px/g, (m, pomin, n) => (pomin || +n < 5 ? m : `min(${n}px,${+(n / 3.6).toFixed(2)}vmin)`));
// 4. przebudowa: dopisz ZA wszystkimi stylami. Nigdy nie ustawiaj html{font-size} w px, bo to kasuje ustawienie telefonu
export const css = `html{font-size:calc(100%*var(--pismo,1))}
.uj,.pz,.us,.wy{container-type:size}
.uj{--pa:min(3rem,64px,17vmin);--p1:min(1.5rem,40px);--p2:min(1.25rem,40px)}.uj .uj-pa{width:var(--pa);height:var(--pa);padding:calc(var(--pa)*.15)}.uj .uj-pa svg{width:100%;height:100%}
.uj .uj-pk{right:calc(var(--pra) + var(--pa) + min(14px,3.9vmin));top:calc(var(--gor) + (var(--pa) - var(--p1))/2)}
.uj .uj-ko{max-width:calc(100% - 2*var(--lew))}
@container (max-width:18.5rem){.uj .uj-pk{right:var(--pra);top:calc(var(--gor) + var(--pa) + 6px)}.uj .uj-se{top:calc(var(--gor) + var(--pa) + var(--p1) + 14px)}.uj .uj-ko,.uj .uj-ak{top:max(27%,calc(var(--gor) + var(--pa) + var(--p1) + var(--p2) + min(48px,13vmin)))}}
@container (orientation:landscape){.uj .uj-ko,.uj .uj-ak{top:calc(var(--gor) + min(56px,15vmin) + var(--p2))}.uj .uj-ko{max-width:46%}}
.pz-dol,.us-dol,.wy-dol{max-height:100%;overflow-y:auto}.pz-dol>*,.us-dol>*,.wy-dol>*{flex:none}.wy-dol{justify-content:flex-start!important}.pz-dalej,.us-ok,.wy-r{position:sticky;bottom:0;z-index:1}.pz-dalej,.us-ok{box-shadow:0 26px 0 4px rgb(22,12,7)}
@container (max-width:21rem){.pz-rzad{grid-template-columns:1fr}.wy-m{flex-direction:column}}
.op{flex-wrap:wrap}.op-z{width:.8em;height:.8em}@container (max-width:22rem){.us .op{font-size:min(1.0625rem,40px)}.us .op-w button{font-size:min(1rem,40px)}}@container (max-width:18.5rem){.op-w{width:100%;grid-auto-flow:row}}
.wy-w{flex-wrap:wrap}.wy-p{min-width:6rem}.wy-dol>:first-child,.pz-dol>:first-child,.us-dol>:first-child{margin-top:auto!important}`;
// 5. własna opcja: mnoży ustawienie telefonu, a nie zastępuje go
export const OPCJA = [['1', 'Jak w telefonie'], ['1.3', 'Większe'], ['1.6', 'Największe']];
export const ustaw = (v, okno = window) => okno.document.documentElement.style.setProperty('--pismo', v);
export const skala = (okno = window) => parseFloat(okno.getComputedStyle(okno.document.documentElement).fontSize) / 16;
