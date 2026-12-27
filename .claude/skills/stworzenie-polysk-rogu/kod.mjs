// Róg, a nie kamień i nie drewno: barwa ciemna i równa, w rowkach jasny pył, grzbiety wytarte piaskiem do połysku.
// Rysunek przyrostów widać w odblasku (szorstkość i nachylenie), a nie w barwie. uv.y – od nasady do czubka, zagl – atlas łuski (0 rowek, 1 grzbiet), pas – los przyrostu.
export const ROG = `
vec3 rogBarwa(vec2 uv, float zagl, float pas, float los, float pyl){ vec3 c=mix(vec3(.014,.012,.013),vec3(.036,.025,.021),smoothstep(.35,.95,uv.y))*mix(.95,1.05,pas)*mix(.75,1.3,los);
  float brzeg=max(smoothstep(.90,1.,uv.y+.05*uv.x*uv.x),smoothstep(.90,1.,abs(uv.x))*.6); c=mix(c,vec3(.20,.098,.038),brzeg*.75); return mix(c,vec3(.36,.25,.145),pyl); }
// ile pyłu leży w tym miejscu: łaty u nasady i na płaskim, nigdy w każdym rowku z osobna, bo wychodzą słoje; plama – szum 0…1, gora – jak bardzo powierzchnia patrzy w niebo
float rogPyl(vec2 uv, float plama, float gora, float ile){ return ile*smoothstep(.45,.95,gora)*smoothstep(.45,.80,plama+.35*(.6-uv.y)); }
float rogSzor(vec2 uv, float zagl, float pas, float pyl){ float s=mix(.44,.24,smoothstep(.40,.95,uv.y))+.12*(pas-.5)+.10*smoothstep(.60,.35,zagl); return clamp(mix(s,.95,min(1.,pyl*1.8)),.20,.95); }
// Tarcza jest prawie płaska, więc bez tego cała zapala się na biało naraz. Udawana wypukłość zwęża błysk do smugi wzdłuż grzbietu; X, Z – osie tarczy
vec3 rogWypukly(vec3 N, vec3 X, vec3 Z, vec2 uv, float ile){ return normalize(N+X*uv.x*abs(uv.x)*ile+Z*(uv.y-.62)*ile*.9); }
// odblask słońca: włókna biegną wzdłuż tarczy (T), więc rozciąga się w poprzek. Zwraca natężenie razem z cosinusem padania, miękko ograniczone, żeby smuga nie zlała się w białą plamę
float rogOdblask(vec3 N, vec3 T, vec3 V, vec3 L, float szor, float kier){ vec3 t=normalize(T-N*dot(T,N)), b=cross(N,t), H=normalize(L+V); float a=szor*szor, at=max(.02,a*(1.-kier*.55)), ab=max(.02,a*(1.+kier*.9)), nh=dot(N,H), nl=max(dot(N,L),0.), nv=max(dot(N,V),.05), x=dot(H,t)/at, y=dot(H,b)/ab, q=x*x+y*y+nh*nh; float D=1./(3.1416*at*ab*q*q), k=a*.5, G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)), F=.046+.954*pow(1.-max(dot(H,V),0.),5.); float s=D*F*G*.25*nl; return s/(1.+s*1.1); }
// odbicie nieba w rogu: tego szukać w cieniu, gdzie słońca nie ma. nb – barwa nieba w kierunku odbicia
vec3 rogNiebo(vec3 N, vec3 V, vec3 nb, float szor, float ao){ float nv=max(dot(N,V),0.), F=.046+(max(1.-szor,.046)-.046)*pow(1.-nv,5.); return nb*F*ao; }
`;
