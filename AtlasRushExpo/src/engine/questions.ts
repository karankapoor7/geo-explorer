import { Category } from '../theme';
import {
  ClueItem, Country, Plate, cities, countries, country, flagOf, foods, plates, uniqueCurrencyCountries, wonders,
} from '../data';
import { Rng, pickOne, randInt, shuffled } from './random';

/** What the top half of a question card shows. */
export type Visual =
  | { kind: 'outline'; countryID: string }
  | { kind: 'bigEmoji'; emoji: string }
  | { kind: 'plate'; plate: Plate }
  | { kind: 'clue'; emoji: string; title: string; subtitle?: string; photo?: string }
  | { kind: 'banknote'; currency: string };

export type AnswerOption = { id: string; label: string; emoji?: string };

export type Question = {
  id: string;
  category: Category;
  prompt: string;
  visual: Visual;
  options: AnswerOption[];
  correctIndex: number;
  /** Shown after answering. */
  fact: string;
  /** The country this question tests, for mastery tracking. */
  countryID: string;
};

let counter = 0;
export const newID = () => `q${Date.now().toString(36)}-${(counter++).toString(36)}`;

/** A random question of the given category. `focus` asks for a question about that country if possible. */
export function makeQuestion(category: Category, rng: Rng, focus?: string): Question {
  switch (category) {
    case 'outline': return outlineQ(rng, focus);
    case 'flag': return rng() < 0.5 ? flagQ(rng, focus) : findFlagQ(rng, focus);
    case 'plate': return plateQ(rng, focus);
    case 'wonder': return clueQ('wonder', wonders, 'Which country is this in?', rng, focus);
    case 'food': return clueQ('food', foods, 'Where is this dish from?', rng, focus);
    case 'currency': return currencyQ(rng, focus);
    case 'capital': return capitalQ(rng, focus);
    case 'city': return cityQ(rng);
  }
}

/** Categories that have a question about this country. */
export function categoriesFor(countryID: string): Category[] {
  const list: Category[] = ['flag', 'capital'];
  if (country(countryID)?.outlineQuiz) list.push('outline');
  if (plates.some((p) => p.countryID === countryID)) list.push('plate');
  if (wonders.some((w) => w.countryID === countryID)) list.push('wonder');
  if (foods.some((f) => f.countryID === countryID)) list.push('food');
  if (uniqueCurrencyCountries.some((c) => c.id === countryID)) list.push('currency');
  return list;
}

// MARK: Builders

/** Recognisable outlines, used in mixed feeds and the daily puzzle. */
const outlinePool = countries.filter((c) => c.outlineQuiz);
/** Every country with a usable outline (Vatican City is too small to draw as more than a speck). */
export const allOutlinePool = countries.filter((c) => c.outlineQuiz || (c.micro && c.id !== 'VA'));
export const microPool = countries.filter((c) => c.micro && c.id !== 'VA');
export const continentPool = (continent: string) => countries.filter((c) => c.continent === continent && c.id !== 'VA');

/** An outline question using `pool` for both the answer and the wrong answers. */
export function outlineFrom(pool: Country[], rng: Rng, focus?: string): Question {
  const answer = pick(pool, rng, focus);
  return countryQuestion('outline', 'Name this country', { kind: 'outline', countryID: answer.id },
    answer, countryOptions(answer, pool, rng), answer.fact);
}

function countryQuestion(
  category: Category, prompt: string, visual: Visual, answer: Country, options: Country[],
  fact: string, label: (c: Country) => string = (c) => c.name, withFlag = false,
): Question {
  return {
    id: newID(), category, prompt, visual, fact, countryID: answer.id,
    options: options.map((c) => ({ id: c.id, label: label(c), emoji: withFlag ? flagOf(c.id) : undefined })),
    correctIndex: options.findIndex((c) => c.id === answer.id),
  };
}

function outlineQ(rng: Rng, focus?: string) {
  return outlineFrom(focus && !outlinePool.some((c) => c.id === focus) ? allOutlinePool : outlinePool, rng, focus);
}

function flagQ(rng: Rng, focus?: string) {
  const answer = pick(countries, rng, focus);
  return countryQuestion('flag', 'Whose flag is this?', { kind: 'bigEmoji', emoji: flagOf(answer.id) },
    answer, countryOptions(answer, countries, rng), answer.fact);
}

