// Odłamki z ciężarem: lot, do trzech odbić, toczenie, zatrzymanie i zagrzebanie w piasku, wszystko wzorem dla dowolnej chwili. Nic nie ślizga się po ziemi i nic nie kręci się, leżąc.
// Sztuka: [x, y, z, start], [vx, vy, vz, promień], [oś obrotu xyz, obrót rad/s], [spłaszczenie x, y, z, los]
export const FIZ = { g: 9.8, e: .14, mi: .45, hamuj: .6, tocz: .55, opor: 2 }; // ciążenie, odbicie, tarcie przy uderzeniu, hamowanie przez piasek (1/s), najmniej prędkości po uderzeniu, stały opór toczenia (m/s²): dzięki niemu kamień naprawdę staje
// wielkości: kilka dużych, bardzo dużo małych (potęga). Duże startują wolniej i obracają się wolniej. Kierunki w kilku kępach, co dziewiąty leci znacznie dalej
export function odlamki(los, { ile = 60, od = .12, do: dk = 1.1, v = 15, kepy = 4, kier = 0, rozrzut = 6.2832, kat = [30, 65], R = 2, y = .5, niesie = [0, 0] } = {}) {
  const o = new Float32Array(ile * 16), K = Array.from({ length: kepy }, (_, i) => kier + ((i + los() * .7) / kepy - .5) * rozrzut);
  for (let i = 0; i < ile; i++) { const r = od * (1 - ((i + .5) / ile) * (1 - (od / dk) ** 2)) ** -.5, a = K[i % kepy] + (los() + los() - 1) * .55, q = (kat[0] + (kat[1] - kat[0]) * los()) / 57.3, daleko = i % 9 === 4 ? 1.55 : 1, V = v * (.5 + .5 * (od / r) ** .35) * (.65 + .5 * los()) * daleko, x = [los() - .5, los() - .5, los() - .5], l = Math.hypot(...x) || 1;
    o.set([Math.cos(a) * R * los(), y + r, Math.sin(a) * R * los(), los() * .06, V * Math.cos(q) * Math.cos(a) + niesie[0], V * Math.sin(q), V * Math.cos(q) * Math.sin(a) + niesie[1], r, x[0] / l, x[1] / l, x[2] / l, Math.min(15, .3 * V / r) * (.5 + los()), 1 + .35 * los(), .65 + .35 * los(), .75 + .35 * los(), los()], i * 16); } return o;
}
// t: wiek w sekundach → { p: [x, y, z], lot: kąt obrotu w locie, tocz: kąt toczenia po ziemi, lezy: 0…1 }
export function miejsce(p0, v0, r, obr, t, F = FIZ) {
  const yr = r * .62; let h = Math.hypot(v0[0], v0[2]), d = 0, y = p0[1], vy = v0[1], u = Math.max(0, t), lot = 0, tocz = 0, lezy = 0; const k = h > 1e-4 ? [v0[0] / h, v0[2] / h] : [1, 0];
  for (let i = 0; i < 4; i++) { const T = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * F.g * (y - yr)))) / F.g;
    if (u < T) { d += h * u; y += vy * u - .5 * F.g * u * u; if (i) tocz += h * u / r; else lot = obr * u; u = 0; break; }
    d += h * T; if (i) tocz += h * T / r; else lot = obr * T; u -= T; const w = F.g * T - vy; h = Math.max(h - F.mi * w * .5, h * F.tocz); y = yr; vy = F.e * w;
    if (i === 3 || vy < .7) { const c = F.hamuj, m = F.opor, ts = Math.log(1 + c * h / m) / c, w2 = Math.min(u, ts), s = (h + m / c) / c * (1 - Math.exp(-c * w2)) - m / c * w2; d += s; tocz += s / r; lezy = Math.min(1, u / .5); y = yr - .3 * r * lezy * lezy * (3 - 2 * lezy); break; } }
  return { p: [p0[0] + k[0] * d, y, p0[2] + k[1] * d], lot, tocz, lezy };
}
const G = (F) => `const vec4 FZ=vec4(${[F.g, F.e, F.mi, F.hamuj].map((v) => v.toFixed(4)).join(',')});const vec2 FT=vec2(${F.tocz.toFixed(4)},${F.opor.toFixed(4)});`;
// ten sam wzór w shaderze: zwraca miejsce (ziemia w y = 0), a: obrót w locie, toczenie, leży
export const GLSL = (F = FIZ) => G(F) + `vec3 odlamek(vec3 p0,vec3 v0,float r,float ob,float t,out vec3 a){float yr=r*.62,h=length(v0.xz),d=0.,y=p0.y,vy=v0.y,u=max(t,0.);vec2 k=h>1e-4?v0.xz/h:vec2(1,0);a=vec3(0);
 for(int i=0;i<4;i++){float Q=(vy+sqrt(max(0.,vy*vy+2.*FZ.x*(y-yr))))/FZ.x;if(u<Q){d+=h*u;y+=vy*u-.5*FZ.x*u*u;if(i>0)a.y+=h*u/r;else a.x=ob*u;break;}
  d+=h*Q;if(i>0)a.y+=h*Q/r;else a.x=ob*Q;u-=Q;float w=FZ.x*Q-vy;h=max(h-FZ.z*w*.5,h*FT.x);y=yr;vy=FZ.y*w;if(i==3||vy<.7){float c=FZ.w,m=FT.y,z=min(u,log(1.+c*h/m)/c),s=(h+m/c)/c*(1.-exp(-c*z))-m/c*z;d+=s;a.y+=s/r;a.z=min(1.,u/.5);y=yr-.3*r*a.z*a.z*(3.-2.*a.z);break;}}
 return vec3(p0.x+k.x*d,y,p0.z+k.y*d);}
vec3 wokol(vec3 v,vec3 o,float a){float c=cos(a),s=sin(a);return v*c+cross(o,v)*s+o*dot(o,v)*(1.-c);}`;
// Kamień: siatka 7×5 naciągnięta na ociosany blok. Cień: druga, płaska sztuka na piasku, odsunięta zgodnie ze słońcem; to on mówi, jak wysoko jest kamień
export const SIATKA = [7, 5];
export const VS = (F) => GLSL(F) + `out vec3 vP;out float vS;void main(){float u=T-i0.w,r=i1.w;vS=i3.w;vP=vec3(0);if(u<0.){gl_Position=vec4(2,2,2,1);return;}vec3 a,c=odlamek(i0.xyz,i1.xyz,r,i2.w,u,a);
 float lo=aP.x*3.14159,la=aP.y*1.5708;vec3 n=vec3(cos(la)*cos(lo),sin(la),cos(la)*sin(lo)),b=abs(n);vec3 v=n/mix(1.,max(b.x,max(b.y,b.z))*1.25,.8)*i3.xyz;v*=.86+.26*fract(sin(dot(floor(n*2.2+i3.w*9.),vec3(12.9,78.2,37.7)))*437.5);
 v=wokol(v*r,i2.xyz,a.x+i3.w*6.);float h=length(i1.xz);if(h>.01)v=wokol(v,vec3(i1.z,0.,-i1.x)/h,a.y);vP=c+v;gl_Position=ekran(vP);}`;
