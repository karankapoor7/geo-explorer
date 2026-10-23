import {
  continents, oceans, countries, flag, continentById, oceanById, countryById, countriesIn, greetingVoice,
} from './geo.js';
import { speak, speechSupported } from './speech.js';
import { progress, BADGES, dailyChallenge } from './progress.js';
import {
  GAMES, LEVELS, QUESTIONS_PER_ROUND, CHEERS, TRY_AGAIN, pick, makeRound, celebration, stars,
} from './quiz.js';
import { showGlobe, resetGlobeView, globeAvailable } from './globe.js';

const app = document.getElementById('app');
const titleEl = document.getElementById('title');
const backBtn = document.getElementById('back');

// ---------- Helpers ----------

const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/** Pip the penguin, the app's guide. Tap Pip to hear the message again. */
const pip = message => `
  <button class="pip" type="button" data-say="${esc(message)}" aria-label="Pip says: ${esc(message)}">
    <span class="pip-face" aria-hidden="true">🐧</span>
    <span class="bubble">${esc(message)}</span>
  </button>`;

const starRow = (score, total) => {
  const n = stars(score, total);
  return `<span class="stars" aria-label="${n} out of 3 stars">${'★'.repeat(n)}<span class="dim">${'★'.repeat(3 - n)}</span></span>`;
};

const check = on => (on ? '<span class="check" aria-label="done">✔</span>' : '');

function flagTile(country, { locked = false } = {}) {
  if (locked) {
    return `<a class="tile locked" href="#/continent/${country.continent}"
              data-say="Locked. Visit ${esc(continentById(country.continent).name)} to unlock it.">
        <span class="tile-emoji">🔒</span><span class="tile-name">Locked</span></a>`;
  }
  return `<a class="tile" style="--c:${continentById(country.continent).color}" href="#/country/${country.id}" data-say="${esc(country.name)}">
      ${check(progress.hasStamp(country.id))}
      <span class="tile-emoji flag">${flag(country.id)}</span><span class="tile-name">${esc(country.name)}</span></a>`;
}

/** Narrate Pip's message automatically when the grown-ups have narration on. */
function narrate(message) {
  if (progress.state.narration) speak(message);
}

// ---------- Screens ----------

function home() {
  const n = progress.state.stamps.length;
  const greeting = n === 0
    ? "Hi, I'm Pip! Let's explore the world together. Tap the globe to start!"
    : `Welcome back, explorer! You have ${n} passport ${n === 1 ? 'stamp' : 'stamps'}. Where shall we go today?`;
  const daily = dailyChallenge();
  const done = progress.isDailyDone(daily.key);
  const tiles = [
    ['#/globe', 'Spin the Globe', '🌍', '#0a84ff'],
    ['#/continents', 'Continents & Oceans', '🗺️', '#30b94d'],
    ['#/countries', 'Countries', '🚩', '#ff9500'],
    ['#/games', 'Games', '🎮', '#af52de'],
    ['#/passport', 'My Passport', '🛂', '#ff2d78'],
  ];
  return {
    title: 'Geo Explorer',
    pip: greeting,
    html: `
      ${pip(greeting)}
      <a class="card daily" href="#/daily" data-say="Daily challenge">
        <span class="daily-flag flag">${flag(daily.country.id)}</span>
        <span class="daily-text">
          <span class="label">Daily Challenge</span>
          <strong>${done ? `You found ${esc(daily.country.name)}! ⭐` : 'Whose flag is this? Tap to find out!'}</strong>
        </span>
        <span class="daily-icon">${done ? '⭐' : '❓'}</span>
      </a>
      <div class="grid big">
        ${tiles.map(([href, label, emoji, color]) => `
          <a class="big-tile" href="${href}" style="--c:${color}" data-say="${label}">
            <span class="big-emoji">${emoji}</span><span>${label}</span>
          </a>`).join('')}
      </div>`,
  };
}

