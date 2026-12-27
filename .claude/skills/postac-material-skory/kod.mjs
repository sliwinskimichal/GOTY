// Skóra wyprawiona: pasy, buty, karwasze, bukłak. Ziarno z komórek, pęknięcia jaśniejsze i suche, wypukłości wypolerowane, a krawędzie przetarte do surowej barwy.
export const SKORA = `
// najbliższe dwa środki komórek: (odległość, szerokość do granicy)
vec2 komS(vec2 u){ vec2 i=floor(u), f=u-i; float a=9., b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), o=g+.08+.84*los2(i+g)-f; float d=dot(o,o); if(d<a){ b=a; a=d; } else b=min(b,d); } a=sqrt(a); return vec2(a,sqrt(b)-a); }
// (wysokość, pęknięcie 0…1); u w ziarnach, wzdłuż y ziarna są wydłużone
vec2 ziarnoS(vec2 u){ u+=.892*vec2(szum(u*.35),szum(u*.35+9.)); vec2 q=u*vec2(2.8,1.); float k=1.-smoothstep(0.,.344,komS(q).y), d=1.-smoothstep(0.,.35,komS(q*2.3+5.).y); return vec2((1.-k)*(1.-.185*d),k); }
// u – metry na powierzchni, ziarno – długość ziarna [m] (.005 pas, .008 bukłak), px – metry na piksel, baza – kolor farbowanej skóry,
// wyp – wypukłość z mapy (.5 płasko, 1 krawędź), ao – zagłębienie, chwyt – 0…1 gdzie trzyma dłoń. Oddaje kolor, szorstkość i pochylenie normalnej
void skora(vec2 u, float ziarno, float px, vec3 baza, float wyp, float ao, float chwyt, out vec3 alb, out float szor, out vec2 g){
  vec2 q=u/ziarno; float blisko=1.-smoothstep(.12,.35,px/ziarno), duze=fbm(q*.16,3)-.5; vec2 h=vec2(.8,.12); g=vec2(0.);
  if(blisko>0.){ float e=max(.05,px/ziarno); vec2 c=ziarnoS(q); g=vec2(ziarnoS(q+vec2(e,0)).x-c.x,ziarnoS(q+vec2(0,e)).x-c.x)*(.0257/e)*blisko; h=mix(h,c,blisko); }
  float z=h.y+.689*blisko*(fbm(q*3.1,3)-.5), start=smoothstep(.58,.92,wyp+.25*duze), brud=smoothstep(.75,.30,ao);
  alb=baza*1.07*max(1.+.669*z,.1); alb=mix(alb,mix(vec3(dot(baza,vec3(.33))),baza,.55)*2.6+.03,start*.8); alb*=mix(1.,.55,brud)*mix(1.,.7,chwyt)*(1.+.35*duze);
  szor=clamp(.581+.245*z+.15*start+.12*brud-.28*chwyt+.2*duze,.25,.95); }
`;
