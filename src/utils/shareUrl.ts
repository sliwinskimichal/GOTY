import LZString from 'lz-string';
import { GameRelease, YearBracketState } from '../types';

export interface SharedProfilePayload {
  v: 1;
  nick: string;
  platformId: string;
  picks: GameRelease[];
}

interface CompactPickTuple extends Array<any> {
  0: number;        // year
  1: number;        // gameId
  2: number;        // firstReleaseYear
  3: string;        // title
  4: string[];      // platforms
  5: string[];      // genres
  6: string;        // studio
  7: string;        // coverId
  8: number | null; // rating
  9: 0 | 1;         // isReRelease
}

export function buildShareUrl(
  nick: string,
  platformId: string,
  brackets: Record<number, YearBracketState>
): string {
  const compactPicks: CompactPickTuple[] = Object.values(brackets)
    .filter((b) => b.champion !== null)
    .sort((a, b) => a.year - b.year)
    .map((b) => {
      const c = b.champion!;
      return [
        c.year,
        c.gameId,
        c.firstReleaseYear,
        c.title,
        c.platforms.slice(0, 3),
        c.genres.slice(0, 2),
        c.studio,
        c.coverId,
        c.rating,
        c.isReRelease ? 1 : 0,
      ];
    });

  const payload = {
    v: 1,
    n: (nick || 'Gracz').slice(0, 32),
    p: platformId,
    d: compactPicks,
  };

  const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(payload));
  const url = new URL(window.location.href);
  url.searchParams.set('goty', compressed);
  return url.toString();
}

export function parseShareUrlFromLocation(search: string = window.location.search): SharedProfilePayload | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('goty');
    if (!raw) return null;

    const jsonStr = LZString.decompressFromEncodedURIComponent(raw);
    if (!jsonStr) return null;

    const parsed = JSON.parse(jsonStr);
    if (!parsed || !Array.isArray(parsed.d)) return null;

    const picks: GameRelease[] = parsed.d.map((t: CompactPickTuple) => {
      const [year, gameId, firstRel, title, platforms, genres, studio, coverId, rating, isRe] = t;
      return {
        uid: `${year}-${gameId}`,
        gameId,
        year,
        firstReleaseYear: firstRel,
        title,
        platforms,
        genres,
        studio,
        coverId,
        coverUrl: coverId ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${coverId}.jpg` : '',
        rating,
        ratingCount: 0,
        isReRelease: Boolean(isRe),
        releaseTypeLabel: isRe ? `Port / Re-release (orig. ${firstRel})` : 'Original Release',
      };
    });

    return {
      v: 1,
      nick: String(parsed.n || 'Znajomy'),
      platformId: String(parsed.p || 'all'),
      picks,
    };
  } catch {
    return null;
  }
}

export interface TasteComparisonResult {
  scorePercent: number;
  exactYearMatches: { year: number; game: GameRelease }[];
  sharedGamesDifferentYears: { title: string; myYear: number; friendYear: number }[];
  sharedStudios: string[];
  sharedGenres: string[];
  comparedYearsCount: number;
  yearDiffs: { year: number; mine: GameRelease; theirs: GameRelease; same: boolean }[];
}

export function compareProfiles(
  myPicks: GameRelease[],
  friendPicks: GameRelease[]
): TasteComparisonResult {
  const myByYear = new Map(myPicks.map((p) => [p.year, p]));
  const friendByYear = new Map(friendPicks.map((p) => [p.year, p]));

  const exactYearMatches: { year: number; game: GameRelease }[] = [];
  const yearDiffs: { year: number; mine: GameRelease; theirs: GameRelease; same: boolean }[] = [];

  for (const [year, mine] of myByYear.entries()) {
    const theirs = friendByYear.get(year);
    if (!theirs) continue;
    const same = mine.gameId === theirs.gameId || mine.title.toLowerCase() === theirs.title.toLowerCase();
    if (same) exactYearMatches.push({ year, game: mine });
    yearDiffs.push({ year, mine, theirs, same });
  }

  // Wykrycie tej samej gry wybranej w INNYM roku (np. ja na PS3 w 2013, znajomy w 2015 na PC)
  const sharedGamesDifferentYears: { title: string; myYear: number; friendYear: number }[] = [];
  for (const m of myPicks) {
    const f = friendPicks.find((fp) => fp.gameId === m.gameId && fp.year !== m.year);
    if (f) {
      sharedGamesDifferentYears.push({ title: m.title, myYear: m.year, friendYear: f.year });
    }
  }

  const myStudios = new Set(myPicks.map((p) => p.studio));
  const sharedStudios = Array.from(new Set(friendPicks.map((p) => p.studio))).filter((s) =>
    myStudios.has(s)
  );

  const myGenres = new Set(myPicks.flatMap((p) => p.genres));
  const sharedGenres = Array.from(new Set(friendPicks.flatMap((p) => p.genres))).filter((g) =>
    myGenres.has(g)
  );

  const compared = yearDiffs.length || 1;
  // Wzór Taste Match: 55% za identyczne GOTY w tych samych latach + 25% za wspólne studia + 20% za wspólne gatunki i cross-year hity
  const exactRatio = exactYearMatches.length / compared;
  const studioRatio = Math.min(1, sharedStudios.length / Math.max(3, Math.min(myStudios.size, 8)));
  const genreRatio = Math.min(1, sharedGenres.length / Math.max(3, Math.min(myGenres.size, 6)));
  const crossBonus = Math.min(0.1, sharedGamesDifferentYears.length * 0.03);

  const scorePercent = Math.min(
    100,
    Math.round((exactRatio * 0.55 + studioRatio * 0.25 + genreRatio * 0.20 + crossBonus) * 100)
  );

  return {
    scorePercent,
    exactYearMatches,
    sharedGamesDifferentYears,
    sharedStudios,
    sharedGenres,
    comparedYearsCount: yearDiffs.length,
    yearDiffs: yearDiffs.sort((a, b) => a.year - b.year),
  };
}