let globeLayer = 'continents';

function globeScreen() {
  const layers = [['continents', 'Continents'], ['oceans', 'Oceans'], ['countries', 'Countries']];
  const lockedCount = countries.filter(c => !progress.isUnlocked(c)).length;
  const hasGlobe = globeAvailable();
  return {
    title: 'Spin the Globe',
    wide: true,
    html: `
      <div class="segmented" role="tablist">
        ${layers.map(([id, label]) => `<button type="button" role="tab" aria-selected="${globeLayer === id}" data-layer="${id}" data-say="${label}">${label}</button>`).join('')}
      </div>
      ${globeLayer === 'countries' && lockedCount ? '<p class="hint">Visit a continent to see its flags here!</p>' : ''}
      ${hasGlobe
        ? '<div id="globe" class="globe"></div><button type="button" class="pill reset-globe" data-action="reset-globe">🌎 Whole world</button>'
        : `<p class="hint">This device can't show the 3D globe, so here is the list instead.</p>${listFallback()}`}
      <p class="small">Drag to spin. Pinch or scroll to zoom. Tap a label to visit!</p>`,
    mount() {
      if (!hasGlobe) return;
      showGlobe(document.getElementById('globe'), globeLayer, pin => {
        speak(pin.name);
        location.hash = `#/${pin.kind}/${pin.id}`;
      });
    },
  };
}

function listFallback() {
  const items = globeLayer === 'oceans'
    ? oceans.map(o => [`#/ocean/${o.id}`, o.emoji, o.name, '#007aff'])
    : globeLayer === 'countries'
      ? countries.filter(c => progress.isUnlocked(c)).map(c => [`#/country/${c.id}`, flag(c.id), c.name, continentById(c.continent).color])
      : continents.map(c => [`#/continent/${c.id}`, c.emoji, c.name, c.color]);
  return `<div class="grid">${items.map(([href, emoji, name, color]) => `
    <a class="tile" href="${href}" style="--c:${color}" data-say="${esc(name)}"><span class="tile-emoji flag">${emoji}</span><span class="tile-name">${esc(name)}</span></a>`).join('')}</div>`;
}

