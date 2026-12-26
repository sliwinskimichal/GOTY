// Piec na chmury i ściany pyłu: śledzenie ścieżek światła w gęstości zapisanej na siatce (Woodcock + lokalne majoranty).
// Budowa:  gcc -O3 -march=native -ffast-math -fopenmp piec.c -o piec -lm
// Użycie:  ./piec wyjscie.raw szer wys probki  klucz=wartość ...
// Wynik: float32, 9 liczb na piksel: S(rgb) od słońca, A(rgb) od nieba, krycie, średnia odległość, liczba rozproszeń.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <omp.h>
#define PI 3.14159265358979f
typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { v3 r = { x, y, z }; return r; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 mul(v3 a, float s) { return V(a.x * s, a.y * s, a.z * s); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline v3 cross(v3 a, v3 b) { return V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline v3 norm(v3 a) { return mul(a, 1.f / sqrtf(dot(a, a))); }
static inline float mixf(float a, float b, float t) { return a + (b - a) * t; }
static inline float clampf(float x, float a, float b) { return x < a ? a : x > b ? b : x; }
static inline float ss(float a, float b, float x) { x = clampf((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }

// --- losowanie ---
typedef struct { uint64_t s[2]; } rng;
static inline uint64_t rn(rng *r) { uint64_t a = r->s[0], b = r->s[1]; r->s[0] = b; a ^= a << 23; r->s[1] = a ^ b ^ (a >> 17) ^ (b >> 26); return r->s[1] + b; }
static inline float rf(rng *r) { return (rn(r) >> 40) * (1.f / 16777216.f); }
static inline uint32_t h32(uint32_t x) { x ^= x >> 16; x *= 0x7feb352dU; x ^= x >> 15; x *= 0x846ca68bU; x ^= x >> 16; return x; }
static inline uint32_t hc(int x, int y, int z, uint32_t s) { return h32((uint32_t)x * 0x9E3779B1u ^ h32((uint32_t)y * 0x85EBCA77u ^ h32((uint32_t)z * 0xC2B2AE3Du ^ s))); }
static inline int md(int a, int m) { a %= m; return a < 0 ? a + m : a; }

// --- szumy; px = okres w osi x (w komórkach), 0 = bez okresu ---
static float perlin(float x, float y, float z, int px, uint32_t s) {
  float fx = floorf(x), fy = floorf(y), fz = floorf(z); int ix = fx, iy = fy, iz = fz; x -= fx; y -= fy; z -= fz;
  float u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10), w = z * z * z * (z * (z * 6 - 15) + 10), g[8];
  for (int i = 0; i < 8; i++) { int a = i & 1, b = i >> 1 & 1, c = i >> 2; int cx = ix + a; if (px) cx = md(cx, px); uint32_t h = hc(cx, iy + b, iz + c, s) & 15;
    float X = x - a, Y = y - b, Z = z - c, p = h < 8 ? X : Y, q = h < 4 ? Y : (h == 12 || h == 14) ? X : Z; g[i] = ((h & 1) ? -p : p) + ((h & 2) ? -q : q); }
  return mixf(mixf(mixf(g[0], g[1], u), mixf(g[2], g[3], u), v), mixf(mixf(g[4], g[5], u), mixf(g[6], g[7], u), v), w);
}
static float fbm(float x, float y, float z, int px, int o, uint32_t s) { float a = .5f, r = 0; for (int i = 0; i < o; i++) { r += a * perlin(x, y, z, px, s + i * 77); x *= 2; y *= 2; z *= 2; px *= 2; a *= .5f; } return r; }
// Kopuły: 1 − (odległość do najbliższego punktu)², z lekko różnymi promieniami. Ostre doliny, okrągłe garby.
static float kopuly(float x, float y, float z, int px, uint32_t s) {
  int ix = floorf(x), iy = floorf(y), iz = floorf(z); float m = 0;
  for (int c = -1; c <= 1; c++) for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) {
    int cx = ix + a; if (px) cx = md(cx, px); uint32_t h = hc(cx, iy + b, iz + c, s);
    float X = ix + a + .5f + ((h & 1023) / 1023.f - .5f) * .9f - x, Y = iy + b + .5f + ((h >> 10 & 1023) / 1023.f - .5f) * .9f - y, Z = iz + c + .5f + ((h >> 20 & 1023) / 1023.f - .5f) * .9f - z;
    float r = .82f + .30f * (h32(h) & 255) / 255.f, d = 1 - (X * X + Y * Y + Z * Z) / (r * r); if (d > m) m = d; }
  return m;
}

// --- parametry ---
static float P_sunEl = 9, P_sunAz = 25, P_W = 4096, P_H = 1536, P_D = 1024, P_vox = 8, P_sig = .06f, P_ramp = 46, P_top = 900, P_g = .72f, P_fov = 0, P_cx = 2048, P_cy = 30, P_cz = 1500, P_pit = 14, P_gal = .5f, P_ar = .985f, P_ag = .945f, P_ab = .86f, P_seed = 7, P_kind = 0, P_smear = 1, P_det = 1, P_yaw = 0, P_maxb = 160, P_lean = 0, P_x0 = 0, P_x1 = 1, P_y0 = 0, P_y1 = 1, P_dyf = 0, P_L[3][4] = { { 1000, 600, 70, 260 }, { 2700, 380, 80, 200 }, { 3500, 300, 60, 160 } }, P_dl = 170, P_wieze = 0, P_kl = 230, P_mk = .16f, P_kurz = .03f, P_poszarp = .42f, P_n1 = 11, P_n2 = 9, P_n3 = 7, P_gest = .45f, P_amp = .62f, P_mie = 1, P_garb = 330, P_akt = .66f;
static struct { const char *k; float *v; } par[] = { { "el", &P_sunEl }, { "az", &P_sunAz }, { "W", &P_W }, { "H", &P_H }, { "D", &P_D }, { "vox", &P_vox }, { "sig", &P_sig }, { "ramp", &P_ramp }, { "top", &P_top }, { "g", &P_g }, { "fov", &P_fov }, { "cx", &P_cx }, { "cy", &P_cy }, { "cz", &P_cz }, { "pit", &P_pit }, { "yaw", &P_yaw }, { "gal", &P_gal }, { "ar", &P_ar }, { "ag", &P_ag }, { "ab", &P_ab }, { "seed", &P_seed }, { "kind", &P_kind }, { "smear", &P_smear }, { "det", &P_det }, { "maxb", &P_maxb }, { "lean", &P_lean }, { "x0", &P_x0 }, { "x1", &P_x1 }, { "y0", &P_y0 }, { "y1", &P_y1 }, { "dyf", &P_dyf }, { "dl", &P_dl }, { "x1l", &P_L[0][0] }, { "y1l", &P_L[0][1] }, { "g1l", &P_L[0][2] }, { "h1l", &P_L[0][3] }, { "x2l", &P_L[1][0] }, { "y2l", &P_L[1][1] }, { "g2l", &P_L[1][2] }, { "h2l", &P_L[1][3] }, { "x3l", &P_L[2][0] }, { "y3l", &P_L[2][1] }, { "g3l", &P_L[2][2] }, { "h3l", &P_L[2][3] }, { "wieze", &P_wieze }, { "kl", &P_kl }, { "mk", &P_mk }, { "kurz", &P_kurz }, { "poszarp", &P_poszarp }, { "n1", &P_n1 }, { "n2", &P_n2 }, { "n3", &P_n3 }, { "gest", &P_gest }, { "amp", &P_amp }, { "mie", &P_mie }, { "garb", &P_garb }, { "akt", &P_akt } };

static int NX, NY, NZ, BX, BY, BZ; static uint8_t *G, *M; enum { BL = 8 };
static uint32_t SD;
static inline int per(float cells) { int n = (int)roundf(cells); return n < 1 ? 1 : n; }

// Ściana burzy piaskowej: czoło prądu gęstościowego. x wzdłuż frontu (okresowo), y w górę, front wychodzi ku +z.
static float sciana(float x, float y, float z) {
  float L = P_W, H = P_top;
  #define SX(l) (x / L * per(L / (l)))
  #define PX(l) per(L / (l))
  float big = perlin(SX(1500), 3.3f, 1.7f, PX(1500), SD) + .5f * perlin(SX(620), 7.1f, 4.2f, PX(620), SD + 5);
  float tw = perlin(SX(410), 2.2f, 6.1f, PX(410), SD + 17); float h = H * (1 + .42f * big + P_wieze * ss(.05f, .5f, tw)), zo = P_lean * y * ss(0, h * .8f, y) + P_D * .62f + 210 * perlin(SX(1250), 1.1f, 9.4f, PX(1250), SD + 9) + 90 * perlin(SX(520), 5.1f, 2.4f, PX(520), SD + 11);
  float A = h * .62f, y0 = h * .10f, dz = z - (zo - A), dy = y - y0, d;
  if (y < y0) dy *= .55f;                                            // lekkie podcięcie przy ziemi
  if (dz > 0) { float e = sqrtf(dz * dz / (A * A) + dy * dy / ((h - y0) * (h - y0))); d = (e - 1) * A * .85f; } else d = y - h - .10f * dz * 0;
  if (d > 330 || d < -520) return d;
  // Rozciągnięcie w poziomie przy ziemi: wiatr rozmazuje dolne kłęby.
  float sm = 1 - .55f * P_smear * (1 - ss(40, 330, y)), wy = y / sm;
  float wx = 90 * perlin(SX(640), wy / 640, z / 640, PX(640), SD + 21), wyy = 90 * perlin(SX(640), wy / 640 + 9.2f, z / 640, PX(640), SD + 22), wz = 90 * perlin(SX(640), wy / 640 + 21.f, z / 640, PX(640), SD + 23);
  float X = x + wx, Y = wy + wyy, Z = z + wz, r = 0, l = 460, a = 150;
  float rough = clampf(.62f + 1.1f * perlin(SX(760), y / 760, z / 760, PX(760), SD + 31), .12f, 1.25f);
  for (int i = 0; i < 6; i++) { int p = per(L / l); float f = p / L; float k = kopuly(X * f, Y * f + i * 3.7f, Z * f - r * f * .35f, p, SD + 40 + i * 13); float w = i < 2 ? 1 : rough * P_det; r += a * w * (k - .45f); l *= .46f; a *= .47f; }
  return d - r;
}
// Pojedynczy obłok kłębiasty: płaska podstawa, kalafior u góry (moduł do powielania w panoramie).
static float klab(float x, float y, float z) {
  float cx = P_W * .5f, cz = P_D * .5f, base = P_H * .16f; float d = 1e9f; rng r = { { SD * 7919ull + 3, SD * 104729ull + 11 } }; for (int i = 0; i < 6; i++) rn(&r);
  for (int i = 0; i < 26; i++) { float t = i / 26.f, a = rf(&r) * 6.283f, rr = sqrtf(rf(&r)) * (1 - .55f * t), R = P_W * mixf(.17f, .085f, t) * (.75f + .5f * rf(&r)); v3 c = V(cx + cosf(a) * rr * P_W * .30f, base + R * .35f + t * P_H * .46f * (1.15f - rr), cz + sinf(a) * rr * P_D * .30f);
    float q = sqrtf((x - c.x) * (x - c.x) + (y - c.y) * (y - c.y) * 1.25f + (z - c.z) * (z - c.z)) - R; float k = P_W * .035f, hh = clampf(.5f + .5f * (d - q) / k, 0, 1); d = mixf(d, q, hh) - k * hh * (1 - hh); }
  float cut = base - y; if (d > P_W * .12f) return d;
  float r2 = 0, l = P_W * .15f, a = P_W * .036f; for (int i = 0; i < 6; i++) { r2 += a * (kopuly(x / l + 5, y / l + i * 2.9f, z / l - r2 / l * .3f, 0, SD + 60 + i * 7) - .42f) * (i ? P_det : 1); l *= .47f; a *= .48f; }
  d -= r2; cut += 14 * perlin(x / 130, 0, z / 130, 0, SD + 3); return d > cut * .8f ? d : cut * .8f;
}
// Ściana z kul: duże kłęby na czole, na nich mniejsze, na nich jeszcze mniejsze (prawdziwe nawisy i okrągła sylwetka), drobiazg z szumu.
typedef struct { v3 c, n; float r; int lv; } kula;
static kula *KU; static int NK, CK;
static void dodaj(v3 c, v3 n, float r, int lv) { if (NK == CK) { CK = CK ? CK * 2 : 4096; KU = realloc(KU, CK * sizeof *KU); } KU[NK++] = (kula){ c, n, r, lv }; }
static v3 polkula(v3 n, rng *r) { for (;;) { v3 q = V(rf(r) * 2 - 1, rf(r) * 2 - 1, rf(r) * 2 - 1); float l = dot(q, q); if (l > 1 || l < .01f) continue; q = mul(q, 1 / sqrtf(l)); if (dot(q, n) > -.05f) return q; } }
static void profil(float x, float *h, float *zo) { float L = P_W, H = P_top; float big = perlin(SX(1500), 3.3f, 1.7f, PX(1500), SD) + .55f * perlin(SX(620), 7.1f, 4.2f, PX(620), SD + 5); *h = H * (1 + .40f * big); *zo = P_D * .58f + 190 * perlin(SX(1250), 1.1f, 9.4f, PX(1250), SD + 9) + 80 * perlin(SX(520), 5.1f, 2.4f, PX(520), SD + 11); }
static float baza(float x, float y, float z) { float h, zo; profil(x, &h, &zo); zo += P_lean * y; float A = h * .60f, y0 = h * .08f, dz = z - (zo - A), dy = y - y0; if (y < y0) dy *= .5f; if (dz > 0) return (sqrtf(dz * dz / (A * A) + dy * dy / ((h - y0) * (h - y0))) - 1) * A * .85f; return y - h; }
static void kule(void) {
  rng r = { { SD * 7919ull + 13, SD * 104729ull + 17 } }; for (int i = 0; i < 20; i++) rn(&r); float R = P_kl; int nx = (int)(P_W / (R * .95f)), nt = 7;
  for (int j = 0; j < nt; j++) for (int i = 0; i < nx; i++) { float x = (i + (j & 1) * .5f + rf(&r) * .9f) * P_W / nx, t = (j + rf(&r)) / nt, f = t * 1.50f, h, zo; profil(x, &h, &zo); float A = h * .60f, y0 = h * .08f; v3 n = norm(V((rf(&r) - .5f) * .5f, sinf(f), cosf(f) * 1.1f)); float y = y0 + (h - y0) * sinf(f), z = zo - A + A * cosf(f) + P_lean * y;
    float rr = R * mixf(.52f, 1.f, powf(sinf(PI * clampf(t * .9f + .08f, 0, 1)), .7f)) * mixf(.45f, 1.45f, rf(&r)); dodaj(V(x - n.x * rr * .45f, y - n.y * rr * .45f, z - n.z * rr * .45f), n, rr, 0); }
  int a = 0; for (int lv = 1; lv <= 3; lv++) { int b = NK; for (int i = a; i < b; i++) { kula q = KU[i]; if (q.r < 9) continue; int m = lv == 1 ? P_n1 : lv == 2 ? P_n2 : P_n3; float gest = clampf(P_gest + 1.9f * perlin(q.c.x / 520, q.c.y / 520, q.c.z / 520, 0, SD + 31), .04f, 1.f); // miejsca gładkie i miejsca gęste
        for (int k = 0; k < m; k++) { if (rf(&r) > (lv == 1 ? sqrtf(gest) : gest)) continue; v3 n = polkula(norm(add(q.n, V(0, .30f, 0))), &r); float rr = q.r * mixf(.22f, .58f, powf(rf(&r), 1.5f)); v3 c = add(q.c, mul(n, q.r - rr * .30f)); if (c.y < -rr) continue; dodaj(c, n, rr, lv); } } a = b; }
}
static float *DF;
static void buduj2(void) {
  size_t N = (size_t)NX * NY * NZ; DF = malloc(N * 4); kule(); fprintf(stderr, "kul %d ", NK);
  #pragma omp parallel for
  for (int k = 0; k < NZ; k++) for (int j = 0; j < NY; j++) for (int i = 0; i < NX; i++) DF[((size_t)k * NY + j) * NX + i] = baza((i + .5f) * P_vox, (j + .5f) * P_vox, (k + .5f) * P_vox) + P_kl * .28f;
  // Suma miękka, warstwa po warstwie w osi z, więc bez wyścigów między wątkami.
  #pragma omp parallel for schedule(dynamic, 1)
  for (int k = 0; k < NZ; k++) { float z = (k + .5f) * P_vox; for (int q = 0; q < (P_kind > 1.5f ? 0 : NK); q++) { kula K = KU[q]; float mar = K.r * .30f + P_vox * 2, dz = z - K.c.z, R = K.r + mar; if (fabsf(dz) > R) continue; int j0 = (K.c.y - R) / P_vox, j1 = (K.c.y + R) / P_vox + 1, i0 = floorf((K.c.x - R) / P_vox), i1 = (K.c.x + R) / P_vox + 1; if (j0 < 0) j0 = 0; if (j1 > NY) j1 = NY; float sk = K.r * P_mk;
      for (int j = j0; j < j1; j++) { float dy = (j + .5f) * P_vox - K.c.y, yz = dy * dy + dz * dz; if (yz > R * R) continue; float *row = DF + ((size_t)k * NY + j) * NX; for (int i = i0; i < i1; i++) { float dx = (i + .5f) * P_vox - K.c.x, l = dx * dx + yz; if (l > R * R) continue; float d = sqrtf(l) - K.r; int ii = md(i, NX); float o = row[ii], hh = clampf(.5f + .5f * (o - d) / sk, 0, 1); row[ii] = mixf(o, d, hh) - sk * hh * (1 - hh); } } } }
  #pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < NZ; k++) for (int j = 0; j < NY; j++) for (int i = 0; i < NX; i++) { size_t id = ((size_t)k * NY + j) * NX + i; float d = DF[id], q; float x = (i + .5f) * P_vox, y = (j + .5f) * P_vox, z = (k + .5f) * P_vox, L = P_W;
      if (d > 30) q = 0; else if (d < -90) q = 1; else { float ro = clampf(.6f + 1.4f * perlin(SX(300), y / 300, z / 300, PX(300), SD + 51), .1f, 1.4f) * P_det, dd = 0, l = 52; // drobne kłęby
        float wx = 14 * perlin(SX(90), y / 90, z / 90, PX(90), SD + 71), wy = 14 * perlin(SX(90), y / 90 + 5.3f, z / 90, PX(90), SD + 72); for (int o = 0; o < 3; o++) { if (l < P_vox * 1.7f) break; int p = per(L / l); float f = p / L; dd += l * .30f * ro * (kopuly((x + wx) * f, (y + wy) * f, z * f - dd * f * .4f, p, SD + 140 + o * 13) - .45f); l *= .46f; }
        q = ss(0, P_ramp, -(d - dd)); if (q > 0 && q < .98f) { float n = fbm(SX(46), y / 46, z / 46, PX(46), 3, SD + 90) * 1.5f + .5f; q = clampf(q - P_poszarp * n * (1 - q), 0, 1); } }
      if (P_kurz > 0 && !(P_kind > 1.5f)) { float h, zo; profil(x, &h, &zo); float n = .55f + .9f * fbm(SX(260), y / 90, z / 260, PX(260), 3, SD + 97); q = fmaxf(q, P_kurz * clampf(n, 0, 1.4f) * expf(-y / 55) * ss(zo + 330, zo + 20, z)); }
      float e = fminf(fminf(k, NZ - 1 - k) / 6.f, (NY - 1 - j) / 6.f); if (P_kind > 1.5f) e = fminf(e, fminf(i, NX - 1 - i) / 6.f); G[id] = (uint8_t)(q * clampf(e, 0, 1) * 255 + .5f); }
  free(DF);
}
// Kalafior: gładka bryła z garbów, a na niej cztery rzędy kopuł liczonych w punkcie RZUTOWANYM na powierzchnię poprzedniego rzędu.
// Dzięki rzutowi kopuły wyrastają z powierzchni jak u prawdziwej chmury, nie są przekrojem szumu i nie robią wiszących wysp. Miejscami brzeg jest ostry, miejscami rozwiany.
static float czapa(float x, float y, float z, int px, uint32_t s) { // półkule zamiast parabol: ostrzejsze szczeliny
  int ix = floorf(x), iy = floorf(y), iz = floorf(z); float m = 0;
  for (int c = -1; c <= 1; c++) for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { int cx = ix + a; if (px) cx = md(cx, px); uint32_t h = hc(cx, iy + b, iz + c, s);
    float X = ix + a + .5f + ((h & 1023) / 1023.f - .5f) * .96f - x, Y = iy + b + .5f + ((h >> 10 & 1023) / 1023.f - .5f) * .96f - y, Z = iz + c + .5f + ((h >> 20 & 1023) / 1023.f - .5f) * .96f - z; uint32_t g = h32(h);
    float r = .50f + .62f * powf((g & 255) / 255.f, 1.4f), sp = .72f + .56f * (g >> 8 & 255) / 255.f, l = X * X * sp + Y * Y / sp + Z * Z, d = r * r - l; if (d > 0) { d = sqrtf(d); if (d > m) m = d; } }
  return m; }
static float nosy(float x, float y) { float L = P_W; return P_garb * (kopuly(SX(980) + .35f * perlin(SX(700), y / 700, 2.2f, PX(700), SD + 401), y / 760 + .35f, .5f, PX(980), SD + 400) - .42f); } // nosy i szczeliny czoła prądu
static void kule0(void) { rng r = { { SD * 7919ull + 13, SD * 104729ull + 17 } }; for (int i = 0; i < 20; i++) rn(&r); float R = P_kl; int nx = (int)(P_W / (R * .95f)), nt = 7;
  for (int j = 0; j < nt; j++) for (int i = 0; i < nx; i++) { float x = (i + (j & 1) * .5f + rf(&r) * .9f) * P_W / nx, t = (j + rf(&r)) / nt, f = t * 1.50f, h, zo; profil(x, &h, &zo); float A = h * .60f, y0 = h * .08f; v3 n = norm(V((rf(&r) - .5f) * .5f, sinf(f), cosf(f) * 1.1f)); float y = y0 + (h - y0) * sinf(f), z = zo - A + A * cosf(f) + P_lean * y + nosy(x, y), rr = R * mixf(.50f, 1.f, powf(sinf(PI * clampf(t * .9f + .08f, 0, 1)), .7f)) * mixf(.45f, 1.45f, rf(&r)); dodaj(V(x - n.x * rr * .5f, y - n.y * rr * .5f, z - n.z * rr * .5f), n, rr, 0); } }
// Kłębiasta wieża (kind=2): kilka kolumn z malejących kul na płaskiej podstawie, pochylonych wiatrem. Detal dokłada ten sam kalafior co na ścianie.
static struct { v3 c; float r; } WK[160]; static int WN;
static void wieza0(void) { rng r = { { SD * 7919ull + 3, SD * 104729ull + 11 } }; for (int i = 0; i < 9; i++) rn(&r); int n = 9; float b = P_H * .13f; for (int j = 0; j < n; j++) { float a = j * 2.4f + rf(&r), q = j ? .16f + .24f * sqrtf(rf(&r)) : 0, r0 = P_W * (j ? mixf(.075f, .12f, rf(&r)) : .135f), top = j ? mixf(.24f, .62f, rf(&r)) * (1.15f - 1.1f * q) * P_top : P_top * .92f, x = P_W * (.5f + q * cosf(a)), z = P_D * (.5f + q * .8f * sinf(a)); for (float y = b + r0 * .35f; WN < 158;) { float t = clampf((y - b) / (top - b), 0, 1), R = r0 * mixf(1.08f, .60f, t * t) * (.82f + .4f * rf(&r)); WK[WN].c = V(x + P_lean * y + (rf(&r) - .5f) * r0 * .7f, y, z + (rf(&r) - .5f) * r0 * .7f); WK[WN++].r = R; if (y + R > top) break; y += R * .62f; } } }
static float wieza(float x, float y, float z) { float d = 1e9f, k = P_W * .038f; for (int i = 0; i < WN; i++) { float dx = x - WK[i].c.x, dy = (y - WK[i].c.y) * 1.08f, dz = z - WK[i].c.z, q = sqrtf(dx * dx + dy * dy + dz * dz) - WK[i].r, h = clampf(.5f + .5f * (d - q) / k, 0, 1); d = mixf(d, q, h) - k * h * (1 - h); } float c = P_H * .13f + 16 * perlin(x / 240, 2.2f, z / 240, 0, SD + 3) - y, h = clampf(.5f + .5f * (d - c) / 40, 0, 1); return mixf(c, d, h) + 40 * h * (1 - h); }
static void buduj3(void) {
  size_t N = (size_t)NX * NY * NZ; DF = malloc(N * 4); int kl2 = P_kind > 1.5f; if (kl2) wieza0(); else kule0(); float L = P_W;
  #pragma omp parallel for
  for (int k = 0; k < NZ; k++) for (int j = 0; j < NY; j++) for (int i = 0; i < NX; i++) { float x = (i + .5f) * P_vox, y = (j + .5f) * P_vox, z = (k + .5f) * P_vox; DF[((size_t)k * NY + j) * NX + i] = kl2 ? wieza(x, y, z) + 24 : baza(x, y, z - nosy(x, y)) + P_kl * .28f; }
  #pragma omp parallel for schedule(dynamic, 1)
  for (int k = 0; k < NZ; k++) { float z = (k + .5f) * P_vox; for (int q = 0; q < (P_kind > 1.5f ? 0 : NK); q++) { kula K = KU[q]; float sk = K.r * .42f, mar = sk + P_vox * 2, dz = z - K.c.z, R = K.r + mar; if (fabsf(dz) > R) continue; int j0 = (K.c.y - R) / P_vox, j1 = (K.c.y + R) / P_vox + 1, i0 = floorf((K.c.x - R) / P_vox), i1 = (K.c.x + R) / P_vox + 1; if (j0 < 0) j0 = 0; if (j1 > NY) j1 = NY;
      for (int j = j0; j < j1; j++) { float dy = (j + .5f) * P_vox - K.c.y, yz = dy * dy + dz * dz; if (yz > R * R) continue; float *row = DF + ((size_t)k * NY + j) * NX; for (int i = i0; i < i1; i++) { float dx = (i + .5f) * P_vox - K.c.x, l = dx * dx + yz; if (l > R * R) continue; float d = sqrtf(l) - K.r; int ii = md(i, NX); float o = row[ii], hh = clampf(.5f + .5f * (o - d) / sk, 0, 1); row[ii] = mixf(o, d, hh) - sk * hh * (1 - hh); } } } }
  #pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < NZ; k++) for (int j = 0; j < NY; j++) for (int i = 0; i < NX; i++) { size_t id = ((size_t)k * NY + j) * NX + i; float d = DF[id], q; float x = (i + .5f) * P_vox, y = (j + .5f) * P_vox, z = (k + .5f) * P_vox;
      if (d > 135) q = 0; else if (d < -150) q = 1; else { int s = 3; size_t row = (size_t)NX, pl = (size_t)NX * NY; int ia = md(i - s, NX) - i, ib = md(i + s, NX) - i, ja = j >= s ? -s : -j, jb = j + s < NY ? s : NY - 1 - j, ka = k >= s ? -s : -k, kb = k + s < NZ ? s : NZ - 1 - k;
        v3 n = norm(V((DF[id + ib] - DF[id + ia]) / (2 * s), (DF[id + jb * (long)row] - DF[id + ja * (long)row]) / (jb - ja), (DF[id + kb * (long)pl] - DF[id + ka * (long)pl]) / (kb - ka)));
        float X = x - n.x * d, Y = y - n.y * d, Z = z - n.z * d; // punkt na powierzchni
        float akt = clampf(P_akt + 1.9f * perlin(SX(560), Y / 560, Z / 560, PX(560), SD + 51), .10f, 1.35f) * P_det, mie = clampf(-.05f + 1.6f * perlin(SX(430), Y / 330 + 9, Z / 430, PX(430), SD + 57) + .55f * ss(.55f, 1.f, y / P_top), 0, 1) * P_mie;
        float D = 0, l = 172; for (int o = 0; o < 5; o++) { if (l < P_vox * 2.6f) break; float qx = X + n.x * D, qy = Y + n.y * D, qz = Z + n.z * D, wl = l * 1.7f, wa = l * .34f; qx += wa * perlin(qx / L * per(L / wl), qy / wl, qz / wl, per(L / wl), SD + 300 + o); qy += wa * perlin(qx / L * per(L / wl) + 5.5f, qy / wl + 3.1f, qz / wl, per(L / wl), SD + 320 + o); qz += wa * perlin(qx / L * per(L / wl), qy / wl, qz / wl + 7.7f, per(L / wl), SD + 340 + o);
          int p = per(L / l); float f = p / L, a = l * P_amp * (o < 1 ? sqrtf(akt) : akt) * (o > 2 ? 1 - .55f * mie : 1); D += a * (czapa(qx * f, qy * f, qz * f, p, SD + 140 + o * 13) - .52f); l *= .47f; }
        float e = d - D, rp = P_ramp * (1 + 5.f * mie); q = ss(0, rp, -e + rp * .15f); if (q > 0 && q < .985f) { float m = fbm(SX(64), y / 44, z / 64, PX(64), 4, SD + 90) * 1.7f + .5f; q = clampf(q - (P_poszarp + .55f * mie) * m * (1 - q), 0, 1); } }
      if (P_kurz > 0 && !kl2) { float h, zo; profil(x, &h, &zo); float n = .55f + .9f * fbm(SX(260), y / 90, z / 260, PX(260), 3, SD + 97); q = fmaxf(q, P_kurz * clampf(n, 0, 1.4f) * expf(-y / 55) * ss(zo + 330, zo + 20, z)); }
      float e = fminf(fminf(k, NZ - 1 - k) / 6.f, (NY - 1 - j) / 6.f); if (P_kind > 1.5f) e = fminf(e, fminf(i, NX - 1 - i) / 6.f); G[id] = (uint8_t)(q * clampf(e, 0, 1) * 255 + .5f); }
  free(DF);
}
static void buduj(void) {
  NX = P_W / P_vox; NY = P_H / P_vox; NZ = P_D / P_vox; BX = (NX + BL - 1) / BL; BY = (NY + BL - 1) / BL; BZ = (NZ + BL - 1) / BL;
  G = malloc((size_t)NX * NY * NZ); M = calloc((size_t)BX * BY * BZ, 1); SD = (uint32_t)P_seed * 1000003u;
  size_t bajty = (size_t)NX * NY * NZ; char *plik = getenv("SIATKA"); FILE *fs = plik ? fopen(plik, "rb") : 0; int mam = 0; if (fs) { mam = fread(G, 1, bajty, fs) == bajty; fclose(fs); } // SIATKA=plik: raz policzona bryła dla wielu kierunków słońca
  if (mam) ; else if (P_kind < -1.5f || P_kind > 1.5f) buduj3(); else if (P_kind < -.5f) buduj2(); else
  #pragma omp parallel for schedule(dynamic, 2)
  for (int k = 0; k < NZ; k++) for (int j = 0; j < NY; j++) for (int i = 0; i < NX; i++) {
    float x = (i + .5f) * P_vox, y = (j + .5f) * P_vox, z = (k + .5f) * P_vox, d = P_kind > .5f ? klab(x, y, z) : sciana(x, y, z), q = ss(0, P_ramp, -d);
    // Postrzępienie brzegu: drobny szum zjada tylko cienką warstwę przy powierzchni.
    if (q > 0 && q < .98f) { float n = fbm(x / P_W * per(P_W / 70), y / 70, z / 70, per(P_W / 70), 3, SD + 90) * 1.5f + .5f; q = clampf((q - .42f * n * (1 - q)) / 1.f, 0, 1); }
    float e = fminf(fminf(k, NZ - 1 - k) / 6.f, (NY - 1 - j) / 6.f); if (P_kind > .5f) e = fminf(e, fminf(i, NX - 1 - i) / 6.f); q *= clampf(e, 0, 1);
    G[((size_t)k * NY + j) * NX + i] = (uint8_t)(q * 255 + .5f); }
  if (plik && !mam) { fs = fopen(plik, "wb"); fwrite(G, 1, bajty, fs); fclose(fs); }
  #pragma omp parallel for
  for (int k = 0; k < BZ; k++) for (int j = 0; j < BY; j++) for (int i = 0; i < BX; i++) { int m = 0; // z zapasem jednego woksela, bo odczyt jest losowo przesunięty
    for (int c = k * BL - 1; c <= k * BL + BL; c++) for (int b = j * BL - 1; b <= j * BL + BL; b++) for (int a = i * BL - 1; a <= i * BL + BL; a++) { if (b < 0 || c < 0 || b >= NY || c >= NZ) continue; int aa = md(a, NX), g = G[((size_t)c * NY + b) * NX + aa]; if (g > m) m = g; } M[((size_t)k * BY + j) * BX + i] = m; }
}
// Odczyt z losowym przesunięciem = nieobciążona interpolacja trójliniowa za cenę jednego bajtu.
static inline float rho(v3 p, rng *r) { uint64_t q = rn(r); float inv = 1 / P_vox; int i = (int)floorf(p.x * inv - .5f + (q & 0xFFFF) * (1 / 65536.f)), j = (int)floorf(p.y * inv - .5f + (q >> 16 & 0xFFFF) * (1 / 65536.f)), k = (int)floorf(p.z * inv - .5f + (q >> 32 & 0xFFFF) * (1 / 65536.f));
  if (j < 0) j = 0; if (j >= NY || k < 0 || k >= NZ) return 0; if (P_kind > .5f) { if (i < 0 || i >= NX) return 0; } else i = md(i, NX); return G[((size_t)k * NY + j) * NX + i] * (1 / 255.f); }

// Marsz do zderzenia. tryb 0: zwraca 1 przy zderzeniu; tryb 1: przepuszczalność (ratio tracking).
static int marsz(v3 *p, v3 d, rng *r, float *tr, float *dist, int tryb) {
  float inv = 1 / (P_vox * BL), T = 1, tot = 0; v3 o = *p; int guard = 0;
  // Do pudła (y, z); x okresowe.
  float t0 = 0, t1 = 1e9f; float lo[3] = { -1e9f, 0, 0 }, hi[3] = { 1e9f, P_H, P_D }, oo[3] = { o.x, o.y, o.z }, dd[3] = { d.x, d.y, d.z }; if (P_kind > .5f) { lo[0] = 0; hi[0] = P_W; }
  for (int a = 0; a < 3; a++) { if (fabsf(dd[a]) < 1e-9f) { if (oo[a] < lo[a] || oo[a] > hi[a]) { *tr = T; return 0; } continue; } float u = (lo[a] - oo[a]) / dd[a], w = (hi[a] - oo[a]) / dd[a]; if (u > w) { float q = u; u = w; w = q; } if (u > t0) t0 = u; if (w < t1) t1 = w; }
  if (t0 >= t1) { *tr = T; return 0; }
  float t = t0 + 1e-3f;
  while (t < t1 && guard++ < 4000) {
    v3 q = add(o, mul(d, t)); float bx = q.x * inv, by = q.y * inv, bz = q.z * inv; int i = (int)floorf(bx), j = (int)floorf(by), k = (int)floorf(bz); if (j < 0) j = 0; if (j >= BY) j = BY - 1; if (k < 0) k = 0; if (k >= BZ) k = BZ - 1;
    float ex = d.x > 0 ? (i + 1 - bx) / d.x : d.x < 0 ? (i - bx) / d.x : 1e9f, ey = d.y > 0 ? (j + 1 - by) / d.y : d.y < 0 ? (j - by) / d.y : 1e9f, ez = d.z > 0 ? (k + 1 - bz) / d.z : d.z < 0 ? (k - bz) / d.z : 1e9f; float ext = fminf(ex, fminf(ey, ez)) / inv + 1e-3f;
    int ii = P_kind > .5f ? (i < 0 ? 0 : i >= BX ? BX - 1 : i) : md(i, BX); float mj = M[((size_t)k * BY + j) * BX + ii] * (1 / 255.f) * P_sig;
    if (mj <= 0) { t += ext; continue; }
    float st = -logf(1 - rf(r)) / mj; if (st > ext) { t += ext; continue; }
    t += st; if (t >= t1) break; q = add(o, mul(d, t)); float s = rho(q, r) * P_sig / mj;
    if (tryb) { T *= 1 - s; if (T < .02f) { if (rf(r) < .5f) { *tr = 0; return 0; } T *= 2; } } else if (rf(r) < s) { *p = q; tot = t; if (dist) *dist = tot; *tr = 1; return 1; } }
  *tr = T; return 0;
}
static inline float hg(float c, float g) { float k = 1 + g * g - 2 * g * c; return (1 - g * g) / (4 * PI * k * sqrtf(k)); }
static inline float faza(float c) { return .78f * hg(c, P_g) + .22f * hg(c, -.18f); }
static v3 rozprosz(v3 d, rng *r) { float g = rf(r) < .78f ? P_g : -.18f, u = rf(r), k = (1 - g * g) / (1 - g + 2 * g * u), c = fabsf(g) < 1e-3f ? 1 - 2 * u : (1 + g * g - k * k) / (2 * g), s = sqrtf(fmaxf(0, 1 - c * c)), f = 2 * PI * rf(r); v3 a = fabsf(d.y) < .99f ? V(0, 1, 0) : V(1, 0, 0), t = norm(cross(a, d)), b = cross(d, t); return norm(add(mul(d, c), add(mul(t, s * cosf(f)), mul(b, s * sinf(f))))); }

// Piorun w środku chmury: przy setkach rozproszeń światło zachowuje się jak ciepło, więc zamiast ścieżek równanie dyfuzji na rzadkiej siatce.
// Potem zebranie w stronę widza przez pełną gęstość. Bez szumu, kilka sekund na trzy światła. Wynik w kanałach 0, 1, 2.
static void piorun(float *O, int W, int H) {
  int F = (int)roundf(16 / P_vox); if (F < 1) F = 1; float hh = P_vox * F; int nx = NX / F, ny = NY / F, nz = NZ / F; size_t N = (size_t)nx * ny * nz; float *R = calloc(N, 4), *D = malloc(N * 4), *f = malloc(N * 4);
  #pragma omp parallel for
  for (int k = 0; k < nz; k++) for (int j = 0; j < ny; j++) for (int i = 0; i < nx; i++) { int s = 0; for (int c = 0; c < F; c++) for (int b = 0; b < F; b++) for (int a = 0; a < F; a++) s += G[((size_t)(k * F + c) * NY + j * F + b) * NX + i * F + a]; float r = s / (255.f * F * F * F); size_t q = ((size_t)k * ny + j) * nx + i; R[q] = r; D[q] = 1 / (3 * fmaxf(r * P_sig * .55f, .0016f)); }
  float Din = 1 / (3 * P_sig * .55f), sa = Din / (P_dl * P_dl);
  for (int l = 0; l < 3; l++) { memset(f, 0, N * 4); int lx = P_L[l][0] / hh, y0 = (P_L[l][1] - P_L[l][3] * .5f) / hh, y1 = (P_L[l][1] + P_L[l][3] * .5f) / hh; if (y1 <= y0) y1 = y0 + 1; float *Q = calloc(N, 4);
    for (int j = y0; j < y1 && j < ny; j++) { if (j < 0) continue; int k = nz - 1; int xx = md(lx + (int)roundf(1.6f * perlin(j * .35f, l * 3.f, 1, 0, SD + 200)), nx); while (k > 0 && R[((size_t)k * ny + j) * nx + xx] < .5f) k--; k -= (int)(P_L[l][2] / hh); if (k < 0) k = 0; Q[((size_t)k * ny + j) * nx + xx] += 1.f / (y1 - y0); }
    for (int it = 0; it < 420; it++) for (int c = 0; c < 2; c++)
      #pragma omp parallel for
      for (int k = 0; k < nz; k++) for (int j = 0; j < ny; j++) for (int i = (k + j + c) & 1; i < nx; i += 2) { size_t q = ((size_t)k * ny + j) * nx + i; float d = D[q], sw = R[q] * sa * hh * hh, sum = Q[q] * hh; 
          #define S1(ok, id) { float e = (ok) ? 2 * d * D[id] / (d + D[id]) : d; sw += e; if (ok) sum += e * f[id]; }
          S1(1, q - i + (i ? i - 1 : nx - 1)) S1(1, q - i + (i < nx - 1 ? i + 1 : 0)) if (j) S1(1, q - nx) if (j < ny - 1) S1(1, q + nx) else sw += d; S1(k > 0, q - (size_t)nx * ny) S1(k < nz - 1, q + (size_t)nx * ny)
          f[q] += 1.88f * (sum / sw - f[q]); }
    #pragma omp parallel for schedule(dynamic, 4)
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { float X = (x + .5f) / W * NX - .5f, Y = (1 - (y + .5f) / H) * NY - .5f, T = 1, L = 0; int i0 = floorf(X), j0 = floorf(Y); float u = X - i0, v = Y - j0; int i1 = md(i0 + 1, NX), j1 = j0 + 1 < NY ? j0 + 1 : NY - 1; i0 = md(i0, NX); if (j0 < 0) j0 = 0;
        for (int k = NZ - 1; k >= 0 && T > .004f; k--) { size_t z = (size_t)k * NY; float r = mixf(mixf(G[(z + j0) * NX + i0], G[(z + j0) * NX + i1], u), mixf(G[(z + j1) * NX + i0], G[(z + j1) * NX + i1], u), v) / 255.f; if (r <= 0) continue; float a = 1 - expf(-r * P_sig * P_vox);
          float cx = (X + .5f) / F - .5f, cy = (Y + .5f) / F - .5f, cz = (k + .5f) / F - .5f; int a0 = floorf(cx), b0 = floorf(cy), c0 = floorf(cz); float fu = cx - a0, fv = cy - b0, fw = cz - c0, val = 0; for (int q = 0; q < 8; q++) { int aa = md(a0 + (q & 1), nx), bb = b0 + (q >> 1 & 1), cc = c0 + (q >> 2); if (bb < 0) bb = 0; if (bb >= ny) bb = ny - 1; if (cc < 0) cc = 0; if (cc >= nz) cc = nz - 1; val += f[((size_t)cc * ny + bb) * nx + aa] * ((q & 1) ? fu : 1 - fu) * ((q >> 1 & 1) ? fv : 1 - fv) * ((q >> 2) ? fw : 1 - fw); }
          L += T * a * val; T *= 1 - a; }
        O[((size_t)y * W + x) * 9 + l] = L; O[((size_t)y * W + x) * 9 + 6] = 1 - T; }
    free(Q); }
}
int main(int n, char **v) {
  if (n < 5) { fprintf(stderr, "piec wy.raw szer wys probki klucz=wart...\n"); return 1; }
  int W = atoi(v[2]), H = atoi(v[3]), S = atoi(v[4]); for (int i = 5; i < n; i++) { char *e = strchr(v[i], '='); if (!e) continue; *e = 0; int ok = 0; for (size_t q = 0; q < sizeof par / sizeof *par; q++) if (!strcmp(par[q].k, v[i])) { *par[q].v = atof(e + 1); ok = 1; } if (!ok) { fprintf(stderr, "nieznane: %s\n", v[i]); return 1; } }
  double t0 = omp_get_wtime(); buduj(); double t1 = omp_get_wtime(); fprintf(stderr, "siatka %dx%dx%d %.1f s\n", NX, NY, NZ, t1 - t0);
  float el = P_sunEl * PI / 180, az = P_sunAz * PI / 180; v3 sun = V(sinf(az) * cosf(el), sinf(el), cosf(az) * cosf(el)); // azymut 0 = słońce naprzeciw ściany (świeci w front)
  float *O = calloc((size_t)W * H * 9, 4); float alb[3] = { P_ar, P_ag, P_ab }, ga[3] = { P_gal * 1.0f, P_gal * .74f, P_gal * .48f };
  if (P_dyf > 0) { piorun(O, W, H); fprintf(stderr, "pioruny %.1f s\n", omp_get_wtime() - t1); FILE *f = fopen(v[1], "wb"); fwrite(O, 4, (size_t)W * H * 9, f); fclose(f); return 0; }
  float cp = cosf(P_pit * PI / 180), sp = sinf(P_pit * PI / 180), cw = cosf(P_yaw * PI / 180), sw = sinf(P_yaw * PI / 180), tf = tanf(P_fov * PI / 360);
  #pragma omp parallel for schedule(dynamic, 1)
  for (int y = 0; y < H; y++) { rng r = { { 0x9E3779B97F4A7C15ull * (y + 1), 0xD1B54A32D192ED03ull ^ (y * 7919ull) } }; for (int i = 0; i < 20; i++) rn(&r);
    for (int x = 0; x < W; x++) { float *o = O + ((size_t)y * W + x) * 9; double ac[9] = { 0 };
      for (int s = 0; s < S; s++) { float ux = (x + rf(&r)) / W, uy = (y + rf(&r)) / H; v3 p, d;
        if (P_fov > 0) { float X = (2 * ux - 1) * tf * W / H, Y = (1 - 2 * uy) * tf; v3 f = V(-sw * cp, sp, -cw * cp), rt = V(cw, 0, -sw), up = cross(rt, f); p = V(P_cx, P_cy, P_D + P_cz); d = norm(add(f, add(mul(rt, X), mul(up, Y)))); }
        else { p = V(mixf(P_x0, P_x1, ux) * P_W, mixf(P_y1, P_y0, uy) * P_H, P_D + 1); d = V(0, 0, -1); }
        float w[3] = { 1, 1, 1 }; int hit0 = 0, ground0 = 0; float dist = 0;
        for (int b = 0; b < (int)P_maxb; b++) { float tr, ds = 0; v3 q = p; int h = marsz(&q, d, &r, &tr, &ds, 0); float tg = d.y < -1e-6f ? -p.y / d.y : 1e9f;
          if (!h && tg < 1e8f) { // piasek na ziemi
            if (b == 0) { ground0 = 1; break; } v3 g = add(p, mul(d, tg)); g.y = .5f; float T; marsz(&g, sun, &r, &T, 0, 1); for (int c = 0; c < 3; c++) { w[c] *= ga[c]; ac[c] += w[c] * sun.y * T; }
            float u = rf(&r), f = 2 * PI * rf(&r), sr = sqrtf(u); p = g; d = V(sr * cosf(f), sqrtf(1 - u), sr * sinf(f)); continue; }
          if (!h) { if (b > 0) for (int c = 0; c < 3; c++) ac[3 + c] += w[c]; break; }
          p = q; if (b == 0) { hit0 = 1; dist = ds; } float T; v3 sp2 = p; marsz(&sp2, sun, &r, &T, 0, 1); float ph = faza(dot(d, sun)) * PI * T; for (int c = 0; c < 3; c++) { w[c] *= alb[c]; ac[c] += w[c] * ph; }
          ac[8] += 1; float m = w[0]; if (b > 12 && m < .35f) { if (rf(&r) > m / .35f) break; for (int c = 0; c < 3; c++) w[c] *= .35f / m; } d = rozprosz(d, &r); }
        if (hit0) { ac[6] += 1; ac[7] += dist; } if (ground0) ac[6] += 0; }
      for (int c = 0; c < 9; c++) o[c] = ac[c] / S; if (ac[6] > 0) o[7] = ac[7] / ac[6]; } }
  fprintf(stderr, "sciezki %.1f s\n", omp_get_wtime() - t1); FILE *f = fopen(v[1], "wb"); fwrite(O, 4, (size_t)W * H * 9, f); fclose(f); return 0;
}
