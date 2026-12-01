const games = [
  {
    name: 'Classic',
    accent: '#87f7de',
    glow: '#216e70',
    ru: 'Классическая логика: освобождай стрелки в правильной последовательности.',
    en: 'Classic logic: release arrows in the correct sequence.',
    banner: 'assets/banner-classic.webp'
  },
  {
    name: 'Hexa',
    accent: '#ffd18a',
    glow: '#794524',
    ru: 'Шестиугольное поле и новые направления для поиска решений.',
    en: 'A hexagonal board and new directions to explore.',
    banner: 'assets/banner-hexa.webp'
  },
  {
    name: 'Flow',
    accent: '#f5a8f0',
    glow: '#73366d',
    ru: 'Плавные линии и необычные силуэты, превращённые в головоломки.',
    en: 'Flowing lines and unusual silhouettes turned into puzzles.',
    banner: 'assets/banner-flow.webp'
  },
  {
    name: 'Grid',
    accent: '#9fbbff',
    glow: '#364a99',
    ru: 'Чёткая геометрия, пересечения и продуманные маршруты.',
    en: 'Clean geometry, intersections and thoughtful routes.',
    banner: 'assets/banner-grid.webp'
  },
  {
    name: 'Cult',
    accent: '#c3a2ff',
    glow: '#593598',
    ru: 'Выразительные композиции и новые испытания для любителей логики.',
    en: 'Expressive compositions and new challenges for puzzle fans.',
    banner: 'assets/banner-cult.webp'
  }
];

function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ru]').forEach(el => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  document.getElementById('privacy').href = lang === 'en' ? 'privacy/en/' : 'privacy/';
  document.getElementById('game-grid').innerHTML = games.map(game => `
    <article class="game" style="--accent:${game.accent};--glow:${game.glow}">
      <div class="game-art">
        <img src="${game.banner}" alt="Arrow Cult: ${game.name} banner" loading="lazy">
      </div>
      <div class="game-copy">
        <span class="tag">ANDROID / PUZZLE</span>
        <h3>Arrow Cult: ${game.name}</h3>
        <p>${lang === 'ru' ? game.ru : game.en}</p>
      </div>
    </article>
  `).join('');
  try {
    localStorage.setItem('demixra-language', lang);
  } catch (e) {}
}

let lang = 'ru';
try {
  lang = localStorage.getItem('demixra-language') || (navigator.language.startsWith('ru') ? 'ru' : 'en');
} catch (e) {}

setLang(lang === 'en' ? 'en' : 'ru');
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLang(button.dataset.lang)));
