// Skany rzeźb muzealnych do prób: czyta FBX i mapy z lokalnego klonu keijiro/ThreeDScans. Do repozytorium nic nie trafia, dopóki licencja nie jest potwierdzona u źródła.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fbx } from '../../sandworm/tools/rzezba/fbx.mjs';
export const GDZIE = process.env.SKANY || '/home/user/keijiro/threedscans/Assets/ThreeDScans';
const PY = 'import sys\nfrom PIL import Image\nd,n,s,o=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4]\nimport os\ndef m(k):\n f=os.path.join(d,n+"_"+k+".png")\n return Image.open(f).convert("RGB").resize((s,s),Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM) if os.path.exists(f) else Image.new("RGB",(s,s),(255,255,255))\na=m("normals").split();b=m("occlusion").split()[0];c=m("curvature").split()[0]\nopen(o,"wb").write(Image.merge("RGBA",(a[0],a[1],b,c)).tobytes())\n';
const mem = new Map();
// wysokość modelu H (metry), stopy na zerze, środek w osi; tek: r,g – normalna, b – zacienienie, a – krzywizna
export function skan(nazwa, { H = 10, mapa = 1024 } = {}) {
  const k = nazwa + H + mapa; if (mem.has(k)) return mem.get(k); const kat = path.join(GDZIE, nazwa === 'ShepherdBoy' ? 'SphepherdBoy' : nazwa), f = path.join(kat, nazwa + '.fbx'); if (!fs.existsSync(f)) throw new Error(`brak skanu ${nazwa}: sklonuj keijiro/ThreeDScans i podaj katalog w zmiennej SKANY`);
  const { M, up } = fbx(f), m = M[0], n = m.P.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; const zUp = /UpAxis=2/.test(up); const os3 = (a, i) => (zUp ? [a[i], a[i + 2], -a[i + 1]] : [a[i], a[i + 1], a[i + 2]]); const P = new Float32Array(n * 3), N = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const p = os3(m.P, i * 3), q = os3(m.N, i * 3); for (let j = 0; j < 3; j++) { P[i * 3 + j] = p[j]; N[i * 3 + j] = q[j]; lo[j] = Math.min(lo[j], p[j]); hi[j] = Math.max(hi[j], p[j]); } }
  const s = H / (hi[1] - lo[1]), cx = (lo[0] + hi[0]) / 2, cz = (lo[2] + hi[2]) / 2; for (let i = 0; i < n; i++) { P[i * 3] = (P[i * 3] - cx) * s; P[i * 3 + 1] = (P[i * 3 + 1] - lo[1]) * s; P[i * 3 + 2] = (P[i * 3 + 2] - cz) * s; }
  const o = path.join(os.tmpdir(), `skan-${process.pid}-${nazwa}-${mapa}.raw`); execFileSync('python3', ['-I', '-c', PY, kat, nazwa, String(mapa), o]); const dane = new Uint8Array(fs.readFileSync(o)); fs.unlinkSync(o);
  const r = { M: { P, N, T: Int32Array.from(m.T), U: Float32Array.from(m.UV) }, tek: { w: mapa, h: mapa, dane, brzeg: true }, s, up }; mem.set(k, r); return r; }
// GLSL: normalna z mapy bez stycznych w wierzchołkach; ramkę daje zmiana położenia i UV na ekranie
export const Z_MAPY = `
vec4 zMapy(sampler2D t, vec2 uv, vec3 N, vec3 p, float sila){ vec4 k=texture(t,uv); vec2 n=(k.rg*2.-1.)*sila; vec3 a=dFdx(p), b=dFdy(p); vec2 u=dFdx(uv), v=dFdy(uv); vec3 q=cross(b,N), r=cross(N,a), T=q*u.x+r*v.x, B=q*u.y+r*v.y; float s=inversesqrt(max(dot(T,T),dot(B,B))+1e-20); return vec4(normalize(T*s*n.x+B*s*n.y+N*sqrt(max(0.,1.-dot(n,n)))),k.b); }
`;
