import React, { useEffect } from 'react';
import { BracketMatch, GameRelease, PlatformOption, YearBracketState } from '../types';
import { GameCard } from './GameCard';
import { Crown, Library, RotateCcw, Swords } from 'lucide-react';

interface BracketArenaProps {
  year: number;
  platform: PlatformOption;
  bracket?: YearBracketState;
  loading: boolean;
  onAdvanceMatch: (matchId: string, winner: GameRelease) => void;
  onResetYear: () => void;
  onOpenCatalog: () => void;
  onNextYear: () => void;
}

export function createInitialBracket(year: number, games: GameRelease[], targetSize: number): YearBracketState {
  const pow2 = [16, 8, 4, 2].find((n) => games.length >= n && n <= targetSize) || 2;
  const seeded = games.slice(0, pow2);

  if (seeded.length < 2) {
    return {
      year,
      size: seeded.length,
      matches: [],
      champion: seeded[0] || null,
    };
  }

  const totalRounds = Math.log2(pow2);
  const matches: BracketMatch[] = [];

  for (let r = 0; r < totalRounds; r++) {
    const count = pow2 / Math.pow(2, r + 1);
    const roundName =
      r === totalRounds - 1
        ? 'Wielki Finał Roku'
        : r === totalRounds - 2
        ? 'Półfinał'
        : r === totalRounds - 3
        ? 'Ćwierćfinał'
        : '1/8 Finału';

    for (let m = 0; m < count; m++) {
      matches.push({
        id: `r${r}-m${m}`,
        round: r,
        roundName: count > 1 ? `${roundName} ${m + 1}/${count}` : roundName,
        a: r === 0 ? seeded[m * 2] : null,
        b: r === 0 ? seeded[m * 2 + 1] : null,
      });
    }
  }

  return { year, size: pow2, matches, champion: null };
}

export const BracketArena: React.FC<BracketArenaProps> = ({
  year,
  platform,
  bracket,
  loading,
  onAdvanceMatch,
  onResetYear,
  onOpenCatalog,
  onNextYear,
}) => {
  const activeMatch = bracket?.matches.find((m) => m.a && m.b && !m.winnerUid);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!activeMatch || !activeMatch.a || !activeMatch.b) return;
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowLeft' || e.key === '1') {
        onAdvanceMatch(activeMatch.id, activeMatch.a);
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        onAdvanceMatch(activeMatch.id, activeMatch.b);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeMatch, onAdvanceMatch]);

  if (loading) {
    return (
      <div className="liquid-glass rounded-3xl p-14 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="font-display text-lg font-semibold text-cyan-200">
          Ładowanie oficjalnych okładek i wydań rocznika {year} ({platform.label})...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pasek narzędzi rocznika */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-4 flex-wrap">
          <span className="font-display text-5xl font-bold bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
            {year}
          </span>
          {activeMatch && !bracket?.champion && (
            <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 border border-purple-400/40 text-purple-200">
              {activeMatch.roundName}
            </span>
          )}
          <span className="text-xs text-slate-400">Platformy: {platform.label}</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-300/35 text-cyan-100 text-xs font-bold transition"
          >
            <Library className="w-4 h-4" />
            Pełny Katalog Rocznika {year} (Wszystkie gry)
          </button>
          <button
            type="button"
            onClick={onResetYear}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Resetuj drabinkę {year}
          </button>
        </div>
      </div>

      {/* Baner Ukoronowanego Mistrza Roku */}
      {bracket?.champion && (
        <div className="liquid-glass rounded-3xl p-6 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {bracket.champion.coverUrl && (
              <img
                src={bracket.champion.coverUrl}
                alt={bracket.champion.title}
                className="w-20 h-28 object-cover rounded-xl border border-amber-300/50 shadow-lg"
              />
            )}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Crown className="w-4 h-4" /> Zwycięzca Game of the Year {year}
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                {bracket.champion.title}
              </h2>
              <p className="text-sm text-slate-300">
                {bracket.champion.genres.join(' / ')} · {bracket.champion.platforms.join(', ')} ·{' '}
                <span className="text-cyan-200">{bracket.champion.studio}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onNextYear}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-display font-bold text-sm shadow-lg hover:scale-[1.02] transition shrink-0"
          >
            Przejdź do następnego rocznika →
          </button>
        </div>
      )}

      {/* Aktywny Pojedynek 1v1 */}
      {activeMatch && activeMatch.a && activeMatch.b && !bracket?.champion && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-5 items-stretch">
          <GameCard
            game={activeMatch.a}
            hotkeyHint="Klawisz [1] / [←]"
            ctaLabel="Wybierz do kolejnej rundy"
            onPick={() => onAdvanceMatch(activeMatch.id, activeMatch.a!)}
          />

          <div className="flex items-center justify-center">
            <div className="w-14 h-14 rounded-full liquid-glass grid place-items-center font-display font-bold text-sm text-cyan-200 border-cyan-300/40 shadow-[0_0_25px_rgba(34,211,238,0.35)]">
              <Swords className="w-5 h-5" />
            </div>
          </div>

          <GameCard
            game={activeMatch.b}
            hotkeyHint="Klawisz [2] / [→]"
            ctaLabel="Wybierz do kolejnej rundy"
            onPick={() => onAdvanceMatch(activeMatch.id, activeMatch.b!)}
          />
        </div>
      )}

      {/* Podgląd Drzewka Decyzji tego rocznika */}
      {bracket && bracket.matches.length > 0 && (
        <div className="liquid-glass rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-bold uppercase tracking-wider">
              Ścieżka Drabinki Turniejowej {year}
            </span>
            <span>
              {bracket.pickedManually
                ? 'Wybrano bezpośrednio z pełnego katalogu rocznika'
                : `Format pucharowy (${bracket.size} tytułów)`}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {bracket.matches.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-slate-950/55 border border-white/10 p-3 space-y-1.5 text-xs"
              >
                <div className="text-[10px] font-bold uppercase text-slate-400">{m.roundName}</div>
                {[m.a, m.b].map((slot, idx) => {
                  const won = slot && m.winnerUid === slot.uid;
                  return (
                    <div
                      key={idx}
                      className={`px-2.5 py-1.5 rounded-lg truncate flex items-center justify-between gap-2 ${
                        won
                          ? 'bg-cyan-500/20 border border-cyan-400/40 text-white font-bold'
                          : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <span className="truncate">{slot ? slot.title : 'Oczekuje...'}</span>
                      {won && <span className="text-cyan-300">✓</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
