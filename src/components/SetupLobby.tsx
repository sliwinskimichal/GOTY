import React from 'react';
import { PLATFORM_OPTIONS, PlatformOption } from '../types';
import { Gamepad2, Layers, Sparkles, Trophy } from 'lucide-react';

interface SetupLobbyProps {
  selectedPlatform: PlatformOption;
  onSelectPlatform: (p: PlatformOption) => void;
  bracketSize: number;
  onSelectBracketSize: (size: number) => void;
  onStart: () => void;
}

export const SetupLobby: React.FC<SetupLobbyProps> = ({
  selectedPlatform,
  onSelectPlatform,
  bracketSize,
  onSelectBracketSize,
  onStart,
}) => {
  return (
    <section className="max-w-5xl mx-auto py-6 space-y-8">
      <div className="liquid-glass rounded-3xl p-8 md:p-10 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/15 border border-cyan-300/30 text-cyan-200 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Official IGDB Box Art · Reedycje i Porty · 1990–2025
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
          Skonfiguruj swoją Drabinkę GOTY
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto text-base md:text-lg">
          Wybierz zakres platform przed startem turnieju. Każda reedycja, remaster lub premiera na nowej
          platformie w kolejnym roku liczy się jako osobna premiera w danym roczniku.
        </p>
      </div>

      {/* KROK 1: WYBÓR PLATFORMY */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5 px-1">
          <Gamepad2 className="w-5 h-5 text-cyan-400" />
          <h2 className="font-display text-xl font-bold">1. Wybierz zakres platform dla turnieju</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_OPTIONS.map((plat) => {
            const active = selectedPlatform.id === plat.id;
            return (
              <button
                key={plat.id}
                type="button"
                onClick={() => onSelectPlatform(plat)}
                className={`liquid-card rounded-2xl p-5 text-left flex flex-col justify-between gap-3 ${
                  active
                    ? 'ring-2 ring-cyan-400 bg-cyan-500/15 border-cyan-300/60'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-base text-white">{plat.label}</span>
                    {active && (
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{plat.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* KROK 2: ROZMIAR DRABINKI W KAŻDYM ROKU */}
      <div className="liquid-glass rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-400" />
            <h2 className="font-display text-lg font-bold">
              2. Rozmiar drabinki pojedynków 1v1 w każdym roku
            </h2>
          </div>
          <p className="text-sm text-slate-300">
            W każdym momencie możesz też otworzyć <strong>Pełny Katalog Rocznika</strong> i wybrać dowolną grę wydaną w danym roku.
          </p>
        </div>

        <div className="flex gap-2 p-1.5 rounded-2xl bg-slate-950/60 border border-white/10">
          {[
            { size: 4, label: '4 gry (Szybka)' },
            { size: 8, label: '8 gier (Standard)' },
            { size: 16, label: '16 gier (Rozbudowana)' },
          ].map((opt) => (
            <button
              key={opt.size}
              type="button"
              onClick={() => onSelectBracketSize(opt.size)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                bracketSize === opt.size
                  ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 font-bold shadow-lg'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-bold text-lg text-white bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 shadow-[0_14px_38px_-8px_rgba(139,92,246,0.75)] hover:scale-[1.02] transition"
        >
          <Trophy className="w-5 h-5" />
          Rozpocznij Wybór GOTY (1990–2025)
        </button>
      </div>
    </section>
  );
};
