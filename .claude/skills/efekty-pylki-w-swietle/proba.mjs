import path from 'node:path';
import { efekt } from '../../warsztat/sceny/efekt.mjs';
import { AKTY } from '../../warsztat/sceny/teren.mjs';
import * as K from './kod.mjs';
// ciemna sala: ściana z trzema szczelinami, słońce wpada przez nie do środka
const KOL = [-7.2, -2.4, 2.4, 7.2].map((x) => ({ s: [x, 5, 13], p: [1.75, 5, .8] })), KLOCKI = [...KOL, { s: [0, 10.4, 13], p: [9.4, 2.4, .9] }, { s: [-9.6, 5, 3], p: [.6, 8, 10] }, { s: [9.6, 5, 3], p: [.6, 8, 10] }], OKO = [1.4, 1.8, -2], NA = [-.5, 3.3, 13], F = (() => { const d = NA.map((v, i) => v - OKO[i]), l = Math.hypot(...d); return d.map((v) => v / l); })();
const CIEN = `uniform vec4 uKA[8],uKB[8];uniform int uKn;float slonce(vec3 p){float s=1.;for(int i=0;i<uKn;i++){vec3 h=uKB[i].xyz,q=p-uKA[i].xyz,iv=1./uSun,a=(-h-q)*iv,b=(h-q)*iv,lo=min(a,b),hi=max(a,b);s=min(s,1.-smoothstep(0.,.3,min(min(hi.x,hi.y),hi.z)-max(0.,max(max(lo.x,lo.y),lo.z))));}return s;}`, WSZ = `float slonce(vec3 p){return 1.;}`;
// zwykła wersja: jednakowe jasne kropki, które rodzą się i znikają; druga: to samo, ale tylko w słońcu
const ZW = (sl) => `uniform vec3 uPud,uSrod,uWia;uniform float uWir,uMin;out vec2 vU;out float vA;${sl}
void main(){vU=aP;float t=T/3.+i0.w;t=fract(t);vec3 p=uSrod+(i0.xyz-.5)*uPud+uWia*t*3.;vec4 k=ekran(p);vA=.03*slonce(p);if(vA<.001||k.w<.4){gl_Position=vec4(2,2,2,1);return;}k.xy+=aP*max(i1.x*.001*uF0/k.w,uMin*.5)*2.2/(R*.5)*k.w;gl_Position=k;}`;
export const WAR = { 'zwykła wersja': ZW(WSZ), 'kropki tylko w słońcu': ZW(CIEN), przepis: K.VS(CIEN) };
const sc = (lab, az, o = {}) => efekt(lab, { w: 412, h: 420, oko: OKO, na: NA, ognisko: 560, akt: AKTY.II, az, el: 21, klocki: KLOCKI, ...o });
const wa = (vs, los, pusto) => ({ vs, fs: K.FS, inst: K.drobiny(los), u: { ...K.u(OKO, F), uKA: Array.from({ length: 32 }, (_, i) => KLOCKI[i >> 2]?.s?.[i % 4] ?? 0), uKB: Array.from({ length: 32 }, (_, i) => KLOCKI[i >> 2]?.p?.[i % 4] ?? 0), uKn: pusto ? 0 : KLOCKI.length }, mieszaj: 'swiatlo' });
// energia drobin na obrazie: suma światła dodanego przez warstwę
const ene = async (e, l, T) => { const a = await e.liniowo(T, [l]), b = await e.liniowo(T, []); let s = 0; for (let i = 0; i < a.length; i += 4) s += a[i] - b[i]; return s; };
async function licz(lab, vs) { const los = () => lab.los(4), pod = await sc(lab, 14), pod0 = await sc(lab, 14, { klocki: [] }), za0 = await sc(lab, 194, { klocki: [] }), l = wa(vs, los()), l0 = wa(vs, los(), true);
  // kierunek światła mierzę w otwartym powietrzu, bez ścian; światło drobin w cieniu: to samo położenie, a „słońce” odwrócone (świecą tylko te w cieniu)
  const wc = wa(vs.includes('uKn') ? vs.replace('float slonce(vec3 p){', 'float sl0(vec3 p){').replace(/void main\(\)/, 'float slonce(vec3 p){return 1.;}\nvoid main()') : vs, los()), ws = wa(vs.replace(/float slonce\(vec3 p\)\{return 1\.;\}/, CIEN), los());
  const cala = await ene(pod, wc, 1), wSl = vs.includes('return 1.;}\nvoid') || !vs.includes('uKn') ? await ene(pod, ws, 1) : await ene(pod, l, 1), moje = await ene(pod, l, 1), wCien = Math.max(0, moje - wSl) / moje * 100, E1 = await ene(pod0, l0, 1), E2 = await ene(za0, l0, 1);
  // wyskakiwanie: największa zmiana jednej drobiny między klatkami 1/60 s, ile drobin na sekundę pojawia się albo znika od razu
  let skoki = 0; const N = 24; let p = null; for (let i = 0; i < N; i++) { const a = await pod.liniowo(2 + i / 60, [l]), b = await pod.liniowo(2 + i / 60, []), d = new Float32Array(a.length / 4); for (let q = 0; q < d.length; q++) d[q] = a[q * 4] - b[q * 4]; if (p) { const w = 412; for (let y = 3; y < 417; y++) for (let x = 3; x < 409; x++) { const k = y * w + x, m = Math.max(d[k], p[k]); if (m < .15) continue; let na = true, mx = 0; for (let v = -3; v <= 3; v++) for (let u = -3; u <= 3; u++) { const j = k + v * w + u; if (Math.max(d[j], p[j]) > m || (Math.max(d[j], p[j]) === m && j < k)) na = false; mx = Math.max(mx, d[k] === m ? p[j] : d[j]); } if (na && mx < .25 * m) skoki++; } } p = d; }
  await Promise.all([pod, pod0, za0].map((q) => q.zamknij())); return [wCien, E1 / E2, skoki * 60 / (N - 1)]; }
export default { pytanie: 'Jak pokazać kurz w powietrzu, żeby było widać snopy światła, a nie śnieg?', miary: [{ n: 'światło drobin, które wisi w cieniu', j: '%', cel: '<', prog: 3 }, { n: 'pod słońce jaśniejsze niż ze słońcem za plecami', j: 'razy', cel: '>', prog: 8 }, { n: 'drobin na sekundę, które wyskakują albo gasną w jednej klatce', cel: '<', prog: 3 }],
  warianty: Object.fromEntries(Object.entries(WAR).map(([k, v]) => [k, (lab) => licz(lab, v)])),
  async obraz(lab) { const o = []; for (const [n, v] of [['zwykła wersja', WAR['zwykła wersja']], ['przepis', WAR.przepis]]) for (const [az, pod] of [[14, 'pod słońce'], [194, 'słońce zza kamery']]) { const e = await sc(lab, az, { ss: 2 }); o.push({ plik: await e.plik(1, [wa(v, lab.los(4))], path.join(lab.tmp, `pw${o.length}.png`)), podpis: `${n}: ${pod}` }); await e.zamknij(); } lab.arkusz(path.join(lab.dir, 'wynik.webp'), o, { szer: 412, kol: 4, limit: 88000 }); } };
