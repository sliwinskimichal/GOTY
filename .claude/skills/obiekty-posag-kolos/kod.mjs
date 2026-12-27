// Kolos: z rzeźby wielkości człowieka robi budowlę. Rzędy ciosów, cokół ze schodami i drzwiami na ludzką miarę, większa góra, zapadnięcie w piasek.
import { box, hash, relief, fbm, smin } from '../obiekty-pole-odleglosci/kod.mjs';
// oglądany z dołu posąg gubi głowę: górę powiększ, najmocniej na czubku
export function korekta(M, { H, k = .14, od = .5 } = {}) { const P = Float32Array.from(M.P); for (let i = 0; i < P.length; i += 3) { const t = Math.max(0, (P[i + 1] / H - od) / (1 - od)), s = 1 + k * t * t * (3 - 2 * t); P[i] *= s; P[i + 2] *= s; P[i + 1] += H * k * .35 * t * t; } return { ...M, P }; }
// cokół: trzy uskoki po kilka metrów, gzyms, z przodu schody ze stopniem 0,3 m i drzwi 2,6 m. a, b – pół szerokości i pół głębokości u góry, H – wysokość
export function cokol({ a = 12, b = 10, H = 9, drzwi = 1.3, ziarno = 1 } = {}) { const st = .3, bieg = H * .42, n = Math.round(bieg / st), z1 = b * 1.36; return (x, y, z) => {
    let d = box(x, y, z, 0, H * .72, 0, a, H * .28, b, .06); d = Math.min(d, box(x, y, z, 0, H * .96, 0, a * 1.05, H * .04, b * 1.05, .05), box(x, y, z, 0, H * .30, 0, a * 1.16, H * .14, b * 1.18, .06), box(x, y, z, 0, H * .06, 0, a * 1.32, H * .13, b * 1.36, .06));
    if (Math.abs(x) < a * .5 && z > 0) { const i = Math.max(0, Math.min(n, Math.ceil((z1 + bieg * 1.5 - z) / (st * 1.5)))), up = Math.max(0, i) * st, q = Math.max(y - Math.min(up, bieg), Math.abs(x) - a * .22, z - z1 - bieg * 1.5, b * .6 - z) * .7; d = Math.min(d, q); for (const s of [-1, 1]) d = Math.min(d, box(x, y, z, s * a * .26, bieg * .5, z1 + bieg * .2, a * .035, bieg * .62, bieg * 1.1, .05)); }
    const dr = box(x, y, z, 0, bieg + drzwi, b * 1.18, drzwi * .62, drzwi * 1.02, 2.4); d = Math.max(d, -dr); d = Math.min(d, Math.max(box(x, y, z, 0, bieg + drzwi * 1.06, b * 1.18 - .1, drzwi * 1.0, drzwi * 1.3, .32, .03), -box(x, y, z, 0, bieg + drzwi, b * 1.18, drzwi * .62, drzwi * 1.02, 3)));
    return relief(d, .12, .3, () => .05 * fbm(x * .8, y * .8, z * .8 + ziarno, 3) + (hash(Math.floor(x / 1.7) * 31 + Math.floor(z / 1.7) * 17 + Math.floor(y / 1.3) * 7, ziarno) < .12 ? -.07 : 0)); }; }
// rzędy ciosów wysokości kurs (metry świata). x – fuga, y – odcień ciosu, z – odległość pozioma do fugi
export const CIOSY = `
vec3 ciosy(vec3 p, vec3 n, float kurs, float szer){ float r=floor(p.y/kurs), f=p.y-r*kurs; vec3 a=abs(n); float bok=a.x>a.z?p.z:p.x, dl=kurs*(1.5+1.1*l3(vec3(r,3.,a.x>a.z?1.:2.)).x), u=bok/dl+l3(vec3(r,7.,1.)).y, k=floor(u), g=(u-k)*dl; float dv=min(f,kurs-f), du=min(g,dl-g), d=min(dv,du); vec3 h=l3(vec3(k,r,a.x>a.z?5.:9.));
  float w=szer*(.55+.9*h.z), aa=fwidth(p.y)+fwidth(bok)*.5; return vec3(1.-smoothstep(w*.5-aa,w*.5+aa,d), h.x, d); }
// kolor kolosa: fugi, różne odcienie ciosów, zacieki od góry, ciemniejszy i cieplejszy dół od niesionego piasku
vec3 kolos(vec3 a, vec3 p, vec3 n, float ao, float H, float kurs){ vec3 c=ciosy(p,n,kurs,.13); a*=mix(.80,1.17,c.y); float z=smoothstep(.1,.7,szum3(vec3(p.x*.55,p.y*.035,p.z*.55))+.4*szum3(vec3(p.x*1.9,p.y*.10,p.z*1.9)))*smoothstep(.75,.2,abs(n.y)); a=mix(a,a*vec3(.55,.50,.50),z*.55); a*=mix(1.,.34,c.x*.9); a=mix(a*vec3(1.05,.90,.76),a,smoothstep(0.,H*.22,p.y)); return mix(a,vec3(.70,.46,.26),smoothstep(.62,.95,n.y)*.55*ao); }
`;
