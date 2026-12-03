/** Small seeded random number generator (mulberry32), so everyone gets the same daily puzzle. */
export type Rng = () => number; // returns a float in [0, 1)

export function seeded(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randomSeed = () => Math.floor(Math.random() * 4294967296);

export const randInt = (rng: Rng, n: number) => Math.floor(rng() * n);
export const pickOne = <T,>(rng: Rng, list: T[]): T => list[randInt(rng, list.length)];

export function shuffled<T>(rng: Rng, list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(rng, i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
