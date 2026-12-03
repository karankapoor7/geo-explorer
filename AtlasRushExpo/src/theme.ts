export type Category = 'outline' | 'flag' | 'plate' | 'wonder' | 'food' | 'currency' | 'capital' | 'city';

export const allCategories: Category[] = ['outline', 'flag', 'plate', 'wonder', 'food', 'currency', 'capital', 'city'];

type CategoryInfo = { title: string; subtitle: string; emoji: string; colors: [string, string]; accent: string };

export const categoryInfo: Record<Category, CategoryInfo> = {
  outline: { title: 'Outlines', subtitle: 'Name the country from its shape', emoji: '🗺️', colors: ['#2E1A87', '#0B6E99'], accent: '#67E8F9' },
  flag: { title: 'Flags', subtitle: 'Every flag on Earth', emoji: '🚩', colors: ['#8A1538', '#3A1C71'], accent: '#FDA4AF' },
  plate: { title: 'Number Plates', subtitle: 'Spot the country from its plate', emoji: '🚗', colors: ['#1F2937', '#0F766E'], accent: '#5EEAD4' },
  wonder: { title: 'Wonders', subtitle: 'Famous places and landmarks', emoji: '🏛️', colors: ['#7C2D12', '#9D174D'], accent: '#FDBA74' },
  food: { title: 'Food', subtitle: 'Where is this dish from?', emoji: '🍜', colors: ['#9A3412', '#854D0E'], accent: '#FCD34D' },
  currency: { title: 'Currency', subtitle: 'Who pays with what', emoji: '💰', colors: ['#14532D', '#0E7490'], accent: '#86EFAC' },
  capital: { title: 'Capitals', subtitle: 'Classic capital cities', emoji: '⭐', colors: ['#1E3A8A', '#6D28D9'], accent: '#A5B4FC' },
  city: { title: 'Skylines', subtitle: 'Name the city from its skyline', emoji: '🏙️', colors: ['#0F172A', '#7E22CE'], accent: '#D8B4FE' },
};

export const colors = {
  base: '#07070C',
  home: ['#111827', '#1E1B4B'] as [string, string],
  glass: 'rgba(255,255,255,0.10)',
  glassBorder: 'rgba(255,255,255,0.14)',
  dim: 'rgba(255,255,255,0.68)',
  green: '#10B981',
  red: '#EF4444',
  heart: '#F87171',
  amber: '#F59E0B',
};

export type GameMode =
  | { kind: 'daily' }
  | { kind: 'endless' }
  | { kind: 'blitz' }
  | { kind: 'survival' }
  | { kind: 'weakSpots' }
  | { kind: 'category'; category: Category }
  | { kind: 'outlines'; scope: OutlineScope };

/** How to play Outlines: every country, only microstates, or one continent from start to finish. */
export type OutlineScope = 'all' | 'micro' | Continent;
export type Continent = 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania';
export const continents: { name: Continent; emoji: string }[] = [
  { name: 'Europe', emoji: '🏰' }, { name: 'Asia', emoji: '🏯' }, { name: 'Africa', emoji: '🦁' },
  { name: 'North America', emoji: '🗽' }, { name: 'South America', emoji: '🦜' }, { name: 'Oceania', emoji: '🏝️' },
];

export function scopeTitle(scope: OutlineScope): string {
  return scope === 'all' ? 'All Outlines' : scope === 'micro' ? 'Microstates' : scope;
}

export function modeTitle(m: GameMode): string {
  switch (m.kind) {
    case 'daily': return 'Daily Puzzle';
    case 'endless': return 'For You';
    case 'blitz': return '60s Blitz';
    case 'survival': return 'Survival';
    case 'weakSpots': return 'Weak Spots';
    case 'category': return categoryInfo[m.category].title;
    case 'outlines': return scopeTitle(m.scope);
  }
}

export function modeEmoji(m: GameMode): string {
  switch (m.kind) {
    case 'daily': return '📅';
    case 'endless': return '♾️';
    case 'blitz': return '⚡️';
    case 'survival': return '❤️';
    case 'weakSpots': return '🎯';
    case 'category': return categoryInfo[m.category].emoji;
    case 'outlines': return m.scope === 'micro' ? '🔍' : m.scope === 'all' ? '🗺️'
      : continents.find((c) => c.name === m.scope)?.emoji ?? '🗺️';
  }
}

/** The topic a mode's cards belong to, if it has just one (sets the background colour). */
export const isContinentRun = (m: GameMode) => m.kind === 'outlines' && m.scope !== 'all' && m.scope !== 'micro';

export const BLITZ_SECONDS = 60;
export const SURVIVAL_LIVES = 3;
export const DAILY_PLAN: Category[] = ['outline', 'flag', 'plate', 'wonder', 'capital', 'food', 'outline', 'currency', 'city', 'flag'];
export const DAILY_COUNT = DAILY_PLAN.length;
