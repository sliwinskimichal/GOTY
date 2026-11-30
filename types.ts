export interface GameRelease {
  uid: string;               // np. "2015-1942"
  gameId: number;            // stałe ID gry w IGDB (pozwala wykryć wygraną tej samej gry w kilku latach!)
  year: number;
  firstReleaseYear: number;
  title: string;
  platforms: string[];       // platformy, na których gra wyszła w TYM konkretnym roku
  genres: string[];
  studio: string;
  coverId: string;
  coverUrl: string;
  rating: number | null;
  ratingCount: number;
  isReRelease: boolean;
  releaseTypeLabel: string;
}

export interface BracketMatch {
  id: string;
  round: number;             // 0 = 1/8, 1 = ćwierćfinał, 2 = półfinał, itd.
  roundName: string;
  a: GameRelease | null;
  b: GameRelease | null;
  winnerUid?: string;
}

export interface YearBracketState {
  year: number;
  size: number;              // 4, 8 lub 16
  matches: BracketMatch[];
  champion: GameRelease | null;
  pickedManually?: boolean;
}

export interface PlatformOption {
  id: string;
  label: string;
  sub: string;
  igdbIds: string;           // "ALL" lub lista ID platform w IGDB po przecinku
}

export const PLATFORM_OPTIONS: PlatformOption[] = [
  { id: 'all', label: 'Wszystkie platformy', sub: 'PC, Konsole, Handheldy i Arcade (1990–2025)', igdbIds: 'ALL' },
  { id: 'pc', label: 'Tylko PC (Windows / DOS / Mac / Linux)', sub: 'Pełna historia gier komputerowych', igdbIds: '6,13,14,3' },
  { id: 'playstation', label: 'Rodzina PlayStation', sub: 'PS1, PS2, PS3, PS4, PS5, PSP, PS Vita', igdbIds: '7,8,9,48,167,38,46' },
  { id: 'xbox', label: 'Rodzina Xbox', sub: 'Xbox, Xbox 360, Xbox One, Series X|S', igdbIds: '11,12,49,169' },
  { id: 'nintendo', label: 'Rodzina Nintendo', sub: 'NES, SNES, N64, GC, Wii, Switch, Game Boy / DS / 3DS', igdbIds: '18,19,4,21,5,41,130,33,24,20,37' },
  { id: 'switch', label: 'Tylko Nintendo Switch', sub: 'Premiery i porty na Switcha (2017–2025)', igdbIds: '130' },
  { id: 'ps5_xsx', label: 'Current-Gen (PS5 & Xbox Series X|S)', sub: 'Nowa generacja i edycje ulepszone', igdbIds: '167,169' },
  { id: 'retro', label: 'Retro: Sega & Amiga & Arcade', sub: 'Mega Drive, Dreamcast, Saturn, Amiga, Automaty', igdbIds: '29,23,32,16,52' },
];

export const YEARS_LIST: number[] = Array.from({ length: 36 }, (_, i) => 1990 + i);