export const FS = `in vec3 vP;in float vS;out vec4 o;uniform vec3 uKam;void main(){vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(N,uOko-vP)<0.)N=-N;float l=max(dot(N,uSun),0.);vec3 al=uKam*(.7+.6*vS);o=vec4(mgla(al*(uSunC*l+uAmb*(.6+.4*N.y)+uSunC*vec3(1.,.72,.45)*.17*max(.3-N.y,0.)),length(uOko-vP)),1.);}`;
export const CIEN_VS = (F) => GLSL(F) + `out vec2 vU;out float vA;void main(){float u=T-i0.w,r=i1.w;vU=aP;vA=0.;if(u<0.){gl_Position=vec4(2,2,2,1);return;}vec3 a,c=odlamek(i0.xyz,i1.xyz,r,i2.w,u,a);vec2 s=uSun.xz/max(length(uSun.xz),.01);float w=max(c.y,0.)*length(uSun.xz)/max(uSun.y,.08),m=r*1.05;
 vec3 q=vec3(c.x,0.,c.z);q.xz-=s*w;vec2 x=vec2(-s.y,s.x);q.xz+=x*aP.x*(m+w*.006)-s*aP.y*(m*max(1.,.8/max(uSun.y,.2))+w*.01);q.y=.04;vA=.62/(1.+w*.03);gl_Position=ekran(q);}`;
export const CIEN_FS = `in vec2 vU;in float vA;out vec4 o;void main(){float a=vA*smoothstep(1.,.55,length(vU));o=vec4(vec3(0),a);}`;
export const warstwy = (inst, kamien = [.30, .19, .12], F = FIZ) => [{ vs: CIEN_VS(F), fs: CIEN_FS, na: 4, inst }, { vs: VS(F), fs: FS, na: 4, inst, siatka: SIATKA, mieszaj: 'kryje', u: { uKam: kamien } }];
