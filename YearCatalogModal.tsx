import React, { useEffect, useState } from 'react';
import { GameRelease, PlatformOption } from '../types';
import { GameCard } from './GameCard';
import { Crown, Loader2, Search, X } from 'lucide-react';

interface YearCatalogModalProps {
  year: number;
  platform: PlatformOption;
  onClose: () => void;
  onCrownDirectly: (game: GameRelease) => void;
}

export const YearCatalogModal: React.FC<YearCatalogModalProps> = ({
  year,
  platform,
  onClose,
  onCrownDirectly,
}) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(0);
  const [items, setItems] = useState<GameRelease[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setPage(0);
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams({
      year: String(year),
      platforms: platform.igdbIds,
      q: debouncedQuery,
      page: String(page),
      limit: '48',
    });

    fetch(`/api/games?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const nextItems = data.items || [];
        setItems((prev) => (page === 0 ? nextItems : [...prev, ...nextItems]));
        setHasMore(Boolean(data.hasMore));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [year, platform.igdbIds, debouncedQuery, page]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="liquid-glass rounded-3xl w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Crown className="w-6 h-6 text-amber-400" />
              Pełny Katalog Premier Rocznika {year}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Filtr platform: <strong>{platform.label}</strong> · Zawiera premiery pierwotne, porty oraz reedycje wydane w {year} roku.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
            aria-label="Zamknij katalog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wyszukiwarka pełnotekstowa po całym roczniku w IGDB */}
        <div className="px-6 py-4 border-b border-white/10 bg-slate-950/40">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Wyszukaj dowolną grę wydaną w ${year} roku (np. Gothic, Resident Evil, Mario)...`}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/90 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Siatka wszystkich gier */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((game) => (
              <GameCard
                key={game.uid}
                game={game}
                compact
                ctaLabel={`Koronuj jako GOTY ${year}`}
                onPick={() => {
                  onCrownDirectly(game);
                  onClose();
                }}
              />
            ))}
          </div>

          {loading && (
            <div className="py-8 flex items-center justify-center gap-2 text-cyan-300 font-semibold">
              <Loader2 className="w-5 h-5 animate-spin" /> Pobieranie wydań rocznika {year}...
            </div>
          )}

          {!loading && items.length === 0 && (
            <p className="text-center text-slate-400 py-10">
              Brak gier spełniających kryteria dla rocznika {year}. Zmień frazę wyszukiwania.
            </p>
          )}

          {!loading && hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setPage((p) => p + 1)}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-bold"
              >
                Załaduj kolejne gry z {year} roku
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
