// Everything the child has done. It is stored only in this browser and is never sent anywhere.
import { countries, oceans, continents } from './geo.js';
import { setRate } from './speech.js';

const KEY = 'geoExplorer.progress.v1';

export const BADGES = [
  { id: 'firstStamp', title: 'First Stamp', emoji: '🎫', how: 'Get your first passport stamp' },
  { id: 'tenStamps', title: 'Explorer', emoji: '🧭', how: 'Collect 10 stamps' },
  { id: 'twentyFiveStamps', title: 'Adventurer', emoji: '🎒', how: 'Collect 25 stamps' },
  { id: 'allStamps', title: 'World Traveler', emoji: '🏆', how: 'Collect every stamp' },
  { id: 'allContinents', title: 'Continent Hopper', emoji: '🌍', how: 'Visit all 7 continents' },
  { id: 'allOceans', title: 'Ocean Sailor', emoji: '⛵', how: 'Visit all 5 oceans' },
  { id: 'flagMaster', title: 'Flag Master', emoji: '🚩', how: 'Get 10 out of 10 in Flag Match' },
  { id: 'capitalChamp', title: 'Capital Champ', emoji: '🏛️', how: 'Get 10 out of 10 in Capital Quiz' },
  { id: 'globeTrotter', title: 'Globe Trotter', emoji: '🌐', how: 'Get 10 out of 10 in Where in the World' },
  { id: 'dailyStar', title: 'Daily Star', emoji: '⭐', how: 'Finish 3 daily challenges' },
];

const defaults = () => ({
  stamps: [], continents: [], oceans: [], badges: [], best: {},
  gamesPlayed: 0, daily: [], narration: true, rate: 0.9,
});

function load() {
  try {
    return { ...defaults(), ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return defaults();
  }
}

let state = load();
setRate(state.rate);
const badgeListeners = new Set();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private browsing can block storage. The app still works, it just won't remember.
  }
}

function award(id) {
  if (state.badges.includes(id)) return;
  state.badges.push(id);
  const badge = BADGES.find(b => b.id === id);
  badgeListeners.forEach(fn => fn(badge));
}

function commit() {
  const n = state.stamps.length;
  if (n >= 1) award('firstStamp');
  if (n >= 10) award('tenStamps');
  if (n >= 25) award('twentyFiveStamps');
  if (n >= countries.length) award('allStamps');
  if (state.continents.length >= continents.length) award('allContinents');
  if (state.oceans.length >= oceans.length) award('allOceans');
  if (state.daily.length >= 3) award('dailyStar');
  save();
}

export const progress = {
  get state() { return state; },

  onBadge(fn) { badgeListeners.add(fn); },

  hasStamp: id => state.stamps.includes(id),

  /** Adds a passport stamp. Returns true when the stamp is new. */
  stamp(country) {
    if (state.stamps.includes(country.id)) return false;
    state.stamps.push(country.id);
    // Opening a country card also counts as visiting its continent.
    if (!state.continents.includes(country.continent)) state.continents.push(country.continent);
    commit();
    return true;
  },

  isContinentVisited: id => state.continents.includes(id),
  visitContinent(id) {
    if (state.continents.includes(id)) return;
    state.continents.push(id);
    commit();
  },

  isOceanVisited: id => state.oceans.includes(id),
  visitOcean(id) {
    if (state.oceans.includes(id)) return;
    state.oceans.push(id);
    commit();
  },

  /** Countries unlock once the child has visited their continent. */
  isUnlocked: country => state.continents.includes(country.continent) || state.stamps.includes(country.id),

  best: kind => state.best[kind],
  recordGame(kind, score, total, badgeId) {
    state.gamesPlayed += 1;
    state.best[kind] = Math.max(score, state.best[kind] || 0);
    if (score === total) award(badgeId);
    commit();
  },

  isDailyDone: key => state.daily.includes(key),
  completeDaily(key) {
    if (state.daily.includes(key)) return;
    state.daily.push(key);
    commit();
  },

  setNarration(on) { state.narration = on; save(); },
  setRate(value) { state.rate = value; setRate(value); save(); },

  reset() {
    state = { ...defaults(), narration: state.narration, rate: state.rate };
    save();
  },
};

/** One mystery country per day, the same for the whole day. */
export function dailyChallenge(date = new Date()) {
  const pad = n => String(n).padStart(2, '0');
  const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  // Step through the list by a number that shares no factor with 50, so days don't repeat in order.
  const index = (dayNumber * 17) % countries.length;
  return { key, country: countries[index] };
}
