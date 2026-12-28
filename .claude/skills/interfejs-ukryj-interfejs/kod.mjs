// Czysty kadr do zdjęcia: interfejs znika jednym ruchem, a obraz z karty graficznej zapisywany jest w tej samej klatce, w której powstał.
export class Zdjecie {
  // plotno – canvas gry, rysuj() – narysowanie jednej klatki, ui – element z całym interfejsem
  constructor(plotno, rysuj, ui, { nazwa = 'kadr', skala = 1.5, naj = 4096 } = {}) { Object.assign(this, { c: plotno, r: rysuj, ui, nazwa, skala, naj }); this.ukryte = false; }
  ukryj(v = !this.ukryte) { this.ukryte = v; this.ui.style.visibility = v ? 'hidden' : ''; return v; }
  // przeglądarka czyści płótno po pokazaniu klatki, więc toBlob musi iść od razu po rysowaniu, bez await i bez requestAnimationFrame pomiędzy
  async zrob() { const { c } = this, w = c.width, h = c.height, k = Math.min(this.skala, this.naj / Math.max(w, h)); let p; try { if (k > 1) { c.width = Math.round(w * k); c.height = Math.round(h * k); } this.r(); p = new Promise((ok) => c.toBlob(ok, 'image/png')); } finally { if (k > 1) { c.width = w; c.height = h; this.r(); } } return p; }
  // na telefonie udostępnienie, gdzie indziej pobranie pliku
  async wyslij(b, okno = window) { const f = new File([b], `${this.nazwa}.png`, { type: 'image/png' }), n = okno.navigator; if (n.canShare && n.canShare({ files: [f] })) { await n.share({ files: [f] }).catch(() => {}); return 'udostępnione'; } const a = okno.document.createElement('a'); a.href = okno.URL.createObjectURL(f); a.download = f.name; a.click(); okno.setTimeout(() => okno.URL.revokeObjectURL(a.href), 5000); return 'pobrane'; }
}
