import React from 'react';
import { GameRelease } from '../types';
import { Crown, Disc3, Sparkles } from 'lucide-react';

interface GameCardProps {
  game: GameRelease;
  onPick?: () => void;
  ctaLabel?: string;
  hotkeyHint?: string;
  isCrowned?: boolean;
  compact?: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onPick,
  ctaLabel = 'Wybierz w pojedynku',
  hotkeyHint,
  isCrowned = false,
  compact = false,
}) => {
  return (
    <div
      onClick={onPick}
      role={onPick ? 'button' : undefined}
      tabIndex={onPick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onPick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onPick();
        }
      }}
      className={`liquid-card rounded-3xl overflow-hidden flex flex-col text-left cursor-pointer group ${
        isCrowned ? 'ring-2 ring-amber-400 shadow-[0_0_40px_-8px_rgba(251,191,36,0.55)]' : ''
      }`}
    >
      {/* Górna sekcja z oficjalną okładką pudełkową 3:4 */}
      <div className="relative flex gap-4 p-5 pb-3">
        <div
          className={`relative shrink-0 rounded-2xl overflow-hidden bg-slate-900/90 border border-white/20 shadow-xl ${
            compact ? 'w-24 h-32' : 'w-32 sm:w-36 h-44 sm:h-48'
          }`}
        >
          {game.coverUrl ? (
            <img
              src={game.coverUrl}
              alt={`Oficjalna okładka ${game.title}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="w-full h-full grid place-items-center text-slate-500">
              <Disc3 className="w-8 h-8" />
            </div>
          )}

          {game.rating && (
            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-950/85 border border-white/20 text-amber-300 backdrop-blur-md">
              ★ {game.rating}
            </span>
          )}
        </div>

        {/* Informacje główne obok okładki */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                  game.isReRelease
                    ? 'bg-fuchsia-500/20 border-fuchsia-400/40 text-fuchsia-200'
                    : 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                {game.releaseTypeLabel}
              </span>

              {hotkeyHint && (
                <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-white/10 border border-white/15 text-slate-300">
                  {hotkeyHint}
                </span>
              )}
            </div>

            <h3
              className={`font-display font-bold text-white leading-snug ${
                compact ? 'text-base line-clamp-2' : 'text-xl sm:text-2xl line-clamp-3'
              }`}
            >
              {game.title}
            </h3>

            {/* Gatunki */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {game.genres.slice(0, 3).map((genre) => (
                <span
                  key={genre}
                  className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-400/15 border border-cyan-300/30 text-cyan-200"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          {/* Wymagane metadane: Platforma w danym roku + Studio */}
          <dl className="grid gap-1 text-xs border-t border-white/10 pt-2.5">
            <div className="flex justify-between gap-2">
              <dt className="text-slate-400">Platforma ({game.year}):</dt>
              <dd className="font-semibold text-white text-right truncate">
                {game.platforms.join(', ')}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-slate-400">Studio:</dt>
              <dd className="font-semibold text-slate-200 text-right truncate">{game.studio}</dd>
            </div>
          </dl>
        </div>
      </div>

      {onPick && (
        <div className="px-5 pb-5 pt-1 mt-auto">
          <div className="w-full py-2.5 px-4 rounded-xl bg-white/10 border border-white/15 text-sm font-bold text-center text-white group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-500 group-hover:text-slate-950 group-hover:border-transparent transition flex items-center justify-center gap-2">
            {isCrowned && <Crown className="w-4 h-4" />}
            {ctaLabel}
          </div>
        </div>
      )}
    </div>
  );
};
