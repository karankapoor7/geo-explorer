import { countries, continents, flag, continentById } from './geo.js';

export const QUESTIONS_PER_ROUND = 10;

export const GAMES = {
  flags: { title: 'Flag Match', emoji: '🚩', subtitle: 'Find the right flag', color: '#ff3b30', badge: 'flagMaster' },
  capitals: { title: 'Capital Quiz', emoji: '🏛️', subtitle: 'Pick the capital city', color: '#af52de', badge: 'capitalChamp' },
  continents: { title: 'Where in the World?', emoji: '🌍', subtitle: 'Which continent is it in?', color: '#34c759', badge: 'globeTrotter' },
};

export const LEVELS = {
  easy: { title: 'Easy', emoji: '🐣', choices: 2 },
  medium: { title: 'Medium', emoji: '🐥', choices: 3 },
  hard: { title: 'Hard', emoji: '🦅', choices: 4 },
};

/** Short, kind things for Pip to say. A wrong answer is never a failure, just another try. */
export const CHEERS = ['Great job!', 'You got it!', 'Awesome!', 'Super explorer!', 'Yes! Well done!', 'Fantastic!'];
export const TRY_AGAIN = ['Almost! Try again.', 'Good try! Have another go.', 'Ooh, close! Try again.', 'Not quite. You can do it!'];

export const pick = list => list[Math.floor(Math.random() * list.length)];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Other countries to use as wrong answers. Harder levels pick neighbors, which look more alike. */
function distractors(country, count, sameContinent) {
  const others = shuffle(countries.filter(c => c.id !== country.id));
  const picked = sameContinent ? others.filter(c => c.continent === country.continent).slice(0, count) : [];
  for (const o of others) {
    if (picked.length >= count) break;
    if (!picked.includes(o)) picked.push(o);
  }
  return picked;
}

function makeQuestion(kind, country, level) {
  const wrong = LEVELS[level].choices - 1;
  if (kind === 'flags') {
    const choices = shuffle([country, ...distractors(country, wrong, level === 'hard')])
      .map(c => ({ id: c.id, label: flag(c.id), picture: true, name: c.name }));
    return { country, prompt: `Which flag belongs to ${country.name}?`, picture: null, choices, answer: country.id };
  }
  if (kind === 'capitals') {
    const choices = shuffle([country, ...distractors(country, wrong, level !== 'easy')])
      .map(c => ({ id: c.id, label: c.capital, picture: false }));
    return { country, prompt: `What is the capital city of ${country.name}?`, picture: flag(country.id), choices, answer: country.id };
  }
  const others = shuffle(continents.filter(c => c.id !== country.continent && c.id !== 'antarctica')).slice(0, wrong);
  const choices = shuffle([continentById(country.continent), ...others])
    .map(c => ({ id: c.id, label: `${c.emoji} ${c.name}`, picture: false }));
  return { country, prompt: `Which continent is ${country.name} in?`, picture: flag(country.id), choices, answer: country.continent };
}

export function makeRound(kind, level) {
  return shuffle(countries).slice(0, QUESTIONS_PER_ROUND).map(c => makeQuestion(kind, c, level));
}

export function celebration(kind, cheer, country) {
  if (kind === 'flags') return `${cheer} That's the flag of ${country.name}.`;
  if (kind === 'capitals') return `${cheer} ${country.capital} is the capital of ${country.name}.`;
  return `${cheer} ${country.name} is in ${continentById(country.continent).name}.`;
}

export function stars(score, total) {
  const ratio = score / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.6) return 2;
  return score > 0 ? 1 : 0;
}
