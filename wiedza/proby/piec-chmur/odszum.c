// Wygładzanie wyniku pieca: średnia nielokalna sterowana jasnością i odległością. gcc -O3 -march=native -ffast-math -fopenmp odszum.c -o odszum -lm
// ./odszum we.raw szer wys wy.raw [siła=0.35] [okno=7] [łata=2] [okres x: 0/1]
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
int main(int n, char **v) { int W = atoi(v[2]), H = atoi(v[3]); float h = n > 5 ? atof(v[5]) : .35f; int R = n > 6 ? atoi(v[6]) : 7, L = n > 7 ? atoi(v[7]) : 2, okr = n > 8 ? atoi(v[8]) : 1; size_t N = (size_t)W * H * 9; float *a = malloc(N * 4), *o = calloc(N, 4), *g = malloc((size_t)W * H * 8); FILE *f = fopen(v[1], "rb"); if (fread(a, 4, N, f) != N) return 1; fclose(f);
  // Przewodnik: pierwiastek jasności słońca i nieba, uśredniony 3x3.
  #pragma omp parallel for
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { float s = 0, t = 0; int c = 0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { int yy = y + j, xx = x + i; if (yy < 0 || yy >= H) continue; xx = okr ? (xx + W) % W : xx < 0 ? 0 : xx >= W ? W - 1 : xx; float *q = a + ((size_t)yy * W + xx) * 9; s += q[1]; t += q[4]; c++; } g[((size_t)y * W + x) * 2] = sqrtf(s / c); g[((size_t)y * W + x) * 2 + 1] = sqrtf(t / c); }
  #pragma omp parallel for schedule(dynamic, 4)
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { float sw = 0, *O = o + ((size_t)y * W + x) * 9, ac[9] = { 0 }; float *A = a + ((size_t)y * W + x) * 9;
    for (int j = -R; j <= R; j++) for (int i = -R; i <= R; i++) { int yy = y + j, xx = x + i; if (yy < 0 || yy >= H) continue; if (okr) xx = (xx + W) % W; else if (xx < 0 || xx >= W) continue; float d = 0; int c = 0;
      for (int b = -L; b <= L; b++) for (int e = -L; e <= L; e++) { int y1 = y + b, y2 = yy + b; if (y1 < 0 || y2 < 0 || y1 >= H || y2 >= H) continue; int x1 = (x + e + W) % W, x2 = (xx + e + W) % W; float *p = g + ((size_t)y1 * W + x1) * 2, *q = g + ((size_t)y2 * W + x2) * 2; d += (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]); c++; }
      float *B = a + ((size_t)yy * W + xx) * 9, da = A[6] - B[6]; d = d / c / (h * h * .02f) + da * da * 30 + (i * i + j * j) / (float)(R * R) * .7f; float w = expf(-d); sw += w; for (int q = 0; q < 9; q++) ac[q] += w * B[q]; }
    for (int q = 0; q < 9; q++) O[q] = ac[q] / sw; O[6] = A[6]; }
  f = fopen(v[4], "wb"); fwrite(o, 4, N, f); fclose(f); return 0; }
