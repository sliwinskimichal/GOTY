// Piasek zrywany z grani: cienka smuga w powietrzu, włóknista wzdłuż wiatru, niesiona z jego prędkością i przychodząca porywami.
export const PIORO = `
// q.x – metry za granią z wiatrem, q.y – wysokość nad granią, q.z – wzdłuż grani; t – sekundy, v – wiatr m/s; gęstość 0…1
float pioro(vec3 q, float t, float v){ if(q.x<0.||q.x>30.) return 0.; float u=q.x-v*t; float po=smoothstep(-.18,.42,szum(vec2(u*.035,q.z*.075))); // porywy jadą z wiatrem
  float y0=.10+.075*q.x-.0032*q.x*q.x+.35*szum(vec2(u*.11,q.z*.22))*min(q.x*.12,1.), H=.16+.060*q.x; float g=exp(-kw((q.y-y0)/H))*exp(-q.x*.105)*smoothstep(0.,.5,q.x);
  float n=fbm(vec2(u*.20,q.z*1.25+q.y*1.1),3)+.45*szum(vec2(u*.42,q.y*3.1+q.z*.6)); return g*(.25+.75*po)*clamp(.34+1.55*n,0.,1.); }
// światło w pyle: jasny pod słońce, blady ze słońcem; co – cosinus kąta między patrzeniem a słońcem
vec3 pioroBarwa(float co, vec3 slonce, vec3 niebo){ float g=.62, f=(1.-g*g)/pow(1.+g*g-2.*g*co,1.5); return slonce*(.10+.115*f)+niebo*.42; }
`;
