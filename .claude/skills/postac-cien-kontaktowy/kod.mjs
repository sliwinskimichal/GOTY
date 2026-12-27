// Cień kontaktowy: pięć kapsuł zamiast tysięcy trójkątów zasłania ziemi kawałek nieba. Dzięki temu postać siedzi na podłożu, a nie wisi nad nim, także w cieniu i w burzy, gdy słońce nic nie rzuca.
// C – dwanaście kapsuł ciała ze skilla szata-warstwy: kapsuly(J,K). Wynik: 10 wektorów po 4 liczby (początek i promień, koniec i nic) do uniformu uKap
export function kapsulyCienia(C) { const sr = (a, b) => [0, 1, 2].map((i) => (a[i] + b[i]) / 2), biodra = sr(C[0].a, C[0].b), L = [[biodra, C[3].a, .263], [C[6].a, C[6].b, .159], [C[10].a, C[10].b, .159], [C[7].a, C[7].b, .073], [C[11].a, C[11].b, .073]], o = new Float32Array(40); L.forEach(([a, b, r], i) => { o.set([...a, r], i * 8); o.set([...b, 0], i * 8 + 4); }); return o; }
export const CIEN_KAPSUL = `
uniform vec4 uKap[10];
// ile nieba widać z punktu p o normalnej n (1 całe). Mnoży tylko światło nieba i odbić, a nie słońce
float cienKapsul(vec3 p, vec3 n){ vec3 s=uKap[0].xyz-p; if(dot(s,s)>9.) return 1.; float v=1.;
  for(int i=0;i<10;i+=2){ vec3 a=uKap[i].xyz, ba=uKap[i+1].xyz-a; float r=uKap[i].w, h=clamp(dot(p-a,ba)/max(dot(ba,ba),1e-6),0.,1.); vec3 d=a+ba*h-p; float l=length(d);
    v*=1.-min(1.,2.107*max(0.,dot(d,n)/max(l,1e-4)+.15)*.87*pow(r/max(l,r),2.238)); } return v; }
`;
