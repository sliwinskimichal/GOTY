// Łączy kawałki GLSL z wielu skilli w jeden shader: ta sama funkcja, stała albo uniform wzięte dwa razy zostają raz. Różne treści pod tą samą nazwą zgłasza jako błąd.
export function zlacz(...K) {
  const s = K.join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, ''), L = []; let g = 0, a = 0, p = 0;
  for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '(') p++; else if (c === ')') p--; else if (c === '{') g++; else if (c === '}') { g--; if (!g && !p) { const r = s.slice(i + 1).match(/^\s*;/); if (r) i += r[0].length; L.push(s.slice(a, i + 1).trim()); a = i + 1; } } else if (c === ';' && !g && !p) { L.push(s.slice(a, i + 1).trim()); a = i + 1; } }
  const M = new Map(), o = [], wez = (n, t, k) => { if (M.has(n)) { if (M.get(n) !== t) throw new Error('dwie różne wersje: ' + n + '\n' + M.get(n).slice(0, 200) + '\n' + t.slice(0, 200)); return; } M.set(n, t); o.push(k); };
  for (const k of L) { const t = k.replace(/\s+/g, ' '); let f;
    if ((f = t.match(/^(uniform (?:highp |mediump |lowp )?\w+) (.+);$/))) { for (const n of f[2].split(',')) wez('uniform ' + n.trim(), f[1], `${f[1]} ${n.trim()};`); continue; } // „uniform vec4 a,b;” rozbite na nazwy
    if ((f = t.match(/^(?:\w+ )*?(\w+)\s*\(([^)]*)\)\s*\{/))) { wez(f[1] + '(' + f[2].split(',').map((x) => x.trim().replace(/^(?:in|out|inout|const) /, '').split(' ')[0]).join(',') + ')', t, k); continue; }
    if ((f = t.match(/^const \w+ (\w+)\s*(?:\[[^\]]*\])?\s*=/))) { wez('const ' + f[1], t, k); continue; }
    wez(t, t, k); }
  return o.join('\n') + '\n'; }
