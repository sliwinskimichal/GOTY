// Klawiatura, dotyk i pad sprowadzone do jednego stanu: {steer, dive, spur, look}.
import { clamp } from './math.js';
const K = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowDown: 'd', KeyS: 'd', Space: 'd', ArrowUp: 's', KeyW: 's', ShiftLeft: 's', ShiftRight: 's', KeyC: 'b', KeyB: 'b' };
export class Input {
  constructor(root, el, on) {
    this.k = {}; this.on = on; this.root = root; this.mode = matchMedia('(pointer: coarse)').matches ? 't' : 'k'; root.dataset.in = this.mode; this.px = null; this.steer = 0; this.ts = 0; this.btn = { d: false, s: false, b: false }; this.pad = {}; this.pp = {}; this.active = false;
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (e.code !== 'Tab') this.use('k'); const f = e.target && e.target.tagName; if (this.active && K[e.code]) { this.k[K[e.code] + e.code] = 1; e.preventDefault(); } else if (f !== 'INPUT' && this.on(e.code, e.repeat)) e.preventDefault(); });
    addEventListener('keyup', (e) => { if (K[e.code]) delete this.k[K[e.code] + e.code]; }); addEventListener('blur', () => this.clear());
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' || e.pointerType === 'pen') this.use('t'); }, true);
    const st = el.stk, kn = st.firstElementChild, RG = 54; const mv = (x, y) => { let dx = x - this.px.x; if (Math.abs(dx) > RG) { this.px.x = x - Math.sign(dx) * RG; dx = Math.sign(dx) * RG; st.style.left = this.px.x + 'px'; } this.ts = dx / RG; kn.style.transform = `translate(${dx * .72}px,${clamp(y - this.px.y, -RG, RG) * .3}px)`; };
    el.cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || !this.active || this.px) return; const b = root.getBoundingClientRect(); this.px = { id: e.pointerId, x: e.clientX - b.left, y: e.clientY - b.top, bx: b.left, by: b.top }; st.style.left = this.px.x + 'px'; st.style.top = this.px.y + 'px'; st.classList.add('on'); this.ts = 0; kn.style.transform = ''; try { el.cv.setPointerCapture(e.pointerId); } catch (_) { /* wskaźnik już puszczony */ } e.preventDefault(); });
    el.cv.addEventListener('pointermove', (e) => { if (this.px && e.pointerId === this.px.id) mv(e.clientX - this.px.bx, e.clientY - this.px.by); }); const up = (e) => { if (this.px && e.pointerId === this.px.id) { this.px = null; this.ts = 0; st.classList.remove('on'); } }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.cv.addEventListener(n, up);
    for (const [b, k] of [[el.bd, 'd'], [el.bs, 's'], [el.bl, 'b']]) { b.addEventListener('pointerdown', (e) => { this.btn[k] = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (_) { /* jw. */ } e.preventDefault(); }); const off = () => { this.btn[k] = false; b.classList.remove('on'); }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, off); }
    root.addEventListener('contextmenu', (e) => e.preventDefault()); this.el = el;
  }
  use(m) { if (this.mode === m) return; this.mode = m; this.root.dataset.in = m; this.on('mode:' + m); }
  clear() { this.k = {}; this.btn = { d: false, s: false, b: false }; this.px = null; this.ts = 0; this.el.stk.classList.remove('on'); for (const b of [this.el.bd, this.el.bs, this.el.bl]) b.classList.remove('on'); }
  has(c) { for (const k in this.k) if (k[0] === c) return true; return false; }
  read() {
    let a = (this.has('r') ? 1 : 0) - (this.has('l') ? 1 : 0), d = this.has('d') || this.btn.d, s = this.has('s') || this.btn.s, b = this.has('b') || this.btn.b; if (this.px) a = Math.sign(this.ts) * Math.pow(Math.abs(this.ts), 1.3);
    const G = navigator.getGamepads ? navigator.getGamepads() : []; for (const g of G) { if (!g || !g.connected || g.mapping !== 'standard') continue; const x = g.axes[0] || 0, B = (i) => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > .35)); const now = { a: B(0), st: B(9), b: B(1) }; if (Math.abs(x) > .3 || now.a || now.st || B(7)) this.use('g'); if (Math.abs(x) > .12) a = Math.sign(x) * Math.pow((Math.abs(x) - .12) / .88, 1.2); if (B(14)) a = -1; if (B(15)) a = 1; d = d || now.a; s = s || B(7) || B(5); b = b || B(3) || B(4); for (const k in now) if (now[k] && !this.pp[k]) this.on('pad:' + k); this.pp = now; break; }
    return { steer: a, dive: d, spur: s, look: b };
  }
}
