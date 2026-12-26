// Kadr docelowy: mały tracer ścieżek dla scen pustynnych. Teren z siatek wysokości, modele z trójkątów, mgła, chmury pyłu z wokseli, niebo i słońce.
// Służy do sprawdzania kompozycji i światła, zanim powstanie wersja na telefon. Bez zależności.
// gcc -O3 -march=native -ffast-math -fopenmp kadr.c -o kadr -lm
// ./kadr scena.txt wynik.raw szer wys probki
// Wynik: float32, 11 liczb na piksel: barwa rgb, albedo rgb, normalna xyz, odległość, maska (0 niebo, 1 teren, 2+ modele).
// Układ: x w prawo, y w górę, z = -s (jazda w stronę -z).
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <omp.h>
#define PI 3.14159265f
#define FAR 1e9f
typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { v3 a = { x, y, z }; return a; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 sub(v3 a, v3 b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline v3 mul(v3 a, float k) { return V(a.x * k, a.y * k, a.z * k); }
static inline v3 vmul(v3 a, v3 b) { return V(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline v3 mad(v3 a, v3 d, float t) { return V(a.x + d.x * t, a.y + d.y * t, a.z + d.z * t); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline v3 cross(v3 a, v3 b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline v3 norm(v3 a) { float l = sqrtf(dot(a, a)); return l > 0 ? mul(a, 1 / l) : V(0, 1, 0); }
static inline float mixf(float a, float b, float t) { return a + (b - a) * t; }
static inline v3 mixv(v3 a, v3 b, float t) { return V(mixf(a.x, b.x, t), mixf(a.y, b.y, t), mixf(a.z, b.z, t)); }
static inline float clampf(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static inline float ss(float a, float b, float x) { float t = clampf((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
static inline float maxc(v3 a) { return fmaxf(a.x, fmaxf(a.y, a.z)); }
typedef struct { uint64_t s[2]; } rng;
static inline uint64_t rotl(uint64_t x, int k) { return x << k | x >> (64 - k); }
static inline uint64_t rn(rng *r) { uint64_t a = r->s[0], b = r->s[1], o = a + b; b ^= a; r->s[0] = rotl(a, 24) ^ b ^ (b << 16); r->s[1] = rotl(b, 37); return o; }
static inline float rf(rng *r) { return (rn(r) >> 40) * (1.f / 16777216.f); }

// ---------- szum ----------
static inline uint32_t h32(uint32_t x) { x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; return x ^ x >> 16; }
static inline float hh(int x, int y, int z, uint32_t s) { return (h32(x * 0x9E3779B1u ^ h32(y * 0x85EBCA77u ^ h32(z * 0xC2B2AE3Du ^ s))) >> 8) * (1.f / 16777216.f); }
static float vn(float x, float y, float z, uint32_t s) { int i = floorf(x), j = floorf(y), k = floorf(z); float a = x - i, b = y - j, c = z - k; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); c = c * c * (3 - 2 * c);
#define L2(q) mixf(mixf(hh(i, j, k + q, s), hh(i + 1, j, k + q, s), a), mixf(hh(i, j + 1, k + q, s), hh(i + 1, j + 1, k + q, s), a), b)
  return mixf(L2(0), L2(1), c); }
static float fb(v3 p, int o, uint32_t s) { float r = 0, a = .5f; for (int i = 0; i < o; i++) { r += a * vn(p.x, p.y, p.z, s + i); p = V(p.x * 2.03f + 1.7f, p.y * 2.03f + 9.2f, p.z * 2.03f + 3.1f); a *= .5f; } return r; }

// ---------- drzewo brył ----------
typedef struct { float lo[3], hi[3]; int l, n; } wez; // n>0: liść (od l, n sztuk), n=0: dzieci l i l+1
typedef struct { wez *w; int *o; } drzewo;
typedef struct { float lo[3], hi[3], c[3]; } pud;
static int NW; static void dziel(drzewo *d, pud *B, int q, int a, int b) {
  wez *w = d->w + q; float cl[3] = { FAR, FAR, FAR }, ch[3] = { -FAR, -FAR, -FAR }; for (int k = 0; k < 3; k++) { w->lo[k] = FAR; w->hi[k] = -FAR; }
  for (int i = a; i < b; i++) { pud *p = B + d->o[i]; for (int k = 0; k < 3; k++) { w->lo[k] = fminf(w->lo[k], p->lo[k]); w->hi[k] = fmaxf(w->hi[k], p->hi[k]); cl[k] = fminf(cl[k], p->c[k]); ch[k] = fmaxf(ch[k], p->c[k]); } }
  if (b - a <= 3) { w->l = a; w->n = b - a; return; }
  int bk = -1, bs = 0; float best = FAR; for (int k = 0; k < 3; k++) { float e = ch[k] - cl[k]; if (e < 1e-6f) continue; pud H[16]; int N[16] = { 0 }; for (int i = 0; i < 16; i++) for (int j = 0; j < 3; j++) { H[i].lo[j] = FAR; H[i].hi[j] = -FAR; }
    for (int i = a; i < b; i++) { pud *p = B + d->o[i]; int s = (p->c[k] - cl[k]) / e * 15.999f; N[s]++; for (int j = 0; j < 3; j++) { H[s].lo[j] = fminf(H[s].lo[j], p->lo[j]); H[s].hi[j] = fmaxf(H[s].hi[j], p->hi[j]); } }
    float L[16], lo[3] = { FAR, FAR, FAR }, hi[3] = { -FAR, -FAR, -FAR }; int n = 0;
#define POW ((hi[0] - lo[0]) * (hi[1] - lo[1]) + (hi[1] - lo[1]) * (hi[2] - lo[2]) + (hi[2] - lo[2]) * (hi[0] - lo[0]))
    for (int i = 0; i < 15; i++) { n += N[i]; for (int j = 0; j < 3; j++) { lo[j] = fminf(lo[j], H[i].lo[j]); hi[j] = fmaxf(hi[j], H[i].hi[j]); } L[i] = n ? n * POW : 0; }
    n = 0; for (int j = 0; j < 3; j++) { lo[j] = FAR; hi[j] = -FAR; } for (int i = 15; i > 0; i--) { n += N[i]; for (int j = 0; j < 3; j++) { lo[j] = fminf(lo[j], H[i].lo[j]); hi[j] = fmaxf(hi[j], H[i].hi[j]); } float c = L[i - 1] + (n ? n * POW : 0); if (n && n < b - a && c < best) { best = c; bk = k; bs = i; } } }
  int m; if (bk < 0) m = (a + b) / 2; else { float e = ch[bk] - cl[bk]; int i = a, j = b - 1; while (i <= j) { int s = (B[d->o[i]].c[bk] - cl[bk]) / e * 15.999f; if (s < bs) i++; else { int t = d->o[i]; d->o[i] = d->o[j]; d->o[j--] = t; } } m = i; if (m == a || m == b) m = (a + b) / 2; }
  int l = NW; NW += 2; w->l = l; w->n = 0; dziel(d, B, l, a, m); dziel(d, B, l + 1, m, b); }
static drzewo sadz(pud *B, int n) { drzewo d; d.w = malloc(sizeof(wez) * (2 * n + 2)); d.o = malloc(4 * n + 4); for (int i = 0; i < n; i++) d.o[i] = i; NW = 1; if (n) dziel(&d, B, 0, 0, n); else memset(d.w, 0, sizeof(wez)); return d; }
static inline float skrzynka(const float *lo, const float *hi, v3 o, v3 i, float t) { float a = (lo[0] - o.x) * i.x, b = (hi[0] - o.x) * i.x, t0 = fminf(a, b), t1 = fmaxf(a, b); a = (lo[1] - o.y) * i.y; b = (hi[1] - o.y) * i.y; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); a = (lo[2] - o.z) * i.z; b = (hi[2] - o.z) * i.z; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); return t1 >= fmaxf(t0, 0) && t0 < t ? fmaxf(t0, 0) : FAR; }

// ---------- modele ----------
typedef struct { int nv, nt; float *P, *N, *C; int *T; drzewo d; float *tex; int tw, th; float *UV; } siatka; // C: rgb, szorstkość, metal, przepuszczalność
typedef struct { int m, mat; float R[9], s; v3 t; } egz;
static siatka S[64]; static int NS; static egz E[4096]; static int NE; static drzewo TL;
static v3 obr(const float *R, v3 p) { return V(R[0] * p.x + R[1] * p.y + R[2] * p.z, R[3] * p.x + R[4] * p.y + R[5] * p.z, R[6] * p.x + R[7] * p.y + R[8] * p.z); }
static v3 obrT(const float *R, v3 p) { return V(R[0] * p.x + R[3] * p.y + R[6] * p.z, R[1] * p.x + R[4] * p.y + R[7] * p.z, R[2] * p.x + R[5] * p.y + R[8] * p.z); }
static int wczytaj(const char *plik) { FILE *f = fopen(plik, "rb"); if (!f) { fprintf(stderr, "brak %s\n", plik); exit(1); } siatka *s = S + NS; memset(s, 0, sizeof *s); int h[4]; if (fread(h, 4, 4, f) != 4) exit(1); s->nv = h[0]; s->nt = h[1]; s->tw = h[2]; s->th = h[3];
  s->P = malloc(12 * s->nv); s->N = malloc(12 * s->nv); s->C = malloc(24 * s->nv); s->T = malloc(12 * s->nt); size_t g = fread(s->P, 12, s->nv, f) + fread(s->N, 12, s->nv, f) + fread(s->C, 24, s->nv, f) + fread(s->T, 12, s->nt, f); if (s->tw) { s->UV = malloc(8 * s->nv); g += fread(s->UV, 8, s->nv, f); s->tex = malloc(16l * s->tw * s->th); g += fread(s->tex, 16, (size_t)s->tw * s->th, f); } (void)g; fclose(f);
  pud *B = malloc(sizeof(pud) * s->nt); for (int i = 0; i < s->nt; i++) for (int k = 0; k < 3; k++) { float a = s->P[s->T[i * 3] * 3 + k], b = s->P[s->T[i * 3 + 1] * 3 + k], c = s->P[s->T[i * 3 + 2] * 3 + k]; B[i].lo[k] = fminf(a, fminf(b, c)); B[i].hi[k] = fmaxf(a, fmaxf(b, c)); B[i].c[k] = (B[i].lo[k] + B[i].hi[k]) * .5f; } s->d = sadz(B, s->nt); free(B); return NS++; }
typedef struct { float t, u, v; int e, tri, hf; v3 n, ng; } traf;
static int modele(v3 o, v3 d, float tmax, traf *h) { // najbliższe trafienie
  int hit = 0; float T = tmax; v3 id = V(1 / d.x, 1 / d.y, 1 / d.z); int st[64], sp = 0; if (!NE) return 0; st[sp++] = 0;
  while (sp) { wez *w = TL.w + st[--sp]; if (skrzynka(w->lo, w->hi, o, id, T) == FAR) continue; if (!w->n) { st[sp++] = w->l; st[sp++] = w->l + 1; continue; }
    for (int q = 0; q < w->n; q++) { int ei = TL.o[w->l + q]; egz *e = E + ei; siatka *s = S + e->m; float is = 1 / e->s; v3 O = mul(obrT(e->R, sub(o, e->t)), is), D = mul(obrT(e->R, d), is), I = V(1 / D.x, 1 / D.y, 1 / D.z); int S2[64], p2 = 0; S2[p2++] = 0;
      while (p2) { wez *u = s->d.w + S2[--p2]; if (!u->n) { wez *a = s->d.w + u->l, *b = a + 1; float ta = skrzynka(a->lo, a->hi, O, I, T), tb = skrzynka(b->lo, b->hi, O, I, T); if (ta < tb) { if (tb < FAR) S2[p2++] = u->l + 1; S2[p2++] = u->l; } else { if (ta < FAR) S2[p2++] = u->l; if (tb < FAR) S2[p2++] = u->l + 1; } continue; }
        for (int i = 0; i < u->n; i++) { int tr = s->d.o[u->l + i]; int *q3 = s->T + tr * 3; float *a = s->P + q3[0] * 3, *b = s->P + q3[1] * 3, *c = s->P + q3[2] * 3; v3 A = V(a[0], a[1], a[2]), e1 = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), e2 = V(c[0] - a[0], c[1] - a[1], c[2] - a[2]), p = cross(D, e2); float det = dot(e1, p); if (fabsf(det) < 1e-14f) continue; float inv = 1 / det; v3 tv = sub(O, A); float U = dot(tv, p) * inv; if (U < 0 || U > 1) continue; v3 qv = cross(tv, e1); float W = dot(D, qv) * inv; if (W < 0 || U + W > 1) continue; float t = dot(e2, qv) * inv; if (t > 1e-4f && t < T) { T = t; hit = 1; h->t = t; h->u = U; h->v = W; h->e = ei; h->tri = tr; h->hf = 0; } } } } }
  return hit; }

// ---------- teren ----------
typedef struct { int nx, ny; float x0, s0, k, *h; int bx, by; float *mx; } pole; static pole F[4]; static int NF; // od najdrobniejszego
#define BK 16
static float wys(const pole *f, float x, float s) { float a = (x - f->x0) / f->k, b = (s - f->s0) / f->k; int i = clampf(floorf(a), 0, f->nx - 2), j = clampf(floorf(b), 0, f->ny - 2); a = clampf(a - i, 0, 1); b = clampf(b - j, 0, 1); const float *q = f->h + (size_t)j * f->nx + i; return mixf(mixf(q[0], q[1], a), mixf(q[f->nx], q[f->nx + 1], a), b); }
static int wewn(const pole *f, float x, float s, float m) { return x > f->x0 + m && s > f->s0 + m && x < f->x0 + (f->nx - 1) * f->k - m && s < f->s0 + (f->ny - 1) * f->k - m; }
static v3 norT(float x, float s) { const pole *f = F; for (int i = 0; i < NF - 1 && !wewn(f, x, s, f->k * 1.5f); i++) f++; float e = f->k; float a = wys(f, x + e, s) - wys(f, x - e, s), b = wys(f, x, s + e) - wys(f, x, s - e); return norm(V(-a, 2 * e, b)); }
static int teren(v3 o, v3 d, float tmax, traf *h) { // przejście po komórkach z licznikami całkowitymi, żeby zaokrąglenia nie robiły dziur
  float best = tmax; int hit = 0;
  for (int fi = 0; fi < NF; fi++) { const pole *f = F + fi; float ox = (o.x - f->x0) / f->k, os = (-o.z - f->s0) / f->k, dx = d.x / f->k, ds = -d.z / f->k; if (fabsf(dx) < 1e-7f) dx = 1e-7f; if (fabsf(ds) < 1e-7f) ds = 1e-7f; float ix = 1 / dx, is = 1 / ds;
    float t0 = 0, t1 = best, a = -ox * ix, b = (f->nx - 1.001f - ox) * ix; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); a = -os * is; b = (f->ny - 1.001f - os) * is; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); if (t0 >= t1) continue; const pole *g = fi ? F + fi - 1 : 0;
    int sx = dx > 0 ? 1 : -1, ss2 = ds > 0 ? 1 : -1; float t = t0, fp = 0; int bi = clampf(floorf((ox + dx * t) / BK), 0, f->bx - 1), bj = clampf(floorf((os + ds * t) / BK), 0, f->by - 1); float mx = ((bi + (dx > 0)) * BK - ox) * ix, my = ((bj + (ds > 0)) * BK - os) * is, ax = BK * fabsf(ix), ay = BK * fabsf(is);
    while (t < t1) { float te = fminf(fminf(mx, my), t1); float m = f->mx[bj * f->bx + bi], ya = o.y + d.y * t, yb = o.y + d.y * te; if (fminf(ya, yb) > m) fp = 1; else {
        int i0 = bi * BK, j0 = bj * BK, i = clampf(floorf(ox + dx * t), i0, i0 + BK - 1), j = clampf(floorf(os + ds * t), j0, j0 + BK - 1); float ux = ((i + (dx > 0)) - ox) * ix, uy = ((j + (ds > 0)) - os) * is, u = t;
        for (;;) { float ue = fminf(fminf(ux, uy), te); if (i < f->nx - 1 && j < f->ny - 1 && ue >= u) { const float *q = f->h + (size_t)j * f->nx + i; float hm = fmaxf(fmaxf(q[0], q[1]), fmaxf(q[f->nx], q[f->nx + 1])), y0 = o.y + d.y * u, y1 = o.y + d.y * ue; if (fminf(y0, y1) > hm) fp = 1; else { float cx = f->x0 + (i + .5f) * f->k, cs = f->s0 + (j + .5f) * f->k; if (g && wewn(g, cx, cs, f->k * .75f)) fp = 0; else { float up = u; for (int c = 0; c <= 4; c++) { float w = u + (ue - u) * c * .25f, A = clampf(ox + dx * w - i, 0, 1), B = clampf(os + ds * w - j, 0, 1), f0 = o.y + d.y * w - mixf(mixf(q[0], q[1], A), mixf(q[f->nx], q[f->nx + 1], A), B); if (fp > 0 && f0 <= 0) { float z = c ? up + (w - up) * fp / (fp - f0) : u; if (z > 1e-3f && z < best) { best = z; hit = 1; h->t = z; h->hf = fi + 1; h->e = -1; } goto nast; } fp = f0; up = w; } } } }
          if (ue >= te) break; u = fmaxf(u, ue); if (ux < uy) { i += sx; ux += fabsf(ix); if (i < i0 || i >= i0 + BK) break; } else { j += ss2; uy += fabsf(is); if (j < j0 || j >= j0 + BK) break; } } }
      if (te >= t1) break; t = fmaxf(t, te); if (mx < my) { bi += sx; mx += ax; if (bi < 0 || bi >= f->bx) break; } else { bj += ss2; my += ay; if (bj < 0 || bj >= f->by) break; } } nast:; }
  return hit; }

// ---------- chmury pyłu z wokseli ----------
typedef struct { int nx, ny, nz, bx, by, bz; v3 o; float k, sig; v3 alb; float g, ca, sa; uint8_t *G, *M; } chmura; static chmura H[6]; static int NH;
#define BL 8
static inline float gest(const chmura *c, float x, float y, float z, rng *r) { int i = floorf(x + rf(r) - .5f), j = floorf(y + rf(r) - .5f), k = floorf(z + rf(r) - .5f); if (i < 0 || j < 0 || k < 0 || i >= c->nx || j >= c->ny || k >= c->nz) return 0; return c->G[((size_t)k * c->ny + j) * c->nx + i] * (1 / 255.f); }
static float chm(const chmura *c, v3 o, v3 d, float tmax, rng *r, int cien, float *T) { // zwraca odległość zderzenia albo FAR; dla cienia mnoży T
  v3 O = mul(sub(o, c->o), 1 / c->k), D = mul(d, 1 / c->k); O = V(O.x * c->ca - O.z * c->sa, O.y, O.x * c->sa + O.z * c->ca); D = V(D.x * c->ca - D.z * c->sa, D.y, D.x * c->sa + D.z * c->ca); v3 I = V(1 / D.x, 1 / D.y, 1 / D.z); float a = -O.x * I.x, b = (c->nx - O.x) * I.x, t0 = fminf(a, b), t1 = fmaxf(a, b); a = -O.y * I.y; b = (c->ny - O.y) * I.y; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); a = -O.z * I.z; b = (c->nz - O.z) * I.z; t0 = fmaxf(t0, fminf(a, b)); t1 = fminf(t1, fmaxf(a, b)); t0 = fmaxf(t0, 0); t1 = fminf(t1, tmax); if (t0 >= t1) return FAR;
  float t = t0 + 1e-4f; int gu = 0; while (t < t1 && gu++ < 4000) { v3 p = mad(O, D, t); int i = p.x / BL, j = p.y / BL, k = p.z / BL; i = i < 0 ? 0 : i >= c->bx ? c->bx - 1 : i; j = j < 0 ? 0 : j >= c->by ? c->by - 1 : j; k = k < 0 ? 0 : k >= c->bz ? c->bz - 1 : k; float te = fminf(((D.x > 0 ? i + 1 : i) * BL - O.x) * I.x, fminf(((D.y > 0 ? j + 1 : j) * BL - O.y) * I.y, ((D.z > 0 ? k + 1 : k) * BL - O.z) * I.z)) + 1e-4f; te = fminf(fmaxf(te, t + 1e-4f), t1); float m = c->M[((size_t)k * c->by + j) * c->bx + i] * (1 / 255.f) * c->sig; if (m <= 0) { t = te; continue; }
    float u = t; for (;;) { u -= logf(1 - rf(r)) / m; if (u >= te) break; p = mad(O, D, u); float g = gest(c, p.x, p.y, p.z, r) * c->sig; if (cien) { *T *= 1 - g / m; if (*T < .02f) { if (rf(r) < .75f) { *T = 0; return FAR; } *T *= 4; } } else if (rf(r) * m < g) return u; } t = te; }
  return FAR; }

// ---------- mgła wykładnicza ----------
static float FD = 1 / 4000.f, FH = 90, FG = .55f, FD2 = 0, FH2 = 12; static v3 FA = { .985f, .945f, .86f };
static inline float tau1(float D, float Hh, v3 o, v3 d, float t) { if (D <= 0) return 0; float a = D * expf(-fmaxf(o.y, -60) / Hh), k = d.y / Hh; if (fabsf(k * t) < 1e-3f) return a * t; float e = 1 - expf(-k * t); return a * e / k; }
static inline float mglaT(v3 o, v3 d, float t) { return expf(-tau1(FD, FH, o, d, t) - tau1(FD2, FH2, o, d, t)); }
static inline float mgla1(float D, float Hh, v3 o, v3 d, rng *r) { if (D <= 0) return FAR; float x = -logf(1 - rf(r)), a = D * expf(-fmaxf(o.y, -60) / Hh), k = d.y / Hh; if (fabsf(k) < 1e-6f) return x / a; float q = 1 - x * k / a; return q <= 0 ? FAR : -logf(q) / k; }

// ---------- niebo ----------
static v3 SUN, SUNC = { 3.4f, 2.8f, 2 }, HAZE = { .9f, .8f, .65f }, MID = { .35f, .55f, .85f }, ZEN = { .05f, .15f, .5f }, GLOW = { .7f, .5f, .3f }; static float SR = .010f, HS = 10, GAL = 1; static float *PAN; static int PW, PH; static float PEL0 = -10, PEL1 = 80, PA0 = -180, PA1 = 180;
static v3 niebo(v3 d, int kam) { float y = fmaxf(d.y, 0), c = dot(d, SUN); v3 k = mixv(HAZE, MID, 1 - expf(-y * HS)); k = mixv(k, ZEN, ss(.10f, .85f, y)); float g = fmaxf(c, 0); k = add(k, mul(GLOW, .9f * powf(g, 5) * .35f + .9f * powf(g, 48) * .55f)); if (d.y < 0) k = mul(k, 1 + d.y * .3f);
  float a = 0; v3 cl = V(0, 0, 0); if (PAN) { float u = (atan2f(d.x, -d.z) * 180 / PI - PA0) / (PA1 - PA0), v = (PEL1 - asinf(clampf(d.y, -1, 1)) * 180 / PI) / (PEL1 - PEL0); if (v >= 0 && v < 1 && u >= 0 && u < 1) { float x = u * PW - .5f, yy = v * PH - .5f; int i = floorf(x), j = floorf(yy); x -= i; yy -= j; float q[4]; int i1 = (i + 1 + PW) % PW; i = (i + PW) % PW; int j1 = j + 1 < PH ? j + 1 : PH - 1; if (j < 0) j = 0; for (int w = 0; w < 4; w++) q[w] = mixf(mixf(PAN[((size_t)j * PW + i) * 4 + w], PAN[((size_t)j * PW + i1) * 4 + w], x), mixf(PAN[((size_t)j1 * PW + i) * 4 + w], PAN[((size_t)j1 * PW + i1) * 4 + w], x), yy); a = q[3]; cl = V(q[0], q[1], q[2]); } }
  k = add(mul(k, 1 - a), cl); if (kam && c > cosf(SR * 1.15f)) k = add(k, mul(SUNC, 26 * (1 - a))); return k; }

// ---------- materiały ----------
typedef struct { v3 a, n; float ro, me, tr; v3 em; float al; } mat;
static v3 PIA = { .60f, .405f, .235f }, PIA2 = { .68f, .44f, .24f }; static float FAL = 1; static float RIP = 1; static uint32_t ZIARNO = 1;
static float zmarszczki(float x, float s, float *g) { // wysokość drobnych fal piasku, okres ok. 0,28 m
  float w = 1.6f * vn(x * .21f, 0, s * .21f, 5) + .7f * vn(x * .9f, 3, s * .9f, 6), f = (s * .92f + x * .39f) / .30f + w * 1.7f; f -= floorf(f); float k = .35f + .65f * ss(.25f, .75f, vn(x * .06f, 7, s * .06f, 9)); *g = k; return (f < .68f ? ss(0, .68f, f) : 1 - ss(.68f, 1, f)) * k; }
static void material(const traf *h, v3 p, v3 d, float dist, mat *m) {
  m->em = V(0, 0, 0); m->tr = 0; m->me = 0; m->ro = 1; m->al = 1;
  if (h->hf) { float x = p.x, s = -p.z; v3 n = norT(x, s); float pt = ss(.93f, .72f, n.y), pl = fb(V(x / 60, 0, s / 60), 4, 21); m->a = mixv(PIA, PIA2, clampf(pt * .7f + (pl - .47f) * 1.3f, 0, 1)); float drob = vn(x * 9, 0, s * 9, 33); m->a = mul(m->a, .94f + .12f * drob * ss(60, 5, dist));
    float amp = RIP * ss(150, 18, dist) * ss(.80f, .95f, n.y); if (amp > .01f) { float e = .02f, g; float a = zmarszczki(x, s, &g), b = zmarszczki(x + e, s, &g), c = zmarszczki(x, s + e, &g); n = norm(add(n, V(-(b - a) / e * .020f * amp, 0, (c - a) / e * .020f * amp))); m->a = mul(m->a, .93f + .10f * a); }
    m->n = n; return; }
  egz *e = E + h->e; siatka *s = S + e->m; int *q = s->T + h->tri * 3; float w = 1 - h->u - h->v; float N[3], C[6]; for (int k = 0; k < 3; k++) N[k] = s->N[q[0] * 3 + k] * w + s->N[q[1] * 3 + k] * h->u + s->N[q[2] * 3 + k] * h->v; for (int k = 0; k < 6; k++) C[k] = s->C[q[0] * 6 + k] * w + s->C[q[1] * 6 + k] * h->u + s->C[q[2] * 6 + k] * h->v;
  v3 n = norm(obr(e->R, V(N[0], N[1], N[2]))); m->a = V(C[0], C[1], C[2]); m->ro = C[3]; m->me = C[4]; m->tr = C[5]; m->n = n;
  if (e->mat == 1 || e->mat == 2) { // kamień: warstwy, plamy, zacieki, piasek na półkach
    v3 q2 = p; float war = fb(V(q2.x * .02f, q2.y * .55f + 1.6f * vn(q2.x * .05f, 1, q2.z * .05f, 3), q2.z * .02f), 4, 40 + e->mat), pl = fb(mul(q2, .23f), 5, 50), dr = fb(mul(q2, 1.9f), 4, 60); float k = .74f + .52f * pl + .30f * (war - .47f) + .22f * (dr - .47f); m->a = mul(m->a, mixf(1, k, 1 - .55f * m->me)); float zac = ss(.52f, .70f, fb(V(q2.x * .9f, q2.y * .045f, q2.z * .9f), 3, 70)) * (1 - fabsf(n.y)); m->a = mul(m->a, 1 - .30f * zac * (1 - m->me));
    float e2 = dist * .0012f + .03f; v3 gr = V(0, 0, 0); if (dist < 420) { float f0 = fb(mul(q2, .9f), 5, 80); gr = V(fb(mul(add(q2, V(e2, 0, 0)), .9f), 5, 80) - f0, fb(mul(add(q2, V(0, e2, 0)), .9f), 5, 80) - f0, fb(mul(add(q2, V(0, 0, e2)), .9f), 5, 80) - f0); gr = mul(gr, .38f / e2 * (1 - .6f * m->me)); n = norm(sub(n, gr)); m->n = n; }
    float pias = ss(.60f, .90f, n.y + .28f * (pl - .47f)) * (1 - .6f * m->me); m->a = mixv(m->a, PIA2, pias * .85f); m->me *= 1 - pias; m->ro = mixf(m->ro, 1, pias); }
  if (e->mat == 3) { float pl = fb(mul(p, .5f), 5, 90), dr = fb(mul(p, 3.1f), 4, 95); m->a = mul(m->a, .72f + .56f * pl + .25f * (dr - .47f)); }
  if (e->mat == 5 && s->tex) { float *U0 = s->UV + q[0] * 2, *U1 = s->UV + q[1] * 2, *U2 = s->UV + q[2] * 2, u = U0[0] * w + U1[0] * h->u + U2[0] * h->v, v = U0[1] * w + U1[1] * h->u + U2[1] * h->v; int i = u * s->tw, j = v * s->th; i = ((i % s->tw) + s->tw) % s->tw; j = j < 0 ? 0 : j >= s->th ? s->th - 1 : j; float *t = s->tex + ((size_t)j * s->tw + i) * 4; m->em = V(t[0], t[1], t[2]); m->al = t[3]; }
  if (dot(m->n, d) > 0 && e->mat != 4) m->n = norm(sub(m->n, mul(d, 1.02f * dot(m->n, d)))); }

static float hg(float c, float g) { float g2 = g * g, q = 1 + g2 - 2 * g * c; return (1 - g2) / (4 * PI * q * sqrtf(q)); }
static v3 hgs(v3 d, float g, rng *r) { float u = rf(r), c; if (fabsf(g) < 1e-3f) c = 1 - 2 * u; else { float q = (1 - g * g) / (1 - g + 2 * g * u); c = (1 + g * g - q * q) / (2 * g); } float s = sqrtf(fmaxf(0, 1 - c * c)), f = 2 * PI * rf(r); v3 a = fabsf(d.x) > .8f ? V(0, 1, 0) : V(1, 0, 0), t = norm(cross(d, a)), b = cross(d, t); return norm(add(mul(d, c), add(mul(t, s * cosf(f)), mul(b, s * sinf(f))))); }
static v3 kos(v3 n, rng *r) { float u = rf(r), f = 2 * PI * rf(r), s = sqrtf(u); v3 a = fabsf(n.x) > .8f ? V(0, 1, 0) : V(1, 0, 0), t = norm(cross(n, a)), b = cross(n, t); return norm(add(mul(n, sqrtf(1 - u)), add(mul(t, s * cosf(f)), mul(b, s * sinf(f))))); }
static int traffic(v3 o, v3 d, float tmax, traf *h) { traf a, b; a.t = b.t = tmax; int x = teren(o, d, tmax, &a), y = modele(o, d, x ? a.t : tmax, &b); if (y) { *h = b; return 1; } if (x) { *h = a; return 1; } return 0; }
static v3 slonce(v3 p, rng *r, v3 *kier) { // światło słońca w punkcie: geometria, chmury, mgła
  float a = 2 * PI * rf(r), q = SR * sqrtf(rf(r)); v3 t = norm(cross(SUN, V(0, 1, .01f))), b = cross(SUN, t), d = norm(add(SUN, add(mul(t, q * cosf(a)), mul(b, q * sinf(a))))); *kier = d; float T = 1; v3 o = p; for (int i = 0; i < 4; i++) { traf h; if (!traffic(o, d, FAR, &h)) break; if (h.hf || E[h.e].mat != 5) { if (!h.hf && E[h.e].mat == 4) { T *= .22f; o = mad(o, d, h.t + .01f); continue; } return V(0, 0, 0); } mat m; material(&h, mad(o, d, h.t), d, h.t, &m); T *= 1 - m.al; if (T < .01f) return V(0, 0, 0); o = mad(o, d, h.t + 1.f); }
  for (int i = 0; i < NH; i++) { chm(H + i, p, d, FAR, r, 1, &T); if (T <= 0) return V(0, 0, 0); } T *= mglaT(p, d, 60000); return mul(SUNC, T); }

int main(int n, char **v) {
  if (n < 6) { fprintf(stderr, "kadr scena.txt wynik.raw szer wys probki\n"); return 1; } int W = atoi(v[3]), Hh = atoi(v[4]), SP = atoi(v[5]); FILE *f = fopen(v[1], "r"); char l[1024]; v3 eye = V(0, 10, 0); float yaw = 0, pit = 0, fov = 60, el = 30, az = 60, roll = 0; char nazwy[64][200]; static char chn[8][200]; double T0 = omp_get_wtime();
  float XR[4] = { 0, 1, 0, 1 }, PN[4] = { 0 }; int pan = 0; while (fgets(l, sizeof l, f)) { char k[64], s[400]; float a[16]; if (sscanf(l, "%63s", k) != 1 || k[0] == '#') continue; char *r = l + strlen(k) + (strstr(l, k) - l);
    if (!strcmp(k, "kamera")) sscanf(r, "%f %f %f %f %f %f %f", &eye.x, &eye.y, &eye.z, &yaw, &pit, &fov, &roll);
    else if (!strcmp(k, "slonce")) sscanf(r, "%f %f %f %f %f %f", &el, &az, &SUNC.x, &SUNC.y, &SUNC.z, &SR);
    else if (!strcmp(k, "niebo")) sscanf(r, "%f %f %f %f %f %f %f %f %f %f", &HAZE.x, &HAZE.y, &HAZE.z, &MID.x, &MID.y, &MID.z, &ZEN.x, &ZEN.y, &ZEN.z, &HS);
    else if (!strcmp(k, "luna")) sscanf(r, "%f %f %f", &GLOW.x, &GLOW.y, &GLOW.z);
    else if (!strcmp(k, "mgla")) sscanf(r, "%f %f %f %f %f %f", &FD, &FH, &FG, &FA.x, &FA.y, &FA.z);
    else if (!strcmp(k, "przyziemna")) sscanf(r, "%f %f", &FD2, &FH2);
    else if (!strcmp(k, "piasek")) sscanf(r, "%f %f %f %f %f %f %f", &PIA.x, &PIA.y, &PIA.z, &PIA2.x, &PIA2.y, &PIA2.z, &RIP);
    else if (!strcmp(k, "teren")) { pole *q = F + NF++; sscanf(r, "%399s %d %d %f %f %f", s, &q->nx, &q->ny, &q->x0, &q->s0, &q->k); FILE *g = fopen(s, "rb"); if (!g) { fprintf(stderr, "brak %s\n", s); return 1; } q->h = malloc(4l * q->nx * q->ny); if (fread(q->h, 4, (size_t)q->nx * q->ny, g) != (size_t)q->nx * q->ny) return 1; fclose(g); q->bx = (q->nx + BK - 1) / BK; q->by = (q->ny + BK - 1) / BK; q->mx = malloc(4l * q->bx * q->by); for (int j = 0; j < q->by; j++) for (int i = 0; i < q->bx; i++) { float m = -FAR; for (int b = j * BK; b <= (j + 1) * BK && b < q->ny; b++) for (int c = i * BK; c <= (i + 1) * BK && c < q->nx; c++) m = fmaxf(m, q->h[(size_t)b * q->nx + c]); q->mx[j * q->bx + i] = m; } }
    else if (!strcmp(k, "model")) { int mt; int c = sscanf(r, "%399s %d %f %f %f %f %f %f %f", s, &mt, a, a + 1, a + 2, a + 3, a + 4, a + 5, a + 6); (void)c; int mi = -1; for (int i = 0; i < NS; i++) if (!strcmp(nazwy[i], s)) mi = i; if (mi < 0) { mi = wczytaj(s); strncpy(nazwy[mi], s, 199); } egz *e = E + NE++; e->m = mi; e->mat = mt; e->t = V(a[0], a[1], a[2]); e->s = a[3]; float y = a[4] * PI / 180, p = a[5] * PI / 180, z = a[6] * PI / 180, cy = cosf(y), sy = sinf(y), cp = cosf(p), sp = sinf(p), cz = cosf(z), sz = sinf(z); // Ry * Rx * Rz
      float M[9] = { cy * cz + sy * sp * sz, -cy * sz + sy * sp * cz, sy * cp, cp * sz, cp * cz, -sp, -sy * cz + cy * sp * sz, sy * sz + cy * sp * cz, cy * cp }; memcpy(e->R, M, sizeof M); }
    else if (!strcmp(k, "chmura")) { chmura *c = H + NH++; float yw = 0; sscanf(r, "%399s %d %d %d %f %f %f %f %f %f %f %f %f %f", s, &c->nx, &c->ny, &c->nz, &c->k, &c->o.x, &c->o.y, &c->o.z, &c->sig, &c->alb.x, &c->alb.y, &c->alb.z, &c->g, &yw); c->ca = cosf(yw * PI / 180); c->sa = sinf(yw * PI / 180); // o: lewy dolny tylny róg, obrót wokół niego (dodatni kieruje czoło +z ku +x)
      for (int q = 0; q < NH - 1; q++) if (!strcmp(chn[q], s)) { c->G = H[q].G; c->M = H[q].M; c->bx = H[q].bx; c->by = H[q].by; c->bz = H[q].bz; } strncpy(chn[NH - 1], s, 199); if (c->G) { c->sig *= c->k; continue; } c->sig *= c->k; size_t N = (size_t)c->nx * c->ny * c->nz; c->G = malloc(N); FILE *g = fopen(s, "rb"); if (!g || fread(c->G, 1, N, g) != N) { fprintf(stderr, "chmura %s\n", s); return 1; } fclose(g); c->bx = (c->nx + BL - 1) / BL; c->by = (c->ny + BL - 1) / BL; c->bz = (c->nz + BL - 1) / BL; c->M = calloc((size_t)c->bx * c->by * c->bz, 1);
#pragma omp parallel for
      for (int kk = 0; kk < c->bz; kk++) for (int j = 0; j < c->by; j++) for (int i = 0; i < c->bx; i++) { int m = 0; for (int z = kk * BL - 1; z <= kk * BL + BL; z++) for (int y = j * BL - 1; y <= j * BL + BL; y++) for (int x = i * BL - 1; x <= i * BL + BL; x++) { if (x < 0 || y < 0 || z < 0 || x >= c->nx || y >= c->ny || z >= c->nz) continue; int g = c->G[((size_t)z * c->ny + y) * c->nx + x]; if (g > m) m = g; } c->M[((size_t)kk * c->by + j) * c->bx + i] = m; } }
    else if (!strcmp(k, "panorama")) { sscanf(r, "%399s %d %d %f %f %f %f", s, &PW, &PH, &PEL0, &PEL1, &PA0, &PA1); PAN = malloc(16l * PW * PH); FILE *g = fopen(s, "rb"); if (!g || fread(PAN, 16, (size_t)PW * PH, g) != (size_t)PW * PH) return 1; fclose(g); }
    else if (!strcmp(k, "panoram")) { pan = 1; sscanf(r, "%f %f %f %f", PN, PN + 1, PN + 2, PN + 3); }
    else if (!strcmp(k, "wycinek")) sscanf(r, "%f %f %f %f", XR, XR + 1, XR + 2, XR + 3);
    else { fprintf(stderr, "nieznane: %s\n", k); return 1; } } fclose(f);
  pud *B = malloc(sizeof(pud) * (NE + 1)); for (int i = 0; i < NE; i++) { siatka *s = S + E[i].m; for (int k = 0; k < 3; k++) { B[i].lo[k] = FAR; B[i].hi[k] = -FAR; } for (int c = 0; c < 8; c++) { v3 p = V(c & 1 ? s->d.w[0].hi[0] : s->d.w[0].lo[0], c & 2 ? s->d.w[0].hi[1] : s->d.w[0].lo[1], c & 4 ? s->d.w[0].hi[2] : s->d.w[0].lo[2]); p = add(mul(obr(E[i].R, p), E[i].s), E[i].t); float q[3] = { p.x, p.y, p.z }; for (int k = 0; k < 3; k++) { B[i].lo[k] = fminf(B[i].lo[k], q[k]); B[i].hi[k] = fmaxf(B[i].hi[k], q[k]); } } for (int k = 0; k < 3; k++) B[i].c[k] = (B[i].lo[k] + B[i].hi[k]) / 2; } TL = sadz(B, NE);
  el *= PI / 180; az *= PI / 180; SUN = V(sinf(az) * cosf(el), sinf(el), -cosf(az) * cosf(el)); yaw *= PI / 180; pit *= PI / 180; roll *= PI / 180; v3 fw = V(sinf(yaw) * cosf(pit), sinf(pit), -cosf(yaw) * cosf(pit)), rt = V(cosf(yaw), 0, sinf(yaw)), up = cross(rt, fw), r2 = add(mul(rt, cosf(roll)), mul(up, sinf(roll))), u2 = sub(mul(up, cosf(roll)), mul(rt, sinf(roll))); float tf = tanf(fov * PI / 360);
  float *O = calloc((size_t)W * Hh * 11, 4); double T1 = omp_get_wtime(); fprintf(stderr, "scena %.1f s, modeli %d, egzemplarzy %d\n", T1 - T0, NS, NE);
#pragma omp parallel for schedule(dynamic, 2)
  for (int y = 0; y < Hh; y++) { rng r = { { 0x9E3779B97F4A7C15ull * (y + 1), 0xD1B54A32D192ED03ull ^ (y * 7919ull) } }; for (int i = 0; i < 20; i++) rn(&r);
    for (int x = 0; x < W; x++) { float *o = O + ((size_t)y * W + x) * 11; double ac[11] = { 0 };
      for (int s = 0; s < SP; s++) { float ux = mixf(XR[0], XR[1], (x + rf(&r)) / W), uy = mixf(XR[2], XR[3], (y + rf(&r)) / Hh); float asp = (float)W / Hh * (XR[3] - XR[2]) / (XR[1] - XR[0]); v3 p = eye, d = norm(add(fw, add(mul(r2, (2 * ux - 1) * tf * asp), mul(u2, (1 - 2 * uy) * tf)))); if (pan) { float az2 = mixf(PN[0], PN[1], (x + rf(&r)) / W) * PI / 180, e2 = mixf(PN[3], PN[2], (y + rf(&r)) / Hh) * PI / 180; d = V(sinf(az2) * cosf(e2), sinf(e2), -cosf(az2) * cosf(e2)); } v3 w = V(1, 1, 1), L = V(0, 0, 0); int kam = 1, zap = 0, vb = 0, sb = 0;
        for (int b = 0; b < 80; b++) { traf h; h.t = FAR; int hit = traffic(p, d, FAR, &h); if (!zap) { zap = 1; if (!hit) { ac[3] += 1; ac[4] += 1; ac[5] += 1; ac[9] += 60000; } else { mat m0; material(&h, mad(p, d, h.t), d, h.t, &m0); float br = maxc(m0.em) > 0; ac[3] += mixf(m0.a.x, 1, br); ac[4] += mixf(m0.a.y, 1, br); ac[5] += mixf(m0.a.z, 1, br); ac[6] += m0.n.x; ac[7] += m0.n.y; ac[8] += m0.n.z; ac[9] += h.t; if (!pan) ac[10] += h.hf ? 1 : 2 + E[h.e].mat; } } float tm = hit ? h.t : 60000; int med = 0; float t = mgla1(FD, FH, p, d, &r); if (t < tm) { tm = t; med = 1; } t = mgla1(FD2, FH2, p, d, &r); if (t < tm) { tm = t; med = 1; } for (int i = 0; i < NH; i++) { t = chm(H + i, p, d, tm, &r, 0, 0); if (t < tm) { tm = t; med = 2 + i; } }
          if (med) { // rozproszenie w powietrzu lub w pyle
            p = mad(p, d, tm); v3 al = med == 1 ? FA : H[med - 2].alb; float g = med == 1 ? FG : H[med - 2].g; w = vmul(w, al); v3 k, Ls = slonce(p, &r, &k); float c = dot(d, k), ph = .8f * hg(c, g) + .2f * hg(c, -.25f); L = add(L, vmul(w, mul(Ls, ph * GAL * PI))); d = hgs(d, rf(&r) < .8f ? g : -.25f, &r); kam = 0; if (++vb > 50) break; float q = fminf(maxc(w), .98f); if (vb > 5 && rf(&r) > q) break; if (vb > 5) w = mul(w, 1 / q); continue; }
          if (!hit) { v3 k = niebo(d, kam); L = add(L, vmul(w, k)); break; }
          v3 q = mad(p, d, h.t); mat m; material(&h, q, d, b == 0 ? h.t : 500, &m); if (m.al < 1 && rf(&r) > m.al) { p = mad(q, d, 1.f); continue; } if (m.em.x + m.em.y + m.em.z > 0) { L = add(L, vmul(w, m.em)); break; }
          p = mad(mad(q, m.n, .01f + h.t * 2e-5f), d, -.002f); v3 k, Ls = slonce(p, &r, &k); float nl = dot(m.n, k); v3 F0 = mixv(V(.04f, .04f, .04f), m.a, m.me);
          if (nl > 0 && maxc(Ls) > 0) { v3 df = mul(m.a, (1 - m.me) * nl * (1 - .5f * m.tr)); v3 hv = norm(sub(k, d)); float nh = fmaxf(dot(m.n, hv), 0), nv = fmaxf(-dot(m.n, d), .05f), a2 = powf(fmaxf(m.ro, .08f), 4), den = nh * nh * (a2 - 1) + 1, D = a2 / (PI * den * den), kk = (m.ro + 1) * (m.ro + 1) / 8, G = 1 / ((nl * (1 - kk) + kk) * (nv * (1 - kk) + kk) * 4); float fr = powf(1 - fmaxf(dot(hv, k), 0), 5); v3 Fr = add(F0, mul(sub(V(1, 1, 1), F0), fr)); if (m.ro < .98f) df = add(df, mul(Fr, fminf(D * G * nl * PI, 40))); L = add(L, vmul(w, vmul(df, Ls))); }
          else if (m.tr > 0 && nl < 0) { v3 kz, pz = mad(q, m.n, -.03f), Lz = slonce(pz, &r, &kz); L = add(L, vmul(w, vmul(m.a, mul(Lz, -nl * .5f * m.tr)))); }
          float ps = m.ro > .97f ? 0 : clampf(.15f + .75f * m.me, 0, .95f); if (rf(&r) < ps) { float a2 = m.ro * m.ro, u = rf(&r), ct = sqrtf((1 - u) / (1 + (a2 * a2 - 1) * u)), st = sqrtf(fmaxf(0, 1 - ct * ct)), fi = 2 * PI * rf(&r); v3 a = fabsf(m.n.x) > .8f ? V(0, 1, 0) : V(1, 0, 0), t2 = norm(cross(m.n, a)), b2 = cross(m.n, t2), hv = norm(add(mul(m.n, ct), add(mul(t2, st * cosf(fi)), mul(b2, st * sinf(fi))))); v3 nd = sub(d, mul(hv, 2 * dot(d, hv))); if (dot(nd, m.n) <= 0) break; float fr = powf(1 - fmaxf(-dot(d, hv), 0), 5); w = vmul(w, mul(add(F0, mul(sub(V(1, 1, 1), F0), fr)), 1 / ps)); d = nd; } else { w = vmul(w, mul(m.a, (1 - m.me) / (1 - ps))); if (m.tr > 0 && rf(&r) < .5f * m.tr) { p = mad(q, m.n, -.03f); d = kos(mul(m.n, -1), &r); } else d = kos(m.n, &r); }
          kam = 0; if (++sb > 7) break; float qq = fminf(maxc(w), .97f); if (sb > 2) { if (rf(&r) > qq) break; w = mul(w, 1 / qq); } }
        if (pan) ac[10] += !kam; float mx = maxc(L), lim = 24; if (mx > lim) L = mul(L, lim / mx); ac[0] += L.x; ac[1] += L.y; ac[2] += L.z; }
      for (int c = 0; c < 11; c++) o[c] = ac[c] / SP; } }
  fprintf(stderr, "obraz %.1f s\n", omp_get_wtime() - T1); f = fopen(v[2], "wb"); fwrite(O, 4, (size_t)W * Hh * 11, f); fclose(f); return 0; }
