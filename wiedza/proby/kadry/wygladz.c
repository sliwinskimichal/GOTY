// Odszumianie kadru z kadr.c: filtr falkowy a-trous prowadzony normalną, odległością i barwą powierzchni.
// gcc -O3 -march=native -ffast-math -fopenmp wygladz.c -o wygladz -lm ; ./wygladz we.raw szer wys wy.raw [siła 1] [przebiegi 5]
// We: 11 kanałów. Wy: 3 kanały (barwa).
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
int main(int n, char **v) { int W = atoi(v[2]), H = atoi(v[3]); float sil = n > 5 ? atof(v[5]) : 1; int prz = n > 6 ? atoi(v[6]) : 5; size_t N = (size_t)W * H; float *I = malloc(N * 44), *L = malloc(N * 12), *M = malloc(N * 12), *A = malloc(N * 12), *var = malloc(N * 4), *v2 = malloc(N * 4); FILE *f = fopen(v[1], "rb"); if (fread(I, 44, N, f) != N) return 1; fclose(f);
#pragma omp parallel for
  for (size_t i = 0; i < N; i++) for (int k = 0; k < 3; k++) { float a = I[i * 11 + 3 + k]; a = fmaxf(a, .03f); A[i * 3 + k] = a; L[i * 3 + k] = I[i * 11 + k] / a; }
#pragma omp parallel for
  for (size_t i = 0; i < N; i++) { float *g = I + i * 11 + 6, l = sqrtf(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]); if (l < 1e-3f) { g[0] = 0; g[1] = 1; g[2] = 0; } else { g[0] /= l; g[1] /= l; g[2] /= l; } }
#define LUM(p) (.2126f * (p)[0] + .7152f * (p)[1] + .0722f * (p)[2])
#pragma omp parallel for
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { float s = 0, q = 0, w = 0; for (int b = -3; b <= 3; b++) for (int a = -3; a <= 3; a++) { int X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; float *g = I + ((size_t)Y * W + X) * 11, *h = I + ((size_t)y * W + x) * 11; float dn = g[6] * h[6] + g[7] * h[7] + g[8] * h[8]; if (fabsf(g[9] - h[9]) > .1f * h[9] + .05f || (h[10] > .5f && dn < .8f)) continue; float l = LUM(L + ((size_t)Y * W + X) * 3); s += l; q += l * l; w += 1; } s /= w; var[(size_t)y * W + x] = fmaxf(q / w - s * s, 1e-6f); }
  static const float K[3] = { .375f, .25f, .0625f };
  for (int it = 0; it < prz; it++) { int st = 1 << it;
#pragma omp parallel for
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { size_t i = (size_t)y * W + x; float *h = I + i * 11, c[3] = { 0 }, w = 0, vv = 0, l0 = LUM(L + i * 3); float va = 0, vw = 0; for (int b = -1; b <= 1; b++) for (int a = -1; a <= 1; a++) { int X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; float g = a && b ? 1 : a || b ? 2 : 4; va += g * var[(size_t)Y * W + X]; vw += g; } float sd = sqrtf(va / vw) * 4 * sil + 1e-4f;
      for (int b = -2; b <= 2; b++) for (int a = -2; a <= 2; a++) { int X = x + a * st, Y = y + b * st; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; size_t j = (size_t)Y * W + X; float *g = I + j * 11; float k = K[abs(a)] * K[abs(b)]; float dn = fmaxf(g[6] * h[6] + g[7] * h[7] + g[8] * h[8], 0); if (h[10] > .5f) k *= expf(-40 * (1 - fminf(dn, 1))); float r = sqrtf(a * a + b * b) * st + .01f; k *= expf(-fabsf(g[9] - h[9]) / (h[9] * .012f * r + .03f * r)); float da = fabsf(g[3] - h[3]) + fabsf(g[4] - h[4]) + fabsf(g[5] - h[5]); k *= expf(-da * 5); k *= expf(-fabsf(LUM(L + j * 3) - l0) / sd); if (fabsf(g[10] - h[10]) > .6f) k *= .02f; if (!a && !b) k = K[0] * K[0]; w += k; vv += k * k * var[j]; for (int q = 0; q < 3; q++) c[q] += k * L[j * 3 + q]; }
      for (int q = 0; q < 3; q++) M[i * 3 + q] = c[q] / w; v2[i] = vv / (w * w); }
    float *t = L; L = M; M = t; t = var; var = v2; v2 = t; }
#pragma omp parallel for
  for (size_t i = 0; i < N; i++) for (int k = 0; k < 3; k++) L[i * 3 + k] *= A[i * 3 + k];
  f = fopen(v[4], "wb"); fwrite(L, 12, N, f); fclose(f); return 0; }
