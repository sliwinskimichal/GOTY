import React, { useMemo } from 'react';
import { GameRelease, YearBracketState } from '../types';
import { compareProfiles, SharedProfilePayload } from '../utils/shareUrl';
import { Award, Compass, Flame, GitCompare, Layers, Repeat, Sparkles } from 'lucide-react';

interface GamerDNAProps {
  brackets: Record<number, YearBracketState>;
  sharedFriend: SharedProfilePayload | null;
}

const RADAR_AXES = [
  { key: 'RPG & Narracja', match: ['Role-playing (RPG)', 'Visual Novel', 'Adventure'] },
  { key: 'Akcja & Tempo', match: ['Shooter', "Hack and slash/Beat 'em up", 'Fighting'] },
  { key: 'Strategia & Taktyka', match: ['Strategy', 'Real Time Strategy (RTS)', 'Turn-based strategy (TBS)', 'Tactical', 'Simulator'] },
  { key: 'Eksploracja & Platformy', match: ['Platform', 'Puzzle', 'Indie'] },
  { key: 'Sport, Wyścigi & Arcade', match: ['Racing', 'Sport', 'Arcade', 'Music'] },
];

export const GamerDNA: React.FC<GamerDNAProps> = ({ brackets, sharedFriend }) => {
  const picks = useMemo(
    () =>
      Object.values(brackets)
        .filter((b) => b.champion !== null)
        .sort((a, b) => a.year - b.year)
        .map((b) => b.champion!),
    [brackets]
  );

  const stats = useMemo(() => {
    if (picks.length === 0) return null;

    // 1. Gatunki + Platformy + Studia
    const genreCounts: Record<string, number> = {};
    const studioMap: Record<string, GameRelease[]> = {};
    const platformCounts: Record<string, number> = {};

    for (const g of picks) {
      g.genres.forEach((gn) => {
        genreCounts[gn] = (genreCounts[gn] || 0) + 1;
      });
      if (!studioMap[g.studio]) studioMap[g.studio] = [];
      studioMap[g.studio].push(g);

      g.platforms.forEach((pl) => {
        platformCounts[pl] = (platformCounts[pl] || 0) + 1;
      });
    }

    const topGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]);
    const topPlatforms = Object.entries(platformCounts).sort((a, b) => b[1] - a[1]);
    const multiWinStudios = Object.entries(studioMap)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 6);

    // 2. Indeks Konesera vs Mainstream (IGDB Rating)
    const rated = picks.filter((p) => typeof p.rating === 'number');
    const avgRating = rated.length
      ? Math.round(rated.reduce((acc, p) => acc + (p.rating || 0), 0) / rated.length)
      : null;
    const criticDarling = [...rated].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0] || null;
    const hiddenGem = [...rated].sort((a, b) => (a.rating || 0) - (b.rating || 0))[0] || null;

    // 3. Purysta Premier vs Łowca Reedycji + Double-Dippers (ta sama gra w >1 roku!)
    const reReleases = picks.filter((p) => p.isReRelease);
    const byGameId: Record<number, GameRelease[]> = {};
    for (const p of picks) {
      if (!byGameId[p.gameId]) byGameId[p.gameId] = [];
      byGameId[p.gameId].push(p);
    }
    const doubleDippers = Object.values(byGameId).filter((arr) => arr.length > 1);

    // 4. Najdłuższe Serie Zwycięstw z Rzędu (Winning Streaks rok po roku)
    let bestGenreStreak = { name: '', len: 0, range: '' };
    for (const [genre] of topGenres) {
      let curLen = 0;
      let startY = 0;
      let prevY = -99;
      for (const p of picks) {
        if (p.genres.includes(genre)) {
          if (p.year === prevY + 1) {
            curLen += 1;
          } else {
            curLen = 1;
            startY = p.year;
          }
          prevY = p.year;
          if (curLen > bestGenreStreak.len) {
            bestGenreStreak = {
              name: genre,
              len: curLen,
              range: curLen > 1 ? `${startY}–${p.year}` : `${p.year}`,
            };
          }
        }
      }
    }

    // 5. Ewolucja Dekad (90s, 00s, 10s, 20s)
    const decades = [
      { label: 'Lata 90. (1990–1999)', from: 1990, to: 1999 },
      { label: 'Lata 00. (2000–2009)', from: 2000, to: 2009 },
      { label: 'Lata 10. (2010–2019)', from: 2010, to: 2019 },
      { label: 'Lata 20. (2020–2025)', from: 2020, to: 2025 },
    ].map((d) => {
      const sub = picks.filter((p) => p.year >= d.from && p.year <= d.to);
      const pCount: Record<string, number> = {};
      const gCount: Record<string, number> = {};
      sub.forEach((s) => {
        s.platforms.forEach((pl) => (pCount[pl] = (pCount[pl] || 0) + 1));
        s.genres.forEach((gn) => (gCount[gn] = (gCount[gn] || 0) + 1));
      });
      const leadPlat = Object.entries(pCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
      const leadGenre = Object.entries(gCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
      return { ...d, count: sub.length, leadPlat, leadGenre };
    });

    // 6. 5-osiowy Radar Stylu Gracza
    const rawAxes = RADAR_AXES.map((ax) => {
      const hits = picks.filter((p) => p.genres.some((g) => ax.match.includes(g))).length;
      return { label: ax.key, hits };
    });
    const maxHits = Math.max(1, ...rawAxes.map((a) => a.hits));
    const radar = rawAxes.map((a) => ({
      label: a.label,
      hits: a.hits,
      norm: Math.max(0.15, a.hits / maxHits),
    }));

    return {
      topGenres,
      topPlatforms,
      multiWinStudios,
      avgRating,
      criticDarling,
      hiddenGem,
      reReleaseCount: reReleases.length,
      reReleasePct: Math.round((reReleases.length / picks.length) * 100),
      doubleDippers,
      bestGenreStreak,
      decades,
      radar,
    };
  }, [picks]);

  const comparison = useMemo(() => {
    if (!sharedFriend || picks.length === 0) return null;
    return compareProfiles(picks, sharedFriend.picks);
  }, [picks, sharedFriend]);

  if (!stats) {
    return (
      <div className="liquid-glass rounded-3xl p-12 text-center text-slate-300">
        Wybierz przynajmniej jedno GOTY w Arenie, aby wygenerować swój profil <strong>Gamer DNA</strong>.
      </div>
    );
  }

  // Współrzędne wielokąta 5-osiowego radaru SVG
  const radarPoints = stats.radar
    .map((ax, idx) => {
      const angle = (Math.PI * 2 * idx) / stats.radar.length - Math.PI / 2;
      const r = ax.norm * 88;
      const x = 130 + Math.cos(angle) * r;
      const y = 130 + Math.sin(angle) * r;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      {/* SEKCJA SPECJALNA: PORÓWNANIE GUSTU ZE ZNAJOMYM Z LINKU URL */}
      {sharedFriend && comparison && (
        <div className="liquid-glass rounded-3xl p-6 md:p-8 border-cyan-400/50 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <GitCompare className="w-4 h-4" /> Porównanie URL · Ty vs {sharedFriend.nick}
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold">
                Zgodność Waszego Gustu (Taste Match): {comparison.scorePercent}%
              </h2>
              <p className="text-sm text-slate-300">
                Porównano {comparison.comparedYearsCount} wspólnych roczników · Identyczne GOTY w tym samym roku:{' '}
                <strong className="text-white">{comparison.exactYearMatches.length}</strong> · Wspólne studia:{' '}
                <strong className="text-cyan-200">
                  {comparison.sharedStudios.slice(0, 4).join(', ') || 'Brak'}
                </strong>
              </p>
            </div>
          </div>

          {comparison.sharedGamesDifferentYears.length > 0 && (
            <div className="p-4 rounded-2xl bg-purple-500/15 border border-purple-400/30 text-xs text-purple-100">
              <strong>Ciekawostka między-rocznikowa:</strong> Wybraliście dokładnie tę samą grę jako GOTY, ale w innych latach wydania (port/reedycja):{' '}
              {comparison.sharedGamesDifferentYears
                .map((d) => `${d.title} (Ty: ${d.myYear}, ${sharedFriend.nick}: ${d.friendYear})`)
                .join(' · ')}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto pr-1">
            {comparison.yearDiffs.map((row) => (
              <div
                key={row.year}
                className={`p-3 rounded-2xl border text-xs space-y-1 ${
                  row.same
                    ? 'bg-emerald-500/15 border-emerald-400/40'
                    : 'bg-slate-950/50 border-white/10'
                }`}
              >
                <div className="flex justify-between font-bold">
                  <span className="text-cyan-300">{row.year}</span>
                  <span>{row.same ? '✓ Zgodny wybór' : 'Różne GOTY'}</span>
                </div>
                <div className="truncate text-white">Ty: {row.mine.title}</div>
                <div className="truncate text-slate-300">
                  {sharedFriend.nick}: {row.theirs.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KAFELKI GŁÓWNYCH METRYK DNA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="liquid-glass rounded-3xl p-5 space-y-1">
          <span className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-cyan-400" /> Dominujący gatunek
          </span>
          <div className="font-display text-2xl font-bold text-white">
            {stats.topGenres[0]?.[0] || '—'}
          </div>
          <p className="text-xs text-cyan-200">
            {stats.topGenres[0]?.[1] || 0} statuetek GOTY w Twojej kolekcji
          </p>
        </div>

        <div className="liquid-glass rounded-3xl p-5 space-y-1">
          <span className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" /> Indeks Konesera (IGDB)
          </span>
          <div className="font-display text-2xl font-bold text-white">
            {stats.avgRating ? `Średnia ${stats.avgRating}/100` : 'Brak ocen'}
          </div>
          <p className="text-xs text-amber-200">
            {stats.avgRating && stats.avgRating < 82
              ? 'Łowca Niszowych Perełek (Hidden Gems)'
              : 'Koneser Wielkich Klasyków'}
          </p>
        </div>

        <div className="liquid-glass rounded-3xl p-5 space-y-1">
          <span className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Repeat className="w-3.5 h-3.5 text-fuchsia-400" /> Premiery vs Reedycje/Porty
          </span>
          <div className="font-display text-2xl font-bold text-white">
            {100 - stats.reReleasePct}% Orig / {stats.reReleasePct}% Port
          </div>
          <p className="text-xs text-fuchsia-200">
            {stats.reReleaseCount} wybranych gier to porty lub remastery
          </p>
        </div>

        <div className="liquid-glass rounded-3xl p-5 space-y-1">
          <span className="text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-emerald-400" /> Najdłuższa Passa (Streak)
          </span>
          <div className="font-display text-2xl font-bold text-white">
            {stats.bestGenreStreak.len} lata z rzędu
          </div>
          <p className="text-xs text-emerald-200 truncate">
            {stats.bestGenreStreak.name} ({stats.bestGenreStreak.range})
          </p>
        </div>
      </div>

      {/* WIERSZ 2: RADAR 5-OSIOWY + INDEKS HIDDEN GEM VS CRITIC DARLING + DOUBLE DIPPERS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 5-osiowy Radar SVG */}
        <div className="liquid-glass rounded-3xl p-6 flex flex-col items-center justify-between">
          <div className="w-full">
            <h3 className="font-display text-lg font-bold">Radar Stylu Gracza (5 Osi)</h3>
            <p className="text-xs text-slate-400">Rozkład Twoich wyborów między filarami gatunkowymi</p>
          </div>

          <svg viewBox="0 0 260 260" className="w-60 h-60 my-2 overflow-visible">
            {[0.33, 0.66, 1].map((ring) => (
              <polygon
                key={ring}
                points={stats.radar
                  .map((_, idx) => {
                    const angle = (Math.PI * 2 * idx) / stats.radar.length - Math.PI / 2;
                    const x = 130 + Math.cos(angle) * 88 * ring;
                    const y = 130 + Math.sin(angle) * 88 * ring;
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            ))}
            <polygon
              points={radarPoints}
              fill="rgba(34, 211, 238, 0.26)"
              stroke="#22d3ee"
              strokeWidth="2.5"
            />
            {stats.radar.map((ax, idx) => {
              const angle = (Math.PI * 2 * idx) / stats.radar.length - Math.PI / 2;
              const lx = 130 + Math.cos(angle) * 112;
              const ly = 130 + Math.sin(angle) * 112;
              return (
                <text
                  key={ax.label}
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#e2e8f0"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {ax.label.split(' ')[0]} ({ax.hits})
                </text>
              );
            })}
          </svg>
        </div>

        {/* Skrajności Konesera + Double-Dippers */}
        <div className="liquid-glass rounded-3xl p-6 space-y-4">
          <h3 className="font-display text-lg font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" /> Skrajności Krytyczne &amp; Powroty
          </h3>

          {stats.criticDarling && (
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold uppercase text-amber-300">
                Faworyt Krytyków ({stats.criticDarling.rating}/100)
              </span>
              <div className="font-bold text-sm text-white">
                {stats.criticDarling.title} ({stats.criticDarling.year})
              </div>
              <div className="text-xs text-slate-400">{stats.criticDarling.studio}</div>
            </div>
          )}

          {stats.hiddenGem && (
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <span className="text-[11px] font-bold uppercase text-cyan-300">
                Twoja Niszowa Perełka · Hidden Gem ({stats.hiddenGem.rating}/100)
              </span>
              <div className="font-bold text-sm text-white">
                {stats.hiddenGem.title} ({stats.hiddenGem.year})
              </div>
              <div className="text-xs text-slate-400">{stats.hiddenGem.studio}</div>
            </div>
          )}

          <div className="p-3.5 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-400/25 space-y-1">
            <span className="text-[11px] font-bold uppercase text-fuchsia-300">
              Wielokrotne GOTY w różnych latach (Double-Dippers)
            </span>
            {stats.doubleDippers.length > 0 ? (
              stats.doubleDippers.map((group) => (
                <div key={group[0].gameId} className="text-xs text-white font-semibold">
                  {group[0].title} — wybrane w latach:{' '}
                  {group.map((g) => `${g.year} (${g.platforms.join('/')})`).join(' oraz ')}
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-300">
                Każdy rocznik ma unikalny tytuł — żadna gra nie zgarnęła u Ciebie korony dwukrotnie po reedycji/porcie.
              </p>
            )}
          </div>
        </div>

        {/* Gry z tego samego studia (Dynastie Deweloperów) */}
        <div className="liquid-glass rounded-3xl p-6 space-y-3">
          <h3 className="font-display text-lg font-bold">Ulubione Studia (Gry tych samych twórców)</h3>
          <div className="space-y-2.5">
            {stats.multiWinStudios.map(([studio, games]) => (
              <div
                key={studio}
                className="p-3 rounded-2xl bg-slate-950/50 border border-white/10 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{studio}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-cyan-400/15 text-cyan-200">
                    {games.length}× GOTY
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {games.map((g) => `${g.title} (${g.year})`).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WIERSZ 3: EWOLUCJA DEKAD */}
      <div className="liquid-glass rounded-3xl p-6 space-y-4">
        <h3 className="font-display text-lg font-bold flex items-center gap-2">
          <Layers className="w-5 h-5 text-purple-400" /> Ewolucja Twojego Gustu przez Dekady (1990–2025)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.decades.map((dec) => (
            <div
              key={dec.label}
              className="p-4 rounded-2xl bg-slate-950/50 border border-white/10 space-y-2"
            >
              <div className="text-xs font-bold text-purple-300">{dec.label}</div>
              <div className="font-display text-2xl font-bold text-white">
                {dec.count} wybranych lat
              </div>
              <div className="text-xs text-slate-300 space-y-1 pt-1 border-t border-white/10">
                <div>
                  Główna platforma: <strong className="text-white">{dec.leadPlat}</strong>
                </div>
                <div>
                  Główny gatunek: <strong className="text-cyan-200">{dec.leadGenre}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
