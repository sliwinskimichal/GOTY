import { YEARS_LIST, YearBracketState } from '../types';

function loadProxiedCover(coverId: string): Promise<HTMLImageElement | null> {
  if (!coverId) return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `/api/cover?id=${encodeURIComponent(coverId)}`;
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function exportCoverCollagePng(
  nick: string,
  platformLabel: string,
  brackets: Record<number, YearBracketState>
): Promise<void> {
  const canvas = document.createElement('canvas');
  const W = 1800;
  const H = 2240;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // Tło Neon Liquid Glass
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#060914');
  bg.addColorStop(0.5, '#111836');
  bg.addColorStop(1, '#070a16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Nagłówek plakatu
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 52px "Space Grotesk", sans-serif';
  ctx.fillText(`${(nick || 'PLAYER').toUpperCase()} · GAME OF THE YEAR (1990–2025)`, 60, 88);

  ctx.fillStyle = '#67e8f9';
  ctx.font = '600 22px "Outfit", sans-serif';
  ctx.fillText(`Zakres platform: ${platformLabel} · Wygenerowano w GOTY Vault`, 60, 128);

  // Równoległe pobranie wszystkich 36 oficjalnych okładek przez CORS proxy
  const coverMap = new Map<number, HTMLImageElement | null>();
  await Promise.all(
    YEARS_LIST.map(async (year) => {
      const cId = brackets[year]?.champion?.coverId || '';
      const img = await loadProxiedCover(cId);
      coverMap.set(year, img);
    })
  );

  const cols = 6;
  const padX = 60;
  const startY = 170;
  const gap = 22;
  const cardW = (W - padX * 2 - gap * (cols - 1)) / cols;
  const cardH = 315;

  YEARS_LIST.forEach((year, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (cardW + gap);
    const y = startY + row * (cardH + gap);
    const champ = brackets[year]?.champion;
    const img = coverMap.get(year);

    ctx.save();
    roundRect(ctx, x, y, cardW, cardH, 20);
    ctx.clip();

    if (img) {
      ctx.drawImage(img, x, y, cardW, cardH);
      const shade = ctx.createLinearGradient(x, y + cardH * 0.42, x, y + cardH);
      shade.addColorStop(0, 'rgba(6,9,20,0)');
      shade.addColorStop(1, 'rgba(6,9,20,0.95)');
      ctx.fillStyle = shade;
      ctx.fillRect(x, y, cardW, cardH);
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(x, y, cardW, cardH);
    }

    // Plakietka roku
    ctx.fillStyle = 'rgba(6, 9, 20, 0.82)';
    roundRect(ctx, x + 12, y + 12, 74, 32, 10);
    ctx.fill();
    ctx.fillStyle = '#67e8f9';
    ctx.font = '700 18px "Space Grotesk", sans-serif';
    ctx.fillText(String(year), x + 24, y + 34);

    if (champ) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 17px "Outfit", sans-serif';
      ctx.fillText(champ.title.slice(0, 26), x + 14, y + cardH - 36);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 13px "Outfit", sans-serif';
      ctx.fillText(`${champ.platforms.slice(0, 2).join('/')} · ${champ.genres[0]}`, x + 14, y + cardH - 15);
    } else {
      ctx.fillStyle = '#64748b';
      ctx.font = '600 15px "Outfit", sans-serif';
      ctx.fillText('Nie wybrano', x + 16, y + cardH / 2);
    }

    ctx.restore();

    ctx.strokeStyle = champ ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, cardW, cardH, 20);
    ctx.stroke();
  });

  const a = document.createElement('a');
  a.download = `GOTY-Vault-1990-2025-${(nick || 'Gracz').replace(/\s+/g, '-')}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
}

export function exportDecisionTreePng(
  nick: string,
  brackets: Record<number, YearBracketState>
): void {
  const canvas = document.createElement('canvas');
  const cols = 3;
  const rows = Math.ceil(YEARS_LIST.length / cols);
  const W = 1860;
  const cardH = 190;
  const gap = 22;
  const H = 180 + rows * (cardH + gap);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070a17';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 44px "Space Grotesk", sans-serif';
  ctx.fillText(`DRZEWKO DECYZJI GOTY (1990–2025) · ${(nick || 'GRACZ').toUpperCase()}`, 50, 82);

  const cardW = (W - 100 - gap * (cols - 1)) / cols;

  YEARS_LIST.forEach((year, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = 50 + col * (cardW + gap);
    const y = 130 + row * (cardH + gap);
    const b = brackets[year];

    roundRect(ctx, x, y, cardW, cardH, 18);
    ctx.fillStyle = 'rgba(22, 30, 58, 0.86)';
    ctx.fill();
    ctx.strokeStyle = b?.champion ? 'rgba(34,211,238,0.45)' : 'rgba(255,255,255,0.1)';
    ctx.stroke();

    ctx.fillStyle = '#67e8f9';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText(String(year), x + 18, y + 34);

    ctx.fillStyle = '#fde68a';
    ctx.font = '700 17px "Outfit", sans-serif';
    ctx.fillText(
      b?.champion ? `★ GOTY: ${b.champion.title.slice(0, 42)}` : 'Brak rozstrzygnięcia',
      x + 90,
      y + 34
    );

    const finals = (b?.matches || []).slice(-3);
    finals.forEach((m, mIdx) => {
      const my = y + 68 + mIdx * 36;
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 13px "Outfit", sans-serif';
      const aName = m.a?.title.slice(0, 22) || '?';
      const bName = m.b?.title.slice(0, 22) || '?';
      const winName =
        m.winnerUid === m.a?.uid ? m.a?.title.slice(0, 20) : m.b?.title.slice(0, 20) || '—';
      ctx.fillText(`${m.roundName}: ${aName} vs ${bName}  -->  ${winName}`, x + 18, my);
    });
  });

  const a = document.createElement('a');
  a.download = `GOTY-Decision-Tree-1990-2025.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
}
