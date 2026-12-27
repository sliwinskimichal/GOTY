// Kafelkowana tekstura bez widocznego powtarzania: trzy przesunięte wycinki na siatce trójkątów, z przywróconym kontrastem. Trzy odczyty zamiast jednego.
export const BEZ_WZORU = `
// t – tekstura z mipmapami, uv – współrzędne (1 = jeden kafel)
vec4 bezWzoru(sampler2D t, vec2 uv){ vec2 dx=dFdx(uv), dy=dFdy(uv), s=mat2(1.,0.,-.57735027,1.15470054)*uv*3.1; vec2 b=floor(s); vec3 w=vec3(fract(s),0.); w.z=1.-w.x-w.y; float g=step(0.,-w.z); vec3 W=vec3(-w.z,1.-w.y,1.-w.x)*g+vec3(w.z,w.y,w.x)*(1.-g); W=W*W*W; W/=W.x+W.y+W.z; // róg trójkąta i wagi
  vec4 m=textureLod(t,uv,20.), a=textureGrad(t,uv+los2(b+g+vec2(0,0)),dx,dy)-m, c=textureGrad(t,uv+los2(b+vec2(g,1.-g)+0.),dx,dy)-m, d=textureGrad(t,uv+los2(b+vec2(1.-g,g)),dx,dy)-m; return m+(a*W.x+c*W.y+d*W.z)/sqrt(dot(W,W)); }
`;
