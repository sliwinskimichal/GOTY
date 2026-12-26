// Składa grę w jeden plik HTML bez zależności: node build.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const D = path.dirname(fileURLToPath(import.meta.url)), J = path.join(D, 'src/js');
const seen = new Set(), order = [], src = {};
// Nazwy z `export const a = .., b = ..;` (przecinki tylko na najwyższym poziomie).
function names(code, at) {
  const out = []; let d = 0, i = at, start = true, id = '', q = null;
  for (; i < code.length; i++) {
    const c = code[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '/' && code[i + 1] === '/') { while (code[i] !== '\n') i++; continue; }
    if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (d === 0 && c === ';') break; else if (d === 0 && c === ',') { start = true; id = ''; continue; }
    if (start) { if (/[\w$]/.test(c)) id += c; else if (id) { out.push(id); start = false; } }
  } return out;
}
function load(f) {
  if (seen.has(f)) return; seen.add(f); let c = fs.readFileSync(path.join(J, f), 'utf8'); const ex = [];
  c = c.replace(/^import\s+(.+?)\s+from\s+'\.\/(.+?)';?\s*$/gm, (_, w, m) => { load(m); const ns = w.match(/^\*\s+as\s+(\w+)$/); return ns ? `const ${ns[1]} = M['${m}'];` : `const ${w.replace(/(\w+)\s+as\s+(\w+)/g, '$1: $2')} = M['${m}'];`; });
  for (const m of c.matchAll(/^export\s+const\s+/gm)) ex.push(...names(c, m.index + m[0].length));
  for (const m of c.matchAll(/^export\s+(?:async\s+)?(?:function\*?|class)\s+(\w+)/gm)) ex.push(m[1]);
  c = c.replace(/^export\s+/gm, ''); src[f] = `M['${f}'] = (() => {\n${c}\nreturn { ${ex.join(', ')} };\n})();\n`; order.push(f);
}
export function bundle(entry) { seen.clear(); order.length = 0; load(entry); return `(() => { 'use strict'; const M = {};\n${order.map((f) => src[f]).join('')}})();`; }
export function page(entry = 'main.js') {
  const rd = (p) => fs.readFileSync(path.join(D, 'src', p), 'utf8'), b64 = (p) => fs.readFileSync(path.join(D, 'src/fonts', p)).toString('base64');
  const css = rd('style.css').replace(/\{\{font:(.+?)\}\}/g, (_, f) => `data:font/ttf;base64,${b64(f)}`);
  return rd('page.html').replace('/*CSS*/', () => css).replace('/*JS*/', () => bundle(entry).replace(/<\/script/g, '<\\/script'));
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const frag = page(); fs.mkdirSync(path.join(D, 'dist'), { recursive: true }); fs.writeFileSync(path.join(D, 'dist/artifact.html'), frag);
  const full = `<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n${frag.replace('<!--BODY-->', '</head>\n<body>')}\n</body>\n</html>\n`;
  fs.writeFileSync(path.join(D, 'dist/index.html'), full); console.log('dist/index.html', (full.length / 1024).toFixed(0) + ' KB');
}
