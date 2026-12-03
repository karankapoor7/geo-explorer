import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Category, GameMode, categoryInfo, isContinentRun } from '../theme';
import { Question } from './questions';

export type Stat = { seen: number; correct: number };
export const accuracy = (s?: Stat) => (!s || s.seen === 0 ? 0 : s.correct / s.seen);

export type DailyResult = { marks: boolean[]; categories: Category[] };
export const dailyScore = (r: DailyResult) => r.marks.filter(Boolean).length;

export type ProgressData = {
  countries: Record<string, Stat>;
  categories: Record<string, Stat>;
  daily: Record<string, DailyResult>; // keyed by day number
  dailyStreak: number;
  bestDailyStreak: number;
  lastDailyDay: number | null;
  bestBlitz: number;
  bestSurvival: number;
  bestCombo: number;
  /** Best score per continent outline run, keyed by continent name. */
  continentBest: Record<string, number>;
};

const empty = (): ProgressData => ({
  countries: {}, categories: {}, daily: {}, dailyStreak: 0, bestDailyStreak: 0,
  lastDailyDay: null, bestBlitz: 0, bestSurvival: 0, bestCombo: 0, continentBest: {},
});

const KEY = 'atlasrush.progress.v1';

/** Day number since 1 Jan 2026 in the player's time zone. Puzzle #1 was that day. */
export function today(): number {
  const now = new Date();
  const start = new Date(2026, 0, 1);
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((midnight.getTime() - start.getTime()) / 86400000);
}

/**
 * Everything the player has done, saved on the phone (AsyncStorage). No accounts, no servers.
 * A plain object with a mutable `data` field, plus a version number so React re-renders on changes.
 */
export class ProgressStore {
  data: ProgressData = empty();
  private listeners = new Set<() => void>();

  async load() {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) this.data = { ...empty(), ...JSON.parse(raw) };
    } catch {}
    this.changed();
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  }

  private changed() {
    this.listeners.forEach((fn) => fn());
  }

  private save() {
    this.changed();
    AsyncStorage.setItem(KEY, JSON.stringify(this.data)).catch(() => {});
  }

  record(q: Question, correct: boolean) {
    const bump = (map: Record<string, Stat>, key: string) => {
      const s = map[key] ?? { seen: 0, correct: 0 };
      map[key] = { seen: s.seen + 1, correct: s.correct + (correct ? 1 : 0) };
    };
    bump(this.data.countries, q.countryID);
    bump(this.data.categories, q.category);
    this.save();
  }

  noteCombo(combo: number) {
    if (combo > this.data.bestCombo) {
      this.data.bestCombo = combo;
      this.save();
    }
  }

  get totalAnswered() { return Object.values(this.data.categories).reduce((a, s) => a + s.seen, 0); }
  get totalCorrect() { return Object.values(this.data.categories).reduce((a, s) => a + s.correct, 0); }

  /** Countries the player gets wrong most, worst first. */
  weakCountries(limit = 20): string[] {
    return Object.entries(this.data.countries)
      .filter(([, s]) => accuracy(s) < 0.75)
      .sort(([, a], [, b]) => accuracy(a) - accuracy(b) || b.seen - a.seen)
      .slice(0, limit)
      .map(([id]) => id);
  }

  /** Mastered: seen at least twice and right at least 80% of the time. */
  get masteredCount() {
    return Object.values(this.data.countries).filter((s) => s.seen >= 2 && accuracy(s) >= 0.8).length;
  }

  /** Saves a score and returns true if it is a new best. */
  submit(mode: GameMode, score: number): boolean {
    if (mode.kind === 'blitz' && score > this.data.bestBlitz) { this.data.bestBlitz = score; this.save(); return true; }
    if (mode.kind === 'survival' && score > this.data.bestSurvival) { this.data.bestSurvival = score; this.save(); return true; }
    if (mode.kind === 'outlines' && isContinentRun(mode) && score > (this.data.continentBest[mode.scope] ?? 0)) {
      this.data.continentBest[mode.scope] = score;
      this.save();
      return true;
    }
    return false;
  }

  best(mode: GameMode): number | null {
    if (mode.kind === 'blitz') return this.data.bestBlitz;
    if (mode.kind === 'survival') return this.data.bestSurvival;
    if (mode.kind === 'outlines' && isContinentRun(mode)) return this.data.continentBest[mode.scope] ?? 0;
    return null;
  }

  get todaysResult(): DailyResult | undefined { return this.data.daily[String(today())]; }

  /** The streak still counts if the last puzzle was played today or yesterday. */
  get currentStreak() {
    const last = this.data.lastDailyDay;
    return last !== null && today() - last <= 1 ? this.data.dailyStreak : 0;
  }

  completeDaily(result: DailyResult) {
    const day = today();
    if (this.data.daily[String(day)]) return;
    this.data.daily[String(day)] = result;
    this.data.dailyStreak = this.data.lastDailyDay === day - 1 ? this.data.dailyStreak + 1 : 1;
    this.data.lastDailyDay = day;
    this.data.bestDailyStreak = Math.max(this.data.bestDailyStreak, this.data.dailyStreak);
    this.save();
  }

  shareText(r: DailyResult) {
    const squares = r.marks.map((m) => (m ? '🟩' : '🟥')).join('');
    const icons = r.categories.map((c) => categoryInfo[c].emoji).join('');
    return `Atlas Rush #${today() + 1} 🌍 ${dailyScore(r)}/${r.marks.length}\n${squares}\n${icons}\n🔥 ${this.currentStreak}-day streak`;
  }

  resetAll() {
    this.data = empty();
    this.save();
  }
}

const Ctx = createContext<ProgressStore | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const store = useMemo(() => new ProgressStore(), []);
  const [ready, setReady] = useState(false);
  useEffect(() => { store.load().then(() => setReady(true)); }, [store]);
  if (!ready) return null;
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

/** The progress store; the calling component re-renders whenever progress changes. */
export function useProgress(): ProgressStore {
  const store = useContext(Ctx)!;
  const [, setTick] = useState(0);
  const bump = useCallback(() => setTick((t) => t + 1), []);
  useEffect(() => store.subscribe(bump), [store, bump]);
  return store;
}
