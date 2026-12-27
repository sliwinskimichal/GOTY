// Podstawa wzorów w shaderze: losowość na liczbach całkowitych (identyczna na każdej karcie), szum z dokładną pochodną, sumowanie oktaw.
export const WZORY = `
float kw(float x){ return x*x; } // kwadrat; potęgowanie funkcją pow ujemnej liczby daje NaN i czarne plamy na telefonach
uvec2 _pcg(uvec2 v){ v=v*1664525u+1013904223u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; return v; }
vec2 los2(vec2 p){ return vec2(_pcg(uvec2(ivec2(floor(p)))))*2.3283064e-10; }
float los1(vec2 p){ return los2(p).x; }
vec3 los3(vec2 p){ vec2 a=los2(p); return vec3(a,los2(p+vec2(1931.,877.)).x); }
// szum −1…1 i jego pochodna: (wartość, d/dx, d/dy)
vec3 szumD(vec2 p){ vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.); float a=los1(i),b=los1(i+vec2(1,0)),c=los1(i+vec2(0,1)),d=los1(i+vec2(1,1)),k=a-b-c+d; return vec3(2.*(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y)-1., 2.*du*(vec2(b-a,c-a)+k*u.yx)); }
float szum(vec2 p){ return szumD(p).x; }
const mat2 _ob=mat2(.8,-.6,.6,.8);
// suma oktaw z pochodną; n ≤ 8
vec3 fbmD(vec2 p, int n){ vec3 s=vec3(0); float a=.5; mat2 m=mat2(1.); for(int i=0;i<n;i++){ vec3 q=szumD(p); s+=a*vec3(q.x,m*q.yz); a*=.5; p=2.*_ob*p; m=m*(2.*transpose(_ob)); } return s; }
float fbm(vec2 p, int n){ return fbmD(p,n).x; }
`;