function continentsScreen() {
  const message = 'The world has 7 continents and 5 oceans. Tap one to visit!';
  const card = (href, emoji, name, color, visited) => `
    <a class="tile" href="${href}" style="--c:${color}" data-say="${esc(name)}">
      ${check(visited)}<span class="tile-emoji">${emoji}</span><span class="tile-name">${esc(name)}</span></a>`;
  return {
    title: 'Continents & Oceans',
    pip: message,
    html: `
      ${pip(message)}
      <h2>7 Continents</h2>
      <div class="grid">${continents.map(c => card(`#/continent/${c.id}`, c.emoji, c.name, c.color, progress.isContinentVisited(c.id))).join('')}</div>
      <h2>5 Oceans</h2>
      <div class="grid">${oceans.map(o => card(`#/ocean/${o.id}`, o.emoji, o.name, '#007aff', progress.isOceanVisited(o.id))).join('')}</div>`,
  };
}

function speakableTitle(text, lang = 'en-US') {
  return `<button type="button" class="speak-title" data-say="${esc(text)}" data-lang="${lang}">${esc(text)} <span aria-hidden="true">🔊</span></button>`;
}

function continentScreen(id) {
  const c = continentById(id);
  if (!c) return notFound();
  progress.visitContinent(id);
  const list = countriesIn(id);
  return {
    title: c.name,
    pip: `${c.name}! ${c.fact}`,
    html: `
      <div class="hero" style="--c:${c.color}">
        <div class="hero-emoji">${c.emoji}</div>
        ${speakableTitle(c.name)}
        <div class="muted">${esc(c.size)}</div>
      </div>
      ${pip(c.fact)}
      ${list.length
        ? `<h2>Countries to explore</h2><div class="grid">${list.map(x => flagTile(x)).join('')}</div>`
        : '<div class="card">No countries here, just ice, scientists and penguins! 🐧❄️</div>'}`,
  };
}

function oceanScreen(id) {
  const o = oceanById(id);
  if (!o) return notFound();
  progress.visitOcean(id);
  return {
    title: o.name,
    pip: `${o.name}! ${o.fact}`,
    html: `
      <div class="hero" style="--c:#007aff">
        <div class="hero-emoji">${o.emoji}</div>
        ${speakableTitle(o.name)}
      </div>
      ${pip(o.fact)}`,
  };
}

let countryFilter = 'all';

function countriesScreen() {
  const message = 'Tap a flag to learn about a country. Locked ones open when you visit their continent!';
  const shown = countryFilter === 'all' ? countries : countriesIn(countryFilter);
  const chips = [['all', '🌐', 'All', '#8e8e93'], ...continents.filter(c => countriesIn(c.id).length).map(c => [c.id, c.emoji, c.name, c.color])];
  return {
    title: 'Countries',
    pip: message,
    html: `
      ${pip(message)}
      <div class="chips">
        ${chips.map(([id, emoji, name, color]) => `
          <button type="button" class="chip" style="--c:${color}" aria-pressed="${countryFilter === id}" data-filter="${id}" data-say="${esc(name)}">${emoji} ${esc(name)}</button>`).join('')}
      </div>
      <div class="grid">${shown.map(c => flagTile(c, { locked: !progress.isUnlocked(c) })).join('')}</div>`,
  };
}

function countryScreen(code) {
  const c = countryById(code);
  if (!c) return notFound();
  const isNew = progress.stamp(c);
  const cont = continentById(c.continent);
  const fact = (emoji, title, value) => `
    <button type="button" class="tile fact" style="--c:${cont.color}" data-say="${esc(title)}: ${esc(value)}">
      <span class="tile-emoji">${emoji}</span>
      <span class="muted">${esc(title)}</span>
      <strong>${esc(value)}</strong>
    </button>`;
  return {
    title: c.name,
    pip: `${c.name}! ${c.fact}`,
    html: `
      <div class="hero" style="--c:${cont.color}">
        <span class="stamp ${isNew ? 'new' : ''}">STAMPED</span>
        <div class="hero-flag flag">${flag(c.id)}</div>
        ${speakableTitle(c.name)}
      </div>
      ${pip(c.fact)}
      <button type="button" class="kid-button" style="--c:${cont.color}" data-action="hello" data-id="${c.id}">👋 Say hello: ${esc(c.greeting)}</button>
      <div class="grid">
        ${fact('🏛️', 'Capital city', c.capital)}
        ${fact('👨‍👩‍👧‍👦', 'People', c.population)}
        ${fact('🗣️', 'Language', c.language)}
        ${fact(cont.emoji, 'Continent', cont.name)}
        ${fact(c.landmark.emoji, 'Famous place', c.landmark.name)}
        ${fact(c.animal.emoji, 'Animal', c.animal.name)}
        ${fact(c.food.emoji, 'Yummy food', c.food.name)}
      </div>`,
  };
}

function dailyScreen() {
  const daily = dailyChallenge();
  progress.completeDaily(daily.key);
  return countryScreen(daily.country.id);
}

let level = 'easy';

function gamesScreen() {
  const message = "Let's play! Pick how tricky you want it, then choose a game.";
  return {
    title: 'Games',
    pip: message,
    html: `
      ${pip(message)}
      <div class="levels">
        ${Object.entries(LEVELS).map(([id, l]) => `
          <button type="button" class="level" aria-pressed="${level === id}" data-level="${id}" data-say="${l.title}">
            <span class="level-emoji">${l.emoji}</span>${l.title}</button>`).join('')}
      </div>
      ${Object.entries(GAMES).map(([id, g]) => {
        const best = progress.best(id);
        return `
          <a class="game-card" href="#/play/${id}/${level}" style="--c:${g.color}" data-say="${esc(g.title)}">
            <span class="game-emoji">${g.emoji}</span>
            <span class="game-text"><strong>${esc(g.title)}</strong><span>${esc(g.subtitle)}</span>
              ${best !== undefined ? starRow(best, QUESTIONS_PER_ROUND) : ''}</span>
            <span class="play" aria-hidden="true">▶</span>
          </a>`;
      }).join('')}`,
  };
}

// One game at a time. A wrong pick just fades out so the child can try again.
let game = null;

function startGame(kind, lvl) {
  game = { kind, level: lvl, questions: makeRound(kind, lvl), index: 0, ruledOut: [], right: false, firstTry: 0, message: '', done: false };
}

function playScreen(kind, lvl) {
  if (!GAMES[kind] || !LEVELS[lvl]) return notFound();
  startGame(kind, lvl);
  return { title: GAMES[kind].title, html: '<div id="quiz"></div>', mount: () => { renderQuiz(); askQuestion(); } };
}

function askQuestion() {
  if (!game.done) narrate(game.questions[game.index].prompt);
}

function renderQuiz() {
  const el = document.getElementById('quiz');
  if (!el) return;
  const g = GAMES[game.kind];
  const total = game.questions.length;

  if (game.done) {
    const perfect = game.firstTry === total;
    const msg = perfect ? "Wow, a perfect score! You're a geography star!"
      : game.firstTry >= 7 ? 'Amazing work! You really know your world.'
        : game.firstTry >= 4 ? 'Great playing! Every game makes you smarter.'
          : 'Nice try! Explore some country cards and come back to play again.';
    el.innerHTML = `
      <div class="results">
        <div class="hero-emoji">${perfect ? '🏆' : '🎉'}</div>
        <h2>You got ${game.firstTry} out of ${total} on the first try!</h2>
        <div class="big-stars">${starRow(game.firstTry, total)}</div>
        ${pip(msg)}
        <button type="button" class="kid-button" style="--c:${g.color}" data-action="again">Play again 🔄</button>
        <a class="kid-button secondary" href="#/games">Back to games</a>
      </div>`;
    return;
  }

  const q = game.questions[game.index];
  const pictures = q.choices[0].picture;
  el.innerHTML = `
    <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${game.index}"
         aria-label="Question ${game.index + 1} of ${total}"><span style="width:${(game.index / total) * 100}%;background:${g.color}"></span></div>
    <div class="card question" style="--c:${g.color}">
      ${q.picture ? `<div class="hero-flag flag">${q.picture}</div>` : ''}
      <button type="button" class="speak-title small-title" data-say="${esc(q.prompt)}">${esc(q.prompt)} <span aria-hidden="true">🔊</span></button>
    </div>
    <div class="choices ${pictures ? 'pictures' : ''}">
      ${q.choices.map(ch => {
        const out = game.ruledOut.includes(ch.id);
        const isAnswer = ch.id === q.answer;
        return `<button type="button" class="choice ${pictures ? 'flag' : ''} ${game.right && isAnswer ? 'correct' : ''} ${out ? 'out' : ''}"
                  style="--c:${g.color}" data-choice="${esc(ch.id)}" ${out || game.right ? 'disabled' : ''}
                  aria-label="${esc(pictures ? `${ch.name} flag` : ch.label)}">${esc(ch.label)}</button>`;
      }).join('')}
    </div>
    ${game.message ? pip(game.message) : ''}
    ${game.right
      ? `<button type="button" class="kid-button" style="--c:#34c759" data-action="next">${game.index + 1 < total ? 'Next ▶' : 'See my stars ⭐'}</button>`
      : q.choices.length - game.ruledOut.length > 2
        ? '<button type="button" class="kid-button" style="--c:#ff9500" data-action="hint">💡 Hint</button>'
        : ''}`;
}

function choose(id) {
  const q = game.questions[game.index];
  if (id === q.answer) {
    if (game.ruledOut.length === 0) game.firstTry += 1;
    game.right = true;
    game.message = celebration(game.kind, pick(CHEERS), q.country);
    speak(game.message);
    renderQuiz();
    confetti();
  } else {
    game.ruledOut.push(id);
    game.message = pick(TRY_AGAIN);
    speak(game.message);
    renderQuiz();
    document.querySelector(`[data-choice="${CSS.escape(id)}"]`)?.classList.add('shake');
  }
}

function hint() {
  const q = game.questions[game.index];
  const wrong = q.choices.filter(c => c.id !== q.answer && !game.ruledOut.includes(c.id));
  if (!wrong.length) return;
  // Using a hint means it no longer counts as a first-try answer.
  game.ruledOut.push(pick(wrong).id);
  game.message = "Here's a hint! I took away one answer.";
  speak(game.message);
  renderQuiz();
}

function nextQuestion() {
  if (game.index + 1 < game.questions.length) {
    Object.assign(game, { index: game.index + 1, ruledOut: [], right: false, message: '' });
    renderQuiz();
    askQuestion();
  } else {
    game.done = true;
    progress.recordGame(game.kind, game.firstTry, game.questions.length, GAMES[game.kind].badge);
    renderQuiz();
    narrate(document.querySelector('#quiz .bubble')?.textContent || '');
  }
}

function passportScreen() {
  const n = progress.state.stamps.length;
  const message = n === 0 ? 'Open a country card to get your first stamp!' : 'Look at all your stamps! Can you collect them all?';
  const stamp = c => progress.hasStamp(c.id)
    ? `<a class="stamp-slot" href="#/country/${c.id}" style="--c:${continentById(c.continent).color};--r:${(c.id.charCodeAt(0) + c.id.charCodeAt(1)) % 9 - 4}deg" data-say="${esc(c.name)}">
         <span class="flag">${flag(c.id)}</span><span>${esc(c.name)}</span></a>`
    : '<span class="stamp-slot empty" aria-label="Empty stamp space">?</span>';
  return {
    title: 'My Passport',
    pip: message,
    html: `
      <div class="passport-head">
        <span class="hero-emoji">🛂</span>
        <div><h2>My Passport</h2><div class="muted">${n} of ${countries.length} stamps</div></div>
      </div>
      <div class="progress-bar"><span style="width:${(n / countries.length) * 100}%;background:#ff2d78"></span></div>
      ${pip(message)}
      <h2>Badges</h2>
      <div class="grid">
        ${BADGES.map(b => {
          const earned = progress.state.badges.includes(b.id);
          return `<button type="button" class="tile badge ${earned ? '' : 'unearned'}" style="--c:${earned ? '#ffcc00' : '#aeaeb2'}"
                    data-say="${esc(earned ? `${b.title}! You earned this badge.` : `${b.title}. ${b.how} to earn it.`)}">
                    <span class="tile-emoji">${earned ? b.emoji : '🔒'}</span><strong>${esc(b.title)}</strong><span class="muted">${esc(b.how)}</span></button>`;
        }).join('')}
      </div>
      ${continents.filter(c => countriesIn(c.id).length).map(c => `
        <h2>${c.emoji} ${esc(c.name)}</h2>
        <div class="stamps">${countriesIn(c.id).map(stamp).join('')}</div>`).join('')}`,
  };
}

// ---------- Grown-ups ----------

let parentUnlocked = false;
let gate = null;

function newGate() {
  const r = () => 6 + Math.floor(Math.random() * 4);
  gate = { a: r(), b: r(), wrong: false };
}

function parentsScreen() {
  if (!parentUnlocked) {
    if (!gate) newGate();
    return {
      title: 'Grown-ups',
      html: `
        <form class="card gate" data-action="gate">
          <div class="hero-emoji">🔐</div>
          <h2>For grown-ups only</h2>
          <p class="muted">To continue, please answer:</p>
          <label class="gate-q" for="gate-answer">What is ${gate.a} × ${gate.b}?</label>
          <input id="gate-answer" inputmode="numeric" pattern="[0-9]*" autocomplete="off" required>
          ${gate.wrong ? '<p class="error">That\'s not right. Here\'s a new one.</p>' : ''}
          <button class="kid-button" style="--c:#0a84ff">Continue</button>
        </form>`,
      mount: () => document.getElementById('gate-answer')?.focus(),
    };
  }
  const s = progress.state;
  const row = (label, value) => `<div class="row"><span>${esc(label)}</span><span class="muted">${esc(value)}</span></div>`;
  return {
    title: 'Grown-ups',
    html: `
      <section class="card list">
        <h3>Progress</h3>
        ${row('Countries explored', `${s.stamps.length} of ${countries.length}`)}
        ${row('Continents visited', `${s.continents.length} of ${continents.length}`)}
        ${row('Oceans visited', `${s.oceans.length} of ${oceans.length}`)}
        ${row('Badges earned', `${s.badges.length} of ${BADGES.length}`)}
        ${row('Games played', s.gamesPlayed)}
        ${row('Daily challenges done', s.daily.length)}
      </section>
      <section class="card list">
        <h3>By continent</h3>
        ${continents.filter(c => countriesIn(c.id).length).map(c => {
          const all = countriesIn(c.id);
          const done = all.filter(x => progress.hasStamp(x.id)).length;
          return `${row(`${c.emoji} ${c.name}`, `${done}/${all.length}`)}
            <div class="progress-bar thin"><span style="width:${(done / all.length) * 100}%;background:${c.color}"></span></div>`;
        }).join('')}
      </section>
      <section class="card list">
        <h3>Best game scores (out of ${QUESTIONS_PER_ROUND})</h3>
        ${Object.entries(GAMES).map(([id, g]) => row(`${g.emoji} ${g.title}`, progress.best(id) ?? 'Not played yet')).join('')}
      </section>
      <section class="card list">
        <h3>Settings</h3>
        <label class="row"><span>Pip reads aloud automatically</span>
          <input type="checkbox" class="switch" data-setting="narration" ${s.narration ? 'checked' : ''}></label>
        <label class="row"><span>Speaking speed</span>
          <span class="slider">🐢 <input type="range" min="0.6" max="1.2" step="0.05" value="${s.rate}" data-setting="rate"> 🐇</span></label>
        <p class="small">Tapping words, flags and the speaker buttons always reads them aloud.${speechSupported ? '' : ' This browser does not support speech.'}</p>
      </section>
      <section class="card list">
        <h3>Privacy</h3>
        <p class="small">Geo Explorer has no ads, no purchases, no accounts and no tracking. Progress is saved only in this browser and is never sent anywhere. After the first visit, it works offline too.</p>
      </section>
      <button type="button" class="kid-button danger" data-action="reset">Reset all progress</button>`,
  };
}

function notFound() {
  return { title: 'Oops!', html: `${pip("Hmm, I can't find that page. Let's go home!")}<a class="kid-button" href="#/">Go home</a>` };
}

// ---------- Router ----------

const routes = [
  [/^\/?$/, home],
  [/^\/globe$/, globeScreen],
  [/^\/continents$/, continentsScreen],
  [/^\/continent\/(\w+)$/, continentScreen],
  [/^\/ocean\/(\w+)$/, oceanScreen],
  [/^\/countries$/, countriesScreen],
  [/^\/country\/(\w+)$/, countryScreen],
  [/^\/daily$/, dailyScreen],
  [/^\/games$/, gamesScreen],
  [/^\/play\/(\w+)\/(\w+)$/, playScreen],
  [/^\/passport$/, passportScreen],
  [/^\/parents$/, parentsScreen],
];

function render({ keepScroll = false } = {}) {
  const path = location.hash.replace(/^#/, '') || '/';
  let screen = null;
  for (const [pattern, view] of routes) {
    const m = path.match(pattern);
    if (m) { screen = view(...m.slice(1)); break; }
  }
  screen ||= notFound();
  if (!path.startsWith('/parents')) { parentUnlocked = false; gate = null; }

  const y = window.scrollY;
  titleEl.textContent = screen.title;
  document.title = screen.title === 'Geo Explorer' ? 'Geo Explorer' : `${screen.title} · Geo Explorer`;
  backBtn.hidden = path === '/' || path === '';
  document.body.classList.toggle('wide', !!screen.wide);
  app.innerHTML = screen.html;
  screen.mount?.();
  window.scrollTo(0, keepScroll ? y : 0);
  if (screen.pip && !keepScroll) narrate(screen.pip);
}

window.addEventListener('hashchange', () => render());

backBtn.addEventListener('click', () => {
  if (history.length > 1) history.back();
  else location.hash = '#/';
});

// ---------- Taps ----------

document.addEventListener('click', e => {
  const t = e.target.closest('[data-say],[data-action],[data-layer],[data-filter],[data-level],[data-choice]');
  if (!t) return;

  if (t.dataset.choice !== undefined) { choose(t.dataset.choice); return; }

  if (t.dataset.say) speak([[t.dataset.say, t.dataset.lang || 'en-US']]);

  if (t.dataset.layer) { globeLayer = t.dataset.layer; render({ keepScroll: true }); }
  if (t.dataset.filter) { countryFilter = t.dataset.filter; render({ keepScroll: true }); }
  if (t.dataset.level) { level = t.dataset.level; render({ keepScroll: true }); }

  switch (t.dataset.action) {
    case 'hello': {
      const c = countryById(t.dataset.id);
      speak([[`In ${c.name}, people say`, 'en-US'], [c.greeting, greetingVoice(c.id)]]);
      break;
    }
    case 'reset-globe': resetGlobeView(); break;
    case 'hint': hint(); break;
    case 'next': nextQuestion(); break;
    case 'again': startGame(game.kind, game.level); renderQuiz(); askQuestion(); break;
    case 'reset':
      if (confirm('Reset all stamps, badges and scores? This can\'t be undone.')) { progress.reset(); render(); }
      break;
    default: break;
  }
});

document.addEventListener('submit', e => {
  if (e.target.dataset.action !== 'gate') return;
  e.preventDefault();
  const value = parseInt(document.getElementById('gate-answer').value.trim(), 10);
  if (value === gate.a * gate.b) {
    parentUnlocked = true;
  } else {
    newGate();
    gate.wrong = true;
  }
  render();
});

document.addEventListener('change', e => {
  const setting = e.target.dataset.setting;
  if (setting === 'narration') progress.setNarration(e.target.checked);
  if (setting === 'rate') { progress.setRate(parseFloat(e.target.value)); speak('This is how fast I talk.'); }
});

// ---------- Celebrations ----------

const toast = document.getElementById('toast');
let toastTimer;

progress.onBadge(badge => {
  toast.innerHTML = `<span class="toast-emoji">${badge.emoji}</span><span><span class="muted">New badge!</span><strong>${esc(badge.title)}</strong></span>`;
  toast.classList.add('show');
  setTimeout(() => speak(`Hooray! You earned the ${badge.title} badge!`), 1200);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 4000);
});
toast.addEventListener('click', () => { toast.classList.remove('show'); });

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  box.setAttribute('aria-hidden', 'true');
  const bits = ['🎉', '⭐', '✨', '🎊'];
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('span');
    s.textContent = bits[i % bits.length];
    s.style.left = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 0.3}s`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 1600);
}

// ---------- Start ----------

render();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
