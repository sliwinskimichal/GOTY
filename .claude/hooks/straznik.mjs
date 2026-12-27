#!/usr/bin/env node
// Strażnik warsztatu: start sesji, przed narzędziem, po narzędziu, koniec tury.
// Pilnuje trzech rzeczy: kod gry zamknięty do końca nauki, mapy zawsze aktualne, użyte skille przejrzane.
// To zabezpieczenie przed własnym roztargnieniem, a nie przed kimś, kto chce je obejść. Błąd strażnika nie zatrzymuje pracy.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CLAUDE = path.dirname(path.dirname(fileURLToPath(import.meta.url))), KORZEN = path.dirname(CLAUDE), DZ = path.join(CLAUDE, 'dziennik'), zd = process.argv[2];
const json = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; } };
const wypisz = (o) => process.stdout.write(typeof o === 'string' ? o : JSON.stringify(o));
const PROWADZACE = new Set(['dyrygent', 'przeglad-skilla', 'plan-nauki']);

// Czy polecenie powłoki zapisuje coś pod chronioną ścieżką
export function zapisuje(cmd, cwd, chron) {
  const pod = (p, d) => { const a = path.resolve(d, p.replace(/^["']|["']$/g, '').replace(/^~(?=\/|$)/, process.env.HOME || '~')); return chron.some((c) => { const b = path.join(KORZEN, c); return a === b.replace(/\/$/, '') || a.startsWith(b.endsWith('/') ? b : b + '/'); }); };
  let cialo = ''; const c = cmd.replace(/<<-?\s*(['"]?)(\w+)\1([^\n]*)\n([\s\S]*?)\n\s*\2(?=\n|$)/g, (_, q, m, reszta, b) => { cialo += b + '\n'; return reszta + '\n'; });
  if (chron.some((x) => cialo.includes(x)) && /open\([^)]*['"][wa]b?\+?['"]|write_text|write_bytes|writeFile|createWriteStream|copyFile|renameSync|rmSync|unlinkSync|shutil\./.test(cialo)) return true;
  let d = cwd || KORZEN;
  for (const s of c.split(/&&|\|\||[;|\n]/)) {
    const t = (s.match(/"[^"]*"|'[^']*'|[^\s"']+/g) || []); if (!t.length) continue; let i = 0; while (/^\w+=/.test(t[i] || '') || ['sudo', 'time', 'timeout', 'env', 'nice'].includes(t[i]) || /^\d+s?$/.test(t[i] || '')) i++;
    const v = path.basename(t[i] || ''), a = t.slice(i + 1), sciezki = a.filter((x) => !x.startsWith('-'));
    if (v === 'cd' || v === '(cd') { if (a[0]) d = path.resolve(d, a[0].replace(/^["']|["')]+$/g, '')); continue; }
    for (const m of s.matchAll(/(?:^|[^0-9&<>])[12]?>{1,2}\s*("[^"]+"|'[^']+'|[^\s"'&;|]+)/g)) if (pod(m[1], d)) return true;
    const zmienia = ['tee', 'mv', 'rm', 'truncate', 'touch', 'mkdir', 'rmdir', 'patch', 'ln', 'chmod'].includes(v) || (['sed', 'perl'].includes(v) && a.some((x) => /^-[a-zA-Z]*i/.test(x))) || (v === 'git' && /^(apply|checkout|restore|mv|rm|clean)$/.test(sciezki[0] || ''));
    if (zmienia && sciezki.some((x) => pod(x, d))) return true;
    if (['cp', 'rsync', 'install'].includes(v) && sciezki.length && pod(sciezki.at(-1), d)) return true;
  }
  return false;
}
const uzyteSkille = (n, t) => { const S = new Set(), z = (s) => { for (const m of String(s || '').matchAll(/skills\/([a-z0-9-]+)\/SKILL\.md/g)) S.add(m[1]); }; if (n === 'Skill') S.add(String(t.skill || '').split(':').pop()); else if (n === 'Read') z(t.file_path); else if (n === 'Bash' && /\b(cat|sed -n|head|less|bat)\b/.test(t.command || '')) z(t.command.replace(/<<[\s\S]*/, '')); return [...S].filter((s) => s && !PROWADZACE.has(s) && fs.existsSync(path.join(CLAUDE, 'skills', s, 'SKILL.md'))); };
const autorstwo = (n, t) => { const S = new Set(); if (n === 'Write' || n === 'Edit') { const m = String(t.file_path || '').match(/skills\/([a-z0-9-]+)\//); if (m) S.add(m[1]); } if (n === 'Bash' && /skille\.mjs\s+karta/.test(t.command || '')) for (const m of t.command.matchAll(/^@@ ([a-z0-9-]+)/gm)) S.add(m[1]); return [...S]; };

async function odswiezMapy() {
  const znak = path.join(DZ, 'mapa'), t0 = fs.existsSync(znak) ? fs.statSync(znak).mtimeMs : 0; let nowe = 0;
  const patrz = (p) => { const s = fs.statSync(p); if (s.isDirectory()) { for (const f of fs.readdirSync(p)) if (!f.startsWith('_')) patrz(path.join(p, f)); } else nowe = Math.max(nowe, s.mtimeMs); };
  for (const p of ['skills', 'warsztat/katalog.md', 'warsztat/nauka.json', '../wiedza', '../sandworm/studia', '../biblioteka']) { const q = path.join(CLAUDE, p); if (fs.existsSync(q)) patrz(q); }
  if (nowe <= t0) return []; const { zbuduj } = await import('../warsztat/mapy.mjs'), z = zbuduj(false); fs.mkdirSync(DZ, { recursive: true }); fs.writeFileSync(znak, ''); return z;
}

try {
  let we = {}; try { we = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { /* bez wejścia */ }
  const n = we.tool_name || '', t = we.tool_input || {}, nauka = json(path.join(CLAUDE, 'warsztat', 'nauka.json'), { otwarta: false, chronione: [] }), log = path.join(DZ, (we.session_id || 'sesja').replace(/[^\w-]/g, '') + '.json');
  if (zd === 'start') {
    await odswiezMapy(); const { meldunek } = await import('../warsztat/skille.mjs');
    wypisz(`[Warsztat gier] ${meldunek()}\nZadanie o grze, także na Robloksa: skill „dyrygent”. Gdzie co leży: wiedza/MAPA.md. Przy grze na Robloksa dochodzą kandydaci z biblioteka/roblox i zapis biblioteka/porownania.md, a zamek na kod dotyczy tylko „Przed burzą”. Zadania o portalu GOTY tego nie dotyczą.\n`);
  } else if (zd === 'przed' && nauka.otwarta) {
    const w = path.join(KORZEN, '/'), wzgl = (p) => String(p || '').startsWith(w) ? String(p).slice(w.length) : String(p || ''); let zle = false;
    if (['Write', 'Edit', 'NotebookEdit'].includes(n)) zle = nauka.chronione.some((c) => wzgl(t.file_path || t.notebook_path).startsWith(c));
    else if (n === 'Bash') zle = zapisuje(t.command || '', we.cwd, nauka.chronione);
    else if (/^mcp__claude-artifacts__(publish|edit)/.test(n)) zle = JSON.stringify(t).includes('sandworm/');
    if (zle) { const { stan, nastepny } = await import('../warsztat/wspolne.mjs'), S = stan(), N = nastepny(S); wypisz({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: `Kod gry jest zamknięty do końca nauki: bez skilla zostaje ${S.zostalo} z ${S.razem} elementów${N ? `, następny etap to ${N.d.tytul}` : ''}. Pomysł sprawdź w próbie i zapisz jako skill (skill plan-nauki). Klucz to wyraźna wiadomość osoby prowadzącej projekt, że nauka się kończy.` } }); }
  } else if (zd === 'po') {
    const J = json(log, { uzyte: {}, autor: [] }), ctx = [], aut = autorstwo(n, t); let zm = false;
    for (const a of aut) if (!J.autor.includes(a)) { J.autor.push(a); zm = true; }
    for (const s of uzyteSkille(n, t)) if (!J.uzyte[s] && !J.autor.includes(s)) { J.uzyte[s] = { przejrzany: false }; zm = true; ctx.push(`Recenzent włączony dla skilla „${s}”. Notuj: niejasny krok, zmienioną liczbę, nieudaną próbę, brakujące ostrzeżenie, zbędny fragment. Po pracy: skill przeglad-skilla, potem node .claude/warsztat/skille.mjs przejrzany ${s} "<wniosek>".`); }
    if (zm) { fs.mkdirSync(DZ, { recursive: true }); fs.writeFileSync(log, JSON.stringify(J)); }
    if (['Write', 'Edit', 'Bash'].includes(n)) { const z = await odswiezMapy(); if (z.length) ctx.push(`Mapy odświeżone: ${z.length} plików.`); }
    if (n === 'Bash' && /\bgit\b[^\n;|&]*\bcommit\b/.test(t.command || '')) { const { meldunek } = await import('../warsztat/skille.mjs'); ctx.push(meldunek()); }
    if (ctx.length) wypisz({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: ctx.join('\n') } });
  } else if (zd === 'koniec' && !we.stop_hook_active) {
    await odswiezMapy(); const J = json(log, { uzyte: {} }), L = Object.keys(J.uzyte).filter((s) => !J.uzyte[s].przejrzany);
    if (L.length) wypisz({ decision: 'block', reason: `Nieprzejrzane skille: ${L.join(', ')}. Dla każdego wykonaj przeglad-skilla i zapisz jeden wniosek: node .claude/warsztat/skille.mjs przejrzany <skill> "<wniosek albo: bez zmian, bo…>". Najczęstszy poprawny wynik to brak zmian.` });
  }
} catch (e) { process.stderr.write('strażnik: ' + (e?.stack || e) + '\n'); }
