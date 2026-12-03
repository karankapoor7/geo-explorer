import { useEffect, useReducer, useRef } from 'react';
import { BLITZ_SECONDS, Category, DAILY_PLAN, GameMode, SURVIVAL_LIVES, isContinentRun } from '../theme';
import { ProgressStore, today } from './progress';
import { Question, allOutlinePool, categoriesFor, continentPool, makeQuestion, microPool, newID, outlineFrom } from './questions';
import { Rng, pickOne, randInt, randomSeed, seeded, shuffled } from './random';

export type FeedItem = { id: string; question?: Question }; // no question = summary card

/** Runs one play session: builds the feed, scores answers, tracks lives and time. */
export class GameSession {
  items: FeedItem[] = [];
  answers: Record<string, number> = {};
  score = 0;
  combo = 0;
  bestCombo = 0;
  lives = SURVIVAL_LIVES;
  isOver = false;
  isNewBest = false;
  endTime: number | null = null;
  lastCorrect = false;

  private rng: Rng;
  private recent: string[] = [];
  private weakQueue: string[] = [];
  private timer: ReturnType<typeof setTimeout> | null = null;
  /** Continent runs: countries still to ask, and how many there are in total. */
  private runQueue: string[] = [];
  runTotal = 0;
  onChange: () => void = () => {};

  constructor(readonly mode: GameMode, private progress: ProgressStore) {
    this.rng = seeded(mode.kind === 'daily' ? today() * 7919 + 17 : randomSeed());
    if (mode.kind === 'daily') {
      for (const c of DAILY_PLAN) this.append(makeQuestion(c, this.rng));
    } else {
      if (mode.kind === 'outlines' && isContinentRun(mode)) {
        this.runQueue = shuffled(this.rng, continentPool(mode.scope).map((c) => c.id));
        this.runTotal = this.runQueue.length;
      }
      this.weakQueue = progress.weakCountries();
      for (let i = 0; i < 5; i++) this.appendNext();
    }
  }

  start() {
    if (this.mode.kind !== 'blitz' || this.endTime !== null) return;
    this.endTime = Date.now() + BLITZ_SECONDS * 1000;
    this.timer = setTimeout(() => this.finish(), BLITZ_SECONDS * 1000);
    this.onChange();
  }

  stop() {
    if (this.timer) clearTimeout(this.timer);
  }

  get questionCount() { return this.items.filter((i) => i.question).length; }
  get answeredCount() { return Object.keys(this.answers).length; }
  isAnswered(item: FeedItem) { return !item.question || this.answers[item.id] !== undefined; }

  answer(q: Question, index: number) {
    if (this.answers[q.id] !== undefined || this.isOver) return;
    this.answers[q.id] = index;
    const correct = index === q.correctIndex;
    this.lastCorrect = correct;
    this.progress.record(q, correct);
    if (correct) {
      this.score += 1;
      this.combo += 1;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      this.progress.noteCombo(this.combo);
    } else {
      this.combo = 0;
      if (this.mode.kind === 'survival') {
        this.lives -= 1;
        if (this.lives <= 0) this.finish();
      }
    }
    if (this.runTotal > 0 && this.answeredCount === this.runTotal) this.finish();
    if (this.mode.kind === 'daily' && this.answeredCount === this.questionCount) {
      const marks = this.items.filter((i) => i.question).map((i) => this.answers[i.id] === i.question!.correctIndex);
      this.progress.completeDaily({ marks, categories: DAILY_PLAN });
      this.finish();
    }
    this.onChange();
  }

  /** Keeps a few unanswered cards ready below the current one. */
  prepare(index: number) {
    if (this.isOver || this.mode.kind === 'daily') return;
    let added = false;
    while (this.items.length - index < 4) {
      const before = this.items.length;
      this.appendNext();
      if (this.items.length === before) break; // a continent run has no cards left to add
      added = true;
    }
    if (added) this.onChange();
  }

  finish() {
    if (this.isOver) return;
    this.isOver = true;
    this.stop();
    this.isNewBest = this.progress.submit(this.mode, this.score);
    // Drop unanswered cards after the last answered one, then add the summary.
    let last = -1;
    this.items.forEach((it, i) => { if (this.answers[it.id] !== undefined) last = i; });
    this.items = [...this.items.slice(0, last + 1), { id: newID() }];
    this.onChange();
  }

  // Building the feed

  private append(q: Question) {
    this.items = [...this.items, { id: q.id, question: q }];
    this.recent.push(q.countryID);
    if (this.recent.length > 25) this.recent.shift();
  }

  private appendNext() {
    const m = this.mode;
    if (m.kind === 'outlines') {
      if (this.runTotal > 0) {
        const next = this.runQueue.shift();
        if (next) this.append(outlineFrom(continentPool(m.scope), this.rng, next));
      } else {
        const pool = m.scope === 'micro' ? microPool : allOutlinePool;
        this.append(this.fresh(() => outlineFrom(pool, this.rng)));
      }
    } else if (m.kind === 'category') {
      this.append(this.fresh(() => makeQuestion(m.category, this.rng)));
    } else if (m.kind === 'weakSpots') {
      if (!this.weakQueue.length) this.weakQueue = this.progress.weakCountries();
      const focus = this.weakQueue.shift();
      if (focus) {
        this.weakQueue.push(focus);
        this.append(makeQuestion(pickOne(this.rng, categoriesFor(focus)), this.rng, focus));
      } else {
        this.append(this.fresh(() => makeQuestion(this.randomCategory(), this.rng)));
      }
    } else if (m.kind === 'endless' && this.weakQueue.length && randInt(this.rng, 4) === 0) {
      // Now and then, slip in a country the player tends to miss.
      const focus = pickOne(this.rng, this.weakQueue);
      this.append(makeQuestion(pickOne(this.rng, categoriesFor(focus)), this.rng, focus));
    } else {
      this.append(this.fresh(() => makeQuestion(this.randomCategory(), this.rng)));
    }
  }

  /** Tries a few times to avoid repeating a recent country. */
  private fresh(build: () => Question) {
    let q = build();
    for (let i = 0; i < 6 && this.recent.includes(q.countryID); i++) q = build();
    return q;
  }

  private randomCategory(): Category {
    // Weighted so the core modes show up most.
    const weights: [Category, number][] = [['outline', 5], ['flag', 5], ['plate', 3], ['wonder', 3],
      ['capital', 3], ['food', 2], ['currency', 2], ['city', 2]];
    let roll = randInt(this.rng, weights.reduce((a, [, w]) => a + w, 0));
    for (const [c, w] of weights) {
      if (roll < w) return c;
      roll -= w;
    }
    return 'flag';
  }
}

/** Creates a session for the mode and re-renders whenever it changes. Call `reset` to play again. */
export function useGameSession(mode: GameMode, progress: ProgressStore) {
  const ref = useRef<GameSession | null>(null);
  const [, rerender] = useReducer((x: number) => x + 1, 0);
  if (!ref.current) {
    ref.current = new GameSession(mode, progress);
    ref.current.onChange = rerender;
  }
  useEffect(() => () => ref.current?.stop(), []);
  const reset = () => {
    ref.current?.stop();
    ref.current = new GameSession(mode, progress);
    ref.current.onChange = rerender;
    rerender();
    return ref.current;
  };
  return { session: ref.current, reset };
}