function findFlagQ(rng: Rng, focus?: string) {
  const answer = pick(countries, rng, focus);
  return countryQuestion('flag', 'Find the flag', { kind: 'clue', emoji: '🏳️', title: answer.name, subtitle: answer.continent },
    answer, countryOptions(answer, countries, rng), answer.fact, (c) => c.name, true);
}

function capitalQ(rng: Rng, focus?: string) {
  const answer = pick(countries, rng, focus);
  // Avoid two options with the same capital name (e.g. city-states).
  const seen = new Set([answer.capital]);
  const options = countryOptions(answer, countries, rng).filter((c) => {
    if (c.id === answer.id) return true;
    if (seen.has(c.capital)) return false;
    seen.add(c.capital);
    return true;
  });
  return countryQuestion('capital', "What's the capital?",
    { kind: 'clue', emoji: flagOf(answer.id), title: answer.name, subtitle: answer.continent },
    answer, options, `${answer.capital} is the capital of ${answer.name}. ${answer.fact}`, (c) => c.capital);
}

function currencyQ(rng: Rng, focus?: string) {
  const pool = uniqueCurrencyCountries;
  const answer = pick(pool, rng, focus);
  return countryQuestion('currency', 'Who pays with this?', { kind: 'banknote', currency: answer.currency },
    answer, countryOptions(answer, pool, rng), `The ${answer.currency} is the currency of ${answer.name}. ${answer.fact}`);
}

function plateQ(rng: Rng, focus?: string) {
  const plate = plates.find((p) => p.countryID === focus) ?? pickOne(rng, plates);
  const pool = plates.map((p) => country(p.countryID)).filter((c): c is Country => !!c);
  const answer = country(plate.countryID)!;
  return countryQuestion('plate', 'Where is this plate from?', { kind: 'plate', plate },
    answer, countryOptions(answer, pool, rng), plate.fact);
}

function clueQ(category: Category, items: ClueItem[], prompt: string, rng: Rng, focus?: string) {
  const focused = items.filter((i) => i.countryID === focus);
  const item = focused.length ? pickOne(rng, focused) : pickOne(rng, items);
  const answer = country(item.countryID)!;
  return countryQuestion(category, prompt, { kind: 'clue', emoji: item.emoji, title: item.name, subtitle: item.clue, photo: item.name },
    answer, countryOptions(answer, countries, rng), item.fact);
}

function cityQ(rng: Rng): Question {
  const item = pickOne(rng, cities);
  const others = shuffled(rng, cities.filter((c) => c.name !== item.name));
  // Prefer a city from the same country as one of the wrong answers, it makes it harder.
  const same = others.findIndex((c) => c.countryID === item.countryID);
  if (same > 0) [others[0], others[same]] = [others[same], others[0]];
  const names = shuffled(rng, [item.name, ...others.slice(0, 3).map((c) => c.name)]);
  return {
    id: newID(), category: 'city', prompt: 'Which city is this?',
    visual: { kind: 'clue', emoji: item.emoji, title: 'Skyline clue', subtitle: item.clue, photo: item.name },
    options: names.map((n) => ({ id: n, label: n })),
    correctIndex: names.indexOf(item.name),
    fact: item.fact, countryID: item.countryID,
  };
}

// MARK: Helpers

function pick(pool: Country[], rng: Rng, focus?: string): Country {
  return (focus && pool.find((c) => c.id === focus)) || pool[randInt(rng, pool.length)];
}

/** The answer plus three plausible wrong answers (nearby countries first), shuffled. */
function countryOptions(answer: Country, pool: Country[], rng: Rng): Country[] {
  const others = pool.filter((c) => c.id !== answer.id);
  const near = shuffled(rng, others.filter((c) => c.subregion === answer.subregion));
  const sameContinent = shuffled(rng, others.filter((c) => c.continent === answer.continent && c.subregion !== answer.subregion));
  const rest = shuffled(rng, others.filter((c) => c.continent !== answer.continent));
  const candidates = [...near.slice(0, 2), ...sameContinent.slice(0, 2), ...near.slice(2), ...rest];
  const chosen: Country[] = [];
  for (const c of candidates) {
    if (chosen.length >= 3) break;
    if (!chosen.includes(c)) chosen.push(c);
  }
  return shuffled(rng, [answer, ...chosen]);
}
