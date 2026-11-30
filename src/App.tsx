import React, { useCallback, useEffect, useState } from 'react';
import {
  GameRelease,
  PLATFORM_OPTIONS,
  PlatformOption,
  YEARS_LIST,
  YearBracketState,
} from './types';
import { SetupLobby } from './components/SetupLobby';
import { BracketArena, createInitialBracket } from './components/BracketArena';
import { YearCatalogModal } from './components/YearCatalogModal';
import { GamerDNA } from './components/GamerDNA';
import { ShareModal } from './components/ShareModal';
import { parseShareUrlFromLocation, SharedProfilePayload } from './utils/shareUrl';
import { exportCoverCollagePng, exportDecisionTreePng } from './utils/canvasExport';
import { BarChart3, Download, GitBranch, Share2, Sliders, Trophy, Users } from 'lucide-react';

const STORAGE_KEY = 'goty_vault_v2_state';

export const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [platform, setPlatform] = useState<PlatformOption>(PLATFORM_OPTIONS[0]);
  const [bracketSize, setBracketSize] = useState<number>(8);
  const [activeTab, setActiveTab] = useState<'arena' | 'dna' | 'shared'>('arena');
  const [currentYear, setCurrentYear] = useState<number>(1990);
  const [brackets, setBrackets] = useState<Record<number, YearBracketState>>({});
  const [loadingYear, setLoadingYear] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [nick, setNick] = useState('Michał');
  const [sharedFriend, setSharedFriend] = useState<SharedProfilePayload | null>(null);
  const [exportingCollage, setExportingCollage] = useState(false);

  // Odczyt zapisanego stanu lokalnego + ewentualnego linku URL (?goty=...)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.brackets) setBrackets(parsed.brackets);
        if (parsed.nick) setNick(parsed.nick);
        if (parsed.started) setStarted(true);
        const foundPlat = PLATFORM_OPTIONS.find((p) => p.id === parsed.platformId);
        if (foundPlat) setPlatform(foundPlat);
      }
    } catch {
      // ignoruj błędy odczytu pamięci
    }

    const fromUrl = parseShareUrlFromLocation();
    if (fromUrl) {
      setSharedFriend(fromUrl);
      setStarted(true);
      setActiveTab('shared');
    }
  }, []);

  // Zapis postępów w localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          started,
          platformId: platform.id,
          nick,
          brackets,
        })
      );
    } catch {
      // pełny localStorage
    }
  }, [started, platform.id, nick, brackets]);

  const fetchYearBracket = useCallback(
    async (year: number, forceReset = false) => {
      if (!forceReset && brackets[year]) return;
      setLoadingYear(true);
      try {
        const params = new URLSearchParams({
          year: String(year),
          platforms: platform.igdbIds,
          limit: String(Math.max(32, bracketSize * 2)),
        });
        const res = await fetch(`/api/games?${params.toString()}`);
        const data = await res.json();
        const items: GameRelease[] = data.items || [];
        const initial = createInitialBracket(year, items, bracketSize);
        setBrackets((prev) => ({ ...prev, [year]: initial }));
      } finally {
        setLoadingYear(false);
      }
    },
    [brackets, platform.igdbIds, bracketSize]
  );

  useEffect(() => {
    if (started && activeTab === 'arena') {
      fetchYearBracket(currentYear);
    }
  }, [started, activeTab, currentYear, fetchYearBracket]);

  const handleAdvanceMatch = (matchId: string, winner: GameRelease) => {
    setBrackets((prev) => {
      const cur = prev[currentYear];
      if (!cur) return prev;
      const matches = cur.matches.map((m) => ({ ...m }));
      const idx = matches.findIndex((m) => m.id === matchId);
      if (idx === -1) return prev;

      matches[idx].winnerUid = winner.uid;
      const currentRound = matches[idx].round;
      const roundMatches = matches.filter((m) => m.round === currentRound);
      const posInRound = roundMatches.findIndex((m) => m.id === matchId);
      const nextRoundMatches = matches.filter((m) => m.round === currentRound + 1);

      let champion = cur.champion;
      if (nextRoundMatches.length > 0) {
        const targetMatch = nextRoundMatches[Math.floor(posInRound / 2)];
        if (posInRound % 2 === 0) targetMatch.a = winner;
        else targetMatch.b = winner;
      } else {
        champion = winner;
      }

      return {
        ...prev,
        [currentYear]: { ...cur, matches, champion, pickedManually: false },
      };
    });
  };

  const handleCrownDirectly = (game: GameRelease) => {
    setBrackets((prev) => ({
      ...prev,
      [currentYear]: {
        year: currentYear,
        size: prev[currentYear]?.size || bracketSize,
        matches: prev[currentYear]?.matches || [],
        champion: game,
        pickedManually: true,
      },
    }));
  };

  const completedCount = Object.values(brackets).filter((b) => b.champion !== null).length;

  return (
    <div className="min-h-screen pb-16">
      <div className="aurora-bg" />

      <div className="max-w-7xl mx-auto px-4 pt-4 space-y-6">
        {/* PASEK NAWIGACYJNY LIQUID GLASS */}
        <header className="liquid-glass rounded-3xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-3 z-30">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 grid place-items-center shadow-lg">
              <Trophy className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <span className="font-display font-bold text-lg block leading-none">
                GOTY VAULT · 1990–2025
              </span>
              <span className="text-xs text-slate-300">
                {platform.label} · Ukończono {completedCount}/36 roczników
              </span>
            </div>
          </div>

          {started && (
            <nav className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-950/60 border border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('arena')}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  activeTab === 'arena'
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Trophy className="w-4 h-4" /> Arena Drabinki ({completedCount}/36)
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('dna')}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                  activeTab === 'dna'
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BarChart3 className="w-4 h-4" /> Gamer DNA &amp; Statystyki
              </button>

              {sharedFriend && (
                <button
                  type="button"
                  onClick={() => setActiveTab('shared')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                    activeTab === 'shared'
                      ? 'bg-gradient-to-r from-amber-400 to-fuchsia-500 text-slate-950'
                      : 'text-amber-200 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" /> Lista: {sharedFriend.nick}
                </button>
              )}
            </nav>
          )}

          {started && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-300/40 text-cyan-100 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Share2 className="w-4 h-4" /> Udostępnij URL
              </button>

              <button
                type="button"
                disabled={exportingCollage}
                onClick={async () => {
                  setExportingCollage(true);
                  await exportCoverCollagePng(nick, platform.label, brackets);
                  setExportingCollage(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                {exportingCollage ? 'Generowanie okładek...' : 'Kolaż GOTY (PNG)'}
              </button>

              <button
                type="button"
                onClick={() => exportDecisionTreePng(nick, brackets)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <GitBranch className="w-4 h-4" /> Drzewko (PNG)
              </button>

              <button
                type="button"
                onClick={() => setStarted(false)}
                title="Zmień filtr platformy"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10"
              >
                <Sliders className="w-4 h-4" />
              </button>
            </div>
          )}
        </header>

        {/* EKRAN 0: LOBBY WYBORU PLATFORMY */}
        {!started && (
          <SetupLobby
            selectedPlatform={platform}
            onSelectPlatform={(newPlat) => {
              if (newPlat.id !== platform.id) {
                setPlatform(newPlat);
                setBrackets({});
              }
            }}
            bracketSize={bracketSize}
            onSelectBracketSize={setBracketSize}
            onStart={() => setStarted(true)}
          />
        )}

        {/* EKRAN 1: ARENA WYBORU GOTY 1990–2025 */}
        {started && activeTab === 'arena' && (
          <main className="space-y-6">
            {/* Oś czasu 1990–2025 */}
            <div className="liquid-glass rounded-3xl p-4 space-y-3">
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {YEARS_LIST.map((y) => {
                  const done = Boolean(brackets[y]?.champion);
                  const active = y === currentYear;
                  return (
                    <button
                      key={y}
                      type="button"
                      onClick={() => setCurrentYear(y)}
                      className={`px-3 py-2 rounded-xl font-display font-bold text-xs shrink-0 flex flex-col items-center gap-1 border transition ${
                        active
                          ? 'bg-cyan-500/25 border-cyan-300 text-white'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>{y}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          done ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]' : 'bg-white/20'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <BracketArena
              year={currentYear}
              platform={platform}
              bracket={brackets[currentYear]}
              loading={loadingYear}
              onAdvanceMatch={handleAdvanceMatch}
              onResetYear={() => fetchYearBracket(currentYear, true)}
              onOpenCatalog={() => setCatalogOpen(true)}
              onNextYear={() => {
                const nextUnpicked =
                  YEARS_LIST.find((y) => y > currentYear && !brackets[y]?.champion) ||
                  YEARS_LIST.find((y) => !brackets[y]?.champion);
                if (nextUnpicked) setCurrentYear(nextUnpicked);
                else setActiveTab('dna');
              }}
            />
          </main>
        )}

        {/* EKRAN 2: ROZBUDOWANE STATYSTYKI GAMER DNA */}
        {started && activeTab === 'dna' && (
          <GamerDNA brackets={brackets} sharedFriend={sharedFriend} />
        )}

        {/* EKRAN 3: PODGLĄD UDOSTĘPNIONEJ LISTY Z LINKU URL */}
        {started && activeTab === 'shared' && sharedFriend && (
          <section className="space-y-5">
            <div className="liquid-glass rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  Udostępniona kolekcja z linku URL
                </span>
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  Wybory GOTY gracza: {sharedFriend.nick} ({sharedFriend.picks.length} lat)
                </h1>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('dna')}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 text-slate-950 text-xs font-bold"
                >
                  Zobacz nasz Taste Match % w Gamer DNA
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('arena')}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
                >
                  Wybierz własne GOTY
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {sharedFriend.picks.map((g) => (
                <div
                  key={g.uid}
                  className="liquid-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[3/4] bg-slate-900">
                    {g.coverUrl && (
                      <img
                        src={g.coverUrl}
                        alt={g.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-lg text-xs font-display font-bold bg-slate-950/85 text-cyan-300 border border-white/15">
                      {g.year}
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <div className="font-bold text-xs text-white line-clamp-2">{g.title}</div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {g.platforms.join(', ')} · {g.genres[0]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {catalogOpen && (
        <YearCatalogModal
          year={currentYear}
          platform={platform}
          onClose={() => setCatalogOpen(false)}
          onCrownDirectly={handleCrownDirectly}
        />
      )}

      {shareOpen && (
        <ShareModal
          nick={nick}
          onChangeNick={setNick}
          platformId={platform.id}
          brackets={brackets}
          onImportFriendForComparison={(friend) => {
            setSharedFriend(friend);
            setActiveTab('dna');
          }}
          onClose={() => setShareOpen(false)}
        />
      )}
    </div>
  );
};
